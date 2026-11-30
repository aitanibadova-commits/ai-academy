// Вход на своём хостинге: регистрация, вход (с двухфакторной защитой), выход, сброс пароля по ключу восстановления
// или по ссылке из письма, подтверждение почты,
// смена пароля, завершение других сеансов, удаление аккаунта.
// Пароль на сервере хранится только как хэш scrypt; сеанс — случайный токен в HttpOnly-cookie (сервер хранит его хэш).
import crypto from 'node:crypto';
import * as S from './store.mjs';
import { json, err, sha256, token, now, cookies, sessionCookie, SESSION_COOKIE, clientIp, normEmail, validEmail, readJson } from './util.mjs';
import { verifyTotp, verifyBackup } from './totp.mjs';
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
  const k = 'rl/' + sha256(key); const r = (await S.get(k)) || { n: 0, t: now() };
  if (now() - r.t > windowMs) { r.n = 0; r.t = now(); }
  r.n++; await S.set(k, r); return r.n > limit;
}
const clearHits = key => S.del('rl/' + sha256(key));

/* ---------- сеансы ---------- */
async function createSession(user, remember, req) {
  const t = token(); const h = sha256(t); const exp = now() + (remember ? SESSION_DAYS : 1) * 864e5;
  await S.set('s/' + h, { uid: user.id, exp, created: now(), ua: (req.headers.get('user-agent') || '').slice(0, 160) });
  const list = ((await S.get('us/' + user.id)) || []).filter(Boolean).slice(-49); list.push(h); await S.set('us/' + user.id, list);
  return sessionCookie(t, remember ? SESSION_DAYS * 86400 : undefined);
}
/* Кэш проверенных сеансов в памяти экземпляра функции (10 секунд): частые запросы одного ученика (автосохранение)
   не ходят каждый раз в хранилище. Выход и «завершить сеансы» убирают запись сразу; на других экземплярах
   закрытый сеанс перестаёт действовать не позже чем через 10 секунд. */
