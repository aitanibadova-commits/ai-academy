# Замер производительности клиента — до и после оптимизаций (не «на глаз», а цифрами).
# Что меряется (Chromium через Playwright + CDP):
#   1. Холодная загрузка: компьютер; телефон с замедлением процессора ×4 и сетью «быстрый 3G».
#   2. Переходы между страницами: время от смены адреса до готовой страницы (среднее, p95) по 30 разделам.
#   3. Длинная сессия: 300 переходов и 20 уроков подряд → рост памяти JS после сборки мусора, число узлов DOM,
#      обработчиков событий на window/document, активных таймеров, записей в localStorage.
#   4. Длинные задачи (>50 мс), блокирующие интерфейс, за всё время.
# Проверочные функции Playwright исполняются через eval, а строгая CSP сайта его запрещает — поэтому bypass_csp (только в тесте).
# python3 tests/perf/perf_audit.py [out.json]   — нужен собранный dist/web; сайт отдаётся локальным HTTP-сервером.
import asyncio, json, os, sys, time, threading, functools, http.server, socketserver, statistics
from playwright.async_api import async_playwright
ROOT = os.path.join(os.path.dirname(__file__), '..', '..', 'dist', 'web')
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), 'out_perf.json')
PORT = 8977

def serve():
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    h = functools.partial(Q, directory=ROOT)
    socketserver.ThreadingTCPServer.allow_reuse_address = True
    s = socketserver.ThreadingTCPServer(('127.0.0.1', PORT), h); threading.Thread(target=s.serve_forever, daemon=True).start(); return s

ROUTES = ['#/', '#/courses', '#/course/ai-foundations', '#/course/ai-foundations/program', '#/models', '#/model/claude', '#/tools', '#/prompts',
          '#/projects', '#/community', '#/practice', '#/simulator', '#/dashboard', '#/plan', '#/progress', '#/portfolio', '#/my-courses', '#/mentor',
          '#/review', '#/course/prompt-engineering', '#/course/vibe-coding', '#/practice/p1', '#/projects/pr1', '#/signals', '#/program',
          '#/account?tab=profile', '#/account?tab=learning', '#/account?tab=files', '#/account?tab=storage', '#/account?tab=settings']
INIT = """(()=>{ window.__perf={long:[],timers:0,intervals:0,lsWrites:0,lsBytes:0};
  try{ new PerformanceObserver(l=>l.getEntries().forEach(e=>__perf.long.push([Math.round(e.duration),location.hash.slice(0,40)]))).observe({type:'longtask',buffered:true}) }catch(e){}
  const si=setInterval, ci=clearInterval, live=new Set();
  window.setInterval=function(f,ms,...a){ const id=si.call(this,f,ms,...a); live.add(id); __perf.intervals=live.size; return id };
  window.clearInterval=function(id){ live.delete(id); __perf.intervals=live.size; return ci.call(this,id) };
  const st=Storage.prototype.setItem; Storage.prototype.setItem=function(k,v){ if(this===localStorage){ __perf.lsWrites++; __perf.lsBytes+=String(v).length } return st.call(this,k,v) };
})()"""
READY = "!document.querySelector('#main [aria-busy=true]') && document.querySelector('#main') && document.querySelector('#main').children.length>0"

async def cold(p, mobile):
    b = await p.chromium.launch(); ctx = await (b.new_context(**p.devices['Pixel 5'], bypass_csp=True) if mobile else b.new_context(viewport={'width': 1366, 'height': 800}, bypass_csp=True))
    pg = await ctx.new_page(); cdp = await ctx.new_cdp_session(pg)
    await pg.route('**/fonts.g*/**', lambda r: r.abort())
    if os.environ.get('NOFONTS'): await pg.route('**/fonts/*.woff2*', lambda r: r.abort())   # как в сборках со шрифтами Google (в тестовой среде Google недоступен)
    if mobile:
        await cdp.send('Emulation.setCPUThrottlingRate', {'rate': 4})
        await cdp.send('Network.enable'); await cdp.send('Network.emulateNetworkConditions', {'offline': False, 'latency': 150, 'downloadThroughput': 1.6e6 / 8, 'uploadThroughput': 750e3 / 8})
    t0 = time.time(); await pg.goto(f'http://127.0.0.1:{PORT}/index.html'); await pg.wait_for_function(READY, timeout=120000); ready = time.time() - t0
    nav = await pg.evaluate("(()=>{const n=performance.getEntriesByType('navigation')[0]; const fcp=performance.getEntriesByName('first-contentful-paint')[0]; const r=performance.getEntriesByType('resource'); return {dcl:Math.round(n.domContentLoadedEventEnd), load:Math.round(n.loadEventEnd), fcp:fcp?Math.round(fcp.startTime):null, requests:r.length+1, kb:Math.round((r.reduce((a,x)=>a+(x.transferSize||0),0)+(n.transferSize||0))/1024)}})()")
    await b.close(); return {'ready_s': round(ready, 2), **nav}

