// AI Academy на Cloudflare: статика сайта — Workers Static Assets (раздаётся без запуска кода и не тратит лимит запросов
// Workers), API — этот Worker, данные — база D1 (SQLite). Код API тот же, что на Netlify и на своём сервере (server/app.mjs).
// Запуск локально: npx wrangler dev   ·   публикация: см. README.md в этой папке.
import { useStore } from '../server/store.mjs';
import { d1Store, SCHEMA } from '../server/store-sql.mjs';
import { handle } from '../server/app.mjs';

let ready = null;
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);   // сюда попадает только то, что не нашлось среди файлов
    if (!env.DB) return new Response(JSON.stringify({ error: 'no_db' }), { status: 500, headers: { 'content-type': 'application/json' } });
    // схема создаётся при первом запросе экземпляра (CREATE TABLE IF NOT EXISTS — одна дешёвая операция)
    if (!ready) { useStore(d1Store(env.DB)); ready = env.DB.batch(SCHEMA.map(s => env.DB.prepare(s))).catch(e => { ready = null; throw e; }); }
    await ready;
    // переменные и секреты Worker'а — в process.env, как на Netlify (их читает код API)
    for (const [k, v] of Object.entries(env)) if (typeof v === 'string' && process.env[k] !== v) process.env[k] = v;
    // адрес ученика для лимитов попыток — только из заголовка, который ставит сам Cloudflare; присланный клиентом отбрасываем
    // (AIA_TEST_TRUST_IP=1 — только для локального нагрузочного теста в wrangler dev: каждый виртуальный ученик со своим адресом)
    const ip = env.AIA_TEST_TRUST_IP === '1' && req.headers.get('x-forwarded-for') || req.headers.get('cf-connecting-ip') || 'unknown';
    const h = new Headers(req.headers); h.delete('x-forwarded-for'); h.set('x-nf-client-connection-ip', ip.split(',')[0].trim());
    const r = await handle(new Request(req, { headers: h }), { site: { url: env.SITE_URL || url.origin } });
    const out = new Response(r.body, r); out.headers.set('cross-origin-resource-policy', 'same-origin'); if (!out.headers.has('cache-control')) out.headers.set('cache-control', 'no-store');
    // поток (ответ модели по кусочкам): без сжатия — иначе сжатие копит текст и ученик видит ответ целиком в конце
    if (!/json/.test(out.headers.get('content-type') || '')) { out.headers.set('content-encoding', 'identity'); out.headers.set('cache-control', 'no-store, no-transform'); }
    return out;
  },
};