const SESS_TTL = 10e3, sessCache = new Map();
const forget = h => sessCache.delete(h);
const forgetUser = uid => { for (const [h, v] of sessCache) if (v.user && v.user.id === uid) sessCache.delete(h); };
export async function currentUser(req) {
  const t = cookies(req)[SESSION_COOKIE]; if (!t || t.length > 200) return null;
  const h = sha256(t); const c = sessCache.get(h);
  if (c && c.until > now() && c.exp > now()) return { user: c.user, sessionHash: h };
  const s = await S.get('s/' + h); if (!s || s.exp < now()) { forget(h); return null; }
  const u = await S.get('u/' + s.uid); if (!u) { forget(h); return null; }
  if (sessCache.size > 5000) sessCache.clear();
  sessCache.set(h, { user: u, exp: s.exp, until: now() + SESS_TTL });
  return { user: u, sessionHash: h };
}
async function dropSessions(uid, keepHash) {
  const list = (await S.get('us/' + uid)) || [];
  list.filter(h => h !== keepHash).forEach(forget);
  await Promise.all(list.filter(h => h !== keepHash).map(h => S.del('s/' + h)));
  await S.set('us/' + uid, keepHash ? [keepHash] : []);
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
  const m = letter({ title: 'Подтвердите почту', lines: [`Здравствуйте${user.name ? ', ' + user.name : ''}!`, 'Вы зарегистрировались в AI Academy. Нажмите кнопку, чтобы подтвердить, что это ваш адрес — так вы сможете восстановить доступ, если забудете пароль.', 'Ссылка действует 3 дня.'],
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
    await S.set('u/' + id, user); await S.set(ek, { id });
    const cookie = await createSession(user, !!b.remember, req);
    const verify = await sendVerify(user, req, ctx);   /* письмо не отправилось — регистрация всё равно состоялась, письмо можно запросить снова */
    return json({ user: publicUser(user), verify }, 200, { 'set-cookie': cookie });
  }

  if (sub === 'login' && req.method === 'POST') {
    const b = (await readJson(req, 8192)) || {}; const email = normEmail(b.email);
    if (await hit('login-ip:' + ip, 60, 15 * 6e4)) return err(429, 'too_many');
    /* 10 неудачных попыток за 15 минут — вход для этого email закрыт на 15 минут (до проверки пароля, чтобы не подсказывать) */
    const lock = await S.get('rl/' + sha256('login:' + email)); if (lock && now() - lock.t <= 15 * 6e4 && lock.n >= 10) return err(429, 'too_many');
    const idx = await S.get('e/' + sha256(email)); const user = idx && await S.get('u/' + idx.id);
    if (!user) await scrypt('timing', 'AAAAAAAAAAAAAAAAAAAAAA=='); /* одинаковое время ответа — по нему не узнать, есть ли такой email */
    if (!user || !(await checkPw(b.password || '', user))) { await hit('login:' + email, 10, 15 * 6e4); return err(401, 'bad_credentials'); }
    const acc = await S.get(`d/data/users/${user.id}/account`); let backupUsed = false;
    if (acc && acc.totp && acc.totp.enabled) {
      const c = String(b.totp || '').trim();
      if (!c) return err(401, 'need_2fa', { need2fa: true });
      if (!verifyTotp(acc.totp.secret, c)) {
        const i = verifyBackup(acc.totp.backup, c);
        if (i < 0) { await hit('login:' + email, 10, 15 * 6e4); return err(401, 'bad_2fa', { need2fa: true, code: true }); }
        /* резервный код одноразовый: вычёркиваем его здесь же, на сервере */
        acc.totp.backup = acc.totp.backup.filter((_, j) => j !== i); await S.set(`d/data/users/${user.id}/account`, acc); backupUsed = true;
      }
    }
    await clearHits('login:' + email);
    return json({ user: publicUser(user), backupUsed }, 200, { 'set-cookie': await createSession(user, !!b.remember, req) });
  }

  if (sub === 'logout' && req.method === 'POST') {
    const t = cookies(req)[SESSION_COOKIE]; if (t) { const h = sha256(t); forget(h); const s = await S.get('s/' + h); await S.del('s/' + h); if (s) await S.set('us/' + s.uid, ((await S.get('us/' + s.uid)) || []).filter(x => x !== h)); }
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
    const h = sha256(t); const r = await S.get('pr/' + h); if (!r || r.exp < now()) return err(400, 'bad_token');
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
    if (!(await checkPw(b.old || '', c.user))) return err(401, 'bad_credentials');
    if (!strongEnough(b.password)) return err(400, 'weak_password');
    Object.assign(c.user, await hashPw(b.password)); await S.set('u/' + c.user.id, c.user); await dropSessions(c.user.id, c.sessionHash); forget(c.sessionHash);
    return json({ ok: true });
  }
  if (sub === 'verify/resend' && req.method === 'POST') {
    if (c.user.verified) return json({ ok: true, verified: true });
    if (await hit('verify-resend:' + c.user.id, 3, 36e5)) return err(429, 'too_many');
    const r = await sendVerify(c.user, req, ctx); return r === 'sent' ? json({ ok: true }) : err(400, r === 'off' ? 'mail_off' : 'send_failed');
  }
  if (sub === 'sessions/end-others' && req.method === 'POST') { await dropSessions(c.user.id, c.sessionHash); return json({ ok: true }); }
  if (sub === 'account' && req.method === 'DELETE') {
    const id = c.user.id; const keys = await S.list(`d/data/users/${id}/`);
    await Promise.all(keys.map(k => S.del(k))); await dropSessions(id); await S.del('us/' + id);
    await S.del('e/' + sha256(c.user.email)); await S.del('u/' + id);
    for (const k of ['evu/', 'pru/']) { const h = await S.get(k + id); if (h) { await S.del((k === 'evu/' ? 'ev/' : 'pr/') + h); await S.del(k + id); } }
    return json({ ok: true }, 200, { 'set-cookie': sessionCookie('', 0) });
  }
  return err(400, 'not_found');
}
