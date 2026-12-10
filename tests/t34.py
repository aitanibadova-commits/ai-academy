import asyncio
from playwright.async_api import async_playwright
S='/tmp/aia'
import os; U=os.environ.get('APP','file://'+__import__('os').path.abspath('dist/web/index.html'))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"]); pg=await (await b.new_context(viewport={'width':1600,'height':950})).new_page()
        errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.route('**/dexie*',lambda r:r.abort()); await pg.route('**/three.min.js',lambda r:r.abort())
        await pg.goto(U+'#/signup'); await pg.wait_for_timeout(1000); await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000)
        await pg.fill('#fName','Мария'); await pg.fill('#fEmail','m@ex.com'); await pg.fill('#fPw','Secret123'); await pg.fill('#fPw2','Secret123'); await pg.check('#fTerms'); await pg.click('#authBtn'); await pg.wait_for_function("document.body.dataset.page!=='signup'",timeout=40000); await pg.wait_for_timeout(1300)
        await pg.click('[data-act=onbSkipAll]'); await pg.wait_for_timeout(900)
        await pg.evaluate("enroll('ai-foundations'); Store.set({lessonMode:'advanced',tourDone:1,tours:{home:1,dashboard:1,course:1,lesson2:1,account:1},lessonMode:'advanced'}); location.hash='#/lesson/ai-foundations-1-1?p=podcast'"); await pg.wait_for_timeout(1500); await pg.wait_for_function("document.body.dataset.page==='lesson'&&!!document.querySelector('#l7Path')&&!document.querySelector('#main [aria-busy=true]')",timeout=30000)
        await pg.set_input_files('[data-p=up]', S+'/test.mp3'); await pg.wait_for_timeout(2000)
        print('audio', await pg.evaluate("document.querySelector('[data-p=mode]').textContent"), await pg.evaluate("document.querySelector('[data-p=dur]').textContent"))
        await pg.click('[data-p=play]'); await pg.wait_for_timeout(2500); print('t', await pg.evaluate("document.querySelector('[data-p=time]').textContent"))
        await pg.click('[data-p=play]')
        # selection bar
        await pg.evaluate("""(()=>{const s=document.querySelector('.pod-line span'); const r=document.createRange(); r.selectNodeContents(s); const sel=getSelection(); sel.removeAllRanges(); sel.addRange(r); s.dispatchEvent(new MouseEvent('mouseup',{bubbles:true}))})()"""); await pg.wait_for_timeout(300)
        print('selbar', await pg.evaluate("!!document.querySelector('.sel-bar')")); await pg.screenshot(path=S+'/v7_selbar.png')
        await pg.click('[data-sb=note]'); await pg.wait_for_timeout(300); print('lib', await pg.evaluate("(Store.get().library||[]).length"), 'tsn', await pg.evaluate("(Work.get('ai-foundations-1-1').tsn||[]).length"))
        # right panel notes & jump
        await pg.evaluate("document.querySelector('.tab[data-tab=notes]').click()"); await pg.wait_for_timeout(300); await pg.screenshot(path=S+'/v7_notes.png')
        await pg.evaluate("location.hash='#/lesson/ai-foundations-1-1?p=summary'"); await pg.wait_for_timeout(1000); await pg.wait_for_function("document.body.dataset.page==='lesson'&&!!document.querySelector('#l7Path')&&!document.querySelector('#main [aria-busy=true]')",timeout=30000)
        await pg.click('#l7Complete'); await pg.wait_for_timeout(900); await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000); print('done', await pg.evaluate("!!Store.get().done['ai-foundations-1-1']"), await pg.evaluate('location.hash'))
        await pg.click('#undoBtn'); await pg.wait_for_timeout(900); await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000); print('undone', await pg.evaluate("!!Store.get().done['ai-foundations-1-1']"), await pg.evaluate('location.hash'))
        await pg.keyboard.press('?'); await pg.wait_for_timeout(300); print('hotkeys', await pg.evaluate("document.querySelector('#modal').classList.contains('open')")); await pg.screenshot(path=S+'/v7_keys.png')
        print(errs); await b.close()
asyncio.run(main())
