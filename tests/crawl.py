import asyncio, json, sys
from playwright.async_api import async_playwright
import os; U=os.environ.get('APP','file://'+__import__('os').path.abspath('dist/web/index.html'))
CHECK="""()=>{ const out={}; const main=document.querySelector('#main'); const txt=document.body.innerText;
 out.bad=[...new Set((txt.match(/\\bundefined\\b|\\bNaN\\b|\\[object Object\\]|\\bnull\\b|Infinity/g)||[]))];
 out.overflow=document.documentElement.scrollWidth>innerWidth+1?document.documentElement.scrollWidth:0;
 const routes=ROUTES.map(r=>r[0]);
 out.badLinks=[...new Set([...document.querySelectorAll('a[href^="#/"]')].map(a=>a.getAttribute('href')).filter(h=>{ const p=h.slice(1).split('?')[0]; return !routes.some(re=>re.test(p)) }))];
 out.badActs=[...new Set([...document.querySelectorAll('[data-act]')].map(e=>e.dataset.act).filter(a=>!Actions[a]))];
 out.noName=[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&!(b.textContent.trim()||b.getAttribute('aria-label')||b.title)).length;
 out.emptyMain=main&&main.innerText.trim().length<40;
 out.title=document.title; out.page=document.body.dataset.page;
 out.ids=(()=>{ const m={}; document.querySelectorAll('[id]').forEach(e=>m[e.id]=(m[e.id]||0)+1); return Object.entries(m).filter(([k,v])=>v>1).map(([k,v])=>k+'×'+v) })();
 out.imgs=[...document.images].filter(i=>i.complete&&i.naturalWidth===0&&i.src&&!i.src.startsWith('http')).map(i=>i.src.slice(0,60));
 return out }"""
async def main(vw,vh,tag,mobile):
    async with async_playwright() as p:
        b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':vw,'height':vh},is_mobile=mobile,has_touch=mobile); pg=await ctx.new_page()
        errs=[]; cur=['']
        pg.on('pageerror',lambda e:errs.append((cur[0],str(e)[:200])))
        pg.on('console',lambda m: errs.append((cur[0],'console:'+m.text[:200])) if m.type=='error' and 'net::' not in m.text and 'Failed to load resource' not in m.text else None)
        await pg.route('**/dexie*',lambda r:r.abort()); await pg.route('**/three.min.js',lambda r:r.abort()); await pg.route('**/pwnedpasswords.com/**',lambda r:r.fulfill(status=200,body=''))
        await pg.goto(U); await pg.wait_for_timeout(1200); await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000)
        await pg.evaluate("Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1},lessonMode:'advanced'})")
        guest=['#/','#/courses','#/course/ai-foundations','#/models','#/model/claude','#/tools','#/prompts','#/projects','#/community','#/practice','#/simulator','#/admin','#/signup','#/login','#/reset','#/nope-route','#/studio']
        async def visit(h):
            cur[0]=h; await pg.evaluate(f"location.hash='{h}'"); await pg.wait_for_timeout(900); await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000)
            r=await pg.evaluate(CHECK)
            issues={k:v for k,v in r.items() if v and k not in ('title','page')}
            if issues: print(tag,h,r['page'],json.dumps(issues,ensure_ascii=False))
        for h in guest: await visit(h)
        await pg.evaluate("location.hash='#/signup'"); await pg.wait_for_timeout(900); await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000)
        await pg.fill('#fName','Мария'); await pg.fill('#fEmail','m@ex.com'); await pg.fill('#fPw','Lunar-Otter-58'); await pg.fill('#fPw2','Lunar-Otter-58'); await pg.check('#fTerms'); await pg.click('#authBtn'); await pg.wait_for_function("document.body.dataset.page!=='signup'",timeout=40000); await pg.wait_for_timeout(3000)
        await pg.evaluate("Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1},lessonMode:'advanced'})")
        await visit('#/onboarding')
        await pg.click('[data-act=onbSkipAll]'); await pg.wait_for_timeout(1000)
        await pg.evaluate("Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1},lessonMode:'advanced',recoveryPending:null}); COURSES.forEach(c=>enroll(c.slug))")
        slugs=await pg.evaluate("COURSES.map(c=>c.slug)")
        user=['#/','#/dashboard','#/plan','#/program','#/progress','#/portfolio','#/my-courses','#/mentor','#/signals','#/review','#/exam/1','#/exam/final','#/projects/pr1','#/practice/p1']+[f'#/account?tab={t}' for t in ['profile','memory','learning','media','files','storage','security','settings','data']]
        for sl in slugs: user+= [f'#/course/{sl}',f'#/course/{sl}/program',f'#/course/{sl}/practice',f'#/course/{sl}/updates',f'#/course/{sl}/faq']
        lids=await pg.evaluate("Object.values(LESSONS).filter((l,i)=>l.course==='ai-foundations'||l.idx===0&&l.module<2).map(l=>l.id)")
        for h in user: await visit(h)
        for lid in lids:
            keys=await pg.evaluate(f"(typeof Lazy!=='undefined'?Lazy.need('lesson'):Promise.resolve()).then(()=>PHASES_FOR(LESSONS['{lid}']))")
            for k in keys:
                await visit(f'#/lesson/{lid}?p={k}')
                if k=='video':
                    await pg.wait_for_timeout(300)
        print(tag,'ERRORS',len(errs)); [print('  ',e) for e in errs[:60]]
        await b.close()
mode=sys.argv[1] if len(sys.argv)>1 else 'd'
if mode=='d': asyncio.run(main(1440,900,'D',False))
else: asyncio.run(main(390,780,'M',True))
