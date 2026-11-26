# PWA: манифест и service worker; «Скачать для офлайна» кладёт курс в кэш; без сети открываются сайт и урок с озвучкой.
# Запуск: python3 tests/t_pwa.py   (поднимает локальный http-сервер над dist/web)
import asyncio, os, subprocess, time, socket
from playwright.async_api import async_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'dist', 'web')
ok_all = True
def check(name, cond, extra=''):
    global ok_all
    ok_all &= bool(cond); print(('PASS ' if cond else 'FAIL ') + name, '' if cond else extra)

def free_port():
    s = socket.socket(); s.bind(('127.0.0.1', 0)); p = s.getsockname()[1]; s.close(); return p

async def main():
    port = free_port(); srv = subprocess.Popen(['python3', '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1); U = 'http://127.0.0.1:%d/index.html' % port; errs = []
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(); ctx = await b.new_context(service_workers='allow'); pg = await ctx.new_page()
            pg.on('pageerror', lambda e: errs.append(str(e)[:200])); pg.on('response', lambda r: r.status>=400 and print('HTTP', r.status, r.url[-70:]))
            await pg.goto(U); await pg.wait_for_timeout(2500)
            man = await pg.evaluate("fetch('manifest.webmanifest').then(r=>r.json()).then(j=>j.name)")
            check('манифест отдаётся', man == 'AI Academy', man)
            reg = await pg.evaluate("navigator.serviceWorker.ready.then(r=>!!r.active)")
            check('service worker активен', reg)
            check('Pwa.ok в версии для сайта', await pg.evaluate('Pwa.ok'))
            await pg.goto(U + '#/course/ai-business'); await pg.wait_for_timeout(2000)
            btn = await pg.query_selector('[data-act="offline"]'); check('на странице курса есть «Скачать для офлайна»', btn is not None)
            r = await pg.evaluate("Pwa.saveCourse('ai-business')")
            check('курс скачан в кэш', r['files'] > 20, r)
            n = await pg.evaluate("caches.open('aia-offline').then(c=>c.keys()).then(k=>k.filter(x=>x.url.includes('ai-business')).length)")
            check('в кэше файлы уроков и озвучки курса', n >= 16 * 3, n)
            await ctx.set_offline(True)
            await pg.goto(U + '#/lesson/ai-business-2-1'); await pg.wait_for_timeout(3500)
            t = await pg.evaluate("document.body.innerText.length")
            if t <= 500: print(await pg.evaluate("document.body.innerText.slice(0,300)"), await pg.evaluate("ErrorLog.list?JSON.stringify(ErrorLog.list().slice(-4)).slice(0,900):''"))
            check('без сети урок открывается', t > 500, t)
            mp3 = await pg.evaluate("fetch('media/voice/ai-business-2-1.mp3',{headers:{Range:'bytes=0-99'}}).then(r=>[r.status,r.headers.get('content-range')])")
            check('без сети звук отдаётся кусками (206)', mp3[0] == 206 and mp3[1].startswith('bytes 0-99/'), mp3)
            await b.close()
    finally:
        srv.terminate()
    check('нет ошибок страницы', not errs, errs[:3])
    print('ALL PASS' if ok_all else 'SOME FAILED'); return ok_all
if not asyncio.run(main()): raise SystemExit(1)
