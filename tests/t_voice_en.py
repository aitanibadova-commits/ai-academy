# Английская озвучка голосом курса: курс переключён на English, урок озвучен заранее (media/voice-en, VOICE_EN_FILES),
# плеер берёт таблицу под ключом 'en:<id>', играет фразы, переход на слайд — с нужной фразы. Нужна многофайловая сборка по http.
import asyncio, os, subprocess, time, sys
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT = 8083; ok = True
def check(n, c, x=''):
    global ok; ok &= bool(c); print(('PASS ' if c else 'FAIL ') + n, x if not c else '')
async def main():
    srv = subprocess.Popen([sys.executable, os.path.join(ROOT, 'tools', 'serve.py'), os.path.join(ROOT, 'dist', 'web'), str(PORT)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
            ctx = await b.new_context(viewport={'width': 1440, 'height': 900}, bypass_csp=True); pg = await ctx.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
            await pg.route('**/*', lambda r: r.continue_() if r.request.url.startswith('http://localhost') else r.abort())
            U = f'http://localhost:{PORT}/'
            await pg.goto(U + '#/signup'); await pg.wait_for_timeout(1500)
            await pg.fill('#fName', 'Мария'); await pg.fill('#fEmail', 'm@ex.com'); await pg.fill('#fPw', 'Lunar-Otter-58'); await pg.fill('#fPw2', 'Lunar-Otter-58'); await pg.check('#fTerms'); await pg.click('#authBtn')
            await pg.wait_for_function("document.body.dataset.page!=='signup'", timeout=40000)
            lid = await pg.evaluate("Object.keys(typeof VOICE_EN_FILES!=='undefined'?VOICE_EN_FILES:{})[0]")
            check('есть уроки с английской озвучкой', bool(lid), lid)
            if not lid: return
            k = 'en:' + lid
            await pg.evaluate(f"Store.set({{tours:{{home:1,dashboard:1,course:1,lesson2:1,account:1,lesson:1}},lessonMode:'advanced',recoveryPending:null}}); COURSES.forEach(c=>enroll(c.slug)); Store.set({{courseLang:Object.fromEntries(COURSES.map(c=>[c.slug,'en']))}}); location.hash='#/lesson/{lid}?p=video'")
            await pg.wait_for_selector('.deck.mo', timeout=20000); await pg.wait_for_function("document.querySelector('[data-d=vsel]').value==='__course'", timeout=10000)
            check('по умолчанию — голос курса (English)', await pg.evaluate("lessonLang(LESSONS['"+lid+"'])==='en'"))
            tc0 = await pg.evaluate("document.querySelector('[data-d=tc]').textContent")
            dur = await pg.evaluate(f"VoiceTrack.ensure('{k}').then(t=>t.dur)")
            mm, ss = tc0.split(':'); left = int(mm) * 60 + float(ss)
            check('таймкод = длительность записи', abs(left - dur) < 15, [tc0, dur])
            await pg.click('[data-d=play]'); await pg.wait_for_timeout(4000)
            st = await pg.evaluate("(()=>{ const a=VoiceTrack.audio('en:'+Object.keys(VOICE_EN_FILES)[0]); return [a.paused, a.currentTime, !!document.querySelector('.sl-cc .cw.on, .sl-cc .cw.past')] })()")
            check('запись играет, слова подсвечиваются', (not st[0]) and st[1] > 1 and st[2], st)
            await pg.click('[data-d=next]'); await pg.wait_for_timeout(1500)
            seg = await pg.evaluate(f"(()=>{{ const a=VoiceTrack.audio('{k}'); const s=VoiceTrack.seg('{k}',1,0,splitSent(Deck.build(LESSONS['{lid}'])[1].say)[0]); return [a.currentTime, s.start, s.end] }})()")
            check('переход на слайд — звук с нужной фразы', seg[1] - 0.2 <= seg[0] <= seg[2] + 0.5, seg)
            await pg.click('[data-d=play]'); await pg.wait_for_timeout(300)
            check('пауза останавливает звук', await pg.evaluate(f"VoiceTrack.audio('{k}').paused"))
            check('нет ошибок', not errs, errs)
            await b.close()
    finally: srv.terminate()
    print('ALL PASS' if ok else 'SOME FAILED')
asyncio.run(main())
