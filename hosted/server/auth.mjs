// Вход на своём хостинге: регистрация, вход (с двухфакторной защитой), выход, сброс пароля по ключу восстановления
// или по ссылке из письма, подтверждение почты,
// смена пароля, завершение других сеансов, удаление аккаунта.
// Пароль на сервере хранится только как хэш scrypt; сеанс — случайный токен в HttpOnly-cookie (сервер хранит его хэш).
import crypto from 'node:crypto';
import * as S from './store.mjs';
import { json, err, sha256, token, now, cookies, sessionCookie, SESSION_COOKIE, clientIp, normEmail, validEmail, readJson, update } from './util.mjs';
import { verifyTotp, totpStep, verifyBackup } from './totp.mjs';
import { mailEnabled, siteUrl, sendMail, letter } from './mail.mjs';

const SESSION_DAYS = 30;
/* scrypt: N — цена хэша (память и процессор). Хранится у пользователя (u.n), поэтому её можно менять переменной AIA_SCRYPT_N,
   не ломая вход тем, кто зарегистрировался раньше. По умолчанию 16384 (≈16 МБ памяти, десятки мс процессора). */
const SCRYPT_N = () => { const n = +process.env.AIA_SCRYPT_N; return [4096, 8192, 16384, 32768, 65536].includes(n) ? n : 16384; };
const scrypt = (pw, salt, N = 16384) => new Promise((res, rej) => crypto.scrypt(String(pw), Buffer.from(salt, 'base64'), 64, { N, r: 8, p: 1, maxmem: 160 * N * 8 * 1.2 | 0 }, (e, k) => e ? rej(e) : res(k)));
async function hashPw(pw) { const salt = crypto.randomBytes(16).toString('base64'), n = SCRYPT_N(); return { salt, hash: (await scrypt(pw, salt, n)).toString('base64'), n }; }
async function checkPw(pw, u) { const k = await scrypt(pw, u.salt, u.n || 16384); const h = Buffer.from(u.hash, 'base64'); return h.length === k.length && crypto.timingSafeEqual(h, k); }
export const publicUser = u => ({ id: u.id, name: u.name || '', email: u.email, avatarUrl: '', color: '#7a6cf0', verified: !!u.verified });
const strongEnough = pw => typeof pw === 'string' && pw.length >= 8 && pw.length <= 200;

/* ---------- счётчики попыток: защита от подбора пароля ---------- */
async function hit(key, limit, windowMs) {
  const r = await update(S, 'rl/' + sha256(key), c => { const t = now(); return !c || t - c.t > windowMs ? { n: 1, t } : { n: c.n + 1, t: c.t }; });
  return r.n > limit;
}
const clearHits = key => S.del('rl/' + sha256(key));

/* ---------- сеансы ---------- */
async function createSession(user, remember, req, otp = false) {
  const t = token(); const h = sha256(t); const exp = now() + (remember ? SESSION_DAYS : 1) * 864e5;
  /* how/otp — чем подтверждён вход: свежий сеанс после ввода пароля (и кода 2FA) сам по себе считается подтверждением личности */
  await S.set('s/' + h, { uid: user.id, exp, created: now(), how: 'password', otp: !!otp, ua: (req.headers.get('user-agent') || '').slice(0, 160) });
  /* список сеансов — атомарно: при одновременных входах ни один сеанс не выпадет из списка (иначе «завершить другие сеансы» его бы не закрыл) */
  await update(S, 'us/' + user.id, l => [...(Array.isArray(l) ? l : []).filter(Boolean).slice(-49), h]);
  return sessionCookie(t, remember ? SESSION_DAYS * 86400 : undefined);
}
/* Кэш проверенных сеансов в памяти экземпляра функции (10 секунд): частые запросы одного ученика (автосохранение)
   не ходят каждый раз в хранилище. Выход и «завершить сеансы» убирают запись сразу; на других экземплярах
   закрытый сеанс перестаёт действовать не позже чем через 10 секунд. */
