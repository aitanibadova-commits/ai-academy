# Устойчивость: намеренно ломаем окружение и проверяем, что сайт не зависает, не показывает белый экран
# и даёт пользователю продолжить. python3 tests/resilience/fault_injection.py
import asyncio, os, sys, json
from playwright.async_api import async_playwright
U = os.environ.get('APP', 'file://'+__import__('os').path.abspath('dist/web/index.html'))
results = []
def check(name, ok, info=''):
    results.append(ok); print(('PASS' if ok else 'FAIL'), name, info if not ok or os.environ.get('V') else '', flush=True)

async def page(p, init=None, route=None, viewport=(1280, 800)):
    b = await p.chromium.launch(); ctx = await b.new_context(viewport={'width': viewport[0], 'height': viewport[1]})
    if init: await ctx.add_init_script(init)
    pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:160]))
    await pg.route('**/fonts.g*/**', lambda r: r.abort()); await pg.route('**/pwnedpasswords.com/**', lambda r: r.fulfill(status=200, body=''))
    if route: await route(pg)
    return b, pg, errs

async def signup(pg):
    await pg.evaluate("location.hash='#/signup'"); await pg.wait_for_timeout(900)
    await pg.fill('#fName', 'Мария'); await pg.fill('#fEmail', 'r@ex.com'); await pg.fill('#fPw', 'Lunar-Otter-58'); await pg.fill('#fPw2', 'Lunar-Otter-58')
    await pg.check('#fTerms'); await pg.click('#authBtn'); await pg.wait_for_function("document.body.dataset.page!=='signup'", timeout=40000); await pg.wait_for_timeout(1200)
    await pg.evaluate("Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1},lessonMode:'advanced',recoveryPending:null}); COURSES.slice(0,2).forEach(c=>enroll(c.slug))")

