# Заголовки вкладки на всех страницах, прокрутка при «Назад», закрытие нижнего листа
import asyncio, os, json
from playwright.async_api import async_playwright
U=os.environ.get('APP','file://'+__import__('os').path.abspath('dist/web/index.html'))
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':800}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    await pg.route('**/*', lambda r: r.fulfill(status=200,body='') if 'pwnedpasswords' in r.request.url else (r.abort() if r.request.url.startswith('http') else r.continue_()))
    await pg.goto(U); await pg.wait_for_timeout(800); await pg.evaluate("Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1,simulator:1,practice:1}})")
    titles={}
    async def visit(h):
      await pg.evaluate(f"location.hash={json.dumps(h)}"); await pg.wait_for_timeout(900); await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000); titles[h]=await pg.title()
    for h in ['#/','#/courses','#/course/ai-foundations','#/models','#/model/claude','#/tools','#/prompts','#/projects','#/community','#/practice','#/admin','#/signup','#/login','#/reset','#/nope','#/studio']: await visit(h)
    # прокрутка при «Назад»
    await visit('#/prompts'); await pg.evaluate("window.scrollTo(0,2400)"); await pg.wait_for_timeout(300)
    await pg.evaluate("location.hash='#/tools'"); await pg.wait_for_timeout(1200); y0=await pg.evaluate("scrollY")
    await pg.go_back(); await pg.wait_for_timeout(1500); print('back restores scroll', await pg.evaluate("[location.hash, Math.round(scrollY)]"), 'new page started at', y0)
    await pg.evaluate("location.hash='#/signup'"); await pg.wait_for_timeout(900)
    await pg.fill('#fName','Мария'); await pg.fill('#fEmail','m@ex.com'); await pg.fill('#fPw','Lunar-Otter-58'); await pg.fill('#fPw2','Lunar-Otter-58'); await pg.check('#fTerms'); await pg.click('#authBtn')
    await pg.wait_for_function("document.body.dataset.page==='onboarding'",timeout=40000); titles['#/onboarding']=await pg.title(); await pg.click('[data-act=onbSkipAll]'); await pg.wait_for_timeout(900)
    await pg.evaluate("enroll('ai-foundations'); Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1,simulator:1,practice:1}})")
    for h in ['#/dashboard','#/plan','#/program','#/progress','#/portfolio','#/my-courses','#/mentor','#/signals','#/review','#/exam/1','#/account','#/simulator','#/practice/p1','#/projects/pr1','#/lesson/ai-foundations-1-1']: await visit(h)
    for h,t in titles.items(): print(f'{h:30s} {t}')
    print('bad titles', [h for h,t in titles.items() if 'undefined' in t or t.strip()=='' ])
    # нижний лист на телефоне
    await pg.set_viewport_size({'width':390,'height':780}); await pg.evaluate("Store.set({lessonMode:'advanced'}); Router.render()"); await pg.wait_for_timeout(1200)
    await pg.click('.lesson-mobile-bar [data-t="#pRight"]'); await pg.wait_for_timeout(400); print('focus in sheet', await pg.evaluate("document.activeElement.className"))
    await pg.click('#pRight .sheet-x'); await pg.wait_for_timeout(400); print('sheet closed', not await pg.evaluate("!!document.querySelector('.sheet-open')"), 'focus back', await pg.evaluate("document.activeElement.dataset.t"))
    print('ERRORS',errs); await b.close()
asyncio.run(main())
