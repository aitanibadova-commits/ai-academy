# Урок на телефоне: одна колонка, панели — нижним листом, закреплённые элементы не перекрывают друг друга
import asyncio, os, json
from playwright.async_api import async_playwright
U=os.environ.get('APP','file://'+__import__('os').path.abspath('dist/web/index.html'))
OV="""()=>{ const sel=['.p-bottom','.tabbar','#aiFab','.cont-widget','.lesson-mobile-bar','#toast .toast-item']; const els=sel.flatMap(s=>[...document.querySelectorAll(s)].filter(e=>e.offsetParent!==null||getComputedStyle(e).position==='fixed').map(e=>[s,e.getBoundingClientRect()])).filter(([s,r])=>r.width>0&&r.height>0);
 const out=[]; for(let i=0;i<els.length;i++) for(let j=i+1;j<els.length;j++){ const a=els[i][1], b=els[j][1]; const x=Math.min(a.right,b.right)-Math.max(a.left,b.left), y=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top); if(x>2&&y>2) out.push(els[i][0]+' × '+els[j][0]) }
 const cols=getComputedStyle(document.querySelector('.player')).gridTemplateColumns; return {overlaps:out, cols, hscroll:document.documentElement.scrollWidth>innerWidth+1} }"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':390,'height':780},is_mobile=True,has_touch=True); pg=await ctx.new_page(); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    await pg.route('**/*', lambda r: r.fulfill(status=200,body='') if 'pwnedpasswords' in r.request.url else (r.abort() if r.request.url.startswith('http') else r.continue_()))
    await pg.goto(U); await pg.wait_for_timeout(800); T="Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1,simulator:1,practice:1}})"; await pg.evaluate(T); await pg.evaluate("location.hash='#/signup'"); await pg.wait_for_timeout(900)
    await pg.fill('#fName','Мария'); await pg.fill('#fEmail','m@ex.com'); await pg.fill('#fPw','Lunar-Otter-58'); await pg.fill('#fPw2','Lunar-Otter-58'); await pg.check('#fTerms'); await pg.click('#authBtn')
    await pg.wait_for_function("document.body.dataset.page==='onboarding'",timeout=40000); await pg.click('[data-act=onbSkipAll]'); await pg.wait_for_timeout(900)
    for mode in ['simple','advanced']:
      await pg.evaluate(T+f"; enroll('ai-foundations'); Store.set({{lessonMode:'{mode}'}})")
      for ph in ['intro','video','theory','check','summary']+(['practice','lab'] if mode=='advanced' else []):
        await pg.evaluate(f"location.hash='#/lesson/ai-foundations-1-1?p={ph}'"); await pg.wait_for_timeout(900); await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000); await pg.wait_for_timeout(400)
        for y in [0,1200]:
          await pg.evaluate(f"window.scrollTo(0,{y})"); await pg.wait_for_timeout(250)
          r=await pg.evaluate(OV)
          if r['overlaps'] or r['hscroll']: print(mode,ph,y,r)
      if mode=='advanced':
        await pg.click('.lesson-mobile-bar [data-t="#pRight"]'); await pg.wait_for_timeout(500)
        r=await pg.evaluate("(()=>{ const s=document.querySelector('#pRight'); const r=s.getBoundingClientRect(); return [s.classList.contains('sheet-open'), Math.round(r.top), Math.round(r.bottom), innerHeight] })()")
        print('sheet', r); await pg.screenshot(path='/tmp/shots/m_sheet.png')
    print('ERRORS',errs); await b.close()
asyncio.run(main())
