import sys
import time
# Свой хостинг (hosted/): регистрация → данные на сервере → вход с другого устройства, шифрование, доступ только к своему,
# модель через сервер (поток, лимит), 2FA на сервере (код и резервный код), смена пароля, завершение сеансов,
# сброс пароля ключом восстановления, выход, удаление аккаунта. Запуск: tests/t_hosted.sh (поднимает локальный сервер).
import asyncio, os, json, re
from playwright.async_api import async_playwright
U = os.environ.get('HOSTED_URL', 'http://localhost:8890/')
import random
EMAIL = 'hosted.test.%d@example.com' % random.randrange(10**9); PW = 'Kx7#mPq2vLr9!'; PW2 = 'Zt5$wNb8yHc3?'; PW3 = 'Qa4&eRt6uJm1%'
ok_all = True
def check(name, cond, extra=''):
    global ok_all
    ok_all &= bool(cond); print(('PASS ' if cond else 'FAIL ') + name, extra if not cond or extra else '')

async def page(b, errs, tag):
    ctx = await b.new_context(bypass_csp=True); pg = await ctx.new_page()
    pg.on('pageerror', lambda e: errs.append(tag + ': ' + str(e)[:200]))
    await pg.route('**/*', lambda r: r.fulfill(status=200, body='') if 'pwnedpasswords' in r.request.url else (r.continue_() if r.request.url.startswith(U) else r.abort()))
    return ctx, pg

async def goto(pg, hash_):
    await pg.goto(U + hash_); await pg.wait_for_function('typeof Auth!=="undefined"&&Auth.isReady', timeout=15000)
    await pg.wait_for_function('!document.querySelector("#main [aria-busy=true]")', timeout=15000)

async def login_form(pg, email, pw, totp=None):
    await goto(pg, '#/login'); await pg.wait_for_timeout(700)  # переход страниц анимирован — даём форме отрисоваться окончательно
    for _ in range(3):
        await pg.fill('#fEmail', email); await pg.fill('#fPw', pw)
        if await pg.evaluate("document.querySelector('#fEmail').value.length>0"): break
    await pg.click('#authBtn')
    if totp is not None:
        try: await pg.wait_for_selector('#fTotp', timeout=10000)
        except Exception:
            print('login form state:', await pg.evaluate("[location.hash, ...[...document.querySelectorAll('.field-err')].map(e=>e.textContent), JSON.stringify(ErrorLog.list().slice(-3))]")); print('renders:', await pg.evaluate('window.__rr||null')); raise
        await pg.fill('#fTotp', await totp() if callable(totp) else totp); await pg.click('#authBtn')

