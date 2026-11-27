# Звук озвучки на отдельном CDN (AIA_MEDIA_BASE): сайт без папки media/, звук — с другого адреса (CORS).
# Проверяем: плеер берёт звук с CDN, запись играет, «Скачать для офлайна» кладёт звук в кэш, без сети звук идёт из кэша.
import asyncio, os, subprocess, time, sys, shutil, tempfile, threading, http.server, functools
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PS, PM = 8081, 8082; ok = True
def check(n, c, x=''):
    global ok; ok &= bool(c); print(('PASS ' if c else 'FAIL ') + n, x if not c else '')
class CORS(http.server.SimpleHTTPRequestHandler):
    def end_headers(s): s.send_header('Access-Control-Allow-Origin', '*'); super().end_headers()
    def log_message(s, *a): pass
async def main():
    tmp = tempfile.mkdtemp(); site = os.path.join(tmp, 'site'); cdn = os.path.join(tmp, 'cdn')
    shutil.copytree(os.path.join(ROOT, 'dist', 'web'), site, ignore=shutil.ignore_patterns('media')); os.makedirs(cdn)
    os.symlink(os.path.join(ROOT, 'dist', 'web', 'media'), os.path.join(cdn, 'media'))
    base = f'http://127.0.0.1:{PM}/'
    for f in ('index.html', 'm.html'):
        p = os.path.join(site, f); h = open(p).read().replace('<script>window.__LAZY=', '<script>window.AIA_MEDIA_BASE="%s"</script><script>window.__LAZY=' % base, 1); open(p, 'w').write(h)
    srv = subprocess.Popen([sys.executable, os.path.join(ROOT, 'tools', 'serve.py'), site, str(PS)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    httpd = http.server.ThreadingHTTPServer(('127.0.0.1', PM), functools.partial(CORS, directory=cdn)); threading.Thread(target=httpd.serve_forever, daemon=True).start(); time.sleep(1)
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
            ctx = await b.new_context(viewport={'width': 1440, 'height': 900}, bypass_csp=True); pg = await ctx.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
            U = f'http://localhost:{PS}/'
            await pg.goto(U + '#/signup'); await pg.wait_for_timeout(1500)
            await pg.fill('#fName', 'Мария'); await pg.fill('#fEmail', 'm@ex.com'); await pg.fill('#fPw', 'Lunar-Otter-58'); await pg.fill('#fPw2', 'Lunar-Otter-58'); await pg.check('#fTerms'); await pg.click('#authBtn')
            await pg.wait_for_function("document.body.dataset.page!=='signup'", timeout=40000)
            lid = await pg.evaluate("Object.keys(VOICE_FILES)[0]")
            await pg.evaluate(f"Store.set({{tours:{{home:1,dashboard:1,course:1,lesson2:1,account:1,lesson:1}},lessonMode:'advanced',recoveryPending:null}}); COURSES.forEach(c=>enroll(c.slug)); location.hash='#/lesson/{lid}?p=video'")
            await pg.wait_for_selector('.deck.mo', timeout=20000); await pg.wait_for_function("document.querySelector('[data-d=vsel]').value==='__course'", timeout=10000)
            await pg.click('[data-d=play]'); await pg.wait_for_timeout(4000)
            st = await pg.evaluate(f"(()=>{{ const a=VoiceTrack.audio('{lid}'); return [a.currentSrc, a.paused, a.currentTime] }})()")
            check('звук берётся с CDN и играет', st[0].startswith(base) and not st[1] and st[2] > 1, st)
            await pg.click('[data-d=play]')
            slug = await pg.evaluate(f"LESSONS['{lid}'].course")
            res = await pg.evaluate(f"navigator.serviceWorker.ready.then(()=>Pwa.saveCourse('{slug}')).then(r=>r.files)")
            cached = await pg.evaluate(f"caches.open('aia-offline').then(c=>c.match('{base}media/voice/{lid}.mp3')).then(r=>!!r)")
            check('«Скачать для офлайна» сохранил звук с CDN', res > 0 and cached, [res, cached])
            await pg.reload(); await pg.wait_for_timeout(1500); await ctx.set_offline(True)
            code = await pg.evaluate(f"fetch('{base}media/voice/{lid}.mp3',{{headers:{{Range:'bytes=0-99'}}}}).then(r=>r.status).catch(e=>'ERR '+e)")
            check('без сети звук с CDN — из кэша кусками (206)', code == 206, code)
            check('нет ошибок страницы', not errs, errs)
            await b.close()
    finally: srv.terminate(); httpd.shutdown(); shutil.rmtree(tmp, ignore_errors=True)
    print('ALL PASS' if ok else 'SOME FAILED'); sys.exit(0 if ok else 1)
asyncio.run(main())
