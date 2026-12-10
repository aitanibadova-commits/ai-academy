import asyncio, sys
from playwright.async_api import async_playwright
S='/tmp/aia'
import os; U=os.environ.get('APP','file://'+__import__('os').path.abspath('dist/web/index.html'))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist","--enable-unsafe-swiftshader"])
        errs=[]
        ctx=await b.new_context(viewport={'width':1440,'height':900}); pg=await ctx.new_page()
        pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.route('**/three.min.js',lambda r:r.fulfill(path=S+'/package/build/three.min.js',content_type='application/javascript'))
        await pg.route('**/dexie*',lambda r:r.abort())
        await pg.goto(U); await pg.wait_for_timeout(2500); await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000); await pg.screenshot(path=S+'/d_home.png')
        await pg.goto(U+'#/signup'); await pg.wait_for_timeout(900); await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000)
        await pg.fill('#fName','Мария Иванова'); await pg.fill('#fEmail','m@ex.com'); await pg.fill('#fPw','Secret123'); await pg.fill('#fPw2','Secret123'); await pg.check('#fTerms'); await pg.click('#authBtn'); await pg.wait_for_function("document.body.dataset.page!=='signup'",timeout=40000); await pg.wait_for_timeout(1500)
        print('->',await pg.evaluate('location.hash'))
        await pg.click('[data-act=onbSkipAll]'); await pg.wait_for_timeout(1200)
        for h,n in [('#/dashboard','dash'),('#/plan','plan'),('#/progress','progress'),('#/portfolio','portfolio'),('#/my-courses','mycourses'),('#/program','program'),('#/mentor','mentor'),('#/signals','signals'),('#/course/ai-foundations','course'),('#/course/ai-foundations/program','course_prog'),('#/course/ai-foundations/practice','course_prac'),('#/course/ai-foundations/faq','course_faq'),('#/lesson/ai-foundations-1-1','lesson'),('#/account?tab=memory','acc'),('#/courses','courses')]:
            await pg.evaluate(f"location.hash='{h}'"); await pg.wait_for_timeout(1300); await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000)
            await pg.screenshot(path=f'{S}/d_{n}.png'); await pg.screenshot(path=f'{S}/f_{n}.png',full_page=True)
            print(n, await pg.evaluate("location.hash"), await pg.evaluate("document.title"))
        print('c1', await pg.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--c1')"))
        print('ambient i', await pg.evaluate("document.querySelectorAll('#ambient i').length"), 'wash', await pg.evaluate("!!document.querySelector('#wash')"))
        # mobile
        m=await b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True); mp=await m.new_page(); mp.on('pageerror',lambda e:errs.append('M:'+str(e)))
        await mp.route('**/dexie*',lambda r:r.abort())
        await mp.goto(U+'#/signup'); await mp.wait_for_timeout(900); await mp.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000)
        await mp.fill('#fName','Аня'); await mp.fill('#fEmail','a@ex.com'); await mp.fill('#fPw','Secret123'); await mp.fill('#fPw2','Secret123'); await mp.check('#fTerms'); await mp.click('#authBtn'); await mp.wait_for_function("document.body.dataset.page!=='signup'",timeout=40000); await mp.wait_for_timeout(1400)
        await mp.click('[data-act=onbSkipAll]'); await mp.wait_for_timeout(900)
        for h,n in [('#/dashboard','dash'),('#/course/ai-foundations/program','course'),('#/mentor','mentor'),('#/lesson/ai-foundations-1-1','lesson')]:
            await mp.evaluate(f"location.hash='{h}'"); await mp.wait_for_timeout(1200); await mp.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000); await mp.screenshot(path=f'{S}/m_{n}.png')
            print('m',n,await mp.evaluate("document.documentElement.scrollWidth<=innerWidth+1"))
        print('ERRORS',errs)
        await b.close()
asyncio.run(main())
