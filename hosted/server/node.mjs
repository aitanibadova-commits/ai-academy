// AI Academy — свой сервер на Node.js: сайт + API + база SQLite в одном процессе (или в нескольких — по числу ядер).
// Ни одного стороннего пакета для работы не нужно: HTTP, сжатие, SQLite (node:sqlite) и scrypt — встроены в Node.js 22+.
// Код API тот же, что на Netlify и Cloudflare (app.mjs); отличается только хранилище и раздача статики.
//
//   node server/node.mjs                       → http://localhost:8080
//   PORT=80 DATA_DIR=/data WORKERS=4 node server/node.mjs
//
// Переменные:
//   PORT          порт (8080)
//   SITE_DIR      папка сайта (../site — её собирает tools/build.py)
//   DATA_DIR      где лежит база ai-academy.db (../.node-data)
//   WORKERS       сколько процессов: по умолчанию по числу ядер; 1 — без кластера
//   TRUST_PROXY   1 — сервер стоит за обратным прокси (nginx, Caddy, Cloudflare Tunnel): адрес ученика берётся из
//                 X-Forwarded-For. Без прокси НЕ включайте: иначе любой подставит чужой адрес и обойдёт лимиты попыток.
//   SITE_URL      адрес сайта для ссылок в письмах (https://academy.example.com)
//   остальные (ANTHROPIC_API_KEY, ADMIN_EMAILS, SMTP_*, …) — как на Netlify, см. README.
//
// Что делает сервер, чтобы выдерживать много учеников на одной машине:
//   • кластер: по процессу на ядро, общая база SQLite в режиме WAL (читатели не ждут писателя);
//   • статика из памяти: файл читается с диска один раз, сжатый brotli/gzip вариант считается один раз и кэшируется;
//   • файлы с отпечатком (?h=…) — «вечный» кэш браузера (immutable), повторный визит не скачивает код вообще;
//     остальные — ETag/304: браузер переспрашивает, ответ без тела;
//   • звук отдаётся кусками (Range) — перемотка не качает весь файл;
//   • тяжёлый scrypt при входе идёт в пуле потоков libuv и не блокирует остальные запросы процесса.
// node:sqlite в Node 22 помечен как экспериментальный и печатает предупреждение в каждом процессе — прячем только его
process.removeAllListeners('warning'); process.on('warning', w => { if (w.name !== 'ExperimentalWarning') console.warn(w); });
import cluster from 'node:cluster';
import http from 'node:http';
import os from 'node:os';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = +process.env.PORT || 8080;
const SITE = path.resolve(process.env.SITE_DIR || path.join(ROOT, 'site'));
const DATA = path.resolve(process.env.DATA_DIR || path.join(ROOT, '.node-data'));
const N = Math.max(1, +process.env.WORKERS || (os.availableParallelism ? os.availableParallelism() : os.cpus().length));
const TRUST_PROXY = process.env.TRUST_PROXY === '1';

/* только для автотестов (как в dev.mjs): учебная заглушка модели вместо настоящего API. В работе не включать. */
if (cluster.isPrimary && process.env.DEV_FAKE_AI === '1') {
  const { startFakeAi } = await import('./fake-ai.mjs');
  process.env.ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY || 'dev-key';
  process.env.AIA_ANTHROPIC_URL = await startFakeAi(0, process.env.ANTHROPIC_API_KEY);
  process.env.ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY || 'dev-tts';
  process.env.AIA_TTS_URL = process.env.AIA_ANTHROPIC_URL.replace('/v1/messages', '/tts');
  process.env.AZURE_SPEECH_KEY = process.env.AZURE_SPEECH_KEY || 'dev-az'; process.env.AZURE_SPEECH_REGION = process.env.AZURE_SPEECH_REGION || 'dev';
  process.env.AIA_AZURE_URL = process.env.AIA_ANTHROPIC_URL.replace('/v1/messages', '/azure');
}

