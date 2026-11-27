// Локальный запуск сайта вместе с сервером — для проверки перед публикацией (npm run dev).
// Хранилище — локальный эмулятор Netlify Blobs (папка .dev-data), страница — папка site/, API — тот же код, что на Netlify.
// Без ключа ANTHROPIC_API_KEY модель отвечает честно «не подключена»; DEV_FAKE_AI=1 — учебная заглушка ответов (для автотестов).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BlobsServer } from '@netlify/blobs/server';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'site');
const PORT = +process.env.PORT || 8888;
const DATA = process.env.DEV_DATA || path.join(ROOT, '.dev-data');

const blobs = new BlobsServer({ directory: DATA, token: 'dev' });
/* Локальный эмулятор Blobs не отдаёт ETag при чтении (настоящий Netlify Blobs отдаёт — getWithMetadata().etag).
   Без этого условные записи (защита от затирания с другого устройства) локально не проверить, поэтому дописываем
   заголовок тем же способом, каким эмулятор считает ETag при записи. Только для локального сервера. */
{ const orig = BlobsServer.prototype.get;
  BlobsServer.prototype.get = async function (req) {
    const r = await orig.call(this, req);
    try { const api = this.parseAPIRequest(req); const u = api?.url ?? new URL(req.url ?? '', this.address); const { dataPath, key } = this.getLocalPaths(u);
      if (key && dataPath && r.status === 200 && !r.headers.get('etag') && !api?.useSignedURL) { const e = await BlobsServer.generateETag(dataPath); if (e) r.headers.set('etag', e); } } catch { /* без ETag — как было */ }
    return r;
  }; }
/* Список в эмуляторе Blobs обходит каталоги и делает stat КАЖДОЙ записи, даже не подходящей под префикс: на уровне
   d/data/users/ это все пользователи сразу, и цена одного списка растёт с числом учеников. Настоящий Netlify Blobs
   отдаёт список по префиксу на своей стороне. Чтобы нагрузочный тест мерил наш код, а не эмулятор, здесь неподходящие
   записи отбрасываются до stat (результат тот же). Только для локального сервера. */
{ const { join, relative, sep } = path;
  BlobsServer.walk = async function walk(o) {
    const { directories, path: dir, prefix, result, rootPath } = o;
    for (const entry of await fs.promises.readdir(dir)) {
      const entryPath = join(dir, entry); let key = relative(rootPath, entryPath); if (sep !== '/') key = key.split(sep).join('/');
      if (!prefix.startsWith(key.slice(0, prefix.length))) continue;
      const stat = await fs.promises.stat(entryPath);
      if (!stat.isDirectory()) { result.blobs?.push({ etag: await BlobsServer.generateETag(entryPath), key, last_modified: stat.mtime.toISOString(), size: stat.size }); continue; }
      if (directories && key.startsWith(prefix)) { result.directories?.push(key); continue; }
      await walk.call(this, { directories, path: entryPath, prefix, result, rootPath });
    }
  }; }
const { port: bport } = await blobs.start();
process.env.NETLIFY_BLOBS_CONTEXT = Buffer.from(JSON.stringify({ edgeURL: `http://127.0.0.1:${bport}`, uncachedEdgeURL: `http://127.0.0.1:${bport}`, siteID: 'local', token: 'dev' })).toString('base64');

if (process.env.DEV_FAKE_AI === '1') {
  const { startFakeAi } = await import('./fake-ai.mjs');
  process.env.ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY || 'dev-key';
  process.env.AIA_ANTHROPIC_URL = await startFakeAi(0, process.env.ANTHROPIC_API_KEY);
  process.env.ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY || 'dev-tts';
  process.env.AIA_TTS_URL = process.env.AIA_ANTHROPIC_URL.replace('/v1/messages', '/tts');
  process.env.AZURE_SPEECH_KEY = process.env.AZURE_SPEECH_KEY || 'dev-az'; process.env.AZURE_SPEECH_REGION = process.env.AZURE_SPEECH_REGION || 'dev';
  process.env.AIA_AZURE_URL = process.env.AIA_ANTHROPIC_URL.replace('/v1/messages', '/azure');
}

const { handle } = await import('./app.mjs');
const TYPES = { '.mp3': 'audio/mpeg', '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon' };

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  /* только локально (этот файл на Netlify не публикуется): письма, «отправленные» в режиме MAIL_SINK=1, — для автотестов */
  if (url.pathname === '/dev/outbox' && process.env.MAIL_SINK === '1') { const S = await import('./store.mjs'); const m = await S.get('outbox/' + (url.searchParams.get('to') || '').toLowerCase());
    res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify(m || null)); return; }
  if (url.pathname.startsWith('/api/')) {
    const chunks = []; for await (const c of req) chunks.push(c);
    const ctl = new AbortController(); res.on('close', () => { if (!res.writableEnded) ctl.abort(); });
    const headers = new Headers(); for (const [k, v] of Object.entries(req.headers)) headers.set(k, Array.isArray(v) ? v.join(', ') : v);
    const r = await handle(new Request(url, { method: req.method, headers, body: ['GET', 'HEAD'].includes(req.method) ? undefined : Buffer.concat(chunks), signal: ctl.signal }));
    const h = {}; r.headers.forEach((v, k) => { h[k] = v; }); res.writeHead(r.status, h);
    if (r.body) { const rd = r.body.getReader(); try { for (;;) { const { done, value } = await rd.read(); if (done) break; res.write(value); } } catch { /* клиент закрыл соединение */ } }
    res.end(); return;
  }
  let p = path.normalize(decodeURIComponent(url.pathname)).replace(/^([/\\])+/, ''); if (!p || p.endsWith('/')) p += 'index.html';
  const file = path.join(SITE, p); if (!file.startsWith(SITE)) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (e, data) => { if (e) { res.writeHead(404); res.end('not found'); return; }
    const type = TYPES[path.extname(file)] || 'application/octet-stream', m = /bytes=(\d*)-(\d*)/.exec(req.headers.range || '');
    if (m) { // перемотка звука озвучки: отдаём кусок файла, как Netlify
      const a = m[1] ? +m[1] : data.length - +m[2], b = m[1] && m[2] ? Math.min(+m[2], data.length - 1) : data.length - 1;
      res.writeHead(206, { 'content-type': type, 'accept-ranges': 'bytes', 'content-range': `bytes ${a}-${b}/${data.length}`, 'content-length': b - a + 1 }); res.end(data.subarray(a, b + 1)); return; }
    res.writeHead(200, { 'content-type': type, 'accept-ranges': 'bytes', 'cache-control': 'no-cache' }); res.end(data); });
}).listen(PORT, () => console.log(`AI Academy: http://localhost:${PORT}`));