const SESS_TTL = 10e3, sessCache = new Map();
/* Кэш сеансов — в памяти процесса (до 10 с). Если процессов несколько (свой сервер в кластере), закрытие сеанса
   рассылается остальным через «шину» (setSessionBus), иначе в соседнем процессе сеанс жил бы до 10 с после выхода или сброса. */
let bus = null;
export function setSessionBus(b) { bus = b; }
export function onBusMessage(m) { if (!m) return; if (m.h) sessCache.delete(m.h); if (m.uid) for (const [h, v] of sessCache) if (v.user && v.user.id === m.uid) sessCache.delete(h); }
const forget = h => { sessCache.delete(h); if (bus) try { bus({ h }); } catch { /* шина необязательна */ } };
const forgetUser = uid => { for (const [h, v] of sessCache) if (v.user && v.user.id === uid) sessCache.delete(h); if (bus) try { bus({ uid }); } catch { /* шина необязательна */ } };
export async function currentUser(req) {
  const t = cookies(req)[SESSION_COOKIE]; if (!t || t.length > 200) return null;
  const h = sha256(t); const c = sessCache.get(h);
  if (c && c.until > now() && c.exp > now()) return { user: c.user, sessionHash: h, session: c.session };
  const s = await S.get('s/' + h); if (!s || s.exp < now()) { forget(h); return null; }
  const u = await S.get('u/' + s.uid); if (!u) { forget(h); return null; }
  if (sessCache.size > 5000) sessCache.clear();
  sessCache.set(h, { user: u, exp: s.exp, until: now() + SESS_TTL, session: s });
  return { user: u, sessionHash: h, session: s };
}
async function dropSessions(uid, keepHash) {
  const list = (await S.get('us/' + uid)) || [];
  /* сначала удалить из хранилища, потом сбросить кэши — иначе соседний процесс мог успеть закэшировать сеанс заново */
  await Promise.all(list.filter(h => h !== keepHash).map(h => S.del('s/' + h)));
  list.filter(h => h !== keepHash).forEach(h => forget(h));
  const gone = new Set(list.filter(h => h !== keepHash));   /* убираем только закрытые — сеанс, созданный в эту же секунду, не потеряется */
  await update(S, 'us/' + uid, l => (Array.isArray(l) ? l : []).filter(h => !gone.has(h)));
}

/* ---------- повторное подтверждение личности (для опасных действий) ----------
   Украденный сеанс (например, через чужой компьютер, оставленный открытым) не должен позволять навсегда захватить аккаунт:
   выключить двухфакторную защиту, подменить ключ восстановления (и затем сбросить им пароль) или удалить аккаунт.
   Для этого сервер требует свежего подтверждения: пароль и/или код 2FA за последние 10 минут (или только что выполненный вход). */
const ELEV_TTL = 10 * 6e4, FRESH_TTL = () => +process.env.AIA_TEST_FRESH_MS || 15 * 6e4;   /* AIA_TEST_FRESH_MS — только для автотестов */
export function elevated(c, need = {}) {
  const s = (c && c.session) || {}; const e = s.elev || {}; const t = now();
  const fresh = s.created && t - s.created < FRESH_TTL();
  const pw = (e.pw && t - e.pw < ELEV_TTL) || (fresh && s.how === 'password');
  const otp = (e.otp && t - e.otp < ELEV_TTL) || (fresh && s.otp);
  return (!need.pw || pw) && (!need.otp || otp);
}
/* то же, но если в кэше этого экземпляра сервера подтверждения нет — перечитать сеанс из хранилища
   (подтверждение могло прийти в другой экземпляр/процесс секунду назад) */
