#!/usr/bin/env python3
"""Озвучка видеоуроков своим голосом — без внешних сервисов и без интернета.
Голос: Supertonic 3 (Supertone; код — MIT, модель — OpenRAIL-M), готовый голос №8 «М4» — мягкий мужской голос из набора модели,
это не клон реального человека. Синтез на этом компьютере через sherpa-onnx (int8). Модель сама ставит ударения и интонацию —
отдельный акцентор не нужен. На каждый урок — один звуковой файл и таблица фраз (какая фраза где начинается и кончается):
  src/media/voice/<id урока>.mp3      — звук (MP3 CBR 32 кбит/с, моно, 22 кГц: играет в любом браузере)
  src/js/data/voice/<id урока>.js     — VoiceTrack.add(id, {file, dur, segs:[[слайд, фраза, начало, конец, хэш], ...]})
Плеер урока проигрывает нужный кусок файла и подсвечивает слова; если текст фразы поменяли (хэш не совпал) —
эту фразу читает голос браузера, пока урок не переозвучат.

Чтобы голос звучал по-человечески и разборчиво:
  • темп чуть спокойнее обычного (speed 0.95), 8 шагов уточнения звука (num_steps) — баланс качества и скорости;
  • текст заранее приводится к произносимому виду (normalize.py: числа словами, латиница — как говорят по-русски);
  • длинные фразы режутся по знакам препинания на куски до 200 знаков с короткой паузой;
  • каждый кусок проверяется распознаванием речи (sherpa-onnx, офлайн-модель русского языка): если распознанный текст
    сильно расходится с написанным (доля ошибочных букв > 0.15), кусок синтезируется заново, до 3 попыток, берётся лучший.
Мягкость: убран гул ниже 60 Гц, слегка приглушены резкие «с», выровнена громкость.

Запуск:  python3 tools/voice/build_voice.py <папка модели Supertonic> <narration.json> [--asr <папка модели распознавания>] [id урока ...]
  narration.json — {id урока: [[фразы слайда 1], [фразы слайда 2], ...]} (tools/voice/export_narration.py).
  Нужно: pip install sherpa-onnx numpy scipy num2words; ffmpeg; модели (релизы github.com/k2-fsa/sherpa-onnx):
  sherpa-onnx-supertonic-3-tts-int8-2026-05-11 и sherpa-onnx-small-zipformer-ru-2024-09-18.
  Уже озвученные уроки с тем же текстом и теми же настройками пропускаются.
  Английская озвучка: --lang en и модель распознавания sherpa-onnx-zipformer-small-en-2023-06-26."""
import json, os, re, sys, subprocess
import numpy as np, sherpa_onnx
sys.path.insert(0, os.path.dirname(__file__)); from normalize import normalize as normalize_ru
from normalize_en import normalize as normalize_en

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
# Язык озвучки: ru (по умолчанию) или en (--lang en). Английская озвучка лежит отдельно: media/voice-en, data/voice-en,
# в плеере её таблица регистрируется под ключом 'en:<id урока>'. Голос тот же — «М4», только lang='en'.
LANGS = {
  'ru': dict(media='voice', vid='supertonic3-m4-1', norm=normalize_ru, key='', keep='а-я', label='«М4»'),
  'en': dict(media='voice-en', vid='supertonic3-m4-en-1', norm=normalize_en, key='en:', keep='a-z', label='«M4» (English)'),
}
LANG = 'ru'
MEDIA = DATA = VOICE_ID = None
def set_lang(lg):
    global LANG, MEDIA, DATA, VOICE_ID
    LANG = lg; c = LANGS[lg]
    MEDIA, DATA = os.path.join(ROOT, 'src', 'media', c['media']), os.path.join(ROOT, 'src', 'js', 'data', c['media'])
    VOICE_ID = c['vid']       # меняется при смене голоса или настроек — тогда всё переозвучивается
