# Сквозной сценарий резервной копии через интерфейс: пройти урок и написать заметку → «Скачать всё (ZIP)» →
# новый ученик в чистом браузере → «Восстановить из архива» → прогресс и заметка на месте.
import asyncio, os, sys
from playwright.async_api import async_playwright
U = os.environ.get('APP', 'file://'+__import__('os').path.abspath('dist/web/index.html'))
res = []
def check(n, ok, info=''): res.append(ok); print(('PASS' if ok else 'FAIL'), n, '' if ok else info, flush=True)
async def fresh(p):
    b = await p.chromium.launch(); ctx = await b.new_context(viewport={'width': 1280, 'height': 860}, accept_downloads=True); pg = await ctx.new_page()
    await pg.route('**/fonts.g*/**', lambda r: r.abort()); await pg.route('**/pwnedpasswords.com/**', lambda r: r.fulfill(status=200, body=''))
    await pg.goto(U); await pg.wait_for_timeout(1200); return b, pg
async def signup(pg, email):
    await pg.evaluate("location.hash='#/signup'"); await pg.wait_for_timeout(800)
    await pg.fill('#fName', 'Мария'); await pg.fill('#fEmail', email); await pg.fill('#fPw', 'Lunar-Otter-58'); await pg.fill('#fPw2', 'Lunar-Otter-58')
    await pg.check('#fTerms'); await pg.click('#authBtn'); await pg.wait_for_function("document.body.dataset.page!=='signup'", timeout=40000); await pg.wait_for_timeout(1500)
    await pg.evaluate("Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1},recoveryPending:null})")
async def main():
    async with async_playwright() as p:
        b, pg = await fresh(p); await signup(pg, 'a@ex.com')
        await pg.evaluate("Store.set({done:{...Store.get().done,'ai-foundations-1-1':Date.now()},xp:250}); Work.set('ai-foundations-1-1',{notes:'Моя заметка для архива'})"); await pg.wait_for_timeout(800)
        await pg.evaluate("location.hash='#/account?tab=data'"); await pg.wait_for_timeout(1800)
        async with pg.expect_download() as d: await pg.click('#expZip')
        dl = await d.value; path = '/tmp/aia/backup_e2e.zip'; await dl.save_as(path)
        check('экспорт: архив скачан', os.path.getsize(path) > 500, os.path.getsize(path)); await b.close()
        b, pg = await fresh(p); await signup(pg, 'b@ex.com')
        await pg.evaluate("location.hash='#/account?tab=data'"); await pg.wait_for_timeout(1800)
        check('кнопка «Восстановить из архива» на месте', await pg.is_visible('#impZip'))
        async with pg.expect_file_chooser() as fc: await pg.click('#impZip')
        await (await fc.value).set_files(path); await pg.wait_for_timeout(1200)
        dlg = await pg.evaluate("[...document.querySelectorAll('body *')].filter(e=>e.children.length<40&&/Восстановить данные из архива/.test(e.innerText||'')).map(e=>e.innerText).filter(t=>t.length<900).sort((a,b)=>b.length-a.length)[0]||''")
        check('показано, что будет восстановлено (уроков — 1)', 'уроков' in dlg and '1' in dlg, dlg[:200])
        btn = pg.locator('[role=dialog] button, dialog[open] button, .dlg button', has_text='Восстановить').last
        await btn.click(); await pg.wait_for_timeout(1500)
        st = await pg.evaluate("({done:!!Store.get().done['ai-foundations-1-1'], note:Work.get('ai-foundations-1-1').notes||''})")
        check('после восстановления: урок пройден, заметка на месте', st['done'] and 'Моя заметка' in st['note'], st)
        await pg.evaluate("location.hash='#/progress'"); await pg.wait_for_timeout(1200)
        check('страницы открываются после восстановления', await pg.evaluate("document.querySelector('#main').innerText.length>50")); await b.close()
    f = len(res) - sum(res); print(f'{"ALL PASS" if not f else "SOME FAILED"} ({len(res) - f}/{len(res)})'); sys.exit(1 if f else 0)
asyncio.run(main())
