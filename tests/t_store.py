# Store по слайсам: пишутся только изменённые части, старый формат переносится, удаление не оставляет хвостов
import asyncio, os, json
from playwright.async_api import async_playwright
U=os.environ.get('APP','file://'+__import__('os').path.abspath('dist/web/index.html'))
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); ctx=await b.new_context(); pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    await pg.route('**/*', lambda r: r.fulfill(status=200,body='') if 'pwnedpasswords' in r.request.url else (r.abort() if r.request.url.startswith('http') else r.continue_()))
    # старый формат: один ключ на гостя
    await pg.goto(U); await pg.wait_for_timeout(600)
    await pg.evaluate("localStorage.clear(); localStorage.setItem('aia:state:guest', JSON.stringify({name:'Старый',xp:120,done:{'ai-foundations-1-1':'2026-09-01'},theme:'light',tours:{home:1},_ts:1}))")
    await pg.reload(); await pg.wait_for_timeout(1200)
    print('migrated', await pg.evaluate("[Store.get().xp, Store.get().name, Object.keys(localStorage).filter(k=>k.startsWith('aia:state:guest')).sort(), localStorage.getItem('aia:state:guest')]"))
    # запись только изменённого слайса
    await pg.evaluate("(()=>{ window.__w=[]; const o=Storage.prototype.setItem; Storage.prototype.setItem=function(k,v){ if(String(k).startsWith('aia:state:')) window.__w.push(k); return o.call(this,k,v) }; return 1 })()")
    await pg.evaluate("Store.set({xp:Store.get().xp+5}); Store.set({xp:Store.get().xp+5}); Store.set({lessonMode:'simple'})"); await pg.wait_for_timeout(400)
    print('writes', await pg.evaluate("window.__w"))
    print('peek', await pg.evaluate("[Store.peek(null).xp, Store.peek(null).lessonMode]"))
    await pg.reload(); await pg.wait_for_timeout(1000); print('after reload', await pg.evaluate("[Store.get().xp, Store.get().lessonMode, Store.get().name]"))
    print('ERRORS',errs); await b.close()
asyncio.run(main())
