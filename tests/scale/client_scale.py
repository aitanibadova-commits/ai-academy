# Клиентские тесты масштаба (браузер Chromium, многофайловая сборка dist/web по http, локальный режим).
# Это НЕ нагрузка на сервер: меряем, как одно устройство справляется с большими объёмами своих данных.
#  • IndexedDB: 10 000 и 100 000 документов — запись пачками, подсчёт, страница по префиксу, полный список
#  • Store: 10 000 заметок → не влезает в localStorage → слайс уходит в IndexedDB → после перезагрузки всё на месте
#  • журнал событий: 6 000 событий → обрезка до 5 000
#  • экспорт архива 30 МБ: самая долгая блокировка интерфейса с фоновым потоком (Web Worker) и без него
#  • память (JS heap) и число DOM-элементов на основных страницах
import asyncio, os, subprocess, time, sys, json
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PORT = 8083; ok = True; R = {}
def check(n, c, x=''):
    global ok; ok &= bool(c); print(('PASS ' if c else 'FAIL ') + n, json.dumps(x, ensure_ascii=False) if x != '' else '')
async def main():
    srv = subprocess.Popen([sys.executable, os.path.join(ROOT, 'tools', 'serve.py'), os.path.join(ROOT, 'dist', 'web'), str(PORT)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(args=['--enable-precise-memory-info', '--js-flags=--expose-gc'])
            ctx = await b.new_context(viewport={'width': 1440, 'height': 900}, bypass_csp=True); pg = await ctx.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
            await pg.route('**/*', lambda r: r.continue_() if r.request.url.startswith('http://localhost') else r.abort())
            U = f'http://localhost:{PORT}/'
            async def settle(ms=800):
                await pg.wait_for_function('typeof Auth!=="undefined"&&Auth.isReady', timeout=30000)
                await pg.wait_for_function('!document.querySelector("#main [aria-busy=true]")', timeout=30000); await pg.wait_for_timeout(ms)
            heap = lambda: pg.evaluate('(window.gc&&gc(), Math.round(performance.memory.usedJSHeapSize/1048576*10)/10)')
            # ---- память и DOM на основных страницах (гость) ----
            pages = {}
            for h in ['#/', '#/catalog', '#/course/ai-foundations', '#/lesson/ai-foundations-1-1']:
                await pg.goto(U + h); await settle(1200)
                pages[h] = {'heap_mb': await heap(), 'dom': await pg.evaluate('document.getElementsByTagName("*").length')}
            R['pages'] = pages
            check('память страниц < 60 МБ, DOM < 6000 элементов', all(v['heap_mb'] < 60 and v['dom'] < 6000 for v in pages.values()), pages)
            # ---- вход (локальный аккаунт) ----
            await pg.goto(U + '#/signup'); await settle()
            await pg.fill('#fName', 'Масштаб Тест'); await pg.fill('#fEmail', 'scale@ex.com'); await pg.fill('#fPw', 'Lunar-Otter-58'); await pg.fill('#fPw2', 'Lunar-Otter-58'); await pg.check('#fTerms'); await pg.click('#authBtn')
            await pg.wait_for_function('Auth.user', timeout=40000); await pg.wait_for_timeout(1500)
            # ---- IndexedDB: 10 000 и 100 000 документов ----
            for n in (10000, 100000):
                r = await pg.evaluate("""async n=>{ const uid='scale'+n, val={text:'x'.repeat(200),n:1}; const t0=performance.now();
                    for(let i=0;i<n;i+=2000){ const ps=[]; for(let j=i;j<Math.min(n,i+2000);j++) ps.push(IDB.put(uid,'work_'+String(j).padStart(6,'0'),{...val,n:j})); await Promise.all(ps) }
                    const tw=performance.now()-t0; const t1=performance.now(); const c=await IDB.count(uid,'work_'); const tc=performance.now()-t1;
                    const t2=performance.now(); const pg=await Vault.page.call({},'work_',{limit:50}); const page=await IDB.list(uid,'work_',{limit:50,after:'work_'+String(Math.floor(n/2)).padStart(6,'0')}); const tp=performance.now()-t2;
                    let tl=null, nl=null; if(n<=10000){ const t3=performance.now(); nl=Object.keys(await IDB.list(uid,'work_')).length; tl=performance.now()-t3 }
                    const mid=await IDB.get(uid,'work_'+String(Math.floor(n/3)).padStart(6,'0'));
                    return {write_ms:Math.round(tw), per_doc_us:Math.round(tw/n*1000), count:c, count_ms:Math.round(tc), page50_ms:Math.round(tp), page_size:Object.keys(page).length, full_list_ms:tl&&Math.round(tl), full_list_n:nl, get_ok:mid&&mid.n===Math.floor(n/3)} }""", n)
                r['heap_mb_after'] = await heap(); R['idb_%d' % n] = r
                check('IndexedDB %d документов: записаны, страница по 50 быстрее 200 мс' % n, r['count'] == n and r['page_size'] == 50 and r['page50_ms'] < 200 and r['get_ok'], r)
                await pg.evaluate("n=>IDB.clearUid('scale'+n)", n)
            # ---- Store: 10 000 записей библиотеки (~12 МБ) — больше квоты localStorage ----
            r = await pg.evaluate("""async()=>{ const library=[]; for(let i=0;i<10000;i++) library.push({id:'lib'+i,title:'Материал номер '+i,text:'текст '.repeat(100),at:Date.now()});
                const t0=performance.now(); Store.set({library}); Store.flush(); const tset=performance.now()-t0; await IDB.flush(); await new Promise(r=>setTimeout(r,500));
                const sid=Object.keys(localStorage).find(k=>k.endsWith(':content')&&!k.includes('guest')); return {set_flush_ms:Math.round(tset), ls_slice:localStorage.getItem(sid).slice(0,40), size_mb:Math.round(JSON.stringify(library).length/1048576*10)/10} }""")
            await pg.reload(); t0 = time.time(); await settle(300); r['reload_ready_s'] = round(time.time() - t0, 2)
            r['items_after_reload'] = await pg.evaluate('(Store.get().library||[]).length'); r['heap_mb'] = await heap(); R['store_10k_library'] = r
            check('Store: 10 000 записей (≈%s МБ) — слайс в IndexedDB, после перезагрузки все на месте' % r['size_mb'], r['items_after_reload'] == 10000 and '__idb' in r['ls_slice'], r)
            await pg.evaluate('Store.set({library:[]}); Store.flush()')
            await pg.wait_for_timeout(300)
            r2 = await pg.evaluate("(()=>{ const sid=Object.keys(localStorage).find(k=>k.endsWith(':content')&&!k.includes('guest')); return localStorage.getItem(sid).slice(0,30) })()")
            check('уменьшился — слайс вернулся в localStorage', '__idb' not in r2, r2)
            # ---- журнал событий ----
            r = await pg.evaluate("""async()=>{ const uid=Vault.__uid(); await IDB.clearEvents(uid); const t0=performance.now(); for(let i=0;i<6000;i++) await IDB.event('scale',{i}); await new Promise(r=>setTimeout(r,800));
                const n=(await IDB.events()).length; return {add_ms:Math.round(performance.now()-t0), kept:n} }""")
            R['events_6000'] = r; check('журнал событий обрезается (около 5 000 из 6 000; проверка — раз в 200 записей)', r['kept'] <= 5200, r)
            # ---- экспорт архива 30 МБ: блокировка интерфейса ----
            r = await pg.evaluate("""async()=>{ const files=[]; for(let i=0;i<6;i++) files.push({name:'v'+i+'.bin',data:new Uint8Array(5e6).fill(i)});
                const run=async noW=>{ const W=window.Worker; if(noW) window.Worker=undefined; let max=0; const obs=new PerformanceObserver(l=>l.getEntries().forEach(e=>{ max=Math.max(max,e.duration) })); obs.observe({entryTypes:['longtask']});
                  const t0=performance.now(); const blob=await Zip.make(files); const t=performance.now()-t0; await new Promise(r=>setTimeout(r,100)); obs.disconnect(); window.Worker=W; return {total_ms:Math.round(t), longest_block_ms:Math.round(max), mb:Math.round(blob.size/1048576)} };
                return {worker:await run(false), main_thread:await run(true)} }""")
            R['zip_30mb'] = r; check('экспорт 30 МБ: с фоновым потоком интерфейс блокируется меньше', r['worker']['longest_block_ms'] < r['main_thread']['longest_block_ms'], r)
            check('нет ошибок страницы', not errs, errs)
            await b.close()
    finally: srv.terminate()
    out = os.path.join(ROOT, 'tests', 'scale', 'out_client.json'); open(out, 'w').write(json.dumps(R, ensure_ascii=False, indent=1))
    print('ALL PASS' if ok else 'SOME FAILED'); sys.exit(0 if ok else 1)
asyncio.run(main())
