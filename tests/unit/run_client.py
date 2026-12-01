# Модульные тесты клиента: каждый файл tests/unit/client/*.test.js — в отдельной чистой странице собранного приложения.
# python3 tests/unit/run_client.py [фильтр]
import asyncio, glob, os, sys, json
from playwright.async_api import async_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
U = os.environ.get('APP', 'file://' + os.path.abspath(os.path.join(HERE, '..', '..', 'dist', 'web', 'index.html')))
async def main():
    files = sorted(glob.glob(os.path.join(HERE, 'client', '*.test.js'))); flt = sys.argv[1] if len(sys.argv) > 1 else ''
    files = [f for f in files if flt in os.path.basename(f)]; total = fails = 0
    harness = open(os.path.join(HERE, 'harness.js')).read()
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for f in files:
            ctx = await b.new_context(viewport={'width': 1280, 'height': 800}); pg = await ctx.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
            await pg.route('**/fonts.g*/**', lambda r: r.abort()); await pg.route('**/pwnedpasswords.com/**', lambda r: r.fulfill(status=200, body=''))
            await pg.goto(U); await pg.wait_for_function("typeof Store!=='undefined' && document.querySelector('#main') && document.querySelector('#main').children.length>0", timeout=30000)
            await pg.add_script_tag(content=harness); await pg.add_script_tag(content=open(f).read())
            res = await pg.evaluate("__runTests()")
            for r in res:
                total += 1; fails += 0 if r['ok'] else 1
                print(('PASS' if r['ok'] else 'FAIL'), os.path.basename(f)[:-8], '·', r['name'], '' if r['ok'] else '→ ' + r['err'])
            if errs: print('  ошибки страницы:', errs[:3])
            await ctx.close()
        await b.close()
    print(f'{"ALL PASS" if not fails else "SOME FAILED"} ({total - fails}/{total})'); sys.exit(1 if fails else 0)
asyncio.run(main())
