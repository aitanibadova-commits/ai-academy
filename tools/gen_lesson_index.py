#!/usr/bin/env python3
"""Генерирует src/js/data/lesson-index.js: какие файлы контента есть и метаданные уроков, нужные ДО загрузки контента
(длительность урока, «pro»-урок, итоговый проект). Метаданные считаются настоящим кодом приложения в браузере
по полной (одно-файловой) сборке, поэтому совпадают с тем, что приложение считало раньше при старте.
Запускать после изменения контента уроков:  python3 tools/gen_lesson_index.py <url одно-файловой сборки с полным контентом>"""
import asyncio, json, os, sys
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
async def main(url):
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page()
    await pg.route('**/*', lambda r: r.abort() if r.request.url.startswith('http') else r.continue_())
    await pg.goto(url); await pg.wait_for_timeout(1500)
    # контент уроков в одно-файловой сборке «спит» до первого захода — будим всё, иначе PRO пуст
    await pg.evaluate("""async()=>{ await Promise.all(Object.keys(window.__LAZY||{}).map(g=>Lazy.need(g).catch(()=>0)));
      for(const el of [...document.querySelectorAll('script[type="text/plain"][data-lazy^="data/"]')]) await Lazy.script(el.dataset.lazy).catch(()=>0) }""")
    await pg.wait_for_timeout(500)
    meta=await pg.evaluate("""(()=>{ const o={}; Object.values(LESSONS).forEach(L=>{ if(L.course==='ai-foundations'&&PRO[L.title]) o[L.id]={mins:L.mins,pro:1,capstone:PRO[L.title]?.lab?.capstone?1:0} }); return o })()""")
    await b.close()
  if not meta: raise SystemExit('LESSON_META пуст — контент уроков не загрузился, файл не перезаписан')
  files=json.load(open(os.path.join(ROOT,'tools','lesson_files.json')))
  js='/* СГЕНЕРИРОВАНО tools/gen_lesson_index.py — не править руками.\n'
  js+='   LESSON_FILES — где лежит контент урока (по русскому названию урока, как ключи PRO/PRO_X/NARR).\n'
  js+='   LESSON_META  — то, что нужно знать об уроке ДО загрузки его контента: длительность, «pro»-урок, итоговый проект. */\n'
  js+='const LESSON_FILES='+json.dumps({t:f for t,_,f in files},ensure_ascii=False,indent=0)+';\n'
  js+='const LESSON_META='+json.dumps(meta,ensure_ascii=False,indent=0)+';\n'
  open(os.path.join(ROOT,'src','js','data','lesson-index.js'),'w',encoding='utf-8').write(js)
  print('meta',len(meta))
asyncio.run(main(sys.argv[1]))
