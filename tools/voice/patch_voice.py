#!/usr/bin/env python3
"""Точечная переозвучка урока: заново синтезируются только фразы, текст которых изменился, остальной звук остаётся
байт-в-байт тем же. Голос, настройки и обработка — те же, что в build_voice.py («М4», Supertonic 3, офлайн).

Зачем: полная переозвучка урока на обычном компьютере идёт около 10 минут, а правка в уроке — обычно одна-две фразы.
Как устроено:
  • старая и новая разметка фраз сравниваются по хэшам текста: совпавшие фразы берутся из старого файла кадрами MP3
    без перекодирования (качество не падает), изменённые и новые — синтезируются и кодируются отдельным куском;
  • швы кладутся в паузы между фразами. У MP3 есть «резервуар битов»: кадр может брать данные из предыдущих кадров.
    Поэтому старый звук после вставки начинается только с кадра, которому чужие данные не нужны (проверяется по
    служебным полям кадра), — щелчков на стыке нет;
  • громкость нового куска подгоняется под соседние фразы урока (у старого файла громкость выровнена loudnorm);
  • каждая новая фраза проверяется распознаванием речи, как в build_voice.py;
  • служебный кадр Info (число кадров, длина) обновляется, таблица фраз пересчитывается с точностью до отсчёта.

Запуск:  python3 tools/voice/patch_voice.py <папка модели Supertonic> <narration.json> --asr <папка модели распознавания>
           [--lang en] [id урока ...]
Уроки, у которых все фразы совпадают, пропускаются. Если меняется больше 40% фраз, урок лучше переозвучить целиком
(build_voice.py) — скрипт об этом скажет и урок пропустит."""
import json, os, sys, subprocess, struct, difflib, tempfile
import numpy as np, sherpa_onnx
sys.path.insert(0, os.path.dirname(__file__))
import build_voice as bv

SR, FRAME = 22050, 576
BR = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160]   # MPEG-2 Layer III, кбит/с
DEC_DELAY = 529                                                      # задержка декодера MP3 (отсчётов)
MAX_SHARE = 0.4

def read_mp3(path):
    f = open(path, 'rb').read(); base = 0
    if f[:3] == b'ID3': base = 10 + ((f[6] << 21) | (f[7] << 14) | (f[8] << 7) | f[9])
    i, frames = base, []
    while i + 4 <= len(f):
        h = f[i:i + 4]
        if h[0] != 0xff or (h[1] & 0xe0) != 0xe0: raise ValueError('битый кадр в %s на байте %d' % (path, i))
        L = 72000 * BR[(h[2] >> 4) & 15] // SR + ((h[2] >> 1) & 1); frames.append(f[i:i + L]); i += L
    info = frames[0]
    if b'Info' not in info[:60] and b'Xing' not in info[:60]: raise ValueError('нет кадра Info в ' + path)
    return f[:base], info, frames[1:], lame_fields(info)

def lame_fields(info):
    t = max(info.find(b'Info'), info.find(b'Xing')); flags = struct.unpack('>I', info[t + 4:t + 8])[0]; p = t + 8
    pos = {}
    if flags & 1: pos['frames'] = p; p += 4
    if flags & 2: pos['bytes'] = p; p += 4
    if flags & 4: p += 100
    if flags & 8: p += 4
    pos['lame'] = p; d = info[p + 21:p + 24]
    return dict(pos=pos, delay=(d[0] << 4) | (d[1] >> 4), pad=((d[1] & 15) << 8) | d[2])

def side(frame):
    """main_data_begin (байт назад в резервуаре) и part2_3_length (бит данных кадра); MPEG-2, моно, без CRC."""
    b = int.from_bytes(frame[4:13], 'big')
    return b >> 64, (b >> 51) & 0xfff

def safe_starts(frames):
    """Для каждого кадра: можно ли начать с него поток, не имея предыдущих кадров (его и следующих данных хватает)."""
    P, acc, md = [], 0, []
    for fr in frames: P.append(acc); acc += len(fr) - 13; md.append(side(fr))
    def ok(R):
        for i in range(R, min(R + 10, len(frames))):
            m, p23 = md[i]
            if p23 > 0 and P[i] - m < P[R]: return False
        return True
    return ok

def decode(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32)

def decode_frames(frames):
    with tempfile.TemporaryDirectory() as td:
        p = os.path.join(td, 'p.mp3'); open(p, 'wb').write(b''.join(frames)); return decode(p)