export async function elevatedNow(c, need = {}) {
  if (elevated(c, need)) return true;
  const s = c && c.sessionHash && await S.get('s/' + c.sessionHash); if (!s) return false;
  c.session = s; const cc = sessCache.get(c.sessionHash); if (cc) cc.session = s;
  return elevated(c, need);
}
async function markElevated(c, f) {
  const k = 's/' + c.sessionHash; const s = await S.get(k); if (!s) return;
  s.elev = { ...(s.elev || {}), ...(f.pw ? { pw: now() } : {}), ...(f.otp ? { otp: now() } : {}) }; await S.set(k, s);
  const cc = sessCache.get(c.sessionHash); if (cc) cc.session = s; c.session = s;
}
/* код 2FA: каждый код принимается один раз — повтор подсмотренного или перехваченного кода в течение тех же 90 секунд не сработает */
async function useTotp(uid, totp, input) {
  const st = totpStep(totp.secret, input); if (st == null) return false;
  /* запоминаем использованные шаги за последние 2 минуты: отклоняется именно повтор того же кода, а не соседний ещё не использованный */
  let ok = false; await update(S, 'tu/' + uid, used => { used = (Array.isArray(used) ? used : []).filter(x => x >= st - 4); ok = !used.includes(st); return ok ? [...used, st] : used; });
  return ok;
}

async function consumeBackup(uid, i) {
  const k = `d/data/users/${uid}/account`; await update(S, k, a => { if (a && a.totp && Array.isArray(a.totp.backup)) a.totp.backup = a.totp.backup.filter((_, j) => j !== i); return a; });
}

