// Двухфакторная защита на сервере — тот же алгоритм, что в приложении (RFC 6238: HMAC-SHA1, 6 цифр, 30 с, ±1 шаг).
// Секрет и хэши резервных кодов приложение хранит в документе аккаунта data/users/<id>/account.
import crypto from 'node:crypto';
const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
function base32(s) { let bits = ''; for (const c of String(s).toUpperCase().replace(/=+$/, '')) { const v = A.indexOf(c); if (v < 0) continue; bits += v.toString(2).padStart(5, '0'); }
  const out = []; for (let i = 0; i + 8 <= bits.length; i += 8) out.push(parseInt(bits.slice(i, i + 8), 2)); return Buffer.from(out); }
function code(secret, counter) { const b = Buffer.alloc(8); b.writeBigUInt64BE(BigInt(counter)); const h = crypto.createHmac('sha1', base32(secret)).update(b).digest();
  const o = h[h.length - 1] & 15; const n = ((h[o] & 127) << 24 | h[o + 1] << 16 | h[o + 2] << 8 | h[o + 3]) % 1e6; return String(n).padStart(6, '0'); }
export function verifyTotp(secret, input) { const c = String(input || '').replace(/\s/g, ''); if (!/^\d{6}$/.test(c)) return false; const t = Math.floor(Date.now() / 30000);
  return [-1, 0, 1].some(d => crypto.timingSafeEqual(Buffer.from(code(secret, t + d)), Buffer.from(c))); }
/* номер 30-секундного шага, которому соответствует код (±1 шаг), или null — для защиты от повторного использования кода */
export function totpStep(secret, input) { const c = String(input || '').replace(/\s/g, ''); if (!/^\d{6}$/.test(c)) return null; const t = Math.floor(Date.now() / 30000);
  for (const d of [-1, 0, 1]) if (crypto.timingSafeEqual(Buffer.from(code(secret, t + d)), Buffer.from(c))) return t + d; return null; }
export function verifyBackup(list, input) { const h = crypto.createHash('sha256').update(String(input || '').toUpperCase().replace(/[-\s]/g, '')).digest('hex'); return (list || []).indexOf(h); } // номер кода в списке или -1