def act_rms(x):
    a = x[np.abs(x) > 0.02]
    return float(np.sqrt(np.mean(a ** 2))) if len(a) > 200 else 0.0

class Voice:
    def __init__(self, model_dir, asr_dir):
        d = model_dir.rstrip('/')
        self.tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(
            supertonic=sherpa_onnx.OfflineTtsSupertonicModelConfig(
                duration_predictor=f'{d}/duration_predictor.int8.onnx', text_encoder=f'{d}/text_encoder.int8.onnx',
                vector_estimator=f'{d}/vector_estimator.int8.onnx', vocoder=f'{d}/vocoder.int8.onnx', tts_json=f'{d}/tts.json',
                unicode_indexer=f'{d}/unicode_indexer.bin', voice_style=f'{d}/voice.bin'), num_threads=int(os.environ.get('TTS_THREADS', '2')))))
        self.judge = bv.Judge(asr_dir) if asr_dir else None
    def say(self, text):
        best = None
        for _ in range(bv.TRIES if self.judge else 1):
            g = sherpa_onnx.GenerationConfig(); g.sid = bv.SID; g.speed = bv.SPEED; g.num_steps = bv.STEPS; g.extra = {'lang': bv.LANG}
            a = self.tts.generate(text, g); x = np.asarray(a.samples, dtype=np.float32); sr = a.sample_rate
            nz = np.nonzero(np.abs(x) > 0.01)[0]
            if len(nz): x = x[max(0, nz[0] - int(0.03 * sr)): nz[-1] + int(0.06 * sr)]
            c = self.judge.cer(text, x, sr) if self.judge else 0
            if best is None or c < best[0]: best = (c, x, sr)
            if c <= bv.MAX_CER: break
        return best

def synth_run(voice, items, lead, tail):
    """items: [(текст, пауза после)] → PCM 22 050 Гц (обработка как в build_voice, без loudnorm) и границы фраз в отсчётах."""
    parts, marks, t, sr, worst = [], [], 0, 44100, []
    def sil(sec): return np.zeros(int(round(sec * sr)), dtype=np.float32)
    parts.append(sil(lead)); t += len(parts[-1])
    for k, (text, gap) in enumerate(items):
        cs = bv.chunks(text); s0 = t
        for m, c in enumerate(cs):
            cer, x, sr2 = voice.say(c); assert sr2 == sr; worst.append(cer)
            parts.append(x); t += len(x)
            if m < len(cs) - 1: parts.append(sil(bv.GAP_CHUNK)); t += len(parts[-1])
        marks.append([s0, t])
        g = sil(gap if k < len(items) - 1 else tail); parts.append(g); t += len(g)
    pcm = np.concatenate(parts)
    with tempfile.TemporaryDirectory() as td:
        src = os.path.join(td, 'a.f32')
        open(src, 'wb').write(pcm.astype('<f4').tobytes())
        out = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', src,
                              '-af', 'highpass=f=60,deesser=i=0.4', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    y = np.frombuffer(out, dtype=np.float32).copy()
    marks = [[a * SR // sr, b * SR // sr] for a, b in marks]
    return y, marks, worst

def encode(pcm):
    with tempfile.TemporaryDirectory() as td:
        src, dst = os.path.join(td, 'a.f32'), os.path.join(td, 'a.mp3')
        open(src, 'wb').write(np.clip(pcm, -1, 1).astype('<f4').tobytes())
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', src,
                        '-c:a', 'libmp3lame', '-b:a', '32k', dst], check=True)
        _, _, frames, meta = read_mp3(dst)
    return frames, meta

