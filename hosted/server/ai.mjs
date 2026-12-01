// Ответы модели: сервер — посредник между страницей и API модели. Ключ API живёт только в переменных окружения
// сервера (ANTHROPIC_API_KEY) и в браузер не попадает. Ответ передаётся по мере генерации (потоком).
// Защита бюджета: только для вошедших, лимит запросов на человека в день и общий лимит сайта в день.
import * as S from './store.mjs';
import { err, day, readJson, update } from './util.mjs';

const MODEL = () => process.env.AIA_MODEL || 'claude-sonnet-5';
const API = () => process.env.AIA_ANTHROPIC_URL || 'https://api.anthropic.com/v1/messages';
const PER_USER = () => +process.env.AI_DAILY_LIMIT || 150;
const PER_SITE = () => +process.env.AI_SITE_DAILY_LIMIT || 3000;

/* дневной счётчик — атомарно: параллельные запросы не проскочат лимит (каждый вопрос к модели стоит денег) */
async function bump(key, limit) { let ok = false; await update(S, 'q/' + key + '/' + day(), n => { n = n || 0; ok = n < limit; return ok ? n + 1 : n; }); return ok; }

// приводим историю к требованиям API: начинается с пользователя, роли чередуются (одинаковые подряд — склеиваем)
function normalize(turns) {
  const out = [];
  for (const t of turns || []) {
    const role = t.role === 'assistant' ? 'assistant' : 'user'; const content = typeof t.content === 'string' ? t.content : JSON.stringify(t.content ?? '');
    if (!content) continue;
    if (out.length && out[out.length - 1].role === role) out[out.length - 1].content += '\n\n' + content; else out.push({ role, content });
  }
  while (out.length && out[0].role !== 'user') out.shift();
  return out;
}

export async function handleAi(req, user) {
  if (req.method !== 'POST') return err(405, 'method');
  const key = process.env.ANTHROPIC_API_KEY; if (!key) return err(503, 'not_configured');
  const b = (await readJson(req, 96 * 1024)) || {}; const messages = normalize(b.turns);
  if (!messages.length) return err(400, 'empty');
  if (!(await bump('u/' + user.id, PER_USER()))) return err(429, 'user_limit');
  if (!(await bump('site', PER_SITE()))) return err(429, 'site_limit');
  const up = await fetch(API(), { method: 'POST', headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model: MODEL(), max_tokens: 2048, stream: true, messages }), signal: req.signal });
  if (!up.ok || !up.body) { let detail = ''; try { detail = (await up.text()).slice(0, 300); } catch {} console.error('AI upstream', up.status, detail); return err(502, 'upstream', { status: up.status }); }
  // события SSE от API → чистый текст по кусочкам
  const reader = up.body.getReader(); const dec = new TextDecoder(); const enc = new TextEncoder(); let buf = '';
  const stream = new ReadableStream({
    async pull(ctrl) {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) { ctrl.close(); return; }
        buf += dec.decode(value, { stream: true }); let i, sent = false;
        while ((i = buf.indexOf('\n')) >= 0) {
          const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
          if (!line.startsWith('data:')) continue;
          try { const ev = JSON.parse(line.slice(5)); if (ev.type === 'content_block_delta' && ev.delta && ev.delta.type === 'text_delta' && ev.delta.text) { ctrl.enqueue(enc.encode(ev.delta.text)); sent = true; } } catch {}
        }
        if (sent) return;
      }
    },
    cancel() { reader.cancel().catch(() => {}); }
  });
  return new Response(stream, { status: 200, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'x-accel-buffering': 'no' } });
}
