# Онбординг в 3 шага, пропуск с черновиком, доопрос на дашборде, режим ?ask=
import asyncio, os
from playwright.async_api import async_playwright
U=os.environ.get('APP','file://'+__import__('os').path.abspath('dist/web/index.html'))
T="Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1}})"
async def signup(pg,email):
    await pg.goto(U); await pg.wait_for_timeout(1000); await pg.evaluate(T); await pg.evaluate("location.hash='#/signup'"); await pg.wait_for_timeout(900)
    await pg.fill('#fName','Мария'); await pg.fill('#fEmail',email); await pg.fill('#fPw','Lunar-Otter-58'); await pg.fill('#fPw2','Lunar-Otter-58'); await pg.check('#fTerms'); await pg.click('#authBtn')
    await pg.wait_for_function("document.body.dataset.page==='onboarding'&&!!document.querySelector('#onbStep .onb-q')",timeout=40000); await pg.evaluate(T)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); errs=[]
    for mobile in (False,True):
      ctx=await b.new_context(viewport={'width':390,'height':800} if mobile else {'width':1280,'height':860},is_mobile=mobile,has_touch=mobile); pg=await ctx.new_page(); pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
      await pg.route('**/*', lambda r: r.fulfill(status=200,body='') if 'pwnedpasswords' in r.request.url else (r.abort() if r.request.url.startswith('http') else r.continue_()))
      await signup(pg,'a%d@ex.com'%mobile)
      tag='m' if mobile else 'd'
      print(tag,'step1', await pg.evaluate("[document.querySelector('#onbCount').innerText,[...document.querySelectorAll('#onbStep .onb-q')].map(q=>q.dataset.qid)]"))
      await pg.screenshot(path=f'/tmp/shots/onb_{tag}_1.png',full_page=True)
      await pg.click('#onbNext'); await pg.wait_for_timeout(200); print(tag,'error shown', await pg.evaluate("[...document.querySelectorAll('[data-qerr]')].map(e=>e.textContent).filter(Boolean)"))
      await pg.click('[data-qid=role] .ob-opt >> nth=2'); await pg.click('[data-qid=lang] .ob-opt >> nth=0'); await pg.click('#onbNext'); await pg.wait_for_timeout(300)
      print(tag,'step2', await pg.evaluate("[document.querySelector('#onbCount').innerText,[...document.querySelectorAll('#onbStep .onb-q')].map(q=>q.dataset.qid)]"))
      await pg.click('[data-qid=exp] .ob-opt >> nth=1'); await pg.click('#onbNext'); await pg.wait_for_timeout(300)
      print(tag,'step3', await pg.evaluate("[...document.querySelectorAll('#onbStep .onb-q')].map(q=>q.dataset.qid)"))
      await pg.fill('[data-qid=goals] [data-qsearch]','код'); await pg.wait_for_timeout(100); print(tag,'search', await pg.evaluate("document.querySelectorAll('[data-qid=goals] .ob-opt').length"))
      await pg.fill('[data-qid=goals] [data-qsearch]',''); await pg.click('[data-qid=goals] .ob-opt >> nth=0'); await pg.click('[data-qid=goals] .ob-opt >> nth=3'); await pg.click('[data-qid=time] .ob-opt >> nth=1')
      await pg.screenshot(path=f'/tmp/shots/onb_{tag}_3.png',full_page=True)
      await pg.click('#onbNext'); await pg.wait_for_function("location.hash.indexOf('#/plan')===0",timeout=20000); await pg.wait_for_timeout(800)
      print(tag,'plan', await pg.evaluate("[location.hash, Store.get().plan.courses, Store.get().plan.answers.role, Store.get().plan.answers.exp, (Store.get().plan.answers.goals||[]).length, !!Store.get().program]"))
      # доопрос: после 1 урока
      await pg.evaluate("enroll('ai-foundations'); Store.set(s=>({done:{...s.done,'ai-foundations-1-1':'2026-10-01'}})); location.hash='#/dashboard'"); await pg.wait_for_timeout(1300)
      print(tag,'followup', await pg.evaluate("[!!document.querySelector('.fu-card'), [...document.querySelectorAll('.fu-card .onb-q')].map(q=>q.dataset.qid)]"))
      await pg.evaluate("document.querySelector('.fu-card').scrollIntoView()"); await pg.screenshot(path=f'/tmp/shots/fu_{tag}.png')
      await pg.click('.fu-card [data-qid=outcome] .ob-opt >> nth=0'); await pg.click('.fu-card [data-fu=save]'); await pg.wait_for_timeout(300)
      print(tag,'saved', await pg.evaluate("[Store.get().plan.answers.outcome, Store.get().plan.answers.days, document.querySelector('.fu-card').innerText.slice(0,80)]"))
      await pg.click('.fu-card [data-fu=rebuild]'); await pg.wait_for_timeout(500); print(tag,'rebuild', await pg.evaluate("[!!document.querySelector('.fu-card'), Store.get().plan.updated]"))
      await pg.evaluate("location.hash='#/dashboard'"); await pg.wait_for_timeout(1000); print(tag,'next batch hidden (needs 3 lessons)', not await pg.evaluate("!!document.querySelector('.fu-card')"))
      # ask-mode
      await pg.evaluate("location.hash='#/onboarding?ask=when,days,session'"); await pg.wait_for_timeout(1300)
      print(tag,'ask', await pg.evaluate("[...document.querySelectorAll('#onbStep .onb-q')].map(q=>q.dataset.qid)"), await pg.evaluate("!!document.querySelector('[data-act=onbSkipAll]')"))
      await pg.click('[data-qid=when] .ob-opt >> nth=0'); await pg.click('[data-qid=session] .ob-opt >> nth=1'); await pg.click('#onbNext'); await pg.wait_for_timeout(800)
      print(tag,'ask saved', await pg.evaluate("[location.hash, Store.get().plan.answers.when, Store.get().plan.answers.session]"))
      await ctx.close()
    # пропуск с черновиком
    ctx=await b.new_context(); pg=await ctx.new_page(); pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    await pg.route('**/*', lambda r: r.fulfill(status=200,body='') if 'pwnedpasswords' in r.request.url else (r.abort() if r.request.url.startswith('http') else r.continue_()))
    await signup(pg,'skip@ex.com'); await pg.click('[data-qid=role] .ob-opt >> nth=4'); await pg.click('[data-qid=lang] .ob-opt >> nth=0'); await pg.click('#onbNext'); await pg.wait_for_timeout(300)
    await pg.click('[data-act=onbSkipAll]'); await pg.wait_for_timeout(1200)
    print('skip', await pg.evaluate("[location.hash, Store.get().plan.answers.role, Store.get().plan.answers.exp, Store.get().onbDraft]"))
    print('ERRORS',errs); await b.close()
asyncio.run(main())
