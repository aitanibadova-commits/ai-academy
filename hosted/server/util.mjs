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
  const out = {}; (req.headers.get('cookie') || '').split(/;\s*/).forEach(p => { const i = p.indexOf('='); if (i > 0) out[p.slice(0, i)] = decodeURIComponent(p.slice(i + 1)); });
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
export const clientIp = req => (req.headers.get('x-nf-client-connection-ip') || req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'local';
export const normEmail = e => String(e || '').trim().toLowerCase();
export const validEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e) && e.length <= 200;

// путь документа: только безопасные символы, без «..», не длиннее 300
export const validPath = p => typeof p === 'string' && p.length > 0 && p.length <= 300 && /^[A-Za-z0-9_\-.:/@]+$/.test(p) && !p.split('/').some(s => s === '' || s === '.' || s === '..');

export async function readJson(req, limit) {
  const text = await req.text();
  if (text.length > limit) { const e = new Error('too_large'); e.status = 413; throw e; }
  if (!text) return undefined;
  try { return JSON.parse(text); } catch { const e = new Error('bad_json'); e.status = 400; throw e; }
}
