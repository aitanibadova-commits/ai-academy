# Интервальное повторение после урока: завершили урок → до трёх его вопросов в колоде на завтра;
# в день повторения страница «Повторение» показывает их; верный ответ переносит вопрос на 3 дня, затем на 7.
import asyncio, os, json
from playwright.async_api import async_playwright
U = os.environ.get('APP', 'file://'+__import__('os').path.abspath('dist/web/index.html'))
ok_all = True
def check(name, cond, extra=''):
    global ok_all
    ok_all &= bool(cond); print(('PASS ' if cond else 'FAIL ') + name, '' if cond else extra)

async def main():
    errs = []
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        T = "Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1}})"
        await pg.route('**/*', lambda r: r.fulfill(status=200, body='') if 'pwnedpasswords' in r.request.url else (r.abort() if r.request.url.startswith('http') else r.continue_()))
        await pg.goto(U); await pg.wait_for_timeout(1000); await pg.evaluate(T); await pg.evaluate("location.hash='#/signup'"); await pg.wait_for_timeout(900)
        await pg.fill('#fName', 'Мария'); await pg.fill('#fEmail', 'r@ex.com'); await pg.fill('#fPw', 'Lunar-Otter-58'); await pg.fill('#fPw2', 'Lunar-Otter-58'); await pg.check('#fTerms'); await pg.click('#authBtn')
        await pg.wait_for_function("document.body.dataset.page==='onboarding'", timeout=40000); await pg.evaluate(T); await pg.click('[data-act=onbSkipAll]'); await pg.wait_for_timeout(800)
        await pg.evaluate(T + "; enroll('ai-foundations'); enroll('ai-business')")
        for lid in ['ai-foundations-1-1', 'ai-business-1-1']:
            await pg.goto(U + '#/lesson/' + lid); await pg.wait_for_timeout(2500)
            await pg.evaluate("id=>Actions.complete({dataset:{id}})", lid); await pg.wait_for_timeout(400)
        R = await pg.evaluate("Store.get().review")
        a = [k for k in R if k.startswith('ai-foundations-1-1:')]; c = [k for k in R if k.startswith('ai-business-1-1:')]
        tomorrow = await pg.evaluate("addDays(1)")
        check('после урока AI Pro в колоде три его вопроса', len(a) == 3, R)
        check('после обычного урока его вопросы тоже в колоде', len(c) >= 1, R)
        check('первое повторение — завтра', all(R[k]['due'] == tomorrow for k in a + c), R)
        await pg.evaluate("Store.set(s=>{ const r={...s.review}; Object.keys(r).forEach(k=>r[k]={...r[k],due:today()}); return {review:r} })")
        await pg.goto(U + '#/review'); await pg.wait_for_timeout(2500)
        q = await pg.evaluate("(document.querySelector('.review-card p')||{}).textContent||''")
        check('страница «Повторение» показывает вопрос урока', len(q) > 15, q)
        right = await pg.evaluate("(()=>{ const k=reviewDue().filter(quizByKey)[0]; return quizByKey(k).b.a })()")
        await pg.click('.review-card [data-j="%d"]' % right); await pg.wait_for_timeout(300)
        k0 = await pg.evaluate("reviewDue().filter(quizByKey)[0]")
        st = await pg.evaluate("Store.get().review")
        moved = [k for k, v in st.items() if v['box'] == 1]
        check('верный ответ переносит вопрос на 3 дня', len(moved) == 1 and st[moved[0]]['due'] == await pg.evaluate("addDays(3)"), st)
        await b.close()
    check('нет ошибок страницы', not errs, errs[:3])
    print('ALL PASS' if ok_all else 'SOME FAILED'); return ok_all
if not asyncio.run(main()): raise SystemExit(1)
