# Проверка адаптивности: все основные страницы на 8 размерах экрана (телефоны, планшеты, ноутбук, большой монитор,
# телефон боком). Ищем то, что пользователь видит как «обрезано»:
#   • горизонтальная прокрутка всей страницы;
#   • элементы, вылезающие за правый/левый край экрана (кроме тех, что внутри намеренно прокручиваемых лент);
#   • текст, обрезанный контейнером с overflow:hidden без многоточия;
#   • фиксированные панели, которые закрывают больше трети экрана.
# python3 tests/responsive.py [quick]  → tests/out/responsive.json + сводка в консоль
import asyncio, json, os, sys
from playwright.async_api import async_playwright
U = os.environ.get('APP', 'file://'+__import__('os').path.abspath('dist/web/index.html'))
QUICK = 'quick' in sys.argv
VIEWS = [('320x640', 320, 640, True), ('360x740', 360, 740, True), ('390x844', 390, 844, True), ('844x390', 844, 390, True),
         ('768x1024', 768, 1024, True), ('1024x768', 1024, 768, True), ('1366x768', 1366, 768, False), ('1920x1080', 1920, 1080, False)]
if QUICK: VIEWS = [VIEWS[0], VIEWS[3], VIEWS[4]]
if os.environ.get('VIEWS'): VIEWS = [v for v in VIEWS if v[0] in os.environ['VIEWS'].split(',')]
CHECK = r"""()=>{
 const W=innerWidth, H=innerHeight, out={hscroll:0, off:[], clip:[], cover:[]};
 const de=document.documentElement; if(de.scrollWidth>W+1) out.hscroll=de.scrollWidth;
 const name=e=>{ let s=e.tagName.toLowerCase(); if(e.id) s+='#'+e.id; const c=[...e.classList].slice(0,2).join('.'); if(c) s+='.'+c; return s };
 const path=e=>{ const a=[]; let x=e; for(let i=0;i<3&&x&&x!==document.body;i++){ a.unshift(name(x)); x=x.parentElement } return a.join(' > ') };
 const scrollerAnc=e=>{ for(let x=e.parentElement;x&&x!==document.body;x=x.parentElement){ const cs=getComputedStyle(x); if(/(auto|scroll|hidden|clip)/.test(cs.overflowX)) return x } return null };
 const hiddenAnc=e=>{ for(let x=e;x&&x!==document.body;x=x.parentElement){ const cs=getComputedStyle(x); if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0) return true;
   if(cs.position==='fixed'&&x!==e){ const r=x.getBoundingClientRect(); if(r.right<=1||r.left>=W-1) return true }   /* закрытая выдвижная панель */ if(x.getAttribute('aria-hidden')==='true'&&x.closest('[inert],.sr-only')) return true } return false };
 const all=[...document.body.querySelectorAll('*')];
 for(const e of all){
   if(e.closest('svg,canvas,.sr-only,.visually-hidden,[data-offscreen]')&&e.tagName!=='svg') continue;
   const r=e.getBoundingClientRect(); if(r.width<2||r.height<2) continue;
   const cs=getComputedStyle(e); if(cs.position==='fixed'&&(r.right<=0||r.left>=W)) continue;   // выдвижные панели за краем
   if(r.right>W+1||r.left<-1){
     const sc=scrollerAnc(e);
     if(sc){ const sr=sc.getBoundingClientRect(); const ov=getComputedStyle(sc).overflowX;
       if(sr.right<=W+1&&sr.left>=-1){
         // прокручиваемая лента (auto/scroll) — так задумано; а контейнер overflow:hidden просто ОБРЕЗАЕТ текст — это ошибка
         if(/(auto|scroll)/.test(ov)||!(e.innerText&&e.innerText.trim())||cs.pointerEvents==='none'||e.closest('[aria-hidden=true]')) continue;
         if(!hiddenAnc(e)) out.clip.push([path(e)+' (обрезано контейнером '+name(sc)+')', Math.round(r.left), Math.round(r.right), (e.innerText||'').trim().slice(0,40)]);
         continue } }
     if(hiddenAnc(e)) continue;
     out.off.push([path(e), Math.round(r.left), Math.round(r.right)]);
   }
   if((cs.overflow==='hidden'||cs.overflowX==='hidden')&&cs.textOverflow!=='ellipsis'&&e.scrollWidth>e.clientWidth+2&&e.clientWidth>0&&e.innerText&&e.innerText.trim().length>2&&!e.children.length){
     if(!hiddenAnc(e)) out.clip.push([path(e), e.clientWidth, e.scrollWidth, e.innerText.trim().slice(0,40)]);
   }
   if((cs.position==='fixed'||cs.position==='sticky')&&cs.pointerEvents!=='none'&&e.innerText.trim()&&r.width*r.height>W*H*0.34&&r.height<H*0.98&&!hiddenAnc(e)&&!e.matches('dialog,[role=dialog],.modal,.overlay,.drawer,.sheet,.backdrop,[aria-modal]')&&!e.closest('[role=dialog],[aria-modal],dialog')){
     out.cover.push([path(e), Math.round(r.width*r.height/(W*H)*100)+'%']);
   }
 }
 // самые внешние нарушители: если родитель уже в списке — дочерние не показываем
 const keep=(arr)=>{ const seen=new Set(); return arr.filter(x=>{ const k=x[0]; for(const s of seen) if(k.startsWith(s+' >')) return false; seen.add(k); return true }).slice(0,12) };
 out.off=keep(out.off); out.clip=out.clip.slice(0,12); out.cover=out.cover.slice(0,5);
 return out }"""