if (cluster.isPrimary && N > 1) {
  fs.mkdirSync(DATA, { recursive: true });
  // база создаётся одним процессом до старта остальных — чтобы они не спорили за первую запись схемы
  const { sqliteStore } = await import('./store-sql.mjs'); await sqliteStore(path.join(DATA, 'ai-academy.db'));
  for (let i = 0; i < N; i++) cluster.fork();
  /* шина сеансов: процесс, закрывший сеанс (выход, сброс пароля), сообщает остальным — их кэши сбрасываются сразу */
  cluster.on('message', (from, m) => { if (m && m.aiaSession) for (const id in cluster.workers) { const w = cluster.workers[id]; if (w !== from) w.send(m); } });
  cluster.on('exit', (w, code, sig) => { if (!w.exitedAfterDisconnect) { console.error(`процесс ${w.process.pid} завершился (${sig || code}) — перезапуск`); cluster.fork(); } });
  console.log(`AI Academy: http://localhost:${PORT}  (процессов: ${N}, база: ${path.join(DATA, 'ai-academy.db')})`);
} else {
  fs.mkdirSync(DATA, { recursive: true });
  const { sqliteStore } = await import('./store-sql.mjs');
  const { useStore } = await import('./store.mjs');
  useStore(await sqliteStore(path.join(DATA, 'ai-academy.db')));
  const { handle } = await import('./app.mjs');
  if (cluster.isWorker) { const A = await import('./auth.mjs'); A.setSessionBus(m => process.send({ aiaSession: m })); process.on('message', m => { if (m && m.aiaSession) A.onBusMessage(m.aiaSession); }); }
  const { securityHeaders } = await import('./headers.mjs');
  const SEC = securityHeaders(SITE);

  const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json',
    '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon',
    '.mp3': 'audio/mpeg', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.vtt': 'text/vtt' };
  const COMPRESS = /^(text\/|application\/(json|manifest)|image\/svg)/;
  const MAX_MEM = 256 * 1024 * 1024; let memUsed = 0;
  const cache = new Map();   // путь → {mtime, size, etag, type, raw?, br?, gz?}

  async function fileEntry(file) {
    const st = await fs.promises.stat(file); if (!st.isFile()) return null;
    let c = cache.get(file); if (c && c.mtime === st.mtimeMs && c.size === st.size) return c;
    const type = TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream';
    c = { mtime: st.mtimeMs, size: st.size, type, etag: `"${st.size.toString(36)}-${Math.floor(st.mtimeMs).toString(36)}"` };
    // в память — только код и разметка (небольшие, запрашиваются постоянно); звук читается кусками с диска
    if (COMPRESS.test(type) && st.size < 8 * 1024 * 1024 && memUsed < MAX_MEM) {
      c.raw = await fs.promises.readFile(file);
      if (st.size > 1024) { c.br = zlib.brotliCompressSync(c.raw, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 6, [zlib.constants.BROTLI_PARAM_SIZE_HINT]: st.size } });
        c.gz = zlib.gzipSync(c.raw, { level: 7 }); }
      memUsed += c.raw.length + (c.br ? c.br.length : 0) + (c.gz ? c.gz.length : 0);
    }
    cache.set(file, c); return c;
  }

  async function serveStatic(req, res, url) {
    let p; try { p = decodeURIComponent(url.pathname); } catch { res.writeHead(400, SEC); return res.end(); }
    p = path.normalize(p).replace(/^([/\\])+/, ''); if (!p || p.endsWith('/') || p.endsWith(path.sep)) p += 'index.html';
    const file = path.join(SITE, p); if (!file.startsWith(SITE + path.sep)) { res.writeHead(400, SEC); return res.end(); }
    let c; try { c = await fileEntry(file); } catch { c = null; }
    if (!c) { res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8', ...SEC }); return res.end('not found'); }
    const h = { 'content-type': c.type, etag: c.etag, vary: 'accept-encoding', 'accept-ranges': 'bytes', ...SEC };
    // адрес с отпечатком содержимого не меняется никогда — кэш навсегда; остальное — переспросить (304)
    h['cache-control'] = url.searchParams.has('h') ? 'public, max-age=31536000, immutable' : p.startsWith('media' + path.sep) || p.startsWith('media/') ? 'public, max-age=86400' : 'public, max-age=0, must-revalidate';
    if (req.headers['if-none-match'] === c.etag) { res.writeHead(304, h); return res.end(); }
    const range = /bytes=(\d*)-(\d*)/.exec(req.headers.range || '');
    if (range && !c.raw) {
      const a = range[1] ? +range[1] : Math.max(0, c.size - +range[2]), b = range[1] && range[2] ? Math.min(+range[2], c.size - 1) : c.size - 1;
      if (a > b || a >= c.size) { res.writeHead(416, { 'content-range': `bytes */${c.size}` }); return res.end(); }
      res.writeHead(206, { ...h, 'content-range': `bytes ${a}-${b}/${c.size}`, 'content-length': b - a + 1 });
      if (req.method === 'HEAD') return res.end();
      return fs.createReadStream(file, { start: a, end: b }).on('error', () => res.destroy()).pipe(res);
    }
    if (c.raw) {
      const ae = String(req.headers['accept-encoding'] || ''); let body = c.raw;
      if (c.br && /\bbr\b/.test(ae)) { body = c.br; h['content-encoding'] = 'br'; } else if (c.gz && /\bgzip\b/.test(ae)) { body = c.gz; h['content-encoding'] = 'gzip'; }
      h['content-length'] = body.length; res.writeHead(200, h); return res.end(req.method === 'HEAD' ? undefined : body);
    }
    h['content-length'] = c.size; res.writeHead(200, h);
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(file).on('error', () => res.destroy()).pipe(res);
  }

  const MAX_BODY = 6 * 1024 * 1024;
  async function serveApi(req, res, url) {
    const chunks = []; let size = 0;
    // превышение лимита — отвечаем 413 и закрываем соединение (connection: close): недочитанное тело запроса иначе
    // осталось бы в буфере keep-alive и рассинхронизировало бы следующий запрос на том же соединении.
    for await (const ch of req) { size += ch.length; if (size > MAX_BODY) { res.writeHead(413, { 'content-type': 'application/json', connection: 'close', ...SEC }); return res.end('{"error":"too_large"}'); } chunks.push(ch); }
    const headers = new Headers();
    // присланный клиентом адрес не пропускаем внутрь: x-nf-client-connection-ip ставим сами (ниже), а x-forwarded-for
    // берём только за доверенным прокси (TRUST_PROXY) — иначе им можно было бы подменить адрес и обойти лимиты.
    for (const [k, v] of Object.entries(req.headers)) if (k !== 'x-nf-client-connection-ip' && !(k === 'x-forwarded-for' && !TRUST_PROXY)) headers.set(k, Array.isArray(v) ? v.join(', ') : v);
    // адрес ученика — для лимитов попыток входа. Заголовок от клиента не принимаем: ставим сами.
    const ip = TRUST_PROXY ? String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress : req.socket.remoteAddress;
    headers.set('x-nf-client-connection-ip', String(ip || 'local').replace(/^::ffff:/, ''));
    const ctl = new AbortController(); res.on('close', () => { if (!res.writableEnded) ctl.abort(); });
    const r = await handle(new Request(url, { method: req.method, headers, body: ['GET', 'HEAD'].includes(req.method) ? undefined : Buffer.concat(chunks), signal: ctl.signal }),
      { site: { url: process.env.SITE_URL || '' } });
    const h = { 'cross-origin-resource-policy': 'same-origin', ...SEC }; r.headers.forEach((v, k) => { h[k] = v; }); if (!h['cache-control']) h['cache-control'] = 'no-store';
    const setCookies = r.headers.getSetCookie ? r.headers.getSetCookie() : []; if (setCookies.length) h['set-cookie'] = setCookies;
    // поток (ответ модели по кусочкам, звук) — отдаём сразу, как приходит, без накопления
    if (r.body && !/json/.test(h['content-type'] || '')) {
      delete h['content-length']; res.writeHead(r.status, h); res.flushHeaders();
      const rd = r.body.getReader(); try { for (;;) { const { done, value } = await rd.read(); if (done) break; res.write(value); } } catch { /* клиент закрыл соединение */ }
      return res.end();
    }
    const buf = Buffer.from(await r.arrayBuffer());
    // ответы API — JSON, часто заметного размера (запуск приложения со списком документов): сжимаем
    if (buf.length > 1400 && /\bgzip\b/.test(String(req.headers['accept-encoding'] || '')) && /json/.test(h['content-type'] || '')) {
      const z = zlib.gzipSync(buf, { level: 5 }); h['content-encoding'] = 'gzip'; h.vary = 'accept-encoding'; h['content-length'] = z.length; res.writeHead(r.status, h); return res.end(z);
    }
    h['content-length'] = buf.length; res.writeHead(r.status, h); res.end(buf);
  }

  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
      if (url.pathname === '/healthz') { res.writeHead(200, { 'content-type': 'text/plain' }); return res.end('ok'); }
      if (url.pathname.startsWith('/api/')) return await serveApi(req, res, url);
      if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
      return await serveStatic(req, res, url);
    } catch (e) { console.error('ошибка запроса', e); if (!res.headersSent) res.writeHead(500, { 'content-type': 'application/json' }); res.end('{"error":"server"}'); }
  });
  server.keepAliveTimeout = 65000; server.headersTimeout = 66000; server.requestTimeout = 120000;
  server.listen(PORT, () => { if (N === 1) console.log(`AI Academy: http://localhost:${PORT}  (база: ${path.join(DATA, 'ai-academy.db')})`); });
  const stop = () => server.close(() => process.exit(0)); process.on('SIGTERM', stop); process.on('SIGINT', stop);
}
