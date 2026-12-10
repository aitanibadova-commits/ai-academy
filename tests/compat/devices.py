# Совместимость: один и тот же сценарий на эмулированных устройствах и в разных условиях.
# ВАЖНО: движок везде Chromium (Firefox и WebKit в этой среде не установлены) — меняются размер экрана, плотность пикселей,
# сенсорный ввод, user-agent, скорость процессора и сети, системные настройки. Это не замена проверки на реальных устройствах.
# python3 tests/compat/devices.py
import asyncio, os, sys, time
from playwright.async_api import async_playwright
U = os.environ.get('APP', 'file://'+__import__('os').path.abspath('dist/web/index.html'))
res = []
def check(n, ok, info=''): res.append(ok); print(('PASS' if ok else 'FAIL'), n, '' if ok else info, flush=True)
DEVICES = os.environ.get('ONLY','').split(',') if os.environ.get('ONLY') else ['iPhone SE', 'iPhone 14 Pro Max', 'Pixel 7', 'Galaxy S9+', 'iPad Mini', 'iPad Pro 11 landscape', 'Desktop 1366', 'Desktop 1920']
CONDS = [('медленный телефон: процессор ×6 (сеть с диска не замедляется — 3G меряет tests/perf/perf_audit.py по HTTP)', {'cpu': 6, 'net': True}), ('уменьшение движения', {'reduced': True}), ('светлая тема системы', {'scheme': 'light'}),
         ('режим высокой контрастности (forced-colors)', {'forced': True}), ('масштаб текста 200% (CSS zoom)', {'zoom': True})]
READY = "document.querySelector('#main') && document.querySelector('#main').children.length>0 && !document.querySelector('#main [aria-busy=true]')"
async def go(pg, h):
    # ждём именно НОВУЮ страницу: сразу после смены адреса старая ещё на месте и «готова»
    await pg.evaluate("h=>{ window.__old=document.querySelector('#main').firstElementChild; location.hash=h }", h)
    await pg.wait_for_function("document.querySelector('#main').firstElementChild!==window.__old && " + READY, timeout=90000)
