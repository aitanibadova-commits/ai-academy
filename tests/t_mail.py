# Письма на своём хостинге (Resend; в тесте — MAIL_SINK=1: письма складываются в хранилище, сервер отдаёт их на /dev/outbox):
# регистрация → письмо подтверждения → плашка в кабинете → ссылка подтверждает почту; «Забыли пароль?» → письмо →
# новый пароль по ссылке → вход; ссылка одноразовая; ответ для незнакомого адреса такой же; лимит писем на адрес.
# Запуск: tests/t_mail.sh (поднимает локальный сервер с MAIL_SINK=1)
import asyncio, os, json, re, random, urllib.request
from playwright.async_api import async_playwright
U = os.environ.get('HOSTED_URL', 'http://localhost:8891/')
EMAIL = 'mail.test.%d@example.com' % random.randrange(10**9); PW = 'Kx7#mPq2vLr9!'; PW2 = 'Zt5$wNb8yHc3?'
ok_all = True
def check(name, cond, extra=''):
    global ok_all
    ok_all &= bool(cond); print(('PASS ' if cond else 'FAIL ') + name, extra if not cond else '')
def outbox(to):
    with urllib.request.urlopen(U + 'dev/outbox?to=' + to) as r: return json.loads(r.read() or 'null')
def link_of(m):
    x = re.search(r'https?://[^\s"<]+#/(?:verify|reset)\?t=[A-Za-z0-9_\-]+', m['text']); return x.group(0) if x else None
async def page(b, errs, tag):
    ctx = await b.new_context(bypass_csp=True); pg = await ctx.new_page()
    pg.on('pageerror', lambda e: errs.append(tag + ': ' + str(e)[:200]))
    await pg.route('**/*', lambda r: r.fulfill(status=200, body='') if 'pwnedpasswords' in r.request.url else (r.continue_() if r.request.url.startswith(U) else r.abort()))
    return ctx, pg
async def ready(pg):
    await pg.wait_for_function('typeof Auth!=="undefined"&&Auth.isReady', timeout=15000)
    await pg.wait_for_function('!document.querySelector("#main [aria-busy=true]")', timeout=15000)

