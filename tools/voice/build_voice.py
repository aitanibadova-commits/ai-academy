#!/usr/bin/env python3
"""Озвучка видеоуроков своим голосом — без внешних сервисов и без интернета.
Голос: Piper «ru_RU-denis-medium» — «Денис» (нейросеть VITS, датасет NabuCasa под лицензией CC0), синтез на этом компьютере
через sherpa-onnx. На каждый урок — один звуковой файл и таблица фраз (какая фраза где начинается и кончается):
  src/media/voice/<id урока>.mp3      — звук (MP3 CBR 32 кбит/с, моно, 22 кГц: играет в любом браузере)
  src/js/data/voice/<id урока>.js     — VoiceTrack.add(id, {file, dur, segs:[[слайд, фраза, начало, конец, хэш], ...]})
Плеер урока проигрывает нужный кусок файла и подсвечивает слова; если текст фразы поменяли (хэш не совпал) —
эту фразу читает голос браузера, пока урок не переозвучат.

Чтобы голос не «заплетался»:
  • ровная настройка модели (меньше случайности: noise_scale 0.35, noise_w 0.45), темп 0.8;
  • длинные фразы режутся по знакам препинания на куски до 130 знаков с короткой паузой — длинный кусок модель
    произносит хуже всего;
  • каждый кусок проверяется распознаванием речи (sherpa-onnx, офлайн-модель русского языка): если распознанный текст
    сильно расходится с написанным (доля ошибочных букв > 0.18), кусок синтезируется заново, до 4 попыток, берётся лучший.
Глубина голоса: тон ниже на ~1 полутон (rubberband), мягкий подъём низов, приглушение резких «с» (de-esser), выравнивание громкости.

Запуск:  python3 tools/voice/build_voice.py <папка модели голоса> <narration.json> [--asr <папка модели распознавания>] [id урока ...]
  narration.json — {id урока: [[фразы слайда 1], [фразы слайда 2], ...]} (tools/voice/export_narration.py).
  Модели: vits-piper-ru_RU-denis-medium и sherpa-onnx-small-zipformer-ru-2024-09-18 (релизы github.com/k2-fsa/sherpa-onnx).
  Уже озвученные уроки с тем же текстом и теми же настройками пропускаются."""
import json, os, re, sys, subprocess
import numpy as np, sherpa_onnx
sys.path.insert(0, os.path.dirname(__file__)); from normalize import normalize

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MEDIA, DATA = os.path.join(ROOT, 'src', 'media', 'voice'), os.path.join(ROOT, 'src', 'js', 'data', 'voice')
VOICE_ID = 'denis-2'                # меняется при смене голоса или настроек — тогда всё переозвучивается
SPEED, NOISE, NOISE_W = 0.8, 0.35, 0.45
GAP_CHUNK, GAP_SENT, GAP_SLIDE = 0.12, 0.32, 0.55   # паузы: внутри фразы, между фразами, между слайдами (секунды)
MAX_CHUNK, MAX_CER, TRIES = 130, 0.18, 4
POST = 'rubberband=pitch=0.94:formant=shifted,bass=g=4:f=120:w=0.6,equalizer=f=3500:t=q:w=1.2:g=-2,deesser,loudnorm=I=-17:TP=-1.5:LRA=9'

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
        self.rec = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=f'{d}/encoder.int8.onnx', decoder=f'{d}/decoder.onnx',
            joiner=f'{d}/joiner.int8.onnx', tokens=f'{d}/tokens.txt', num_threads=1, sample_rate=16000, feature_dim=80)
    @staticmethod
    def _norm(t): return ' '.join(re.sub(r'[^а-я ]', ' ', t.lower().replace('ё', 'е')).split())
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
    name = os.path.basename(model_dir.rstrip('/')).replace('vits-piper-', '')
    tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(vits=sherpa_onnx.OfflineTtsVitsModelConfig(
        model=f'{model_dir}/{name}.onnx', tokens=f'{model_dir}/tokens.txt', data_dir=f'{model_dir}/espeak-ng-data',
        noise_scale=NOISE, noise_scale_w=NOISE_W), num_threads=1)))
    judge = Judge(asr_dir) if asr_dir else None
    os.makedirs(MEDIA, exist_ok=True); os.makedirs(DATA, exist_ok=True)
    lessons = json.load(open(narration, encoding='utf-8'))

    def say(text):
        best = None
        for _ in range(TRIES if judge else 1):
            a = tts.generate(text, sid=0, speed=SPEED); sr = a.sample_rate
            x = np.asarray(a.samples, dtype=np.float32)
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
        sr = 22050; parts = []; segs = []; t = 0.0; worst = []
        for k, sents in enumerate(slides):
            for j, s in enumerate(sents):
                text = normalize(s)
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
        data = {'v': VOICE_ID, 'sig': sig, 'file': 'media/voice/%s.mp3' % lid, 'dur': round(t, 2), 'segs': segs}
        open(js_path, 'w', encoding='utf-8').write('/* СГЕНЕРИРОВАНО tools/voice/build_voice.py — озвучка урока голосом «Денис» (Piper, офлайн). */\n'
                                                  'VoiceTrack.add(%s,%s);\n' % (json.dumps(lid), json.dumps(data, ensure_ascii=False, separators=(',', ':'))))
        w = np.array(worst)
        print(lid, 'фраз', len(segs), 'минут', round(t / 60, 1), 'КБ', os.path.getsize(out) // 1024,
              'разборчивость: средняя ошибка %.3f, кусков хуже порога %d' % (w.mean(), int((w > MAX_CER).sum())), flush=True)

if __name__ == '__main__':
    a = sys.argv[1:]; asr = None
    if '--asr' in a: i = a.index('--asr'); asr = a[i + 1]; del a[i:i + 2]
    main(a[0], a[1], set(a[2:]), asr)
