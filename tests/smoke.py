# Быстрая проверка: загрузка, регистрация, несколько страниц, ошибки. APP=<url>
import asyncio, os, json, sys
from playwright.async_api import async_playwright
U=os.environ.get('APP','file://'+__import__('os').path.abspath('dist/web/index.html'))
TOURS="Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1,simulator:1,practice:1}})"
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':860}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    await pg.route('**/dexie*',lambda r:r.abort()); await pg.route('**/three.min.js',lambda r:r.abort()); await pg.route('**/pwnedpasswords.com/**',lambda r:r.fulfill(status=200,body=''))
    await pg.goto(U); await pg.wait_for_timeout(1500); await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000); await pg.evaluate(TOURS)
    for h in sys.argv[1:] or ['#/','#/courses','#/course/ai-foundations','#/models','#/prompts','#/simulator']:
      await pg.evaluate(f"location.hash='{h}'"); await pg.wait_for_timeout(900); await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000)
      print(h, await pg.evaluate("document.body.dataset.page"), len(await pg.evaluate("document.querySelector('#main').innerText")))
    print('ERRLOG', await pg.evaluate("ErrorLog.list().map(r=>r.where+': '+r.message)"))
    print('PAGEERRORS', errs); await b.close()
asyncio.run(main())
