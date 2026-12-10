# «Слушать курс»: кнопка на странице курса, плеер играет записи уроков подряд, переход к следующему, запоминание места.
import asyncio, os
from playwright.async_api import async_playwright
U = os.environ.get('APP', 'file://'+__import__('os').path.abspath('dist/web/index.html'))
ok_all = True
def check(name, cond, extra=''):
    global ok_all
    ok_all &= bool(cond); print(('PASS ' if cond else 'FAIL ') + name, '' if cond else extra)

async def main():
    errs = []
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); pg = await b.new_page()
        pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        await pg.goto(U + '#/course/ai-analytics'); await pg.wait_for_timeout(2500)
        btn = await pg.query_selector('[data-act="listen"]'); check('кнопка «Слушать курс» на странице курса', btn is not None)
        await btn.click(); await pg.wait_for_timeout(2500)
        st = await pg.evaluate("(()=>{ const b=document.getElementById('listenBar'); return {shown:!!b&&!b.hidden, title:b&&b.querySelector('.lb-title').textContent, playing:Listen.playing} })()")
        check('плеер появился и играет первый урок', st['shown'] and st['playing'], st)
        t1 = st['title']
        await pg.click('#listenBar [data-l="next"]'); await pg.wait_for_timeout(2000)
        t2 = await pg.evaluate("document.querySelector('#listenBar .lb-title').textContent")
        check('кнопка «следующий» включает следующий урок', t2 and t2 != t1, [t1, t2])
        await pg.goto(U + '#/courses'); await pg.wait_for_timeout(1500)
        check('при переходе по сайту звук не прерывается', await pg.evaluate('Listen.playing'))
        await pg.click('#listenBar [data-l="rate"]'); await pg.click('#listenBar [data-l="play"]'); await pg.wait_for_timeout(500)
        pos = await pg.evaluate("JSON.parse(localStorage.getItem('aia:listen'))['ai-analytics']")
        check('место и скорость запоминаются', pos and pos['id'] == 'ai-analytics-1-2' and pos['rate'] == 1.15, pos)
        await pg.reload(); await pg.wait_for_timeout(2000); await pg.goto(U + '#/course/ai-analytics'); await pg.wait_for_timeout(2000)
        lbl = await pg.evaluate("document.querySelector('[data-act=\"listen\"]').textContent")
        check('после перезагрузки кнопка предлагает продолжить', 'Продолж' in lbl or 'Resume' in lbl, lbl)
        await b.close()
    check('нет ошибок страницы', not errs, errs[:3])
    print('ALL PASS' if ok_all else 'SOME FAILED'); return ok_all
if not asyncio.run(main()): raise SystemExit(1)
