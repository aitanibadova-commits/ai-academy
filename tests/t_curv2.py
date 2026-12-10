# Программа v2: прогресс, сохранённый по старым id уроков, переносится на новые id при загрузке (CURRICULUM_MOVES, Store.migrate).
# Запуск: python3 tests/t_curv2.py   (APP=<url сборки>, по умолчанию dist/web/index.html)
import asyncio, os, json
from playwright.async_api import async_playwright
U = os.environ.get('APP', 'file://'+__import__('os').path.abspath('dist/web/index.html'))
ok_all = True
def check(name, cond, extra=''):
    global ok_all
    ok_all &= bool(cond); print(('PASS ' if cond else 'FAIL ') + name, extra if not cond else '')

OLD = {'done': {'prompt-engineering-2-1': 1, 'prompt-engineering-1-1': 1, 'prompt-engineering-3-2': 1, 'prompt-engineering-3-3': 1,
                'ai-foundations-4-3': 1, 'ai-foundations-1-1': 1, 'ai-marketing-3-3': 1},
       'phases': {'prompt-engineering-2-1': {'video': 1}}, 'lastLesson': 'prompt-engineering-3-2', 'xp': 140}

async def main():
    errs = []
    async with async_playwright() as p:
        b = await p.chromium.launch(); ctx = await b.new_context(); pg = await ctx.new_page()
        pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        await pg.goto(U); await pg.wait_for_timeout(1200)
        await pg.evaluate("""o=>{ localStorage.setItem('aia:state:guest:progress', JSON.stringify(o)); localStorage.setItem('aia:state:guest:meta', JSON.stringify({_ts:1})) }""", OLD)
        await pg.reload(); await pg.wait_for_timeout(1500)
        s = await pg.evaluate("(()=>{ const s=Store.get(); return {done:s.done, phases:s.phases, last:s.lastLesson, curV:s.curV, xp:s.xp} })()")
        d = s['done']
        check('урок «Few-shot» (был 2-1) засчитан под новым id 2-3', d.get('prompt-engineering-2-3') == 1, d)
        check('объединённый урок «XML-теги и шаблоны» засчитан (был 3-2 и 3-3)', d.get('prompt-engineering-2-1') == 1, d)
        check('урок «Безопасность» в AI Pro переехал с 4-3 на 4-4', d.get('ai-foundations-4-4') == 1 and 'ai-foundations-4-3' not in d, d)
        check('новые уроки не засчитаны случайно (1-1, 3-2, 3-3 в Prompt Engineering)', not any(k in d for k in ['prompt-engineering-1-1', 'prompt-engineering-3-2', 'prompt-engineering-3-3']), d)
        check('неизменённые id сохранились', d.get('ai-foundations-1-1') == 1)
        check('удалённый урок «Рерайт» убран из прогресса', 'ai-marketing-3-3' not in d or d.get('ai-marketing-3-3') is None, d)
        check('этапы урока перенесены вместе с ним', (s['phases'] or {}).get('prompt-engineering-2-3') == {'video': 1}, s['phases'])
        check('последний урок указывает на новый id', s['last'] == 'prompt-engineering-2-1', s['last'])
        check('отметка версии программы и XP на месте', s['curV'] == 2 and s['xp'] == 140, s)
        await pg.reload(); await pg.wait_for_timeout(1200)
        d2 = await pg.evaluate('Store.get().done')
        check('повторная загрузка не переносит второй раз', d2 == d, d2)
        await b.close()
    check('нет ошибок страницы', not errs, errs[:3])
    print('ALL PASS' if ok_all else 'SOME FAILED'); return ok_all
if not asyncio.run(main()): raise SystemExit(1)
