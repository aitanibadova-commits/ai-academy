// Заголовки безопасности для своего сервера (node.mjs) и Cloudflare (_headers) — те же, что в netlify.toml.
// Политику CSP пишет сборка (tools/build.py → server/csp.json), чтобы она совпадала с той, что встроена в страницу.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function csp() {
  try { return JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'csp.json'), 'utf8')).csp; }
  catch { return "default-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'"; }
}
export function securityHeaders() {
  return {
    'content-security-policy': csp(),
    'strict-transport-security': 'max-age=63072000; includeSubDomains',
    'x-content-type-options': 'nosniff',
    'x-frame-options': 'DENY',
    'referrer-policy': 'strict-origin-when-cross-origin',
    'permissions-policy': 'camera=(), geolocation=(), microphone=(self)',
    'cross-origin-opener-policy': 'same-origin',
  };
}