VISIBLE = "(()=>{ const m=document.querySelector('#main'); return !!(m&&m.innerText.trim().length>20) })()"
async def main():
    async with async_playwright() as p:
        # 1. localStorage недоступен (приватный режим с запретом хранилища)
        b, pg, errs = await page(p, init="Object.defineProperty(window,'localStorage',{get(){ throw new DOMException('denied','SecurityError') }})")
        await pg.goto(U); await pg.wait_for_timeout(2500)
        check('хранилище браузера запрещено → сайт открывается', await pg.evaluate(VISIBLE), errs[:2])
        await pg.evaluate("location.hash='#/courses'"); await pg.wait_for_timeout(1000)
        check('…и навигация работает', await pg.evaluate(VISIBLE)); await b.close()
        # 2. переполнено хранилище: каждая запись бросает QuotaExceededError
        b, pg, errs = await page(p, init="""(()=>{ const st=Storage.prototype.setItem; let n=0; Storage.prototype.setItem=function(k,v){ if(++n>40&&String(v).length>20) throw new DOMException('full','QuotaExceededError'); return st.call(this,k,v) } })()""")
        await pg.goto(U); await pg.wait_for_timeout(2000)
        await pg.evaluate("Store.set({name:'Квота',notes:{x:'очень длинная заметка '.repeat(200)}})"); await pg.wait_for_timeout(1500)
        check('хранилище переполнено → данные остаются в памяти, сайт работает', await pg.evaluate("Store.get().name==='Квота'") and await pg.evaluate(VISIBLE), errs[:2]); await b.close()
        # 3. все части состояния повреждены
        b, pg, errs = await page(p, init="""(()=>{ try{ if(!sessionStorage.getItem('done')){ sessionStorage.setItem('done',1); for(const n of ['user','progress','plan','content','ui']) localStorage.setItem('aia:state:guest:'+n,'{испорчено'); localStorage.setItem('aia:errors','[[[') } }catch(e){} })()""")
        await pg.goto(U); await pg.wait_for_timeout(2500)
        check('повреждённое состояние и журнал → сайт открывается с чистым состоянием', await pg.evaluate(VISIBLE) and await pg.evaluate("typeof Store.get().xp==='number'"), errs[:2]); await b.close()
        # 4. IndexedDB недоступен
        b, pg, errs = await page(p, init="Object.defineProperty(window,'indexedDB',{get(){ return undefined }})")
        await pg.goto(U); await pg.wait_for_timeout(2500)
        check('IndexedDB недоступен → сайт открывается', await pg.evaluate(VISIBLE), errs[:2]); await b.close()
        # 5. модуль страницы не загружается (сеть оборвалась) → понятный экран ошибки, не вечная загрузка; после возврата сети — работает
        state = {'fail': True}
        async def flaky(pg):
            async def h(r):
                if state['fail']: await r.abort()
                else: await r.continue_()
            await pg.route('**/js/groups/lesson*.js*', h)
        b, pg, errs = await page(p)
        await pg.goto(U); await pg.wait_for_timeout(1500); await signup(pg); await flaky(pg)
        await pg.evaluate("location.hash='#/lesson/ai-foundations-1-1?p=intro'"); await pg.wait_for_timeout(6000)
        st = await pg.evaluate("({busy:!!document.querySelector('#main [aria-busy=true]'), alert:!!document.querySelector('#main [role=alert]'), text:(document.querySelector('#main')||{}).innerText?.slice(0,160)})")
        check('модуль урока не загрузился → показана ошибка с выходом, а не вечная загрузка', st['alert'] and not st['busy'], st)
        state['fail'] = False
        await pg.evaluate("location.hash='#/'"); await pg.wait_for_timeout(800); await pg.evaluate("location.hash='#/lesson/ai-foundations-1-1?p=intro'"); await pg.wait_for_timeout(3500)
        check('…сеть вернулась → урок открывается без перезагрузки', await pg.evaluate("!!document.querySelector('.phases, [data-phase], .lesson')") and not await pg.evaluate("!!document.querySelector('#main [role=alert]')"),
              await pg.evaluate("(document.querySelector('#main')||{}).innerText?.slice(0,120)")); await b.close()
        # 6. файл контента конкретного урока недоступен
        b, pg, errs = await page(p)
        await pg.goto(U); await pg.wait_for_timeout(1500); await signup(pg); await pg.route('**/js/data/lessons/**', lambda r: r.abort())
        await pg.evaluate("location.hash='#/lesson/ai-foundations-1-2?p=theory'"); await pg.wait_for_timeout(6000)
        st = await pg.evaluate("({busy:!!document.querySelector('#main [aria-busy=true]'), text:(document.querySelector('#main')||{}).innerText?.trim().length})")
        check('контент урока недоступен → не вечная загрузка, страница с текстом', not st['busy'] and st['text'] > 20, st); await b.close()
        # 6а. файл группы загрузился, но её код упал при запуске (до Lazy.mark) → ошибка с «Повторить», а не вечный скелет
        b, pg, errs = await page(p)
        await pg.goto(U); await pg.wait_for_timeout(1500)
        await pg.route('**/js/groups/practice*.js*', lambda r: r.fulfill(status=200, content_type='text/javascript', body='throw new Error("сбой запуска группы")'))
        await pg.evaluate("location.hash='#/practice'"); await pg.wait_for_timeout(5000)
        st = await pg.evaluate("({busy:!!document.querySelector('#main [aria-busy=true]'), alert:!!document.querySelector('#main [role=alert]'), logged:ErrorLog.list().some(r=>/не запустилась/.test(r.message))})")
        check('код модуля упал при запуске → экран ошибки и запись в журнале, не вечная загрузка', st['alert'] and not st['busy'] and st['logged'], st); await b.close()
        # 6б. файл урока загрузился, но урок в нём не зарегистрирован (испорченный файл) → не вечная загрузка
        b, pg, errs = await page(p)
        await pg.goto(U); await pg.wait_for_timeout(1500); await signup(pg)
        await pg.route('**/js/data/lessons/**', lambda r: r.fulfill(status=200, content_type='text/javascript', body='/* пусто */'))
        await pg.evaluate("location.hash='#/lesson/ai-foundations-1-3?p=theory'"); await pg.wait_for_timeout(6000)
        st = await pg.evaluate("({busy:!!document.querySelector('#main [aria-busy=true]'), logged:ErrorLog.list().some(r=>/не найден/.test(r.message)), text:(document.querySelector('#main')||{}).innerText?.trim().length})")
        check('файл урока без урока внутри → не вечная загрузка, ошибка в журнале', not st['busy'] and st['logged'] and st['text'] > 20, st); await b.close()
        # 7. медленная сеть для модуля страницы → виден индикатор загрузки, потом страница
        async def slow(pg):
            async def h(r): await asyncio.sleep(3); await r.continue_()
            await pg.route('**/js/groups/account*.js*', h)
        b, pg, errs = await page(p)
        await pg.goto(U); await pg.wait_for_timeout(1500); await signup(pg); await slow(pg)
        await pg.evaluate("location.hash='#/account?tab=settings'"); await pg.wait_for_timeout(700)
        busy = await pg.evaluate("!!document.querySelector('#main [aria-busy=true], #main .skel, #main .spinner, #main [data-loading]')")
        await pg.wait_for_timeout(4500)
        check('медленная сеть → сначала индикатор загрузки, затем страница', busy and await pg.evaluate(VISIBLE), {'индикатор': busy}); await b.close()
        # 8. ошибка внутри обработчика кнопки не ломает приложение
        b, pg, errs = await page(p)
        await pg.goto(U); await pg.wait_for_timeout(1500)
        await pg.evaluate("Actions.__boom=()=>{ throw new Error('проверка устойчивости') }; const x=document.createElement('button'); x.dataset.act='__boom'; x.id='boom'; x.textContent='boom'; x.style.cssText='position:fixed;top:0;left:0;z-index:99999;width:40px;height:40px'; document.body.appendChild(x)")
        await pg.click('#boom'); await pg.wait_for_timeout(500)
        await pg.evaluate("location.hash='#/courses'"); await pg.wait_for_timeout(800)
        logged = await pg.evaluate("ErrorLog.list().some(r=>/проверка устойчивости/.test(r.message))")
        check('исключение в действии → записано в журнал, приложение продолжает работать', logged and await pg.evaluate(VISIBLE), {'в журнале': logged}); await b.close()
        # 9. несуществующий адрес и мусор в адресе
        b, pg, errs = await page(p)
        await pg.goto(U + '#/%E0%A4%A/../..?p=%'); await pg.wait_for_timeout(2000)
        check('мусор в адресе → страница открывается без ошибок', await pg.evaluate(VISIBLE) and not errs, errs[:2]); await b.close()
    n = len(results); f = n - sum(results)
    print(f'{"ALL PASS" if not f else "SOME FAILED"} ({n - f}/{n})'); sys.exit(1 if f else 0)
asyncio.run(main())