def patch_lesson(voice, lid, slides, media, data_dir, key, label):
    js_path = os.path.join(data_dir, lid + '.js'); mp3 = os.path.join(media, lid + '.mp3')
    src = open(js_path, encoding='utf-8').read()
    old = json.loads(src[src.index(',', src.index('VoiceTrack.add(')) + 1:src.rindex(');')])
    sig = bv.fnv(bv.VOICE_ID + json.dumps(slides, ensure_ascii=False))
    if old.get('sig') == sig: print('skip', lid); return None
    norm = bv.LANGS[bv.LANG]['norm']
    new = []                                     # (слайд, фраза, исходный текст, текст для синтеза, пауза после)
    for k, sents in enumerate(slides):
        for j, s in enumerate(sents):
            t = norm(s)
            if t: new.append([k, j, s, t, bv.GAP_SENT if j < len(sents) - 1 else bv.GAP_SLIDE])
    O = sorted(old['segs'], key=lambda x: x[2])
    ops = difflib.SequenceMatcher(None, [o[4] for o in O], [bv.fnv(n[2]) for n in new], autojunk=False).get_opcodes()
    changed = sum(j2 - j1 for op, i1, i2, j1, j2 in ops if op in ('replace', 'insert'))
    if changed > MAX_SHARE * len(new): print('!!', lid, 'изменено', changed, 'из', len(new), '— переозвучьте целиком build_voice.py'); return None
    id3, info, frames, meta = read_mp3(mp3)
    D = meta['delay'] + DEC_DELAY
    ok = safe_starts(frames); ref = decode(mp3)
    fidx = lambda tsec: int((tsec * SR + D) // FRAME)
    def gap_mid(a, b): return (O[a][3] + O[b][2]) / 2 if a >= 0 and b < len(O) else None

    # куски по порядку новой разметки: ('old', i1, i2) или ('new', j1, j2, опорные старые фразы)
    pieces = []
    for op, i1, i2, j1, j2 in ops:
        if op == 'equal': pieces.append(['old', i1, i2])
        elif op in ('replace', 'insert'): pieces.append(['new', j1, j2, list(range(i1, i2)) or [x for x in (i1 - 1, i1) if 0 <= x < len(O)]])
    out_frames, segs, worst = [], [], []
    for pi, pc in enumerate(pieces):
        start_frame = len(out_frames)
        if pc[0] == 'old':
            _, i1, i2 = pc
            if pi == 0 and i1 == 0: fL = 0
            else:                                                    # начало старого куска — только с «чистого» кадра
                lo, hi = fidx(O[i1 - 1][3]) + 1 if i1 > 0 else 0, fidx(O[i1][2]) - 1
                mid = fidx((O[i1 - 1][3] + O[i1][2]) / 2) if i1 > 0 else hi
                cand = sorted((R for R in range(lo, hi + 1) if ok(R)), key=lambda R: abs(R - mid))
                if not cand: raise RuntimeError('%s: нет чистого кадра перед фразой %s' % (lid, O[i1][:2]))
                fL = cand[0]
            if pi == len(pieces) - 1 and i2 == len(O): fR = len(frames)
            else: fR = fidx((O[i2 - 1][3] + O[i2][2]) / 2) if i2 < len(O) else fidx(O[i2 - 1][3] + bv.GAP_SLIDE / 2)
            out_frames += frames[fL:fR]
            shift = (start_frame - fL) * FRAME / SR
            for o in O[i1:i2]: segs.append([o[0], o[1], round(o[2] + shift, 3), round(o[3] + shift, 3), o[4], (start_frame - fL) * FRAME, o[2], o[3]])
        else:
            _, j1, j2, refs = pc
            items = [(n[3], n[4]) for n in new[j1:j2]]
            prev_gap = new[j1 - 1][4] if j1 > 0 else 0
            lead = prev_gap / 2 if (pi > 0 or j1 > 0) else 0
            tail = new[j2 - 1][4] / 2 if j2 < len(new) else new[j2 - 1][4]
            y, marks, w = synth_run(voice, items, lead, tail); worst += w
            target = np.median([act_rms(ref[int(O[r][2] * SR):int(O[r][3] * SR)]) for r in refs]) if refs else 0
            for _ in range(6):                                        # порог «активных» отсчётов зависит от уровня — подгоняем итерациями
                cur = act_rms(y)
                if target > 0 and cur > 0: y = y * (target / cur)
            pf, pm = encode(y)
            if target > 0:                                            # MP3 срезает часть энергии — сверяем громкость уже после кодирования
                dec = decode_frames(pf)
                for _ in range(2):
                    got = act_rms(dec)
                    if got <= 0: break
                    y = y * (target / got); pf, pm = encode(y); dec = decode_frames(pf)
            Dp = pm['delay'] + DEC_DELAY
            out_frames += pf
            for n, (a, b) in zip(new[j1:j2], marks):
                segs.append([n[0], n[1], round((start_frame * FRAME + Dp + a - D) / SR, 3), round((start_frame * FRAME + Dp + b - D) / SR, 3), bv.fnv(n[2]), None, None, None])
            if pi == len(pieces) - 1: meta['pad'] = pm['pad']
    # служебный кадр Info: число кадров, длина, паддинг в конце
    info = bytearray(info); p = meta['pos']
    total = len(info) + sum(len(x) for x in out_frames)
    if 'frames' in p: info[p['frames']:p['frames'] + 4] = struct.pack('>I', len(out_frames))
    if 'bytes' in p: info[p['bytes']:p['bytes'] + 4] = struct.pack('>I', total)
    L = p['lame']; info[L + 28:L + 32] = struct.pack('>I', total)
    d, pd = meta['delay'], meta['pad']; info[L + 21:L + 24] = bytes([d >> 4, ((d & 15) << 4) | (pd >> 8), pd & 255])
    segs.sort(key=lambda s: s[2])
    dur = round((len(out_frames) * FRAME - D - meta['pad']) / SR, 2)
    return dict(mp3=mp3, js=js_path, blob=id3 + bytes(info) + b''.join(out_frames), sig=sig, segs=segs, dur=dur,
                old=old, changed=changed, total=len(new), worst=worst, key=key, label=label, pieces=pieces, ref=ref, O=O)

def write(res, lid):
    open(res['mp3'], 'wb').write(res['blob'])
    old = res['old']
    data = {'v': bv.VOICE_ID, 'sig': res['sig'], 'file': old['file'], 'dur': res['dur'], 'segs': [s[:5] for s in sorted(res['segs'], key=lambda s: (s[0], s[1]))]}
    open(res['js'], 'w', encoding='utf-8').write('/* СГЕНЕРИРОВАНО tools/voice/build_voice.py — озвучка урока голосом %s (Supertonic 3, офлайн); '
        'изменённые фразы переозвучены tools/voice/patch_voice.py. */\nVoiceTrack.add(%s,%s);\n' % (res['label'], json.dumps(res['key'] + lid), json.dumps(data, ensure_ascii=False, separators=(',', ':'))))

def verify(res):
    """Проверка результата: декодируем новый файл; старые фразы должны совпасть со старым звуком, швы — тишина."""
    with tempfile.TemporaryDirectory() as td:
        p = os.path.join(td, 'x.mp3'); open(p, 'wb').write(res['blob']); y = decode(p)
        probe = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration:stream=start_time', '-of', 'json', p], capture_output=True, text=True).stdout
    pr = json.loads(probe); dur = float(pr['format']['duration'])
    ref = res['ref']
    worst_diff = 0.0
    for s in res['segs']:
        if s[6] is None: continue
        a0 = int(round(s[6] * SR)) + 400; a = a0 + s[5]; b = a + int((s[7] - s[6]) * SR) - 800   # сдвиг — целое число отсчётов
        if b - a < 2000: continue
        seg_new, seg_old = y[a:b], ref[a0:a0 + (b - a)]
        n = min(len(seg_new), len(seg_old)); worst_diff = max(worst_diff, float(np.max(np.abs(seg_new[:n] - seg_old[:n]))))
    seams = []
    ss = sorted(res['segs'], key=lambda s: s[2])
    for x, z in zip(ss, ss[1:]):
        a, b = int(x[3] * SR) + 200, int(z[2] * SR) - 200
        if b > a: seams.append(float(np.max(np.abs(y[a:b]))))
    return dict(dur_probe=round(dur, 2), dur_table=res['dur'], start=pr['streams'][0].get('start_time'), old_diff=round(worst_diff, 4), gap_peak=round(max(seams) if seams else 0, 4))

if __name__ == '__main__':
    a = sys.argv[1:]; asr = None; lang = 'ru'; dry = False
    if '--asr' in a: i = a.index('--asr'); asr = a[i + 1]; del a[i:i + 2]
    if '--lang' in a: i = a.index('--lang'); lang = a[i + 1]; del a[i:i + 2]
    if '--dry' in a: a.remove('--dry'); dry = True
    bv.set_lang(lang); c = bv.LANGS[lang]
    model, narr, only = a[0], json.load(open(a[1], encoding='utf-8')), set(a[2:])
    voice = Voice(model, asr)
    for lid, slides in narr.items():
        if only and lid not in only: continue
        res = patch_lesson(voice, lid, slides, bv.MEDIA, bv.DATA, c['key'], c['label'])
        if not res: continue
        v = verify(res); w = np.array(res['worst'] or [0])
        print(lid, 'фраз заново', res['changed'], 'из', res['total'], '| разборчивость новых: средняя ошибка %.3f, хуже порога %d' % (w.mean(), int((w > bv.MAX_CER).sum())),
              '| проверка', json.dumps(v, ensure_ascii=False), flush=True)
        if v['old_diff'] > 0.02 or v['gap_peak'] > 0.05 or abs(v['dur_probe'] - v['dur_table']) > 0.2:
            print('!! проверка не пройдена — файл не записан', lid, flush=True); continue
        if not dry: write(res, lid)
