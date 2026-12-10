import asyncio, sys
from playwright.async_api import async_playwright
S='/tmp/aia'
import os; U=os.environ.get('APP','file://'+__import__('os').path.abspath('dist/web/index.html'))
CHK="""()=>{ const c=document.querySelector('#tour .tour-card'); if(!c) return null; const r=c.getBoundingClientRect(); const h=document.querySelector('#tour .tour-hole').getBoundingClientRect(); const T=Tour.cur; return {n:T.i+1,of:T.steps.length,title:document.querySelector('[data-t=title]').textContent, inside:r.left>=0&&r.top>=0&&r.right<=innerWidth+.5&&r.bottom<=innerHeight+.5, holeVis:h.width>0&&h.bottom>0&&h.top<innerHeight, overlap: !(r.right<h.left||r.left>h.right||r.bottom<h.top||r.top>h.bottom), side:c.dataset.side} }"""
async def tour(pg,name,errs):
    await pg.wait_for_timeout(1900)
    k=0
    while await pg.evaluate("!!Tour.cur") and k<20:
        await pg.wait_for_timeout(450); r=await pg.evaluate(CHK)
        bad='' if (r['inside'] and r['holeVis']) else '  <<< BAD'
        print(f"  {name} {r['n']}/{r['of']} {r['side']:6} inside={r['inside']} hole={r['holeVis']} overlap={r['overlap']} {r['title']}{bad}")
        if r['n'] in (1,3,6,9,12): await pg.screenshot(path=f"{S}/tour_{name}_{r['n']}.png")
        await pg.click('[data-t=next]'); k+=1
    print(' ', name,'done steps',k)
async def run(vw,vh,tag,mobile=False):
    async with async_playwright() as p:
        b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':vw,'height':vh},is_mobile=mobile,has_touch=mobile); pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.route('**/dexie*',lambda r:r.abort()); await pg.route('**/three.min.js',lambda r:r.abort()); await pg.route('**/pwnedpasswords.com/**',lambda r:r.fulfill(status=200,body=''))
        await pg.goto(U); await tour(pg,tag+'home',errs)
        await pg.evaluate("location.hash='#/signup'"); await pg.wait_for_timeout(1000); await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000)
        await pg.fill('#fName','Мария'); await pg.fill('#fEmail','m@ex.com'); await pg.fill('#fPw','Lunar-Otter-58'); await pg.fill('#fPw2','Lunar-Otter-58'); await pg.check('#fTerms'); await pg.click('#authBtn'); await pg.wait_for_function("document.body.dataset.page!=='signup'",timeout=40000); await pg.wait_for_timeout(3000)
        await pg.click('[data-act=onbSkipAll]'); await pg.wait_for_timeout(800); await pg.evaluate("enroll('ai-foundations')")
        for h,n in [('#/dashboard','dash'),('#/course/ai-foundations','course'),('#/lesson/ai-foundations-1-1','lesson'),('#/account','acc')]:
            await pg.evaluate(f"location.hash='{h}'"); await tour(pg,tag+n,errs)
        print(tag,'ERRORS',errs); await b.close()
asyncio.run(run(1440,900,'d_')); asyncio.run(run(1920,1080,'w_')); asyncio.run(run(390,780,'m_',True))
