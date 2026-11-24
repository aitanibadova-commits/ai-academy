#!/usr/bin/env python3
"""Выгрузка текста озвучки всех уроков: {id урока: [[фразы слайда 1], [фразы слайда 2], ...]}.
Текст берётся тем же кодом приложения, что и в плеере (Deck.build + splitSent), — поэтому фразы совпадают один в один.
Запуск (после python3 tools/build.py):  python3 tools/voice/export_narration.py narration.json
Дальше:  python3 tools/voice/build_voice.py <папка модели> narration.json --asr <папка модели распознавания>
Модель голоса (один раз): https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2
Модель распознавания: https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-small-zipformer-ru-2024-09-18.tar.bz2
(распаковать; нужны pip-пакеты sherpa-onnx и numpy, а также ffmpeg)."""
import asyncio, json, os, sys
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

async def main(out):
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.route('**/*', lambda r: r.abort() if r.request.url.startswith('http') else r.continue_())
        await pg.goto('file://' + os.path.join(ROOT, 'dist', 'web', 'index.html')); await pg.wait_for_timeout(1500)
        data = await pg.evaluate("""(async()=>{ await Lazy.need('lesson'); await Content.ensureAll(); await Content.ensure([...Object.keys(SCRIPT_FILES).map(id=>"script:"+id),...Object.keys(EXT_FILES).map(id=>"ext:"+id)]);
          const out={}; for(const id of Object.keys(LESSONS)){ const L=LESSONS[id]; if(lessonLang(L)!=='ru') continue; out[id]=Deck.build(L).map(s=>splitSent(s.say)) } return out })()""")
        await b.close()
    json.dump(data, open(out, 'w', encoding='utf-8'), ensure_ascii=False)
    print('уроков', len(data), 'фраз', sum(len(x) for v in data.values() for x in v))

if __name__ == '__main__': asyncio.run(main(sys.argv[1] if len(sys.argv) > 1 else 'narration.json'))
