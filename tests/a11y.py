# Доступность: поля без подписи, кнопки без имени, видимость фокуса, клавиатура в модалках. python3 tests/a11y.py
import asyncio, os, json, collections
from playwright.async_api import async_playwright
U=os.environ.get('APP','file://'+__import__('os').path.abspath('dist/web/index.html'))
JS=r"""()=>{ const name=e=>e.getAttribute('aria-label')||e.getAttribute('aria-labelledby')||e.title||(e.id&&document.querySelector(`label[for="${CSS.escape(e.id)}"]`)?.textContent)||e.closest('label')?.textContent||'';
 const vis=e=>e.offsetParent!==null||getComputedStyle(e).position==='fixed';
 const f=[...document.querySelectorAll('input:not([type=hidden]),textarea,select')].filter(vis).filter(e=>!name(e).trim()&&!(e.placeholder&&e.closest('.composer'))).map(e=>(e.id||e.name||e.className||e.type).toString().slice(0,30));
 const b=[...document.querySelectorAll('button,a[href],[role=button]')].filter(vis).filter(e=>!(e.textContent.trim()||e.getAttribute('aria-label')||e.title||e.querySelector('img[alt]'))).map(e=>(e.id||e.className||e.tagName).toString().slice(0,30));
 const desc=[...document.querySelectorAll('[aria-invalid=true]')].filter(e=>!e.getAttribute('aria-describedby')).map(e=>e.id||e.name);
 const mob=[...document.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=file]):not([type=hidden]),textarea')].filter(vis).filter(e=>!e.getAttribute('enterkeyhint')).map(e=>e.id||e.name||e.className);
 return {unlabeled:f,unnamedButtons:b,invalidNoDesc:desc,noEnterkeyhint:mob} }"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':860}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    await pg.route('**/*', lambda r: r.fulfill(status=200,body='') if 'pwnedpasswords' in r.request.url else (r.abort() if r.request.url.startswith('http') else r.continue_()))
    await pg.goto(U); await pg.wait_for_timeout(800); T="Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1,simulator:1,practice:1}}); try{localStorage.setItem('aia:localBannerOk','1')}catch(e){}"; await pg.evaluate(T)
    agg=collections.defaultdict(set)
    async def visit(h):
      await pg.evaluate(f"location.hash={json.dumps(h)}"); await pg.wait_for_timeout(1000); await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000); await pg.wait_for_timeout(300)
      r=await pg.evaluate(JS)
      for k,v in r.items():
        for x in v: agg[k].add(h.split('?')[0]+' '+x)
    for h in ['#/','#/courses','#/prompts','#/practice','#/tools','#/login','#/reset','#/signup']: await visit(h)
    # ошибки формы регистрации
    await pg.click('#authBtn'); await pg.wait_for_timeout(400); r=await pg.evaluate(JS); [agg[k].add('#/signup(err) '+x) for k,v in r.items() for x in v]
    await pg.fill('#fName','Мария'); await pg.fill('#fEmail','m@ex.com'); await pg.fill('#fPw','Lunar-Otter-58'); await pg.fill('#fPw2','Lunar-Otter-58'); await pg.check('#fTerms'); await pg.click('#authBtn')
    await pg.wait_for_function("document.body.dataset.page==='onboarding'",timeout=40000); await visit('#/onboarding'); await pg.click('[data-act=onbSkipAll]'); await pg.wait_for_timeout(900)
    await pg.evaluate(T+"; enroll('ai-foundations'); Store.set({lessonMode:'advanced'})")
    for h in ['#/dashboard','#/simulator','#/mentor','#/account?tab=profile','#/account?tab=memory','#/account?tab=security','#/account?tab=settings','#/account?tab=files','#/lesson/ai-foundations-1-1?p=practice','#/lesson/ai-foundations-1-1?p=lab','#/admin']: await visit(h)
    await b.close()
  for k,v in agg.items(): print(k,len(v)); [print('   ',x) for x in sorted(v)[:40]]
  print('ERRORS',errs)
asyncio.run(main())
