# Сравнение двух сборок: один и тот же сценарий, текст #main на каждой странице должен совпасть.
# python3 tests/compare.py <url A> <url B> [mobile]
import asyncio, json, sys, difflib
from playwright.async_api import async_playwright
T="Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1,simulator:1,practice:1}})"
async def run(p,url,mobile):
  b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':390,'height':800} if mobile else {'width':1280,'height':860},is_mobile=mobile)
  await ctx.add_init_script("Math.random=(()=>{let s=42;return()=>{s=(s*16807)%2147483647;return (s-1)/2147483646}})(); const __D=Date; Date.now=()=>1790900000000;")
  pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:160]))
  await pg.route('**/*', lambda r: r.fulfill(status=200,body='') if 'pwnedpasswords' in r.request.url else (r.abort() if r.request.url.startswith('http') else r.continue_()))
  await pg.goto(url); await pg.wait_for_timeout(1500); await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000); await pg.evaluate(T)
  out={}
  async def visit(h,w=900):
    # ждём, пока страница отрисуется и текст перестанет меняться (анимации переходов, ленивая загрузка)
    await pg.evaluate(f"location.hash={json.dumps(h)}"); await pg.wait_for_timeout(300); prev=None; same=0
    for _ in range(80):
      await pg.wait_for_timeout(150); cur=await pg.evaluate("document.querySelector('#main [aria-busy=true]')?null:document.querySelector('#main').innerText")
      if cur is not None and cur==prev: same+=1
      else: same=0
      prev=cur
      if same>=4: break
    out[h]=prev or ''
  for h in ['#/','#/courses','#/course/ai-foundations','#/course/ai-foundations/program','#/models','#/tools','#/prompts','#/projects','#/practice','#/admin','#/studio','#/signup']: await visit(h)
  await pg.fill('#fName','Мария'); await pg.fill('#fEmail','m@ex.com'); await pg.fill('#fPw','Lunar-Otter-58'); await pg.fill('#fPw2','Lunar-Otter-58'); await pg.check('#fTerms'); await pg.click('#authBtn'); await pg.wait_for_function("document.body.dataset.page!=='signup'",timeout=40000); await pg.wait_for_timeout(3500)
  await pg.evaluate(T); await visit('#/onboarding'); await pg.click('[data-act=onbSkipAll]'); await pg.wait_for_timeout(1500)
  await pg.evaluate(T+"; COURSES.forEach(c=>enroll(c.slug)); Store.set({lastLesson:'ai-foundations-2-1'})")
  for h in ['#/','#/dashboard','#/plan','#/program','#/progress','#/portfolio','#/my-courses','#/signals','#/review','#/exam/1','#/exam/final','#/course/ai-foundations/program','#/course/prompt-engineering','#/studio']+[f'#/account?tab={t}' for t in ['profile','learning','media','files','storage','settings']]: await visit(h)
  for lid in ['ai-foundations-1-1','ai-foundations-3-2','ai-foundations-6-1','prompt-engineering-1-1']:
    for k in await pg.evaluate(f"(typeof Lazy!=='undefined'?Lazy.need('lesson'):Promise.resolve()).then(()=>PHASES_FOR(LESSONS['{lid}']))"): await visit(f'#/lesson/{lid}?p={k}',800)
  # английская версия урока: тексты через tx()/$t() должны переключаться так же
  await pg.evaluate("Store.set({courseLang:{'ai-foundations':'en'}})")
  for k in await pg.evaluate("(typeof Lazy!=='undefined'?Lazy.need('lesson'):Promise.resolve()).then(()=>PHASES_FOR(LESSONS['ai-foundations-2-1']))"): await visit(f'#/lesson/ai-foundations-2-1?p={k}&en=1',800)
  miss=await pg.evaluate("typeof I18N!=='undefined'?[...I18N.missing]:[]")
  if miss: errs.append('i18n missing: '+','.join(miss[:10]))
  await b.close(); return out,errs
async def main():
  a,b=sys.argv[1],sys.argv[2]; mobile=len(sys.argv)>3
  async with async_playwright() as p:
    (A,ea),(B,eb)=await asyncio.gather(run(p,a,mobile),run(p,b,mobile))
  same=0
  for h in A:
    if A[h]==B.get(h): same+=1; continue
    print('DIFF',h); d=list(difflib.unified_diff(A[h].split('\n'),B.get(h,'').split('\n'),lineterm='',n=0))[2:14]; print('\n'.join('   '+x[:160] for x in d))
  print('same',same,'/',len(A),'errors A',ea[:3],'B',eb[:3])
asyncio.run(main())