async def session(p):
    b = await p.chromium.launch(args=['--js-flags=--expose-gc']); ctx = await b.new_context(viewport={'width': 1366, 'height': 800}, bypass_csp=True); pg = await ctx.new_page()
    cdp = await ctx.new_cdp_session(pg); await ctx.add_init_script(INIT)
    await pg.route('**/fonts.g*/**', lambda r: r.abort()); await pg.route('**/pwnedpasswords.com/**', lambda r: r.fulfill(status=200, body=''))
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:120]))
    await pg.goto(f'http://127.0.0.1:{PORT}/index.html'); await pg.wait_for_function(READY, timeout=60000)
    await pg.evaluate("location.hash='#/signup'"); await pg.wait_for_timeout(800)
    await pg.fill('#fName', 'Мария'); await pg.fill('#fEmail', 'p@ex.com'); await pg.fill('#fPw', 'Lunar-Otter-58'); await pg.fill('#fPw2', 'Lunar-Otter-58')
    await pg.check('#fTerms'); await pg.click('#authBtn'); await pg.wait_for_function("document.body.dataset.page!=='signup'", timeout=40000); await pg.wait_for_timeout(1500)
    await pg.evaluate("Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1},lessonMode:'advanced',recoveryPending:null}); COURSES.forEach(c=>enroll(c.slug))")
    async def snap():
        await pg.evaluate("window.gc&&gc()"); await pg.wait_for_timeout(300); await pg.evaluate("window.gc&&gc()")
        heap = (await cdp.send('Runtime.getHeapUsage'))['usedSize']
        doc = await cdp.send('Runtime.evaluate', {'expression': 'document'}); win = await cdp.send('Runtime.evaluate', {'expression': 'window'})
        ld = len((await cdp.send('DOMDebugger.getEventListeners', {'objectId': doc['result']['objectId']}))['listeners'])
        lw = len((await cdp.send('DOMDebugger.getEventListeners', {'objectId': win['result']['objectId']}))['listeners'])
        m = await pg.evaluate("({nodes:document.getElementsByTagName('*').length, intervals:__perf.intervals, lsWrites:__perf.lsWrites, lsKB:Math.round(__perf.lsBytes/1024), lsTotalKB:Math.round(Object.keys(localStorage).reduce((a,k)=>a+k.length+(localStorage.getItem(k)||'').length,0)/1024), longN:__perf.long.length})")
        return {'heap_mb': round(heap / 1048576, 1), 'listeners_doc': ld, 'listeners_win': lw, **m}
    s0 = await snap()
    # переходы
    times = {}
    for rep in range(3):
        for h in ROUTES:
            t = await pg.evaluate("""async (h)=>{ const t0=performance.now(); location.hash=h; await new Promise(r=>{ const chk=()=>{ const m=document.querySelector('#main'); if(m&&m.children.length&&!m.querySelector('[aria-busy=true]')) r(); else requestAnimationFrame(chk) }; requestAnimationFrame(()=>requestAnimationFrame(chk)) }); return performance.now()-t0 }""", h)
            times.setdefault(h, []).append(t)
    s1 = await snap()
    # уроки
    lt = []
    lids = await pg.evaluate("Object.keys(LESSONS).filter((k,i)=>i%9===0).slice(0,20)")
    await pg.evaluate("Lazy.need('lesson')")
    for lid in lids:
        for ph in ['intro', 'video', 'theory', 'quiz']:
            t = await pg.evaluate("""async (h)=>{ const t0=performance.now(); location.hash=h; await new Promise(r=>{ let n=0; const chk=()=>{ const m=document.querySelector('#main'); if((m&&m.children.length&&!m.querySelector('[aria-busy=true]'))||++n>600) r(); else requestAnimationFrame(chk) }; requestAnimationFrame(()=>requestAnimationFrame(chk)) }); return performance.now()-t0 }""", f'#/lesson/{lid}?p={ph}')
            lt.append(t)
    s2 = await snap()
    # ещё 150 переходов — растёт ли память дальше
    for rep in range(5):
        for h in ROUTES: await pg.evaluate("h=>{location.hash=h}", h); await pg.wait_for_timeout(60)
    await pg.evaluate("location.hash='#/'"); await pg.wait_for_timeout(800)
    s3 = await snap()
    longs = await pg.evaluate("__perf.long.slice().sort((a,b)=>b[0]-a[0]).slice(0,12)")
    await b.close()
    allt = [x for v in times.values() for x in v]
    worst = sorted(((round(statistics.median(v)), h) for h, v in times.items()), reverse=True)[:8]
    return {'snap_start': s0, 'after_90_nav': s1, 'after_80_lesson_phases': s2, 'after_240_nav': s3,
            'nav_ms': {'median': round(statistics.median(allt)), 'p95': round(sorted(allt)[int(len(allt) * .95)]), 'slowest_routes_median': worst},
            'lesson_phase_ms': {'median': round(statistics.median(lt)), 'p95': round(sorted(lt)[int(len(lt) * .95)]), 'max': round(max(lt))},
            'longest_tasks': longs, 'page_errors': errs[:10]}

async def main():
    srv = serve(); R = {}
    async with async_playwright() as p:
        R['cold_desktop'] = await cold(p, False); print('холодная загрузка, компьютер:', R['cold_desktop'], flush=True)
        R['cold_phone_cpu4x_3g'] = await cold(p, True); print('холодная загрузка, телефон ×4 CPU, 3G:', R['cold_phone_cpu4x_3g'], flush=True)
        R['session'] = await session(p); print(json.dumps(R['session'], ensure_ascii=False, indent=1))
    json.dump(R, open(OUT, 'w'), ensure_ascii=False, indent=1); srv.shutdown()
asyncio.run(main())
