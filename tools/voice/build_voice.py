#!/usr/bin/env python3
"""Озвучка видеоуроков своим голосом — без внешних сервисов и без интернета.
Голос: Piper «ru_RU-dmitri-medium» (нейросеть VITS, датасет NabuCasa под лицензией CC0), синтез на этом компьютере
через sherpa-onnx. На каждый урок — один звуковой файл и таблица фраз (какая фраза где начинается и кончается):
  src/media/voice/<id урока>.mp3      — звук (MP3 CBR 40 кбит/с, моно, 22 кГц: играет в любом браузере)
  src/js/data/voice/<id урока>.js     — VoiceTrack.add(id, {file, dur, segs:[[слайд, фраза, начало, конец, хэш], ...]})
Плеер урока проигрывает нужный кусок файла и подсвечивает слова; если текст фразы поменяли (хэш не совпал) —
эту фразу читает голос браузера, пока урок не переозвучат.

Запуск:  python3 tools/voice/build_voice.py <папка модели> <narration.json> [id урока ...]
  narration.json — {id урока: [[фразы слайда 1], [фразы слайда 2], ...]} (выгружается тем же сборщиком раскадровки, что и в плеере:
  tools/voice/export_narration.py). Уже озвученные уроки с тем же текстом пропускаются."""
import json, os, sys, subprocess, tempfile, hashlib
import numpy as np, sherpa_onnx
sys.path.insert(0, os.path.dirname(__file__)); from normalize import normalize

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MEDIA, DATA = os.path.join(ROOT, 'src', 'media', 'voice'), os.path.join(ROOT, 'src', 'js', 'data', 'voice')
VOICE_ID = 'dmitri-3'               # меняется при смене голоса или настроек — тогда всё переозвучивается
GAP_SENT, GAP_SLIDE = 0.32, 0.55    # паузы между фразами и между слайдами, секунды

def fnv(s):  # тот же короткий хэш считает плеер (core/voice-track.js)
    h = 0x811c9dc5
    for ch in s.encode('utf-8'): h = ((h ^ ch) * 0x01000193) & 0xffffffff
    return format(h, '08x')

def main(model_dir, narration, only):
    name = os.path.basename(model_dir.rstrip('/')).replace('vits-piper-', '')
    cfg = sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(vits=sherpa_onnx.OfflineTtsVitsModelConfig(
        model=f'{model_dir}/{name}.onnx', tokens=f'{model_dir}/tokens.txt', data_dir=f'{model_dir}/espeak-ng-data',
        noise_scale=0.6, noise_scale_w=0.75), num_threads=1))
    tts = sherpa_onnx.OfflineTts(cfg)
    os.makedirs(MEDIA, exist_ok=True); os.makedirs(DATA, exist_ok=True)
    lessons = json.load(open(narration, encoding='utf-8'))
    for lid, slides in lessons.items():
        if only and lid not in only: continue
        sig = fnv(VOICE_ID + json.dumps(slides, ensure_ascii=False))
        js_path = os.path.join(DATA, lid + '.js')
        if os.path.exists(js_path) and sig in open(js_path, encoding='utf-8').read(): print('skip', lid); continue
        sr = None; chunks = []; segs = []; t = 0.0
        for k, sents in enumerate(slides):
            for j, s in enumerate(sents):
                text = normalize(s)
                if not text: continue
                a = tts.generate(text, sid=0, speed=0.72); sr = a.sample_rate  # ~17 знаков в секунду — спокойный темп лекции
                x = np.asarray(a.samples, dtype=np.float32)
                nz = np.nonzero(np.abs(x) > 0.01)[0]                     # обрезаем тишину по краям — паузы ставим сами
                if len(nz): x = x[max(0, nz[0] - int(0.03 * sr)): nz[-1] + int(0.06 * sr)]
                segs.append([k, j, round(t, 3), round(t + len(x) / sr, 3), fnv(s)])
                gap = GAP_SENT if j < len(sents) - 1 else GAP_SLIDE
                chunks += [x, np.zeros(int(gap * sr), dtype=np.float32)]; t += len(x) / sr + gap
        if not chunks: continue
        pcm = (np.clip(np.concatenate(chunks), -1, 1) * 32767).astype('<i2').tobytes()
        out = os.path.join(MEDIA, lid + '.mp3')
        # громкость выравниваем по стандарту для речи; MP3 с постоянным битрейтом — точная перемотка к любой фразе
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', 'loudnorm=I=-17:TP=-1.5:LRA=9',
                        '-ar', '22050', '-c:a', 'libmp3lame', '-b:a', '40k', out], input=pcm, check=True)
        data = {'v': VOICE_ID, 'sig': sig, 'file': 'media/voice/%s.mp3' % lid, 'dur': round(t, 2), 'segs': segs}
        open(js_path, 'w', encoding='utf-8').write('/* СГЕНЕРИРОВАНО tools/voice/build_voice.py — озвучка урока голосом «Дмитрий» (Piper, офлайн). */\n'
                                                  'VoiceTrack.add(%s,%s);\n' % (json.dumps(lid), json.dumps(data, ensure_ascii=False, separators=(',', ':'))))
        print(lid, 'фраз', len(segs), 'минут', round(t / 60, 1), 'КБ', os.path.getsize(out) // 1024, flush=True)

if __name__ == '__main__': main(sys.argv[1], sys.argv[2], set(sys.argv[3:]))
