# Визуальная регрессия: снимки страниц (компьютер и телефон, без анимаций) и сравнение пикселей с эталоном.
# python3 tests/visual/snapshots.py save <папка>      — снять эталон
# python3 tests/visual/snapshots.py compare <папка>   — сравнить текущую сборку с эталоном (PASS, если пиксели совпали)
import asyncio, os, sys
from playwright.async_api import async_playwright
from PIL import Image, ImageChops
U = os.environ.get('APP', 'file://'+__import__('os').path.abspath('dist/web/index.html'))
PAGES = ['#/', '#/courses', '#/course/ai-foundations', '#/models', '#/prompts', '#/tools', '#/projects', '#/community', '#/signup', '#/login', '#/practice']
USER = ['#/dashboard', '#/progress', '#/account?tab=settings', '#/account?tab=data', '#/lesson/ai-foundations-1-1?p=intro', '#/lesson/ai-foundations-1-1?p=theory', '#/lesson/ai-foundations-1-1?p=quiz']
async def shoot(p, out, mobile):
    b = await p.chromium.launch(); ctx = await (b.new_context(**p.devices['Pixel 7'], reduced_motion='reduce') if mobile else b.new_context(viewport={'width': 1366, 'height': 900}, reduced_motion='reduce'))
    pg = await ctx.new_page(); await pg.route('**/fonts.g*/**', lambda r: r.abort())
    if os.environ.get('NOFONTS'): await pg.route('**/fonts/*.woff2*', lambda r: r.abort())   # сравнение со сборками, где шрифты шли с Google (в тестах — заблокирован)
    await pg.route('**/pwnedpasswords.com/**', lambda r: r.fulfill(status=200, body=''))
    await pg.clock.set_fixed_time('2026-12-01T10:00:00Z')   # даты и «сегодня» одинаковы при каждом запуске
    await pg.add_init_script("Math.random=(()=>{let s=1;return()=>((s=s*16807%2147483647)/2147483647)})()")
    await pg.goto(U); await pg.wait_for_timeout(1500); await pg.evaluate("Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1},lessonMode:'advanced',noPhysics:true})")
    tag = 'm' if mobile else 'd'; files = []
    async def snap(h):
        await pg.evaluate(f"location.hash='{h}'"); await pg.wait_for_timeout(1300); await pg.evaluate("scrollTo(0,0); document.activeElement&&document.activeElement.blur&&document.activeElement.blur()")
        f = os.path.join(out, f"{tag}_{h.strip('#/').replace('/', '_').replace('?', '_').replace('=', '_') or 'home'}.png"); await pg.screenshot(path=f); files.append(f)
    for h in PAGES: await snap(h)
    await pg.evaluate("location.hash='#/signup'"); await pg.wait_for_timeout(900)
    await pg.fill('#fName', 'Мария'); await pg.fill('#fEmail', 'v@ex.com'); await pg.fill('#fPw', 'Lunar-Otter-58'); await pg.fill('#fPw2', 'Lunar-Otter-58'); await pg.check('#fTerms')
    await pg.click('#authBtn'); await pg.wait_for_function("document.body.dataset.page!=='signup'", timeout=60000); await pg.wait_for_timeout(1200)
    await pg.evaluate("Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1},lessonMode:'advanced',recoveryPending:null,noPhysics:true}); enroll('ai-foundations')")
    for h in USER: await snap(h)
    await b.close(); return files
async def main():
    mode, d = sys.argv[1], sys.argv[2]
    tmp = d if mode == 'save' else d + '_cur'; os.makedirs(tmp, exist_ok=True)
    async with async_playwright() as p:
        files = await shoot(p, tmp, False) + await shoot(p, tmp, True)
    if mode == 'save': print('эталон снят:', len(files), 'снимков'); return
    bad = []
    for f in files:
        ref = os.path.join(d, os.path.basename(f))
        if not os.path.exists(ref): bad.append((os.path.basename(f), 'нет эталона')); continue
        A, B = Image.open(ref).convert('RGB'), Image.open(f).convert('RGB')
        if A.size != B.size: bad.append((os.path.basename(f), 'размер', A.size, B.size)); continue
        diff = ImageChops.difference(A, B); bb = diff.getbbox()
        if bb:
            px = sum(1 for v in diff.convert('L').get_flattened_data() if v > 24)
            if px > 40: bad.append((os.path.basename(f), f'{px} пикс. отличаются', bb))
    for x in bad: print('FAIL', *x)
    print(('ALL PASS' if not bad else 'SOME FAILED') + f' ({len(files) - len(bad)}/{len(files)} снимков совпали)'); sys.exit(1 if bad else 0)
asyncio.run(main())
