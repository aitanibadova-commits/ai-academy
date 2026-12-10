# Этапы 6–7: модалки вместо prompt/confirm, туры тренажёра и симулятора, «Объясни проще», локальный режим, диагностика, фолбэки
import asyncio, os
from playwright.async_api import async_playwright
U=os.environ.get('APP','file://'+__import__('os').path.abspath('dist/web/index.html'))
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); errs=[]; dialogs=[]
    ctx=await b.new_context(viewport={'width':1280,'height':860}); pg=await ctx.new_page(); pg.on('pageerror',lambda e:errs.append(str(e)[:200])); pg.on('dialog',lambda d:(dialogs.append(d.message),asyncio.ensure_future(d.dismiss())))
    # HIBP недоступен (abort) — регистрация должна пройти с уведомлением
    await pg.route('**/*', lambda r: r.abort() if r.request.url.startswith('http') else r.continue_())
    await pg.goto(U); await pg.wait_for_timeout(1000)
    print('banner on home', await pg.evaluate("!!document.querySelector('.sys-banner')"))
    await pg.click('.sys-banner [data-sb=more]'); await pg.wait_for_timeout(300); print('banner modal', await pg.evaluate("document.querySelector('#modal.open h2')?.innerText"))
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
    # тур тренажёра для гостя
    await pg.evaluate("location.hash='#/practice'"); await pg.wait_for_timeout(2600)
    print('practice tour', await pg.evaluate("[!!document.querySelector('#tour'), document.querySelector('#tour [data-t=n]')?.innerText, document.querySelector('#tour .tour-card')?.innerText.slice(0,60)]"))
    await pg.screenshot(path='/tmp/shots/tour_practice.png')
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)
    await pg.evaluate("location.hash='#/signup'"); await pg.wait_for_timeout(900)
    await pg.fill('#fName','Мария'); await pg.fill('#fEmail','m@ex.com'); await pg.fill('#fPw','Lunar-Otter-58'); await pg.fill('#fPw2','Lunar-Otter-58'); await pg.check('#fTerms'); await pg.click('#authBtn')
    await pg.wait_for_timeout(1500); print('hibp toast', await pg.evaluate("[...document.querySelectorAll('#toast .toast-msg')].map(x=>x.textContent)"))
    await pg.wait_for_function("document.body.dataset.page==='onboarding'",timeout=40000); await pg.click('[data-act=onbSkipAll]'); await pg.wait_for_timeout(1200)
    await pg.evaluate("Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1}})")
    # тур симулятора при первом заходе
    await pg.evaluate("location.hash='#/simulator'"); await pg.wait_for_timeout(2600)
    print('sim tour', await pg.evaluate("[!!document.querySelector('#tour'), document.querySelector('#tour .tour-card')?.innerText.slice(0,40)]"))
    await pg.screenshot(path='/tmp/shots/tour_sim.png'); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)
    await pg.click('[data-act=howTo]'); await pg.wait_for_timeout(800); print('howTo reopens', await pg.evaluate("!!document.querySelector('#tour')")); await pg.keyboard.press('Escape')
    # память: модалка вместо prompt
    await pg.evaluate("location.hash='#/account?tab=memory'"); await pg.wait_for_timeout(1500)
    await pg.click('[data-act=memAdd]'); await pg.wait_for_timeout(300)
    print('prompt modal', await pg.evaluate("[document.querySelector('#modal.open h2')?.innerText, document.activeElement?.id]"))
    await pg.keyboard.press('Enter'); await pg.wait_for_timeout(200); print('empty validation', await pg.evaluate("document.querySelector('#dlgErr').innerText"))
    await pg.fill('#dlgIn','Веду отчёты в таблицах'); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(600)
    print('memory saved', await pg.evaluate("(Store.get().memory||[]).some(m=>m.text==='Веду отчёты в таблицах')"), 'modal closed', not await pg.evaluate("!!document.querySelector('#modal.open')"))
    # фокус возвращается на кнопку
    await pg.click('[data-act=memAdd]'); await pg.wait_for_timeout(300); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
    print('focus returned', await pg.evaluate("document.activeElement?.dataset?.act"))
    # Tab не выходит из модалки
    await pg.click('[data-act=memAdd]'); await pg.wait_for_timeout(300)
    for i in range(6): await pg.keyboard.press('Tab')
    print('focus trapped', await pg.evaluate("!!document.activeElement.closest('#modal')")); await pg.keyboard.press('Escape')
    # confirm: сброс прогресса — отмена ничего не делает
    await pg.evaluate("location.hash='#/account?tab=data'"); await pg.wait_for_timeout(1500)
    has=await pg.evaluate("!!document.querySelector('[data-act=resetProgress]')")
    if has:
      await pg.click('[data-act=resetProgress]'); await pg.wait_for_timeout(300); print('confirm modal', await pg.evaluate("document.querySelector('#modal.open h2')?.innerText"))
      await pg.click('#modal [data-dlg=cancel]'); await pg.wait_for_timeout(300); print('plan kept', await pg.evaluate("!!Store.get().plan"))
    # диагностика
    await pg.evaluate("ErrorLog.add('test','Проверка журнала',{warn:true}); location.hash='#/account?tab=diagnostics'"); await pg.wait_for_timeout(1500)
    print('diagnostics', await pg.evaluate("[document.querySelectorAll('.diag-list li').length, document.querySelector('.diag-env')?.innerText.slice(0,60)]"))
    await pg.screenshot(path='/tmp/shots/diag.png')
    # «Объясни проще» у раздела теории
    await pg.evaluate("enroll('ai-foundations'); location.hash='#/lesson/ai-foundations-1-1?p=theory'"); await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')&&!!document.querySelector('[data-explain]')",timeout=20000)
    await pg.click('[data-explain]'); await pg.wait_for_timeout(600)
    print('explain simpler', await pg.evaluate("[!!document.querySelector('#slowHost .slow'), LX.slowSec]"))
    print('native dialogs', dialogs, 'ERRORS', errs); await b.close()
asyncio.run(main())