set_lang('ru')
SID, SPEED, STEPS = 8, 0.95, 8       # голос «М4», темп (меньше — медленнее), шаги уточнения звука
GAP_CHUNK, GAP_SENT, GAP_SLIDE = 0.14, 0.34, 0.6    # паузы: внутри фразы, между фразами, между слайдами (секунды)
MAX_CHUNK, MAX_CER, TRIES = 200, 0.15, 3
POST = 'highpass=f=60,deesser=i=0.4,loudnorm=I=-17:TP=-1.5:LRA=9'

def fnv(s):  # тот же короткий хэш считает плеер (core/voice-track.js)
    h = 0x811c9dc5
    for ch in s.encode('utf-8'): h = ((h ^ ch) * 0x01000193) & 0xffffffff
    return format(h, '08x')

def chunks(s):
    """Длинную фразу — на куски по знакам препинания (запятая, точка с запятой, двоеточие, тире)."""
    if len(s) <= MAX_CHUNK: return [s]
    out = ['']
    for p in re.split(r'(?<=[,;:—])\s+', s):
        if out[-1] and len(out[-1]) + len(p) > MAX_CHUNK: out.append(p)
        else: out[-1] = (out[-1] + ' ' + p).strip()
    return out

class Judge:
    """Разборчивость: распознаём синтезированный кусок и сравниваем с текстом (доля ошибочных букв, CER)."""
    def __init__(self, d):
        import glob
        enc = (glob.glob(f'{d}/encoder*.int8.onnx') or glob.glob(f'{d}/encoder*.onnx'))[0]
        dec = [x for x in glob.glob(f'{d}/decoder*.onnx') if 'int8' not in x][0]
        joi = (glob.glob(f'{d}/joiner*.int8.onnx') or glob.glob(f'{d}/joiner*.onnx'))[0]
        self.rec = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=enc, decoder=dec,
            joiner=joi, tokens=f'{d}/tokens.txt', num_threads=1, sample_rate=16000, feature_dim=80)
        self.keep = LANGS[LANG]['keep']
    def _norm(self, t): return ' '.join(re.sub(r'[^%s ]' % self.keep, ' ', t.lower().replace('ё', 'е')).split())
    @staticmethod
    def _lev(a, b):
        d = list(range(len(b) + 1))
        for i, x in enumerate(a, 1):
            p = d[:]; d[0] = i
            for j, y in enumerate(b, 1): d[j] = min(p[j] + 1, d[j - 1] + 1, p[j - 1] + (x != y))
        return d[-1]
    def cer(self, text, x, sr):
        import scipy.signal as ss
        y = ss.resample_poly(x, 16000, sr).astype(np.float32)
        y = np.concatenate([np.zeros(4000, np.float32), y, np.zeros(8000, np.float32)])   # очень короткий кусок модель не принимает
        s = self.rec.create_stream(); s.accept_waveform(16000, y)
        try: self.rec.decode_stream(s)
        except RuntimeError: return 0.0
        r, h = self._norm(text), self._norm(s.result.text)
        return self._lev(r, h) / max(1, len(r))