/* ---------- ключ восстановления: проверяем, развернув им ключ данных из документа аккаунта (как в браузере) ---------- */
const subtle = crypto.webcrypto.subtle;
async function recoveryOk(enc, code) {
  if (!enc || !enc.rwrapped || !enc.rsalt) return false;
  try {
    const norm = String(code).replace(/[-\s]/g, '').toUpperCase();
    const km = await subtle.importKey('raw', new TextEncoder().encode(norm), 'PBKDF2', false, ['deriveKey']);
    const kek = await subtle.deriveKey({ name: 'PBKDF2', salt: Buffer.from(enc.rsalt, 'base64'), iterations: 310000, hash: 'SHA-256' }, km, { name: 'AES-KW', length: 256 }, false, ['unwrapKey']);
    await subtle.unwrapKey('raw', Buffer.from(enc.rwrapped, 'base64'), kek, 'AES-KW', { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
    return true;
  } catch { return false; }
}

/* ---------- письма: подтверждение почты и сброс пароля по ссылке ----------
   В письме — одноразовый случайный токен (32 байта); на сервере хранится только его хэш и срок действия.
   Токен стоит после «#» в ссылке: эта часть адреса не уходит на сервер и не попадает в журналы и заголовок Referer. */
const VERIFY_TTL = 72 * 36e5, RESET_TTL = 30 * 6e4;
async function sendVerify(user, req, ctx) {
  const base = siteUrl(req, ctx); if (!mailEnabled() || !base) return 'off';
  const old = await S.get('evu/' + user.id); if (old) await S.del('ev/' + old);
  const t = token(); const h = sha256(t); await S.set('ev/' + h, { uid: user.id, email: user.email, exp: now() + VERIFY_TTL }); await S.set('evu/' + user.id, h);
  const link = `${base}/#/verify?t=${t}`;
  const m = letter({ title: 'Подтвердите почту', lines: ['Здравствуйте!', 'Вы зарегистрировались в AI Academy. Нажмите кнопку, чтобы подтвердить, что это ваш адрес — так вы сможете восстановить доступ, если забудете пароль.', 'Ссылка действует 3 дня.'],
    button: 'Подтвердить почту', link, foot: 'Если вы не регистрировались в AI Academy, просто удалите это письмо — без подтверждения на ваш адрес ничего не придёт.' });
  const r = await sendMail({ to: user.email, subject: 'Подтвердите почту — AI Academy', ...m, tag: 'verify' }); return r.ok ? 'sent' : 'failed';
}
async function sendReset(user, req, ctx) {
  const base = siteUrl(req, ctx); if (!base) return;
  const old = await S.get('pru/' + user.id); if (old) await S.del('pr/' + old);   /* действует только последняя ссылка */
  const t = token(); const h = sha256(t); await S.set('pr/' + h, { uid: user.id, exp: now() + RESET_TTL }); await S.set('pru/' + user.id, h);
  const link = `${base}/#/reset?t=${t}`;
  const m = letter({ title: 'Сброс пароля', lines: ['Кто-то (надеемся, вы) попросил сбросить пароль в AI Academy.', 'Нажмите кнопку и задайте новый пароль. Ссылка действует 30 минут и срабатывает один раз.'],
    button: 'Задать новый пароль', link, foot: 'Если вы не просили сброс — ничего не делайте: пароль не изменится. Никому не пересылайте это письмо.' });
  await sendMail({ to: user.email, subject: 'Сброс пароля — AI Academy', ...m, tag: 'reset' });
}

export async function handleAuth(req, sub, ctx) {
  const ip = clientIp(req);
  if (sub === 'me' && req.method === 'GET') { const c = await currentUser(req); return json({ user: c ? publicUser(c.user) : null }); }

  if (sub === 'signup' && req.method === 'POST') {
    if (await hit('signup:' + ip, 20, 36e5)) return err(429, 'too_many');
    const b = (await readJson(req, 8192)) || {}; const email = normEmail(b.email);
    if (!validEmail(email)) return err(400, 'bad_email'); if (!strongEnough(b.password)) return err(400, 'weak_password');
    const ek = 'e/' + sha256(email); if (await S.get(ek)) return err(409, 'exists');
    const id = 'h_' + token(9).replace(/[^A-Za-z0-9]/g, '').slice(0, 12);
    const user = { id, email, name: String(b.name || '').slice(0, 80), created: now(), ...(await hashPw(b.password)) };
    /* адрес занимается атомарно (запись «только если ещё нет»): две одновременные регистрации на один адрес не создадут двух аккаунтов */
    if (!(await S.setCond(ek, { id }, { ifNew: true })).modified) return err(409, 'exists');
    await S.set('u/' + id, user);
    const cookie = await createSession(user, !!b.remember, req);
    const verify = await sendVerify(user, req, ctx);   /* письмо не отправилось — регистрация всё равно состоялась, письмо можно запросить снова */
    return json({ user: publicUser(user), verify }, 200, { 'set-cookie': cookie });
  }

  if (sub === 'login' && req.method === 'POST') {
    const b = (await readJson(req, 8192)) || {}; const email = normEmail(b.email);
    if (await hit('login-ip:' + ip, 60, 15 * 6e4)) return err(429, 'too_many');
    /* не больше 10 попыток за 15 минут на один email. Попытка засчитывается ДО проверки пароля (атомарно): иначе
       30 одновременных запросов успевали пройти проверку лимита раньше, чем первый из них записывал неудачу.
       Удачный вход счётчик обнуляет. */
    if (await hit('login:' + email, 10, 15 * 6e4)) return err(429, 'too_many');
    const idx = await S.get('e/' + sha256(email)); const user = idx && await S.get('u/' + idx.id);
    if (!user) await scrypt('timing', 'AAAAAAAAAAAAAAAAAAAAAA=='); /* одинаковое время ответа — по нему не узнать, есть ли такой email */
    if (!user || !(await checkPw(b.password || '', user))) return err(401, 'bad_credentials');
    const acc = await S.get(`d/data/users/${user.id}/account`); let backupUsed = false;
    if (acc && acc.totp && acc.totp.enabled) {
      const c = String(b.totp || '').trim();
      if (!c) return err(401, 'need_2fa', { need2fa: true });
      if (!(await useTotp(user.id, acc.totp, c))) {
        const i = verifyBackup(acc.totp.backup, c);
        if (i < 0) return err(401, 'bad_2fa', { need2fa: true, code: true });
        /* резервный код одноразовый: вычёркиваем его здесь же, на сервере */
        await consumeBackup(user.id, i); backupUsed = true;
      }
    }
    await clearHits('login:' + email);
    return json({ user: publicUser(user), backupUsed }, 200, { 'set-cookie': await createSession(user, !!b.remember, req, !!(acc && acc.totp && acc.totp.enabled)) });
  }

  if (sub === 'logout' && req.method === 'POST') {
    const t = cookies(req)[SESSION_COOKIE]; if (t) { const h = sha256(t); forget(h); const s = await S.get('s/' + h); await S.del('s/' + h); if (s) await update(S, 'us/' + s.uid, l => (Array.isArray(l) ? l : []).filter(x => x !== h)); }
    return json({ ok: true }, 200, { 'set-cookie': sessionCookie('', 0) });
  }

  /* подтверждение почты по ссылке из письма (вход не нужен — ссылку могут открыть на другом устройстве) */
  if (sub === 'verify' && req.method === 'POST') {
    if (await hit('verify-ip:' + ip, 60, 36e5)) return err(429, 'too_many');
    const b = (await readJson(req, 4096)) || {}; const t = String(b.t || ''); if (!t || t.length > 100) return err(400, 'bad_token');
    const h = sha256(t); const v = await S.get('ev/' + h); if (!v || v.exp < now()) return err(400, 'bad_token');
    const user = await S.get('u/' + v.uid); if (!user || user.email !== v.email) { await S.del('ev/' + h); return err(400, 'bad_token'); }
    user.verified = true; user.verifiedAt = now(); await S.set('u/' + user.id, user); await S.del('ev/' + h); await S.del('evu/' + user.id);
    forgetUser(user.id); return json({ ok: true, email: user.email });
  }
  /* «Забыли пароль?»: ответ всегда одинаковый — по нему нельзя узнать, есть ли такой адрес на сайте */
  if (sub === 'forgot' && req.method === 'POST') {
    if (!mailEnabled()) return err(400, 'mail_off');
    const b = (await readJson(req, 4096)) || {}; const email = normEmail(b.email); if (!validEmail(email)) return err(400, 'bad_email');
    if (await hit('forgot-ip:' + ip, 20, 36e5)) return err(429, 'too_many');
    if (!(await hit('forgot:' + email, 3, 36e5))) {   /* не больше 3 писем в час на один адрес */
      const idx = await S.get('e/' + sha256(email)); const user = idx && await S.get('u/' + idx.id);
      if (user) await sendReset(user, req, ctx);
    }
    return json({ ok: true });
  }
  /* новый пароль по ссылке из письма */
  if (sub === 'reset-link' && req.method === 'POST') {
    if (await hit('reset-link-ip:' + ip, 30, 36e5)) return err(429, 'too_many');
    const b = (await readJson(req, 8192)) || {}; const t = String(b.t || ''); if (!t || t.length > 100) return err(400, 'bad_token');
    if (!strongEnough(b.password)) return err(400, 'weak_password');
    const h = sha256(t); let r = null;
    /* ссылка срабатывает один раз даже при одновременных запросах: помечаем её использованной атомарно */
    await update(S, 'pr/' + h, v => { r = v && !v.used && v.exp >= now() ? v : null; return v ? { ...v, used: 1 } : v; }).catch(() => { r = null; });
    if (!r) return err(400, 'bad_token');
    const user = await S.get('u/' + r.uid); await S.del('pr/' + h); await S.del('pru/' + r.uid); if (!user) return err(400, 'bad_token');
    Object.assign(user, await hashPw(b.password)); user.verified = true;   /* ссылку открыли из этого ящика — адрес подтверждён */
    await S.set('u/' + user.id, user); await dropSessions(user.id); await clearHits('login:' + user.email);
    return json({ user: publicUser(user) }, 200, { 'set-cookie': await createSession(user, true, req) });
  }

  if (sub === 'reset' && req.method === 'POST') {
    const b = (await readJson(req, 8192)) || {}; const email = normEmail(b.email);
    if (await hit('reset:' + email, 6, 36e5) || await hit('reset-ip:' + ip, 30, 36e5)) return err(429, 'too_many');
    if (!strongEnough(b.password)) return err(400, 'weak_password');
    const idx = await S.get('e/' + sha256(email)); const user = idx && await S.get('u/' + idx.id);
    const acc = user && await S.get(`d/data/users/${user.id}/account`);
    if (!user || !acc || !(await recoveryOk(acc.enc, b.code || ''))) return err(400, 'bad_recovery'); /* не 403: локальный эмулятор Netlify повторяет 403/404 по другим путям */
    Object.assign(user, await hashPw(b.password)); await S.set('u/' + user.id, user); await dropSessions(user.id);
    await clearHits('login:' + email);
    return json({ user: publicUser(user) }, 200, { 'set-cookie': await createSession(user, true, req) });
  }

  const c = await currentUser(req); if (!c) return err(401, 'no_session');

  if (sub === 'password' && req.method === 'POST') {
    const b = (await readJson(req, 8192)) || {};
    /* с чужого (украденного) сеанса пароль не подобрать перебором через эту форму */
    if (await hit('pwcheck:' + c.user.id, 10, 15 * 6e4)) return err(429, 'too_many');
    if (!(await checkPw(b.old || '', c.user))) return err(401, 'bad_credentials');
    if (!strongEnough(b.password)) return err(400, 'weak_password');
    Object.assign(c.user, await hashPw(b.password)); await S.set('u/' + c.user.id, c.user); await dropSessions(c.user.id, c.sessionHash); forget(c.sessionHash);
    await markElevated(c, { pw: true }); await clearHits('pwcheck:' + c.user.id);
    return json({ ok: true });
  }
  if (sub === 'verify/resend' && req.method === 'POST') {
    if (c.user.verified) return json({ ok: true, verified: true });
    if (await hit('verify-resend:' + c.user.id, 3, 36e5)) return err(429, 'too_many');
    const r = await sendVerify(c.user, req, ctx); return r === 'sent' ? json({ ok: true }) : err(400, r === 'off' ? 'mail_off' : 'send_failed');
  }
  /* подтвердить личность перед опасным действием: пароль и/или код 2FA (резервный код тоже подходит и вычёркивается) */
  if (sub === 'elevate' && req.method === 'POST') {
    if (await hit('pwcheck:' + c.user.id, 10, 15 * 6e4)) return err(429, 'too_many');
    const b = (await readJson(req, 8192)) || {}; const f = {};
    if (b.password != null) { if (!(await checkPw(String(b.password), c.user))) return err(401, 'bad_credentials'); f.pw = true; }
    if (b.totp != null) {
      const acc = await S.get(`d/data/users/${c.user.id}/account`); const t = acc && acc.totp;
      if (!t || !t.enabled) return err(400, 'no_2fa');
      const code = String(b.totp).trim();
      if (await useTotp(c.user.id, t, code)) f.otp = true;
      else { const i = verifyBackup(t.backup, code); if (i < 0) return err(401, 'bad_2fa'); await consumeBackup(c.user.id, i); f.otp = true; }
    }
    if (!f.pw && !f.otp) return err(400, 'empty');
    await markElevated(c, f); await clearHits('pwcheck:' + c.user.id);
    return json({ ok: true, ...f });
  }
  if (sub === 'sessions/end-others' && req.method === 'POST') { await dropSessions(c.user.id, c.sessionHash); return json({ ok: true }); }
  if (sub === 'account' && req.method === 'DELETE') {
    const acc0 = await S.get(`d/data/users/${c.user.id}/account`);
    if (!(await elevatedNow(c, { pw: true, otp: !!(acc0 && acc0.totp && acc0.totp.enabled) }))) return err(401, 'need_reauth');
    const id = c.user.id; const keys = await S.list(`d/data/users/${id}/`);
    await Promise.all(keys.map(k => S.del(k))); await dropSessions(id); await S.del('us/' + id);
    await S.del('e/' + sha256(c.user.email)); await S.del('u/' + id);
    for (const k of ['evu/', 'pru/']) { const h = await S.get(k + id); if (h) { await S.del((k === 'evu/' ? 'ev/' : 'pr/') + h); await S.del(k + id); } }
    return json({ ok: true }, 200, { 'set-cookie': sessionCookie('', 0) });
  }
  return err(400, 'not_found');
}