async def main():
    errs = []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx, pg = await page(b, errs, 'A')
        await pg.goto(U + '#/signup'); await ready(pg); await pg.wait_for_timeout(600)
        st = await pg.evaluate("fetch('/api/status').then(r=>r.json())"); check('сервер сообщает, что письма включены', st.get('mail') is True, st)
        await pg.fill('#fName', 'Мария'); await pg.fill('#fEmail', EMAIL); await pg.fill('#fPw', PW); await pg.fill('#fPw2', PW); await pg.check('#fTerms'); await pg.click('#authBtn')
        await pg.wait_for_function("document.body.dataset.page!=='signup'", timeout=40000); await pg.wait_for_timeout(1500)
        m = outbox(EMAIL); check('после регистрации пришло письмо подтверждения', m and 'Подтвердите' in m['subject'], m and m['subject'])
        vlink = m and link_of(m); check('в письме ссылка на этот сайт с токеном после #', bool(vlink) and vlink.startswith(U.rstrip('/')), vlink)
        check('в письме есть HTML и текстовая версия', m and '<a href=' in m['html'] and len(m['text']) > 50)
        me = await pg.evaluate("fetch('/api/auth/me').then(r=>r.json())"); check('почта пока не подтверждена', me['user']['verified'] is False, me)
        await pg.evaluate("Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1,onboarding:1}}); document.querySelector('[data-act=onbSkipAll]')&&document.querySelector('[data-act=onbSkipAll]').click()"); await pg.wait_for_timeout(1500)
        await pg.evaluate("location.hash='#/dashboard'"); await pg.wait_for_timeout(1800)
        check('в кабинете плашка «подтвердите почту»', await pg.evaluate("!!document.querySelector('.verify-banner')"), await pg.evaluate("[document.body.dataset.page, Auth.mailOn&&Auth.mailOn(), Auth.verified&&Auth.verified(), Auth.hosted, JSON.stringify(Auth.platform&&Auth.platform.me)]"))
        await pg.click('.verify-banner [data-vb=send]'); await pg.wait_for_timeout(1200)
        m2 = outbox(EMAIL); l2 = link_of(m2); check('«отправить ещё раз» — новое письмо с новой ссылкой', l2 and l2 != vlink)
        # первая ссылка после повторной отправки не действует, вторая — да
        await pg.goto(vlink); await ready(pg); await pg.wait_for_selector('#verifyBox h1', timeout=15000); await pg.wait_for_timeout(1500)
        check('старая ссылка подтверждения не действует', 'не сработала' in await pg.inner_text('#verifyBox'))
        await pg.goto(l2); await ready(pg); await pg.wait_for_timeout(2000)
        check('новая ссылка подтверждает почту', 'подтверждена' in await pg.inner_text('#verifyBox'), await pg.inner_text('#verifyBox'))
        check('токен убран из адресной строки', 't=' not in pg.url, pg.url)
        me = await pg.evaluate("fetch('/api/auth/me').then(r=>r.json())"); check('сервер: почта подтверждена', me['user']['verified'] is True)
        await pg.evaluate("location.hash='#/dashboard'"); await pg.wait_for_timeout(1500)
        check('плашка исчезла', not await pg.evaluate("!!document.querySelector('.verify-banner')"))
        await ctx.close()

        # ---------- «Забыли пароль?» с другого устройства ----------
        ctx, q = await page(b, errs, 'B')
        await q.goto(U + '#/reset'); await ready(q); await q.wait_for_timeout(1500)
        check('сброс по умолчанию — ссылкой на почту', await q.evaluate("!!document.querySelector('#forgotForm')"))
        await q.fill('#rEmail', 'nobody.%d@example.com' % random.randrange(10**9)); await q.click('#forgotBtn'); await q.wait_for_timeout(1500)
        msg_unknown = await q.inner_text('#forgotOk')
        await q.goto(U + '#/reset'); await ready(q); await q.wait_for_timeout(1200)
        await q.fill('#rEmail', EMAIL.upper()); await q.click('#forgotBtn'); await q.wait_for_timeout(1800)
        msg_known = await q.inner_text('#forgotOk'); check('ответ одинаковый для известного и неизвестного адреса', msg_known == msg_unknown and len(msg_known) > 10, [msg_known, msg_unknown])
        m = outbox(EMAIL); rlink = link_of(m); check('пришло письмо сброса со ссылкой', m and 'Сброс' in m['subject'] and rlink and '#/reset?t=' in rlink, m and m['subject'])
        await q.goto(rlink); await ready(q); await q.wait_for_timeout(1200)
        check('по ссылке — форма нового пароля с предупреждением о зашифрованных данных', await q.evaluate("!!document.querySelector('#linkForm')") and 'Заметки' in await q.inner_text('#main'))
        await q.fill('#fPw', PW2); await q.fill('#fPw2', PW2); await q.click('#linkForm button[type=submit]')
        await q.wait_for_function('Auth.user', timeout=30000); await q.wait_for_timeout(1500)
        check('новый пароль сохранён, ученик вошёл', await q.evaluate('!!Auth.user&&Auth.user.email') == EMAIL)
        await ctx.close()
        ctx, r = await page(b, errs, 'C')
        await r.goto(rlink); await ready(r); await r.wait_for_timeout(1000)
        await r.fill('#fPw', 'Wq1!' + PW); await r.fill('#fPw2', 'Wq1!' + PW); await r.click('#linkForm button[type=submit]'); await r.wait_for_timeout(2500)
        check('ссылка сброса одноразовая', 'устарела' in await r.inner_text('#e-reset') and await r.evaluate('!Auth.user'), await r.inner_text('#e-reset'))
        lo = await r.evaluate(f"fetch('/api/auth/login',{{method:'POST',headers:{{'X-AIA':'1','content-type':'application/json'}},body:JSON.stringify({{email:'{EMAIL}',password:'{PW}'}})}}).then(x=>x.status)")
        check('старый пароль больше не подходит', lo == 401, lo)
        ln = await r.evaluate(f"fetch('/api/auth/login',{{method:'POST',headers:{{'X-AIA':'1','content-type':'application/json'}},body:JSON.stringify({{email:'{EMAIL}',password:'{PW2}'}})}}).then(x=>x.status)")
        check('новый пароль подходит', ln == 200, ln)
        # лимит: не больше 3 писем сброса в час на адрес (ответ при этом тот же)
        for _ in range(4): await r.evaluate(f"fetch('/api/auth/forgot',{{method:'POST',headers:{{'X-AIA':'1','content-type':'application/json'}},body:JSON.stringify({{email:'{EMAIL}'}})}})")
        sent_at = [outbox(EMAIL)['at']]; await r.evaluate(f"fetch('/api/auth/forgot',{{method:'POST',headers:{{'X-AIA':'1','content-type':'application/json'}},body:JSON.stringify({{email:'{EMAIL}'}})}})")
        check('сверх лимита письма не отправляются', outbox(EMAIL)['at'] == sent_at[0])
        bad = await r.evaluate("fetch('/api/auth/reset-link',{method:'POST',headers:{'X-AIA':'1','content-type':'application/json'},body:JSON.stringify({t:'x'.repeat(43),password:'Abcdef1!x'})}).then(x=>x.json())")
        check('выдуманный токен отклонён', bad.get('error') == 'bad_token', bad)
        await ctx.close(); await b.close()
    check('нет ошибок страницы', not errs, errs[:5])
    print('ALL PASS' if ok_all else 'SOME FAILED'); return ok_all
if not asyncio.run(main()): raise SystemExit(1)
