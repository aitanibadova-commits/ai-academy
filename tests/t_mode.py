# Режимы урока: простой (по умолчанию для новичка) — можно пройти урок целиком; переключение; скрытый этап по ссылке.
import asyncio, os
from playwright.async_api import async_playwright
U=os.environ.get('APP','file://'+__import__('os').path.abspath('dist/web/index.html'))
T="Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1}})"
BUSY="!document.querySelector('#main [aria-busy=true]')&&document.body.dataset.page==='lesson'&&!!document.querySelector('#l7Path')"
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); errs=[]
    for mobile in (False,True):
      ctx=await b.new_context(viewport={'width':390,'height':800} if mobile else {'width':1280,'height':860},is_mobile=mobile,has_touch=mobile); pg=await ctx.new_page(); pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
      await pg.route('**/*', lambda r: r.fulfill(status=200,body='') if 'pwnedpasswords' in r.request.url else (r.abort() if r.request.url.startswith('http') else r.continue_()))
      await pg.goto(U); await pg.wait_for_timeout(1000); await pg.evaluate(T); await pg.evaluate("location.hash='#/signup'"); await pg.wait_for_timeout(900)
      await pg.fill('#fName','Мария'); await pg.fill('#fEmail','m@ex.com'); await pg.fill('#fPw','Lunar-Otter-58'); await pg.fill('#fPw2','Lunar-Otter-58'); await pg.check('#fTerms'); await pg.click('#authBtn')
      await pg.wait_for_function("document.body.dataset.page==='onboarding'",timeout=40000); await pg.evaluate(T); await pg.click('[data-act=onbSkipAll]'); await pg.wait_for_timeout(800)
      await pg.evaluate(T+"; enroll('ai-foundations'); location.hash='#/lesson/ai-foundations-1-1'"); await pg.wait_for_function(BUSY,timeout=20000); await pg.wait_for_timeout(600)
      tag='m' if mobile else 'd'
      print(tag,'mode',await pg.evaluate("[Store.get().lessonMode, LX.keys.join(','), document.querySelector('.player').classList.contains('simple'), getComputedStyle(document.querySelector('#pRight')).visibility]"))
      await pg.screenshot(path=f'/tmp/shots/lesson_simple_{tag}.png')
      # проходим урок целиком в простом режиме
      for step in range(60):
        st=await pg.evaluate("[LX.keys[LX.ph], LX.inter, document.querySelector('#phNext').disabled, !!Store.get().done['ai-foundations-1-1']]")
        if st[3]: break
        if st[0]=='check' and not st[1]: await pg.evaluate("(()=>{ const L=LESSONS['ai-foundations-1-1']; const q={...Store.get().quiz}; lessonBlocks(L).forEach((b,i)=>{ if(b.type==='quiz') q[L.id+':'+i]=1 }); Store.set({quiz:q}); l7Update() })()")
        if st[0]=='summary' and not st[1]: await pg.click('#l7Complete'); await pg.wait_for_timeout(900); continue
        await pg.evaluate("l7Next()"); await pg.wait_for_timeout(120)
      print(tag,'completed in simple mode', await pg.evaluate("!!Store.get().done['ai-foundations-1-1']"), 'steps', step)
      # переключение в продвинутый
      await pg.evaluate("location.hash='#/lesson/ai-foundations-1-2'"); await pg.wait_for_function(BUSY,timeout=20000); await pg.wait_for_timeout(500)
      await pg.click('.lesson-tools [data-lmode=advanced]'); await pg.wait_for_timeout(700)
      print(tag,'advanced', await pg.evaluate("[Store.get().lessonMode, LX.keys.join(','), document.querySelector('.player').classList.contains('simple')]"))
      await pg.click('.lesson-tools [data-lmode=simple]'); await pg.wait_for_timeout(700)
      await pg.evaluate("location.hash='#/lesson/ai-foundations-1-2?p=podcast'"); await pg.wait_for_timeout(300); await pg.wait_for_function(BUSY,timeout=20000); await pg.wait_for_timeout(900)
      print(tag,'hidden step link', await pg.evaluate("[Store.get().lessonMode, LX.keys[LX.ph], document.querySelector('#toast').innerText.slice(0,70)]"))
      await ctx.close()
    print('ERRORS',errs); await b.close()
asyncio.run(main())
