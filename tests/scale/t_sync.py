# Синхронизация со своим сервером (hosted/server/dev.mjs): пакеты, конфликты с двух устройств, офлайн-очередь,
# постраничные списки, отказ от повторных запросов. Запуск: tests/scale/t_sync.sh
import asyncio, os, json, random, sys
from playwright.async_api import async_playwright
U = os.environ.get('HOSTED_URL', 'http://localhost:8892/'); ok = True; R = {}
def check(n, c, x=''):
    global ok; ok &= bool(c); print(('PASS ' if c else 'FAIL ') + n, json.dumps(x, ensure_ascii=False) if x != '' else '')
EMAIL = 'sync.%d@example.com' % random.randrange(10**9); PW = 'Kx7#mPq2vLr9!'
async def device(b, errs, tag):
    ctx = await b.new_context(bypass_csp=True); pg = await ctx.new_page(); log = []
    pg.on('pageerror', lambda e: errs.append(tag + ': ' + str(e)[:200]))
    pg.on('request', lambda r: log.append((r.method, r.url.split('/api/')[1].split('?')[0] + ('?' + r.url.split('?')[1].split('=')[0] if '?' in r.url else ''), r.post_data)) if '/api/' in r.url else None)
    await pg.route('**/*', lambda r: r.continue_() if r.request.url.startswith(U) else r.abort())
    return ctx, pg, log
async def ready(pg):
    await pg.wait_for_function('typeof Auth!=="undefined"&&Auth.isReady', timeout=30000)
    await pg.wait_for_function('!document.querySelector("#main [aria-busy=true]")', timeout=30000); await pg.wait_for_timeout(800)