def main(model_dir, narration, only, asr_dir):
    d = model_dir.rstrip('/')
    tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(
        supertonic=sherpa_onnx.OfflineTtsSupertonicModelConfig(
            duration_predictor=f'{d}/duration_predictor.int8.onnx', text_encoder=f'{d}/text_encoder.int8.onnx',
            vector_estimator=f'{d}/vector_estimator.int8.onnx', vocoder=f'{d}/vocoder.int8.onnx', tts_json=f'{d}/tts.json',
            unicode_indexer=f'{d}/unicode_indexer.bin', voice_style=f'{d}/voice.bin'), num_threads=int(os.environ.get('TTS_THREADS', '2')))))

    def synth(text):
        g = sherpa_onnx.GenerationConfig(); g.sid = SID; g.speed = SPEED; g.num_steps = STEPS; g.extra = {'lang': LANG}
        a = tts.generate(text, g)
        return np.asarray(a.samples, dtype=np.float32), a.sample_rate
    judge = Judge(asr_dir) if asr_dir else None
    os.makedirs(MEDIA, exist_ok=True); os.makedirs(DATA, exist_ok=True)
    lessons = json.load(open(narration, encoding='utf-8'))

    def say(text):
        best = None
        for _ in range(TRIES if judge else 1):
            x, sr = synth(text); x = np.asarray(x, dtype=np.float32)
            nz = np.nonzero(np.abs(x) > 0.01)[0]                     # обрезаем тишину по краям — паузы ставим сами
            if len(nz): x = x[max(0, nz[0] - int(0.03 * sr)): nz[-1] + int(0.06 * sr)]
            c = judge.cer(text, x, sr) if judge else 0
            if best is None or c < best[0]: best = (c, x, sr)
            if c <= MAX_CER: break
        return best

    for lid, slides in lessons.items():
        if only and lid not in only: continue
        sig = fnv(VOICE_ID + json.dumps(slides, ensure_ascii=False))
        js_path = os.path.join(DATA, lid + '.js')
        if os.path.exists(js_path) and sig in open(js_path, encoding='utf-8').read(): print('skip', lid); continue
        sr = 44100; parts = []; segs = []; t = 0.0; worst = []
        for k, sents in enumerate(slides):
            for j, s in enumerate(sents):
                text = LANGS[LANG]['norm'](s)
                if not text: continue
                start = t; cs = chunks(text)
                for m, c in enumerate(cs):
                    cer, x, sr = say(c); worst.append(cer)
                    parts.append(x); t += len(x) / sr
                    if m < len(cs) - 1: parts.append(np.zeros(int(GAP_CHUNK * sr), dtype=np.float32)); t += GAP_CHUNK
                segs.append([k, j, round(start, 3), round(t, 3), fnv(s)])
                gap = GAP_SENT if j < len(sents) - 1 else GAP_SLIDE
                parts.append(np.zeros(int(gap * sr), dtype=np.float32)); t += gap
        if not parts: continue
        pcm = (np.clip(np.concatenate(parts), -1, 1) * 32767).astype('<i2').tobytes()
        out = os.path.join(MEDIA, lid + '.mp3')
        # обработка не меняет длительность (только тон и тембр), поэтому таблица фраз остаётся точной; MP3 CBR — точная перемотка
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', POST,
                        '-ar', '22050', '-c:a', 'libmp3lame', '-b:a', '32k', out], input=pcm, check=True)
        data = {'v': VOICE_ID, 'sig': sig, 'file': 'media/%s/%s.mp3' % (LANGS[LANG]['media'], lid), 'dur': round(t, 2), 'segs': segs}
        open(js_path, 'w', encoding='utf-8').write('/* СГЕНЕРИРОВАНО tools/voice/build_voice.py — озвучка урока голосом %s (Supertonic 3, офлайн). */\n'
                                                  'VoiceTrack.add(%s,%s);\n' % (LANGS[LANG]['label'], json.dumps(LANGS[LANG]['key'] + lid), json.dumps(data, ensure_ascii=False, separators=(',', ':'))))
        w = np.array(worst)
        print(lid, 'фраз', len(segs), 'минут', round(t / 60, 1), 'КБ', os.path.getsize(out) // 1024,
              'разборчивость: средняя ошибка %.3f, кусков хуже порога %d' % (w.mean(), int((w > MAX_CER).sum())), flush=True)

if __name__ == '__main__':
    a = sys.argv[1:]; asr = None
    if '--asr' in a: i = a.index('--asr'); asr = a[i + 1]; del a[i:i + 2]
    if '--lang' in a: i = a.index('--lang'); set_lang(a[i + 1]); del a[i:i + 2]
    main(a[0], a[1], set(a[2:]), asr)
