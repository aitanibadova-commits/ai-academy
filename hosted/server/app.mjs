// Маршрутизатор API: /api/auth/* (вход, письма), /api/db, /api/ai. Изменяющие запросы требуют заголовок X-AIA
// (страница его ставит сама, чужой сайт без разрешения браузера — нет): простая защита от подделки запросов.
// Отказы отдаются кодом 400 с причиной в поле error (forbidden, csrf, not_found…), а не 403/404: на 403/404 CDN Netlify
// и его локальный эмулятор пробуют «запасные» пути (path.html, path/index.html) и подменяют ответ.
import { err, json } from './util.mjs';
import * as S from './store.mjs';
import { handleAuth, currentUser } from './auth.mjs';
import { handleDb } from './db.mjs';
import { handleAi } from './ai.mjs';
import { handleTts, ttsEnabled } from './tts.mjs';
import { mailEnabled } from './mail.mjs';

export async function handle(req, ctx) {
  try {
    const url = new URL(req.url); const path = url.pathname.replace(/^\/api\/?/, '');
    if (req.method !== 'GET' && req.headers.get('x-aia') !== '1') return err(400, 'csrf');
    if (path.startsWith('auth/')) return await handleAuth(req, path.slice(5), ctx);
    // проверка после публикации: хранилище отвечает, ключ модели задан (сам ключ не раскрывается)
    if (path === 'status' && req.method === 'GET') { await S.get('status/ping'); return json({ ok: true, ai: !!process.env.ANTHROPIC_API_KEY, tts: ttsEnabled(), mail: mailEnabled() }); }
    const c = await currentUser(req); if (!c) return err(401, 'no_session');
    if (path === 'db') return await handleDb(req, c.user);
    if (path === 'ai') return await handleAi(req, c.user);
    if (path === 'tts') return await handleTts(req, c.user);
    if (path === 'health') return new Response('ok');
    return err(400, 'not_found');
  } catch (e) {
    if (e && e.status) return err(e.status, e.message);
    console.error('API error', e); return err(500, 'server');
  }
}
