// Вход на своём хостинге: регистрация, вход (с двухфакторной защитой), выход, сброс пароля по ключу восстановления,
// смена пароля, завершение других сеансов, удаление аккаунта.
// Пароль на сервере хранится только как хэш scrypt; сеанс — случайный токен в HttpOnly-cookie (сервер хранит его хэш).
import crypto from 'node:crypto';
import * as S from './store.mjs';
import { json, err, sha256, token, now, cookies, sessionCookie, SESSION_COOKIE, clientIp, normEmail, validEmail, readJson } from './util.mjs';
import { verifyTotp, verifyBackup } from './totp.mjs';

const SESSION_DAYS = 30;
const scrypt = (pw, salt) => new Promise((res, rej) => crypto.scrypt(String(pw), Buffer.from(salt, 'base64'), 64, { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }, (e, k) => e ? rej(e) : res(k)));
async function hashPw(pw) { const salt = crypto.randomBytes(16).toString('base64'); return { salt, hash: (await scrypt(pw, salt)).toString('base64') }; }
async function checkPw(pw, u) { const k = await scrypt(pw, u.salt); const h = Buffer.from(u.hash, 'base64'); return h.length === k.length && crypto.timingSafeEqual(h, k); }
const publicUser = u => ({ id: u.id, name: u.name || '', email: u.email, avatarUrl: '', color: '#7a6cf0' });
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

export async function handleAuth(req, sub) {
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
    return json({ user: publicUser(user) }, 200, { 'set-cookie': await createSession(user, !!b.remember, req) });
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
  if (sub === 'sessions/end-others' && req.method === 'POST') { await dropSessions(c.user.id, c.sessionHash); return json({ ok: true }); }
  if (sub === 'account' && req.method === 'DELETE') {
    const id = c.user.id; const keys = await S.list(`d/data/users/${id}/`);
    await Promise.all(keys.map(k => S.del(k))); await dropSessions(id); await S.del('us/' + id);
    await S.del('e/' + sha256(c.user.email)); await S.del('u/' + id);
    return json({ ok: true }, 200, { 'set-cookie': sessionCookie('', 0) });
  }
  return err(400, 'not_found');
}
