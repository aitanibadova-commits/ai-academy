import os
import asyncio
from playwright.async_api import async_playwright
S='/tmp/aia'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); ctx=await b.new_context(); pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.route('**/dexie*',lambda r:r.abort()); await pg.route('**/three.min.js',lambda r:r.abort())
        await pg.goto('file://'+S+'/backup_v7.html#/signup'); await pg.wait_for_timeout(1200); await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000)
        await pg.fill('#fName','Олег'); await pg.fill('#fEmail','o@ex.com'); await pg.fill('#fPw','Secret123'); await pg.fill('#fPw2','Secret123'); await pg.check('#fTerms'); await pg.click('#authBtn'); await pg.wait_for_function("document.body.dataset.page!=='signup'",timeout=40000); await pg.wait_for_timeout(1500)
        await pg.evaluate("Work.set('ai-foundations-1-1',{notes:'старая заметка'})"); await pg.wait_for_timeout(800)
        await pg.goto(os.environ.get('APP','file://'+__import__('os').path.abspath('dist/web/index.html'))+'#/dashboard'); await pg.wait_for_timeout(2500); await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000)
        print('legacy session', await pg.evaluate('!!Auth.user'), 'notes', await pg.evaluate("Work.get('ai-foundations-1-1').notes"), 'enc', await pg.evaluate('SecureStore.ready'))
        await pg.evaluate("Actions.logout()"); await pg.wait_for_timeout(800)
        await pg.evaluate("location.hash='#/login'"); await pg.wait_for_timeout(900); await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000)
        await pg.fill('#fEmail','o@ex.com'); await pg.fill('#fPw','Secret123'); await pg.click('#authBtn'); await pg.wait_for_function("document.body.dataset.page!=='signup'",timeout=40000); await pg.wait_for_timeout(4000)
        print('after login enc', await pg.evaluate('SecureStore.ready'), 'iter', await pg.evaluate('Auth.account().pw.iter'), 'notes', await pg.evaluate("Work.get('ai-foundations-1-1').notes"))
        await pg.wait_for_timeout(1000)
        print('raw', (await pg.evaluate("(async()=>JSON.stringify(await Vault.getRaw('work_ai-foundations-1-1')))()"))[:40])
        # change password keeps data
        await pg.evaluate("Auth.changePassword('Secret123','Brave-Koala-73')"); await pg.wait_for_timeout(3000)
        await pg.evaluate("Actions.logout()"); await pg.wait_for_timeout(800); await pg.evaluate("location.hash='#/login'"); await pg.wait_for_timeout(900); await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000)
        await pg.fill('#fEmail','o@ex.com'); await pg.fill('#fPw','Brave-Koala-73'); await pg.click('#authBtn'); await pg.wait_for_function("document.body.dataset.page!=='signup'",timeout=40000); await pg.wait_for_timeout(4000)
        print('after pw change notes', await pg.evaluate("Work.get('ai-foundations-1-1').notes"))
        print(errs); await b.close()
asyncio.run(main())
