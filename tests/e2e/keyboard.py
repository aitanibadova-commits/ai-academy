# Клавиатура и фокус: пройти Tab по главной и по разделам — фокус всегда виден, не попадает в закрытые окна и не теряется;
# пропуск к содержимому; модальный тур держит фокус внутри; поиск открывается с клавиатуры, Esc закрывает и возвращает фокус.
import asyncio, os, sys
from playwright.async_api import async_playwright
U = os.environ.get('APP', 'file://'+__import__('os').path.abspath('dist/web/index.html'))
res = []
def check(n, ok, info=''): res.append(ok); print(('PASS' if ok else 'FAIL'), n, '' if ok else info, flush=True)
FOCUS = """(()=>{ const e=document.activeElement; if(!e||e===document.body) return {body:true}; const cs=getComputedStyle(e);
  const vis=(cs.outlineStyle!=='none'&&parseFloat(cs.outlineWidth)>0)||cs.boxShadow!=='none';
  const hiddenBox=e.closest('#modal:not(.open),#searchModal:not(.open),#drawer:not(.open),[hidden],[inert]');
  const r=e.getBoundingClientRect(); return {sel:e.tagName.toLowerCase()+(e.id?'#'+e.id:''), text:(e.innerText||e.getAttribute('aria-label')||'').trim().slice(0,30), vis, inClosed:!!hiddenBox, zero:r.width<1||r.height<1} })()"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': 1280, 'height': 860}); await pg.route('**/fonts.g*/**', lambda r: r.abort())
        await pg.goto(U)
        try: await pg.wait_for_selector('#tour', timeout=5000)
        except Exception: pass
        await pg.wait_for_timeout(300)
        # тур при первом визите: фокус на «Дальше», Tab ходит по кнопкам тура
        tour = await pg.evaluate("!!document.querySelector('#tour')")
        if tour:
            seen = set()
            for _ in range(6): await pg.keyboard.press('Tab'); await pg.wait_for_timeout(50); f = await pg.evaluate(FOCUS); seen.add(f.get('text', 'BODY') if not f.get('body') else 'BODY')
            inside = await pg.evaluate("!!document.activeElement.closest('#tour')")
            check('тур (модальное окно): Tab не уходит из окна', inside and 'BODY' not in seen, seen)
            await pg.keyboard.press('Escape'); await pg.wait_for_timeout(400)
        await pg.evaluate("Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1}})")
        for route in ['#/', '#/courses', '#/course/ai-foundations', '#/prompts']:
            await pg.evaluate(f"location.hash='{route}'"); await pg.wait_for_timeout(900); await pg.evaluate("document.activeElement&&document.activeElement.blur&&document.activeElement.blur(); scrollTo(0,0)")
            bad = []
            for i in range(40):
                await pg.keyboard.press('Tab'); f = await pg.evaluate(FOCUS)
                if f.get('body'): continue
                if not f['vis']: bad.append(('фокус не виден', f['sel'], f['text']))
                if f['inClosed']: bad.append(('фокус в закрытом окне', f['sel']))
                if f['zero']: bad.append(('фокус на невидимом элементе', f['sel']))
            check(f'{route}: 40 нажатий Tab — фокус виден, не в закрытых окнах', not bad, bad[:4])
        # пропуск к содержимому
        await pg.goto(U + '#/'); await pg.reload(); await pg.wait_for_timeout(1200); await pg.keyboard.press('Tab')
        skip = await pg.evaluate("document.activeElement.classList.contains('skip')"); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(200)
        check('первый Tab — «Перейти к содержимому», Enter переводит фокус в основную часть', skip and await pg.evaluate("document.activeElement.id==='main'"))
        # поиск с клавиатуры
        await pg.wait_for_timeout(600); await pg.focus('#nav .search-trigger'); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(500)
        opened = await pg.evaluate("document.querySelector('#searchModal').classList.contains('open')&&document.activeElement.id==='searchInput'")
        if not opened: print('  отладка:', await pg.evaluate("({active:document.activeElement.className+'#'+document.activeElement.id, open:document.querySelector('#searchModal').className, tour:!!document.querySelector('#tour'), dlg:!!document.querySelector('.dlg,[role=dialog]')})"))
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(400)
        back = await pg.evaluate("document.activeElement.classList.contains('search-trigger')")
        check('поиск: Enter открывает и ставит фокус в поле, Esc закрывает и возвращает фокус на кнопку', opened and back, {'открыт': opened, 'вернулся': back})
        await b.close()
    f = len(res) - sum(res); print(f'{"ALL PASS" if not f else "SOME FAILED"} ({len(res) - f}/{len(res)})'); sys.exit(1 if f else 0)
asyncio.run(main())
