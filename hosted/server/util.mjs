// Общие помощники сервера: ответы, cookies, хэши, проверка путей.
import crypto from 'node:crypto';

export const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers } });
export const err = (status, error, extra = {}) => json({ error, ...extra }, status);
export const sha256 = s => crypto.createHash('sha256').update(String(s)).digest('hex');
export const token = (n = 32) => crypto.randomBytes(n).toString('base64url');
export const now = () => Date.now();
export const day = () => new Date().toISOString().slice(0, 10);

export function cookies(req) {
  const out = {}; (req.headers.get('cookie') || '').split(/;\s*/).forEach(p => { const i = p.indexOf('='); if (i > 0) { let v = p.slice(i + 1); try { v = decodeURIComponent(v); } catch { /* испорченная cookie — берём как есть, а не падаем */ } out[p.slice(0, i)] = v; } });
  return out;
}
// Имя cookie с приставкой __Host-: браузер примет её только по HTTPS, только от этого же домена и только на весь сайт —
// поддомен или подменённая страница не сможет её подложить или перезаписать.
export const SESSION_COOKIE = '__Host-aia_s';
export function sessionCookie(value, maxAgeSec) {
  // HttpOnly — недоступна скриптам страницы; SameSite=Lax — не уходит с запросами с чужих сайтов
  const parts = [`${SESSION_COOKIE}=${value}`, 'Path=/', 'HttpOnly', 'Secure', 'SameSite=Lax'];
  if (maxAgeSec === 0) parts.push('Max-Age=0'); else if (maxAgeSec) parts.push(`Max-Age=${maxAgeSec}`);
  return parts.join('; ');
}
// Адрес ученика — только из заголовка, который ставит сам хостинг (node.mjs и worker.mjs задают его по сокету/cf-connecting-ip,
// Netlify — на своём крае). Присланный клиентом x-forwarded-for НЕ берём даже как запасной: иначе на неверно настроенном
// хостинге по нему можно было бы менять себе «адрес» в каждом запросе и обходить лимиты попыток входа и квоты.
export const clientIp = req => String(req.headers.get('x-nf-client-connection-ip') || '').split(',')[0].trim() || 'local';
export const normEmail = e => String(e || '').trim().toLowerCase();
/* Адрес — только из безопасных символов: без ; , < > " ( ) : [ ] \ и пробелов. Такие символы допускает стандарт, но разборщики
   адресов (в том числе nodemailer ≤ 10.1.3, GHSA-8c8m-p3m8-cjg8 и др.) на них ошибаются и могут отправить письмо не туда. */
export const validEmail = e => typeof e === 'string' && e.length <= 200 &&
  /^[\p{L}\p{N}.!#$%&'*+/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{N}-]*[\p{L}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{N}-]*[\p{L}\p{N}])?)*\.(?:\p{L}{2,}|xn--[a-z0-9-]+)$/iu.test(e);

// путь документа: только безопасные символы, без «..», не длиннее 300
export const validPath = p => typeof p === 'string' && p.length > 0 && p.length <= 300 && /^[A-Za-z0-9_\-.:/@]+$/.test(p) && !p.split('/').some(s => s === '' || s === '.' || s === '..');

export async function readJson(req, limit) {
  const text = await req.text();
  if (text.length > limit) { const e = new Error('too_large'); e.status = 413; throw e; }
  if (!text) return undefined;
  try { return JSON.parse(text); } catch { const e = new Error('bad_json'); e.status = 400; throw e; }
}

/* Атомарный счётчик в хранилище: прочитать с версией → записать, только если версия не изменилась (иначе повторить).
   Без этого параллельные запросы читали одно и то же значение, и лимит попыток можно было превысить в разы,
   просто отправив много запросов одновременно. fn(старое значение или null) → новое значение. */
export async function update(S, key, fn, tries = 8) {
  for (let i = 0; i < tries; i++) {
    const cur = await S.getMeta(key); const next = fn(cur ? cur.data : null);
    const r = await S.setCond(key, next, cur ? { ifMatch: cur.etag } : { ifNew: true });
    if (r.modified) return next;
    await new Promise(res => setTimeout(res, 5 + Math.random() * 20 * (i + 1)));
  }
  const e = new Error('busy'); e.status = 503; throw e;
}
