# Какие страницы читают контент уроков (PRO/PRO_X/NARR…) и каких уроков. Нужен для правил ленивой загрузки.
import asyncio, json, os, sys, collections
from playwright.async_api import async_playwright
U=os.environ.get('APP','file://'+__import__('os').path.abspath('dist/instr.html'))
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':860}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)[:160]))
    await pg.route('**/*', lambda r: r.fulfill(status=200,body='') if 'pwnedpasswords' in r.request.url else (r.abort() if r.request.url.startswith('http') else r.continue_()))
    await pg.goto(U); await pg.wait_for_timeout(1500); await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000)
    T="Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1},lessonMode:'advanced'})"; await pg.evaluate(T)
    async def visit(h,wait=700):
      await pg.evaluate(f"location.hash={json.dumps(h)}"); await pg.wait_for_timeout(wait); await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000)
    for h in ['#/','#/courses','#/course/ai-foundations','#/course/ai-foundations/program','#/models','#/tools','#/prompts','#/projects','#/community','#/practice','#/simulator','#/admin','#/studio','#/signup']: await visit(h)
    await pg.fill('#fName','Мария'); await pg.fill('#fEmail','m@ex.com'); await pg.fill('#fPw','Lunar-Otter-58'); await pg.fill('#fPw2','Lunar-Otter-58'); await pg.check('#fTerms'); await pg.click('#authBtn'); await pg.wait_for_function("document.body.dataset.page!=='signup'",timeout=40000); await pg.wait_for_timeout(3500)
    await pg.evaluate(T); await visit('#/onboarding'); await pg.click('[data-act=onbSkipAll]'); await pg.wait_for_timeout(1500)
    await pg.evaluate(T+"; COURSES.forEach(c=>enroll(c.slug)); Store.set({lastLesson:'ai-foundations-2-1'})")
    user=['#/','#/dashboard','#/plan','#/program','#/progress','#/portfolio','#/my-courses','#/mentor','#/signals','#/review','#/exam/1','#/exam/final','#/projects/pr1','#/practice/p1','#/course/ai-foundations','#/course/ai-foundations/program','#/course/ai-foundations/practice','#/course/prompt-engineering','#/studio']+[f'#/account?tab={t}' for t in ['profile','memory','learning','media','files','storage','security','settings','data']]
    for h in user: await visit(h)
    for lid in ['ai-foundations-2-1','ai-foundations-6-1','prompt-engineering-1-1']:
      keys=await pg.evaluate(f"(typeof Lazy!=='undefined'?Lazy.need('lesson'):Promise.resolve()).then(()=>PHASES_FOR(LESSONS['{lid}']))")
      for k in keys: await visit(f'#/lesson/{lid}?p={k}',600)
    # поиск
    await visit('#/courses'); await pg.evaluate("document.querySelector('[data-act=search]').click()"); await pg.wait_for_timeout(300); await pg.fill('#searchInput','температура'); await pg.wait_for_timeout(800)
    acc=await pg.evaluate("window.__acc")
    await b.close()
  titles=json.load(open('tools/lesson_files.json')); t2id={t:i for t,i,_ in titles}
  by=collections.defaultdict(set)
  for route,mp,k in acc: by[route.split('?')[0] if not route.startswith('#/lesson') else route.split('?')[0]].add(t2id.get(k,k))
  for r,ks in by.items(): print(r, len(ks), sorted(ks)[:5] if len(ks)>5 else sorted(ks))
  print('ERR',errs[:8])
asyncio.run(main())