GUEST = ['#/', '#/courses', '#/course/ai-foundations', '#/models', '#/model/claude', '#/tools', '#/prompts', '#/projects', '#/community',
         '#/practice', '#/simulator', '#/signup', '#/login', '#/reset', '#/nope-route', '#/studio']
USER = ['#/dashboard', '#/plan', '#/program', '#/progress', '#/portfolio', '#/my-courses', '#/mentor', '#/signals', '#/review', '#/exam/1',
        '#/projects/pr1', '#/practice/p1', '#/course/ai-foundations/program', '#/course/ai-foundations/practice', '#/course/ai-foundations/faq'] + \
       [f'#/account?tab={t}' for t in ['profile', 'memory', 'learning', 'media', 'files', 'storage', 'security', 'settings', 'data']]

async def run_view(p, tag, w, h, mobile, R):
    b = await p.chromium.launch()
    ctx = await b.new_context(viewport={'width': w, 'height': h}, is_mobile=mobile, has_touch=mobile, device_scale_factor=1)
    pg = await ctx.new_page(); errs = []; cur = ['']
    pg.on('pageerror', lambda e: errs.append((cur[0], str(e)[:160])))
    await pg.route('**/three.min.js', lambda r: r.abort()); await pg.route('**/pwnedpasswords.com/**', lambda r: r.fulfill(status=200, body=''))
    await pg.route('**/fonts.googleapis.com/**', lambda r: r.abort()); await pg.route('**/fonts.gstatic.com/**', lambda r: r.abort())
    await pg.goto(U); await pg.wait_for_timeout(1200)
    await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')", timeout=20000)
    await pg.evaluate("Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1},lessonMode:'advanced'})")
    async def visit(hh):
        cur[0] = hh; await pg.evaluate(f"location.hash='{hh}'"); await pg.wait_for_timeout(700)
        try: await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')", timeout=15000)
        except Exception: pass
        await pg.wait_for_timeout(250)
        r = await pg.evaluate(CHECK)
        if r['hscroll'] or r['off'] or r['clip'] or r['cover']: R.setdefault(tag, {})[hh] = r
    for hh in GUEST: await visit(hh)
    await visit('#/signup')
    await pg.fill('#fName', 'Мария'); await pg.fill('#fEmail', 'm@ex.com'); await pg.fill('#fPw', 'Lunar-Otter-58'); await pg.fill('#fPw2', 'Lunar-Otter-58')
    await pg.check('#fTerms'); await pg.click('#authBtn'); await pg.wait_for_function("document.body.dataset.page!=='signup'", timeout=40000); await pg.wait_for_timeout(2500)
    await visit('#/onboarding')
    try: await pg.click('[data-act=onbSkipAll]', timeout=4000); await pg.wait_for_timeout(800)
    except Exception: pass
    await pg.evaluate("Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1},lessonMode:'advanced',recoveryPending:null}); COURSES.forEach(c=>enroll(c.slug))")
    for hh in USER: await visit(hh)
    lid = 'ai-foundations-1-1'
    keys = await pg.evaluate(f"(typeof Lazy!=='undefined'?Lazy.need('lesson'):Promise.resolve()).then(()=>PHASES_FOR(LESSONS['{lid}']))")
    for k in keys: await visit(f'#/lesson/{lid}?p={k}')
    R.setdefault('_errors', {})[tag] = errs[:20]
    await b.close()

async def main():
    R = {}
    async with async_playwright() as p:
        for tag, w, h, mob in VIEWS:
            await run_view(p, tag, w, h, mob, R); print(tag, 'страниц с замечаниями:', len(R.get(tag, {})), 'ошибок JS:', len(R['_errors'].get(tag, [])), flush=True)
            os.makedirs(os.path.join(os.path.dirname(__file__), 'out'), exist_ok=True)
            json.dump(R, open(os.path.join(os.path.dirname(__file__), 'out', 'responsive.json'), 'w'), ensure_ascii=False, indent=1)
    # сводка: какие элементы чаще всего вылезают
    agg = {}
    for tag, pages in R.items():
        if tag.startswith('_'): continue
        for hh, r in pages.items():
            if r['hscroll']: agg.setdefault(('HSCROLL', hh), set()).add(tag)
            for o in r['off']: agg.setdefault(('OFF', o[0]), set()).add(tag + ' ' + hh)
            for c in r['clip']: agg.setdefault(('CLIP', c[0]), set()).add(tag + ' ' + hh)
            for c in r['cover']: agg.setdefault(('COVER', c[0] + ' ' + c[1]), set()).add(tag + ' ' + hh)
    for (k, s), where in sorted(agg.items(), key=lambda x: -len(x[1]))[:80]:
        print(k, s, len(where), sorted(where)[:3])
    total = sum(len(v) for k, v in R.items() if not k.startswith('_'))
    print('ИТОГО страниц-экранов с замечаниями:', total)
asyncio.run(main())