async def main():
    errs = []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        # ---------- 1. регистрация ----------
        ca, a = await page(b, errs, 'A')
        await goto(a, '#/signup')
        check('нет баннера локального режима', await a.evaluate('!document.querySelector(".sys-banner") && !SysBanner.local()'))
        check('подпись о хранении на сервере', 'на сервере сайта' in await a.inner_text('#main'))
        await a.fill('#fName', 'Тест Хостинг'); await a.fill('#fEmail', EMAIL); await a.fill('#fPw', PW); await a.fill('#fPw2', PW)
        await a.check('#fTerms'); await a.click('#authBtn')
        await a.wait_for_function('Auth.user', timeout=20000)
        await a.wait_for_function('Store.get().recoveryPending', timeout=15000)
        uid = await a.evaluate('Auth.platform.id'); rec = await a.evaluate('Store.get().recoveryPending')
        check('вошли после регистрации, облачный режим', await a.evaluate('Auth.cloud && Auth.user.provider==="cloud"'), uid)
        check('выдан ключ восстановления', bool(rec and re.match(r'^[A-Z0-9]{4}(-[A-Z0-9]{4}){5}$', rec)), rec)
        # ---------- 2. данные уходят на сервер, заметки — зашифрованными ----------
        await a.evaluate("Store.set({xp:(Store.get().xp||0)+777}); Vault.put('work_hosted',{notes:'секретная заметка'})")
        await a.evaluate('Store.flush()'); await a.evaluate('Vault.flushNow()')
        raw = await a.evaluate(f"fetch('/api/db?doc=data/users/{uid}/work_hosted').then(r=>r.json())")
        check('заметка на сервере зашифрована', raw.get('exists') and raw['data'].get('__enc') == 1 and 'секрет' not in json.dumps(raw, ensure_ascii=False))
        acc_raw = await a.evaluate(f"fetch('/api/db?doc=data/users/{uid}/account').then(r=>r.json())")
        check('в аккаунте нет пароля в открытом виде', PW not in json.dumps(acc_raw))
        # ---------- 3. доступ только к своему; без заголовка X-AIA запись запрещена ----------
        rs = lambda r: "then(r=>r.json().then(j=>r.status+' '+j.error))"
        st = await a.evaluate("Promise.all([fetch('/api/db?doc=data/users/h_someoneelse/state')."+rs(0)+", fetch('/api/db?col=data/users/h_someoneelse')."+rs(0)+", fetch('/api/db?doc=media/x',{method:'PUT',headers:{'X-AIA':'1'},body:'{}'})."+rs(0)+", fetch('/api/db?doc=data/users/"+uid+"/x',{method:'PUT',body:'{}'})."+rs(0)+", fetch('/api/db?doc=data/users/"+uid+"/../x')."+rs(0)+"])")
        check('чужие данные/публикация/подделка запроса/«..» отклонены', st == ['400 forbidden', '400 forbidden', '400 forbidden', '400 csrf', '400 bad_path'], st)
        # ---------- 4. модель через сервер: поток и честное сообщение о лимите ----------
        check('подключена модель сервера', await a.evaluate('AI.current.id') == 'claude')
        parts = await a.evaluate("(async()=>{ const seen=[]; const r=await AI.complete({messages:[{role:'user',content:'проверка потока'}],onText:t=>seen.push(t)}); return [r, seen.length] })()")
        check('ответ модели пришёл потоком', 'FAKE-MODEL' in parts[0] and parts[1] > 3, parts)
        for _ in range(3): await a.evaluate("AI.complete({messages:[{role:'user',content:'ещё'}]})")
        await a.wait_for_timeout(300)
        toast_txt = await a.evaluate("[...document.querySelectorAll('.toast')].map(t=>t.textContent).join(' | ')")
        check('лимит запросов: честное уведомление', 'лимит' in toast_txt, toast_txt[:200])
        # ---------- 5. вход с другого устройства: те же данные, заметка расшифрована ----------
        cb, bpg = await page(b, errs, 'B')
        await login_form(bpg, EMAIL, PW); await bpg.wait_for_function('Auth.user', timeout=20000)
        data_b = await bpg.evaluate("Promise.all([Store.get().xp, Vault.get('work_hosted')])")
        check('прогресс и заметка на другом устройстве', data_b[0] >= 777 and data_b[1] and data_b[1].get('notes') == 'секретная заметка', data_b)
        # ---------- 5б. перезагрузка: сеанс по cookie; сервер недоступен — работа по копии на устройстве ----------
        await bpg.reload(); await bpg.wait_for_function('Auth.isReady', timeout=15000)
        check('после перезагрузки вход сохранён', await bpg.evaluate('!!Auth.user && Auth.cloud'))
        await bpg.route('**/api/**', lambda r: r.abort())
        await bpg.reload(); await bpg.wait_for_function('Auth.isReady', timeout=20000)
        off = await bpg.evaluate("(async()=>{ Store.set({xp:Store.get().xp+1}); Store.flush(); await new Promise(r=>setTimeout(r,400)); return [!!Auth.user, Store.get().xp] })()")
        check('без связи с сервером: вход и данные с устройства', off[0] and off[1] >= 778, off)
        await bpg.unroute('**/api/**')
        await bpg.evaluate('Vault.flushNow()')
        # запись может пройти через конфликт версий и объединение (лишний круг до сервера) — ждём до 6 с, а не фиксированные 300 мс
        srv = 0
        for _ in range(30):
            await bpg.wait_for_timeout(200)
            srv = await bpg.evaluate(f"fetch('/api/db?doc=data/users/{uid}/state').then(r=>r.json()).then(j=>j.data.xp)")
            if srv >= 778: break
        check('изменения без связи ушли на сервер, когда связь вернулась', srv >= 778, srv)
        # ---------- 5в. видеоурок: моушн-сцены и нейроголос сервера (с кэшем фраз) ----------
        tts_calls = []
        bpg.on('response', lambda r: tts_calls.append(r.status) if r.url.endswith('/api/tts') else None)
        await bpg.evaluate("Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1,lesson:1},lessonMode:'advanced'}); COURSES.forEach(c=>enroll(c.slug)); location.hash='#/lesson/ai-foundations-1-1?p=video'")
        await bpg.reload(); await bpg.wait_for_selector('.deck.mo', timeout=20000); await bpg.wait_for_timeout(800)
        check('видеоурок в стиле моушн-графики', await bpg.evaluate("!!document.querySelector('.deck.mo .mo-scene') && !!document.querySelector('.mo-hud [data-d=tc]')"))
        check('по умолчанию — записанный голос курса', await bpg.evaluate("document.querySelector('[data-d=vsel]').value") == '__course')
        check('нейроголос сервера доступен в списке', await bpg.evaluate("!!document.querySelector('[data-d=vsel] option[value=__neuro]')"))
        await bpg.select_option('[data-d=vsel]', '__neuro'); await bpg.wait_for_timeout(300)
        await bpg.click('[data-d=play]'); await bpg.wait_for_timeout(4000)
        st = await bpg.evaluate("new Promise(res=>{ let hit=false, n=0; const t=setInterval(()=>{ n=Math.max(n,document.querySelectorAll('.sl-cc .cw').length); hit=hit||!!document.querySelector('.sl-cc .cw.past, .sl-cc .cw.on') },50); setTimeout(()=>{ clearInterval(t); res([n,hit]) },1500) })")
        check('нейроголос: фразы озвучены сервером, слова подсвечиваются', len(tts_calls) >= 2 and all(c == 200 for c in tts_calls) and st[0] > 0 and st[1], [tts_calls, st])
        await bpg.click('[data-d=play]')
        n1 = len(tts_calls)
        again = await bpg.evaluate("fetch('/api/tts',{method:'POST',headers:{'X-AIA':'1','content-type':'application/json'},body:JSON.stringify({text:Deck.build(LESSONS['ai-foundations-1-1'])[0].say.split(/(?<=[.!?])\\s+/)[0],lang:'ru'})}).then(r=>[r.status,r.headers.get('content-type')])")
        check('готовая фраза отдаётся из хранилища', again[0] == 200, again)
        # ---------- 6. неверный пароль ----------
        cx, x = await page(b, errs, 'X')
        await goto(x, '#/')
        guest = await x.evaluate("AI.complete({messages:[{role:'user',content:'гость'}]}).then(r=>[r, [...document.querySelectorAll('.toast')].map(t=>t.textContent).join(' ')])")
        check('гость: модель не тратится, честное сообщение', 'FAKE-MODEL' not in guest[0] and 'Войдите' in guest[1], guest[1][:120])
        await login_form(x, EMAIL, 'wrong-password-1'); await x.wait_for_function('document.querySelector("#e-password").textContent.length>0', timeout=10000)
        check('неверный пароль отклонён', await x.evaluate('!Auth.user'))
        # ---------- 7. двухфакторная защита проверяется сервером ----------
        secret = await a.evaluate("(async()=>{ const s=TOTP.secret(); const h=await sha256hex('ABCDE'); await Auth.saveAccount({...Auth.account(),totp:{enabled:true,secret:s,backup:[h],since:today()}}); await Vault.flushNow(); return s })()")
        r = await x.evaluate(f"fetch('/api/auth/login',{{method:'POST',headers:{{'X-AIA':'1','content-type':'application/json'}},body:JSON.stringify({{email:'{EMAIL}',password:'{PW}'}})}}).then(r=>r.json().then(j=>[r.status,j.error]))")
        check('без кода сервер не пускает (даже в обход страницы)', r == [401, 'need_2fa'], r)
        await login_form(x, EMAIL, PW, totp='000000'); await x.wait_for_function('document.querySelector("#e-totp")&&document.querySelector("#e-totp").textContent.length>0', timeout=10000)
        check('неверный код 2FA отклонён', await x.evaluate('!Auth.user'))
        await x.fill('#fTotp', await x.evaluate(f"TOTP.code('{secret}')")); await x.click('#authBtn'); await x.wait_for_function('Auth.user', timeout=20000)
        check('вход с кодом 2FA', await x.evaluate('Auth.cloud'))
        cy, y = await page(b, errs, 'Y')
        await login_form(y, EMAIL, PW, totp='ABCDE'); await y.wait_for_function('Auth.user', timeout=20000)
        backup_left = await y.evaluate(f"fetch('/api/db?doc=data/users/{uid}/account').then(r=>r.json()).then(j=>j.data.totp.backup.length)")
        check('резервный код сработал и вычеркнут', backup_left == 0, backup_left)
        r = await x.evaluate(f"fetch('/api/auth/login',{{method:'POST',headers:{{'X-AIA':'1','content-type':'application/json'}},body:JSON.stringify({{email:'{EMAIL}',password:'{PW}',totp:'ABCDE'}})}}).then(r=>r.status)")
        check('повторно резервный код не принимается', r == 401, r)
        # ---------- 8. смена пароля и «завершить другие сеансы» ----------
        await a.evaluate(f"Auth.changePassword('{PW}','{PW2}')")
        await bpg.evaluate("Vault.put('work_hosted2',{notes:'x'})"); await bpg.wait_for_function('!Auth.user', timeout=20000)
        check('сеанс на другом устройстве закрыт после смены пароля', 'login' in bpg.url, bpg.url)
        r = await x.evaluate(f"fetch('/api/auth/login',{{method:'POST',headers:{{'X-AIA':'1','content-type':'application/json'}},body:JSON.stringify({{email:'{EMAIL}',password:'{PW}'}})}}).then(r=>r.status)")
        check('старый пароль больше не подходит', r == 401, r)
        check('на этом устройстве сеанс жив', await a.evaluate(f"fetch('/api/db?doc=data/users/{uid}/state').then(r=>r.status)") == 200)
        # ---------- 9. сброс пароля ключом восстановления (2FA уже включена, ключ сильнее) ----------
        ce, e = await page(b, errs, 'E')
        await goto(e, '#/reset'); await e.fill('#rEmail', EMAIL); await e.fill('#rKey', 'AAAA-BBBB-CCCC-DDDD-EEEE-FFFF')
        await e.fill('#fPw', PW3); await e.fill('#fPw2', PW3); await e.click('#resetForm button[type=submit]')
        await e.wait_for_function('document.querySelector("#e-reset").textContent.length>0', timeout=20000)
        check('чужой ключ восстановления отклонён', await e.evaluate('!Auth.user'), await e.inner_text('#e-reset'))
        await e.fill('#rKey', rec.lower()); await e.click('#resetForm button[type=submit]'); await e.wait_for_function('Auth.user', timeout=30000)
        await e.wait_for_function('location.hash.startsWith("#/onboarding")', timeout=10000)  # после входа страница сама уходит дальше
        note = await e.evaluate("Vault.get('work_hosted')")
        check('после сброса заметки читаются', note and note.get('notes') == 'секретная заметка', note)
        r = await x.evaluate(f"fetch('/api/auth/login',{{method:'POST',headers:{{'X-AIA':'1','content-type':'application/json'}},body:JSON.stringify({{email:'{EMAIL}',password:'{PW2}'}})}}).then(r=>r.status)")
        check('пароль до сброса больше не подходит', r == 401, r)
        check('сброс закрыл все прежние сеансы', await a.evaluate(f"fetch('/api/db?doc=data/users/{uid}/state').then(r=>r.status)") == 401)
        # ---------- 10. выход и вход заново (новый пароль + 2FA) ----------
        await e.evaluate('Actions.logout()'); await e.wait_for_function('!Auth.user && location.hash==="#/"'); await e.wait_for_timeout(600)
        check('выход закрыл сеанс на сервере', await e.evaluate("fetch('/api/auth/me').then(r=>r.json()).then(j=>j.user)") is None)
        await e.evaluate("(()=>{ window.__rr=[]; const R=Router.render; Router.render=function(...a){ window.__rr.push((location.hash)+' '+String(new Error().stack).split('\\n').slice(2,5).join(' | ')); return R.apply(this,a) }; Object.assign(Router.render,R) })()")
        # сервер принимает каждый код 2FA один раз: если с прошлого входа не прошло 30 секунд, ждём следующий код (как и человек)
        await e.wait_for_timeout(int((30 - (time.time() % 30)) * 1000) + 300)
        await login_form(e, EMAIL, PW3, totp=lambda: e.evaluate(f"TOTP.code('{secret}')"))
        try: await e.wait_for_function('Auth.user', timeout=30000)
        except Exception:
            print('state:', await e.evaluate("[location.hash, ...[...document.querySelectorAll('.field-err')].map(e=>e.textContent), JSON.stringify(ErrorLog.list().slice(-3))]")); print('renders:', await e.evaluate('window.__rr')); raise
        check('вход с новым паролем и 2FA', await e.evaluate('Store.get().xp') >= 777)
        # ---------- 11. удаление аккаунта ----------
        await e.evaluate('Auth.deleteAccount()')
        gone = await e.evaluate(f"Promise.all([fetch('/api/auth/me').then(r=>r.json()).then(j=>j.user), fetch('/api/auth/login',{{method:'POST',headers:{{'X-AIA':'1','content-type':'application/json'}},body:JSON.stringify({{email:'{EMAIL}',password:'{PW3}'}})}}).then(r=>r.status)])")
        check('аккаунт удалён на сервере', gone == [None, 401], gone)
        # ---------- политика безопасности (CSP) не мешает приложению: без обхода, по основным страницам ----------
        cz = await b.new_context(); z = await cz.new_page(); csp = []
        z.on('console', lambda m: csp.append(m.text[:160]) if 'Content Security Policy' in m.text or 'Refused' in m.text else None)
        await z.goto(U)
        for h in ['#/', '#/courses', '#/course/ai-foundations', '#/lesson/ai-foundations-1-1', '#/login', '#/signup', '#/reset', '#/models', '#/tools', '#/simulator', '#/practice']:
            await z.evaluate(f"location.hash='{h}'"); await z.wait_for_timeout(700)
        check('CSP не блокирует ничего в приложении', not csp, csp[:5])
        await cz.close()
        # ---------- журнал ошибок ----------
        logs = []
        for pg in (a, bpg, x, y, e): logs += await pg.evaluate("ErrorLog.list().filter(r=>r.level!=='warn').map(r=>r.where+': '+r.message)")
        check('нет ошибок страницы', not errs, errs)
        check('нет ошибок в журнале', not logs, logs)
        await b.close()
    print('ALL PASS' if ok_all else 'SOME FAILED')
    sys.exit(0 if ok_all else 1)   # раньше выход всегда был 0 — общий запуск не видел падений
asyncio.run(main())