async def main():
    errs = []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ca, a, la = await device(b, errs, 'A')
        await a.goto(U + '#/signup'); await ready(a)
        await a.fill('#fName', 'Синхрон Тест'); await a.fill('#fEmail', EMAIL); await a.fill('#fPw', PW); await a.fill('#fPw2', PW); await a.check('#fTerms'); await a.click('#authBtn')
        await a.wait_for_function('Auth.user', timeout=30000); await a.wait_for_timeout(2500); await a.evaluate('Vault.flushNow()')
        # 1. пакеты: 300 правок 120 документов
        la.clear()
        await a.evaluate("""(async()=>{ for(let i=0;i<300;i++) Vault.put('pk_'+(i%120),{v:i}); await new Promise(r=>setTimeout(r,50)); await Vault.flushNow() })()""")
        w = [x for x in la if x[0] != 'GET']; R['batch'] = {'requests': len(w), 'kinds': sorted(set(x[1] for x in w))}
        check('300 правок 120 документов → не больше 3 запросов (пачки по 40)', len(w) <= 3 and all(x[1] == 'db/batch' for x in w), R['batch'])
        # 2. повторная запись того же значения не отправляется; одновременные чтения — один запрос
        la.clear(); n0 = await a.evaluate('Vault.stats.skipped')
        await a.evaluate("(async()=>{ Vault.put('pk_5',{v:245}); await Vault.flushNow(); await Promise.all([1,2,3,4,5].map(()=>Vault.getRaw('nosuch_doc'))) })()")
        sk = await a.evaluate('Vault.stats.skipped') - n0; gets = [x for x in la if x[1] == 'db?doc']; puts = [x for x in la if x[0] != 'GET']
        check('то же значение не отправляется повторно; 5 одинаковых чтений → 1 запрос', sk >= 1 and not puts and len(gets) == 1, {'skipped': sk, 'writes': len(puts), 'gets': len(gets)})
        # 3. конфликт: два устройства меняют прогресс и черновик одного урока «одновременно»
        cb, bb, lb = await device(b, errs, 'B')
        await bb.goto(U + '#/login'); await ready(bb)
        await bb.fill('#fEmail', EMAIL); await bb.fill('#fPw', PW); await bb.click('#authBtn'); await bb.wait_for_function('Auth.user', timeout=30000); await bb.wait_for_timeout(2000)
        await a.evaluate("Store.set(s=>({done:{...s.done,'ai-foundations-1-1':Date.now()}})); Work.set('ai-foundations-1-2',{fromA:'A'}); Store.flush()")
        await bb.evaluate("Store.set(s=>({done:{...s.done,'ai-foundations-1-3':Date.now()}})); Work.set('ai-foundations-1-2',{fromB:'B'}); Store.flush()")
        await a.evaluate('Vault.flushNow()'); await bb.evaluate('Vault.flushNow()'); await bb.wait_for_timeout(1500); await bb.evaluate('Vault.flushNow()')
        st = await bb.evaluate('[Vault.stats.conflicts, Vault.stats.merged]')
        cc, c, lc = await device(b, errs, 'C')
        await c.goto(U + '#/login'); await ready(c)
        await c.fill('#fEmail', EMAIL); await c.fill('#fPw', PW); await c.click('#authBtn'); await c.wait_for_function('Auth.user', timeout=30000); await c.wait_for_timeout(2000)
        fin = await c.evaluate("(async()=>{ const d=Store.get().done; const w=await Vault.get('work_ai-foundations-1-2'); return [!!d['ai-foundations-1-1'], !!d['ai-foundations-1-3'], w&&w.fromA, w&&w.fromB] })()")
        R['conflict'] = {'conflicts_B': st[0], 'merged_B': st[1], 'final': fin}
        check('конфликт с двух устройств: оба урока пройдены, черновик содержит правки обоих', st[0] >= 1 and fin == [True, True, 'A', 'B'], R['conflict'])
        # 4. офлайн: правки копятся, при возврате связи уходят одной пачкой
        await bb.route('**/api/**', lambda r: r.abort())
        await bb.evaluate("(async()=>{ for(let i=0;i<5;i++){ Store.set({xp:(Store.get().xp||0)+1}); Work.set('ai-foundations-2-1',{n:i}); await new Promise(r=>setTimeout(r,100)) } Store.flush() })()")
        await bb.wait_for_timeout(2500); offl = await bb.evaluate('[Vault.status, Vault.pendingCount]')
        c0 = await bb.evaluate('Vault.stats.conflicts'); await bb.unroute('**/api/**'); lb.clear(); await bb.evaluate("window.dispatchEvent(new Event('online'))"); await bb.wait_for_timeout(2500)
        w = [x for x in lb if x[0] != 'GET']; after = await bb.evaluate('[Vault.status, Vault.pendingCount]'); dc = await bb.evaluate('Vault.stats.conflicts') - c0
        R['offline'] = {'while_offline': offl, 'after': after, 'writes_after_online': len(w), 'conflicts_resolved': dc, 'docs': [[o['doc'].split('/')[-1]+('(ifMatch)' if 'ifMatch' in o else '(ifNew)' if 'ifNew' in o else '') for o in json.loads(x[2] or '{}').get('ops',[])] for x in w]}
        check('без сети: правки в очереди; вернулась сеть — ушли одной пачкой (+1 повтор на каждый конфликт с другим устройством)', offl[0] == 'offline' and offl[1] >= 2 and after == ['saved', 0] and len(w) == 1 + dc, R['offline'])
        # 5. постраничные списки: 1 200 документов
        await a.evaluate("""(async()=>{ for(let i=0;i<1200;i++) Vault.put('note_'+String(i).padStart(5,'0'),{i}); await Vault.flushNow() })()""")
        la.clear(); t = await a.evaluate("(async()=>{ const t0=performance.now(); const x=await Vault.listRaw('note_'); return [Object.keys(x).length, Math.round(performance.now()-t0)] })()")
        cols = [x for x in la if x[1] == 'db?col']; R['paging'] = {'docs': t[0], 'ms': t[1], 'list_requests': len(cols)}
        check('1 200 документов читаются страницами по 500 (3 запроса)', t[0] == 1200 and len(cols) == 3, R['paging'])
        # 6. повторный запуск: документы, которые уже есть в IndexedDB, сервер не присылает; изменённые с другого устройства — присылает
        await a.evaluate("""(async()=>{ for(let i=0;i<60;i++) Vault.put('work_d'+String(i).padStart(3,'0'),{notes:'черновик '+i,updated:Date.now()}); await Vault.flushNow(); await IDB.flush() })()""")
        await bb.evaluate("""(async()=>{ await Vault.flushNow() })()""")
        await a.reload(); await ready(a); await a.wait_for_function('Auth.user', timeout=30000)
        d1 = await a.evaluate("(async()=>{ const n=Object.keys(Work.cache||{}).filter(k=>/^d\d{3}$/.test(k)).length; return [Hosted.stats.deltaBoots, Hosted.stats.reused, n] })()")
        await bb.evaluate("""(async()=>{ const k='work_d007'; Work.cache&&delete Work.cache['d007']; await Vault.get(k); Vault.put(k,{notes:'с другого устройства',updated:Date.now()+5000}); await Vault.flushNow() })()""")
        la.clear(); await a.reload(); await ready(a); await a.wait_for_function('Auth.user', timeout=30000)
        d2 = await a.evaluate("(async()=>{ const w=(Work.cache||{})['d007']; return [Hosted.stats.deltaBoots, Hosted.stats.reused, w&&w.notes] })()")
        boots = [x for x in la if x[1].startswith('boot')]
        R['delta_boot'] = {'first_reload': d1, 'after_remote_change': d2, 'boot_requests': [x[0] for x in boots]}
        check('повторный запуск: 60 черновиков взяты с устройства, изменённый на другом устройстве пришёл с сервера', d1[0] == 1 and d1[1] >= 60 and d1[2] == 60 and d2[0] == 1 and d2[2] == 'с другого устройства' and boots and boots[0][0] == 'POST', R['delta_boot'])
        check('нет ошибок страниц', not errs, errs)
        await b.close()
    open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out_sync.json'), 'w').write(json.dumps(R, ensure_ascii=False, indent=1))
    print('ALL PASS' if ok else 'SOME FAILED'); sys.exit(0 if ok else 1)
asyncio.run(main())
