// Нейроголос для видеоуроков: сервер — посредник к сервису синтеза речи. Ключи живут только на сервере.
// Поддерживаются два сервиса (подключается тот, чей ключ задан; если заданы оба — Azure):
//   • Microsoft Azure Speech — AZURE_SPEECH_KEY + AZURE_SPEECH_REGION (например, westeurope).
//     Голос: AZURE_TTS_VOICE (по умолчанию ru-RU-SvetlanaNeural), для английских уроков AZURE_TTS_VOICE_EN (en-US-AvaNeural).
//     У Azure есть бесплатный месячный лимит — при сохранении фраз (ниже) весь курс обычно в него укладывается.
//   • ElevenLabs — ELEVENLABS_API_KEY + ELEVENLABS_VOICE_ID (любой голос из их библиотеки или ваш клон), модель ELEVENLABS_MODEL.
// Каждая фраза озвучивается один раз и кладётся в хранилище: следующий ученик получает готовый звук мгновенно и бесплатно.
// Защита бюджета: лимит новых (ещё не озвученных) символов на ученика и на весь сайт в день.
import * as S from './store.mjs';
import { err, day, sha256, readJson, update } from './util.mjs';

const env = k => process.env[k];
const PER_USER = () => +env('TTS_DAILY_CHARS') || 30000;
const PER_SITE = () => +env('TTS_SITE_DAILY_CHARS') || 400000;
const xml = s => s.replace(/[<>&'"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]));

const PROVIDERS = {
  azure: {
    on: () => !!(env('AZURE_SPEECH_KEY') && env('AZURE_SPEECH_REGION')),
    voice: lang => lang === 'en' ? (env('AZURE_TTS_VOICE_EN') || 'en-US-AvaNeural') : (env('AZURE_TTS_VOICE') || 'ru-RU-SvetlanaNeural'),
    async synth(text, lang) {
      const voice = this.voice(lang), loc = voice.split('-').slice(0, 2).join('-');
      const url = env('AIA_AZURE_URL') || `https://${env('AZURE_SPEECH_REGION')}.tts.speech.microsoft.com/cognitiveservices/v1`;
      // чуть медленнее обычного и с естественными паузами — так лекция звучит спокойнее
      const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${loc}"><voice name="${xml(voice)}"><prosody rate="-4%">${xml(text)}</prosody></voice></speak>`;
      return fetch(url, { method: 'POST', body: ssml, headers: { 'Ocp-Apim-Subscription-Key': env('AZURE_SPEECH_KEY'), 'content-type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'audio-24khz-96kbitrate-mono-mp3', 'user-agent': 'ai-academy' } });
    }
  },
  elevenlabs: {
    on: () => !!env('ELEVENLABS_API_KEY'),
    voice: () => env('ELEVENLABS_VOICE_ID') || '21m00Tcm4TlvDq8ikWAM',
    async synth(text, lang) {
      const url = `${env('AIA_TTS_URL') || 'https://api.elevenlabs.io/v1/text-to-speech'}/${encodeURIComponent(this.voice(lang))}?output_format=mp3_44100_128`;
      return fetch(url, { method: 'POST', headers: { 'xi-api-key': env('ELEVENLABS_API_KEY'), 'content-type': 'application/json', accept: 'audio/mpeg' },
        body: JSON.stringify({ text, model_id: env('ELEVENLABS_MODEL') || 'eleven_multilingual_v2', language_code: lang, voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.25, use_speaker_boost: true } }) });
    }
  }
};
const provider = () => PROVIDERS.azure.on() ? ['azure', PROVIDERS.azure] : PROVIDERS.elevenlabs.on() ? ['elevenlabs', PROVIDERS.elevenlabs] : [null, null];
export const ttsEnabled = () => !!provider()[0];

async function spend(key, n, limit) { let ok = false; await update(S, 'q/' + key + '/' + day(), used => { used = used || 0; ok = used + n <= limit; return ok ? used + n : used; }); return ok; }
const audio = buf => new Response(buf, { status: 200, headers: { 'content-type': 'audio/mpeg', 'cache-control': 'private, max-age=31536000, immutable' } });

export async function handleTts(req, user) {
  if (req.method !== 'POST') return err(405, 'method');
  const [name, P] = provider(); if (!P) return err(503, 'not_configured');
  const b = (await readJson(req, 8192)) || {};
  const text = String(b.text || '').replace(/\s+/g, ' ').trim(); const lang = b.lang === 'en' ? 'en' : 'ru';
  if (!text) return err(400, 'empty'); if (text.length > 1200) return err(400, 'too_long');
  const id = 'tts/' + sha256([name, P.voice(lang), lang, text].join('|'));
  const hit = await S.getBuf(id); if (hit) return audio(hit);
  if (!(await spend('tts-u/' + user.id, text.length, PER_USER()))) return err(429, 'user_limit');
  if (!(await spend('tts-site', text.length, PER_SITE()))) return err(429, 'site_limit');
  const up = await P.synth(text, lang);
  if (!up.ok) { let d = ''; try { d = (await up.text()).slice(0, 300); } catch {} console.error('TTS upstream', name, up.status, d); return err(502, 'upstream', { status: up.status }); }
  const buf = await up.arrayBuffer(); await S.setBuf(id, buf); return audio(buf);
}
