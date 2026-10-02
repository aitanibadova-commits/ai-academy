#!/usr/bin/env python3
"""Генерирует data/lesson-meta.js — сводку по урокам, которая нужна страницам без загрузки контента:
длительность (mins) для RU/EN, тип урока, список этапов, признак «AI Pro», итоговый проект, число вопросов экзаменов.
Запускать после изменения контента уроков: python3 tools/gen_meta.py <путь к собранному одному файлу ДО ленивой загрузки>"""
import asyncio, json, sys, os
from playwright.async_api import async_playwright
SRC = sys.argv[1]; OUT = sys.argv[2]
JS = """(lg)=>{ const out={}; Object.values(LESSONS).forEach(L=>{ out[L.id]={mins:L.mins,type:lessonType(L),phases:PHASES_FOR(L),pro:!!isPro(L),capstone:!!PRO[L.title]?.lab?.capstone} }); 
 const ex={}; [1,2,3,4,5,'final'].forEach(m=>{ try{ ex[m]=examQuestions(m).length }catch(e){ ex[m]=null } });
 const keys={pro:Object.keys(PRO),proEn:Object.keys(PRO_EN),x:Object.keys(PRO_X),xEn:Object.keys(PRO_X_EN),narr:Object.keys(NARR),narrEn:Object.keys(NARR_EN)};
 return {lessons:out,exams:ex,keys,titles:Object.fromEntries(Object.values(LESSONS).map(L=>[L.title,L.id]))} }"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); res = {}
        for lg in ['ru', 'en']:
            ctx = await b.new_context(); pg = await ctx.new_page()
            await pg.route('**/dexie*', lambda r: r.abort()); await pg.route('**/three.min.js', lambda r: r.abort()); await pg.route('**/fonts.g*/**', lambda r: r.abort())
            await pg.goto('file://' + SRC); await pg.wait_for_timeout(800)
            if lg == 'en':
                await pg.evaluate("Store.set({courseLang:{'ai-foundations':'en'}})"); await pg.reload(); await pg.wait_for_timeout(800)
            res[lg] = await pg.evaluate(JS, lg); await ctx.close()
        await b.close()
    ru, en = res['ru'], res['en']
    meta = {}
    for lid, m in ru['lessons'].items():
        if not m['pro']: continue  # у остальных уроков нет отдельного контента — их считают на лету
        e = en['lessons'][lid]
        d = {'mins': m['mins'] if m['mins'] == e['mins'] else {'ru': m['mins'], 'en': e['mins']},
             'type': m['type'], 'phases': m['phases']}
        if e['phases'] != m['phases']: d['phasesEn'] = e['phases']
        if e['type'] != m['type']: d['typeEn'] = e['type']
        if m['pro']: d['pro'] = 1
        if m['capstone']: d['capstone'] = 1
        meta[lid] = d
    exams = ru['exams'] if ru['exams'] == en['exams'] else {'ru': ru['exams'], 'en': en['exams']}
    titles = ru['titles']; k = ru['keys']
    orphans = {n: [t for t in k[n] if t not in titles] for n in k}
    with open(OUT, 'w', encoding='utf-8') as f:
        f.write('/* data/lesson-meta.js — сводка по урокам (генерируется tools/gen_meta.py из контента; вручную не править).\n'
                '   Нужна страницам каталога, кабинета и курса, чтобы не загружать тексты уроков. */\n')
        f.write('const LESSON_META=' + json.dumps(meta, ensure_ascii=False, separators=(',', ':')) + ';\n')
        f.write('const EXAM_META=' + json.dumps(exams, ensure_ascii=False) + ';\n')
    print('lessons', len(meta), 'exams', exams, 'orphans', {n: v for n, v in orphans.items() if v})
asyncio.run(main())
