// Нейроголос для видеоуроков: сервер — посредник к ElevenLabs. Ключ (ELEVENLABS_API_KEY) живёт только на сервере.
// Каждая фраза озвучивается один раз и кладётся в хранилище: следующий ученик получает готовый звук мгновенно и бесплатно.
// Голос выбирается в настройках сайта: ELEVENLABS_VOICE_ID (любой голос из библиотеки ElevenLabs), модель — ELEVENLABS_MODEL.
// Защита бюджета: лимит новых (ещё не озвученных) символов на ученика и на весь сайт в день.
import * as S from './store.mjs';
import { err, day, sha256, readJson } from './util.mjs';

const KEY = () => process.env.ELEVENLABS_API_KEY;
const VOICE = () => process.env.ELEVENLABS_VOICE_ID || '21m00Tcm4TlvDq8ikWAM';
const MODEL = () => process.env.ELEVENLABS_MODEL || 'eleven_multilingual_v2';
const API = () => process.env.AIA_TTS_URL || 'https://api.elevenlabs.io/v1/text-to-speech';
const PER_USER = () => +process.env.TTS_DAILY_CHARS || 30000;
const PER_SITE = () => +process.env.TTS_SITE_DAILY_CHARS || 400000;
export const ttsEnabled = () => !!KEY();

async function spend(key, n, limit) { const k = 'q/' + key + '/' + day(); const used = (await S.get(k)) || 0; if (used + n > limit) return false; await S.set(k, used + n); return true; }
const audio = buf => new Response(buf, { status: 200, headers: { 'content-type': 'audio/mpeg', 'cache-control': 'private, max-age=31536000, immutable' } });

export async function handleTts(req, user) {
  if (req.method !== 'POST') return err(405, 'method');
  if (!KEY()) return err(503, 'not_configured');
  const b = (await readJson(req, 8192)) || {};
  const text = String(b.text || '').replace(/\s+/g, ' ').trim(); const lang = b.lang === 'en' ? 'en' : 'ru';
  if (!text) return err(400, 'empty'); if (text.length > 1200) return err(400, 'too_long');
  const id = 'tts/' + sha256([VOICE(), MODEL(), lang, text].join('|'));
  const hit = await S.getBuf(id); if (hit) return audio(hit);
  if (!(await spend('tts-u/' + user.id, text.length, PER_USER()))) return err(429, 'user_limit');
  if (!(await spend('tts-site', text.length, PER_SITE()))) return err(429, 'site_limit');
  const up = await fetch(`${API()}/${encodeURIComponent(VOICE())}?output_format=mp3_44100_128`, {
    method: 'POST', headers: { 'xi-api-key': KEY(), 'content-type': 'application/json', accept: 'audio/mpeg' },
    body: JSON.stringify({ text, model_id: MODEL(), language_code: lang, voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.25, use_speaker_boost: true } }) });
  if (!up.ok) { let d = ''; try { d = (await up.text()).slice(0, 300); } catch {} console.error('TTS upstream', up.status, d); return err(502, 'upstream', { status: up.status }); }
  const buf = await up.arrayBuffer(); await S.setBuf(id, buf); return audio(buf);
}
