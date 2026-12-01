// Маршрутизатор API: /api/auth/* (вход, письма), /api/db, /api/ai. Изменяющие запросы требуют заголовок X-AIA
// (страница его ставит сама, чужой сайт без разрешения браузера — нет): простая защита от подделки запросов.
// Отказы отдаются кодом 400 с причиной в поле error (forbidden, csrf, not_found…), а не 403/404: на 403/404 CDN Netlify
// и его локальный эмулятор пробуют «запасные» пути (path.html, path/index.html) и подменяют ответ.
import { err, json, readJson } from './util.mjs';
import * as S from './store.mjs';
import { handleAuth, currentUser, publicUser } from './auth.mjs';
import { handleDb, readDoc, listDocs, parsePrefixes } from './db.mjs';
import { handleAi } from './ai.mjs';
import { handleTts, ttsEnabled } from './tts.mjs';
import { mailEnabled } from './mail.mjs';

const caps = () => ({ ai: !!process.env.ANTHROPIC_API_KEY, tts: ttsEnabled(), mail: mailEnabled() });
const BOOT_DOCS = /^[A-Za-z0-9_\-.:@]{1,60}$/;
/* GET /api/boot?docs=…&list=… — первый запуск; POST /api/boot {docs, list, known, kuid} — повторный: браузер присылает
   версии документов, которые у него уже есть (known), и получает только изменившиеся (см. listDocs) */
async function boot(req, url) {
  const c = await currentUser(req); if (!c) return json({ user: null, caps: caps() });
  let q = { docs: url.searchParams.get('docs'), list: url.searchParams.get('list') }, known = null;
  if (req.method === 'POST') { const b = (await readJson(req, 65536)) || {}; q = { docs: b.docs, list: b.list };
    if (b.kuid === c.user.id && b.known && typeof b.known === 'object') known = Object.fromEntries(Object.entries(b.known).slice(0, 2000).filter(([k, v]) => typeof k === 'string' && typeof v === 'string')); }
  const own = `data/users/${c.user.id}`; const names = parsePrefixes(q.docs).filter(n => BOOT_DOCS.test(n)).slice(0, 8);
  const lists = parsePrefixes(q.list).filter(n => BOOT_DOCS.test(n)).slice(0, 10);
  const [docs, list] = await Promise.all([
    Promise.all(names.map(async n => [n, await readDoc(own + '/' + n)])).then(Object.fromEntries),
    lists.length ? listDocs(own, lists, 500, '', known) : null]);
  return json({ user: publicUser(c.user), caps: caps(), docs, list, listPrefixes: lists });
}

export async function handle(req, ctx) {
  try {
    const url = new URL(req.url); const path = url.pathname.replace(/^\/api\/?/, '');
    if (req.method !== 'GET' && req.headers.get('x-aia') !== '1') return err(400, 'csrf');
    if (path.startsWith('auth/')) return await handleAuth(req, path.slice(5), ctx);
    // проверка после публикации: хранилище отвечает, ключ модели задан (сам ключ не раскрывается)
    if (path === 'status' && req.method === 'GET') { await S.get('status/ping'); return json({ ok: true, ...caps() }); }
    // запуск приложения одним запросом: кто вошёл + что включено на сервере + нужные документы своего раздела и список
    // документов по префиксам (вместо отдельных /auth/me, /status, нескольких чтений документов и списков)
    if (path === 'boot' && (req.method === 'GET' || req.method === 'POST')) return await boot(req, url);
    const c = await currentUser(req); if (!c) return err(401, 'no_session');
    if (path === 'db' || path.startsWith('db/')) return await handleDb(req, c.user, path.slice(3), c);
    if (path === 'ai') return await handleAi(req, c.user);
    if (path === 'tts') return await handleTts(req, c.user);
    if (path === 'health') return new Response('ok');
    return err(400, 'not_found');
  } catch (e) {
    if (e && e.status) return err(e.status, e.message);
    console.error('API error', e); return err(500, 'server');
  }
}
