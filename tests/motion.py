# prefers-reduced-motion: после загрузки страницы не должно идти ни одной анимации и постоянного цикла перерисовки
import asyncio, os, json
from playwright.async_api import async_playwright
U=os.environ.get('APP','file://'+__import__('os').path.abspath('dist/web/index.html'))
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':1280,'height':860},reduced_motion='reduce')
    await ctx.add_init_script("window.__raf=0; const _r=window.requestAnimationFrame; window.requestAnimationFrame=f=>{ window.__raf++; return _r(f) };")
    pg=await ctx.new_page(); await pg.route('**/*', lambda r: r.abort() if r.request.url.startswith('http') else r.continue_())
    await pg.goto(U); await pg.wait_for_timeout(1000); await pg.evaluate("Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1,simulator:1,practice:1}})")
    for h in ['#/','#/courses','#/course/ai-foundations','#/practice','#/signup','#/models']:
      await pg.evaluate(f"location.hash={json.dumps(h)}"); await pg.wait_for_timeout(1500)
      await pg.mouse.move(300,300); await pg.mouse.move(700,500); await pg.evaluate("window.scrollTo(0,400)"); await pg.wait_for_timeout(300)
      await pg.evaluate("window.__raf=0"); await pg.wait_for_timeout(2000)
      r=await pg.evaluate("[window.__raf, document.getAnimations().filter(a=>a.playState==='running').map(a=>(a.animationName||a.constructor.name)+':'+(a.effect&&a.effect.target&&(a.effect.target.className||a.effect.target.tagName)).toString().slice(0,30)).slice(0,6)]")
      print(h,'rAF/2s',r[0],'running',r[1])
    await b.close()
asyncio.run(main())
