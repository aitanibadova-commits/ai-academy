"""Человеческие ударения для голоса Piper.

Piper получает текст через espeak-ng, а тот часто ставит русские ударения неверно («пОтом», «стОроны», «пИсьма», «Уже»)
и не различает омографы. Здесь ударения ставит Silero Stress (нейросеть-акцентор с разрешением омографов, лицензия MIT,
pip install silero-stress), а фонемы espeak исправляются под это ударение:
  • знак ударения «ˈ» переносится на нужный гласный;
  • гласные слова пересчитываются по правилам редукции (аканье, иканье) — таблица ru_vowels.json выучена на тех словах,
    где espeak и Silero согласны, поэтому звучание остаётся в том же «алфавите», на котором обучен голос.
Односложные служебные слова и слова, которые espeak слил в одно (не было, по-прежнему), остаются как есть.
"""
import json, os, re

V = 'аеёиоуыэюя'
IPAV = set('aeiouɐɑɒɔəɛɜɨɪʊʌɵɘæøœɤɯʉyᵻ')
WORD_T = re.compile(r"[а-яё+]+(?:-[а-яё+]+)*")
WORD_P = re.compile(r"[^\s,.:;!?—–]+")


def _prev(w, i):
    p = w[i - 1] if i else ''
    if not p or p in V or p == '-': return 'V'
    if p in 'ьъ': return 'J'
    if p in 'жшц': return 'H'
    if p in 'чщй': return 'C'
    return 'K'


class Stress:
    def __init__(self):
        from silero_stress import load_accentor
        self.acc = load_accentor('ru')
        self.tab = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ru_vowels.json'), encoding='utf-8'))
        self.fixed = self.words = 0

    def _vowel(self, c, rel, prev, fin, old):
        for k in (f'{c}|{rel}|{prev}|{fin}', f'{c}|{rel}|{prev}|', f'{c}|{rel}|K|{fin}', f'{c}|{rel}|K|', f'{c}|{rel}|V|{fin}', f'{c}|{rel}|V|'):
            if k in self.tab: return self.tab[k]
        return old

    def _fix(self, w, p):
        """w — слово с «+» перед ударными гласными (от Silero), p — фонемы espeak этого слова."""
        stress, letters = [], []
        for ch in w:
            if ch == '+': stress.append(len([x for x in letters if x in V])); continue
            letters.append(ch)
        w0 = ''.join(letters); nv = sum(c in V for c in w0)
        pv = [i for i, ch in enumerate(p) if ch in IPAV]
        if not stress or nv < 2 or len(pv) != nv: return p
        self.words += 1
        if [k for k, i in enumerate(pv) if i > 0 and p[i - 1] == 'ˈ'] == stress: return p
        self.fixed += 1
        out = list(p); vi = 0
        for i, c in enumerate(w0):
            if c not in V: continue
            right = [s for s in stress if s >= vi]
            rel = 'S' if vi in stress else ('P1' if right[0] == vi + 1 else 'P') if right else 'T'
            fin = 'F' if i == len(w0) - 1 else ''
            out[pv[vi]] = self._vowel(c, rel, _prev(w0, i), fin, p[pv[vi]]); vi += 1
        res = ''
        for i, ch in enumerate(out):
            if ch in 'ˈˌ': continue
            if i in [pv[s] for s in stress]: res += 'ˈ'
            res += ch
        return res

    def phonemes(self, text):
        """Фонемы espeak для текста (по предложениям) с исправленными ударениями."""
        from piper_phonemize import phonemize_espeak
        sents = [''.join(s) for s in phonemize_espeak(text, 'ru')]
        tw = WORD_T.findall(self.acc(text).lower())
        joined = '\n'.join(sents)
        spans = [m.span() for m in WORD_P.finditer(joined)]
        pw = [joined[a:b] for a, b in spans]
        nvt = [sum(c in V for c in w) for w in tw]
        nvp = [sum(c in IPAV for c in w) for w in pw]
        # выравниваем слова текста и фонем по числу гласных; правим только пары «слово ↔ слово»
        repl = {}; i = j = 0
        while i < len(tw) and j < len(pw):
            gi, gj, si, sj = [i], [j], nvt[i], nvp[j]
            while si != sj:
                if si < sj and gi[-1] + 1 < len(tw): gi.append(gi[-1] + 1); si += nvt[gi[-1]]
                elif sj < si and gj[-1] + 1 < len(pw): gj.append(gj[-1] + 1); sj += nvp[gj[-1]]
                else: break
            if si != sj: break
            if len(gi) == 1 and len(gj) == 1:
                new = self._fix(tw[i], pw[j])
                if new != pw[j]: repl[j] = new
            i, j = gi[-1] + 1, gj[-1] + 1
        for k in sorted(repl, reverse=True):
            a, b = spans[k]; joined = joined[:a] + repl[k] + joined[b:]
        return joined.split('\n')