async def scenario(pg, tag, errs):
    step = lambda x: print('   шаг', tag, x) if os.environ.get('V') else None
    t0 = time.time(); await pg.goto(U); await pg.wait_for_function(READY, timeout=90000); first = time.time() - t0
    await pg.evaluate("Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1},lessonMode:'advanced'})")
    for h in ['#/courses', '#/course/ai-foundations']: await go(pg, h)
    step('signup'); await pg.evaluate("location.hash='#/signup'"); await pg.wait_for_selector('#fName', timeout=60000)
    await pg.fill('#fName', 'Мария'); await pg.fill('#fEmail', 'c@ex.com'); await pg.fill('#fPw', 'Lunar-Otter-58'); await pg.fill('#fPw2', 'Lunar-Otter-58'); await pg.check('#fTerms')
    step('submit'); await pg.click('#authBtn')
    try: await pg.wait_for_function("document.body.dataset.page!=='signup'", timeout=60000)
    except Exception:
        info = await pg.evaluate("({err:[...document.querySelectorAll('.err,.form-err,[role=alert],.field-err')].map(e=>e.innerText).filter(Boolean).join(' | ').slice(0,300), btn:(document.querySelector('#authBtn')||{}).disabled, busy:(document.querySelector('#authBtn')||{}).innerText, terms:(document.querySelector('#fTerms')||{}).checked, active:document.activeElement.id})")
        raise Exception('регистрация не завершилась: ' + str(info))
    step('после входа')
    await pg.evaluate("Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1},lessonMode:'advanced',recoveryPending:null}); enroll('ai-foundations')")
    pages = 0
    for h in ['#/dashboard', '#/lesson/ai-foundations-1-1?p=intro', '#/lesson/ai-foundations-1-1?p=theory', '#/lesson/ai-foundations-1-1?p=quiz', '#/account?tab=settings', '#/progress']:
        await go(pg, h); await pg.wait_for_timeout(300)
        if await pg.evaluate("document.querySelector('#main').innerText.trim().length>40") : pages += 1
        elif os.environ.get('V'): print('   пусто:', tag, h, repr(await pg.evaluate("location.href.slice(-60)+' | '+document.querySelector('#main').innerHTML.slice(0,200)")))
    hs = await pg.evaluate("document.documentElement.scrollWidth>innerWidth+1")
    return first, pages, hs
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for name in DEVICES:
            opts = {'viewport': {'width': 1366, 'height': 768}} if name == 'Desktop 1366' else {'viewport': {'width': 1920, 'height': 1080}} if name == 'Desktop 1920' else dict(p.devices[name])
            ctx = await b.new_context(**opts, bypass_csp=True); pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:140]))
            await pg.route('**/fonts.g*/**', lambda r: r.abort()); await pg.route('**/pwnedpasswords.com/**', lambda r: r.fulfill(status=200, body=''))
            try:
                first, pages, hs = await scenario(pg, name, errs)
                check(f'{name}: сценарий пройден ({pages}/6 страниц), без ошибок JS, без горизонтальной прокрутки, первая отрисовка {first:.1f} с', pages == 6 and not errs and not hs, {'ошибки': errs[:2], 'гориз. прокрутка': hs})
            except Exception as e: check(f'{name}: сценарий', False, str(e)[:200])
            await ctx.close()
        for name, c in ([] if os.environ.get('ONLY') else CONDS):
            ctx = await b.new_context(**dict(p.devices['Pixel 7']) if c.get('cpu') else {'viewport': {'width': 1280, 'height': 800}}, bypass_csp=True,
                                      reduced_motion='reduce' if c.get('reduced') else 'no-preference', color_scheme=c.get('scheme', 'dark'), forced_colors='active' if c.get('forced') else 'none')
            pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:140])); cdp = await ctx.new_cdp_session(pg)
            await pg.route('**/fonts.g*/**', lambda r: r.abort()); await pg.route('**/pwnedpasswords.com/**', lambda r: r.fulfill(status=200, body=''))
            if c.get('cpu'): await cdp.send('Emulation.setCPUThrottlingRate', {'rate': c['cpu']})
            if c.get('net'): await cdp.send('Network.enable'); await cdp.send('Network.emulateNetworkConditions', {'offline': False, 'latency': 300, 'downloadThroughput': 400e3 / 8 * 4, 'uploadThroughput': 400e3 / 8})
            if c.get('zoom'): await ctx.add_init_script("document.addEventListener('DOMContentLoaded',()=>{ document.documentElement.style.fontSize='200%' })")
            try:
                first, pages, hs = await scenario(pg, name, errs)
                extra = ''
                if c.get('reduced'): extra = await pg.evaluate("Smooth.on?'анимации включены':'анимации выключены'")
                ok = pages == 6 and not errs and (not c.get('reduced') or extra == 'анимации выключены')
                check(f'{name}: сценарий пройден, первая отрисовка {first:.1f} с {extra}', ok, {'страниц': pages, 'ошибки': errs[:2], 'гориз.': hs, 'анимации': extra})
            except Exception as e: check(f'{name}: сценарий', False, str(e)[:200])
            await ctx.close()
        # офлайн после первой загрузки (кэш service worker работает только по http — проверяется в t_pwa)
        ctx = await b.new_context(viewport={'width': 1280, 'height': 800}); pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:140]))
        await pg.route('**/fonts.g*/**', lambda r: r.abort()); await pg.goto(U); await pg.wait_for_function(READY); await ctx.set_offline(True)
        for h in ['#/courses', '#/course/prompt-engineering', '#/models', '#/prompts']: await pg.evaluate(f"location.hash='{h}'"); await pg.wait_for_timeout(700)
        check('нет сети после загрузки: каталог открывается из уже загруженного', await pg.evaluate("document.querySelector('#main').innerText.length>100") and not errs, errs[:2]); await ctx.close()
        await b.close()
    f = len(res) - sum(res); print(f'{"ALL PASS" if not f else "SOME FAILED"} ({len(res) - f}/{len(res)})'); sys.exit(1 if f else 0)
asyncio.run(main())
