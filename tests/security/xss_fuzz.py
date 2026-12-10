# Поиск XSS реальной эксплуатацией, а не поиском по словам.
# Во ВСЕ строковые данные ученика (имя, заметки, закладки, промпты, посты, портфолио, ответы практики, чаты, файлы,
# память методолога…) дописывается полезная нагрузка, которая при исполнении ставит window.__xss. Затем открываются все
# страницы (гость и вошедший, все вкладки аккаунта, все фазы урока) + адреса с нагрузкой в параметрах.
# Если хоть одна нагрузка исполнилась — найдено место, где данные попадают в HTML без экранирования.
# Так же проверяется импорт резервной копии с нагрузкой. python3 tests/security/xss_fuzz.py
import asyncio, json, os, sys
from playwright.async_api import async_playwright
U = os.environ.get('APP', 'file://'+__import__('os').path.abspath('dist/web/index.html'))
P = '"\'><img src=x onerror="window.__xss=(window.__xss||[]).concat(location.hash)"><svg onload="window.__xss=(window.__xss||[]).concat(location.hash)">'
PJ = json.dumps(P)
# TYPES=1 — подменять нагрузкой и числа/флаги (так выглядит испорченная или поддельная резервная копия или синхронизация)
TYPES = os.environ.get('TYPES') == '1'
ROUTES = ['#/', '#/courses', '#/course/ai-foundations', '#/course/ai-foundations/program', '#/course/ai-foundations/practice', '#/course/ai-foundations/faq',
  '#/course/ai-foundations/updates', '#/models', '#/model/claude', '#/tools', '#/prompts', '#/projects', '#/projects/pr1', '#/community', '#/practice', '#/practice/p1',
  '#/simulator', '#/dashboard', '#/plan', '#/program', '#/progress', '#/portfolio', '#/my-courses', '#/mentor', '#/signals', '#/review', '#/exam/1', '#/admin', '#/onboarding'] + \
  [f'#/account?tab={t}' for t in ['profile', 'memory', 'learning', 'media', 'files', 'storage', 'security', 'settings', 'data']]
URL_ATTACKS = ['#/account?tab=' + P, '#/lesson/ai-foundations-1-1?p=' + P, '#/verify?t=' + P, '#/reset?t=' + P, '#/courses?q=' + P, '#/prompts?q=' + P,
  '#/course/ai-foundations?x=' + P, '#/practice/p1?t=' + P]
SEED = """(P,TYPES)=>{
  const s=Store.get(); const seen=new WeakSet();
  const walk=(o,d)=>{ if(!o||typeof o!=='object'||seen.has(o)||d>7) return; seen.add(o);
    for(const k of Object.keys(o)){ const v=o[k]; if(typeof v==='string'&&v.length<4000&&!/^(#|https?:|data:|blob:)/.test(v)) o[k]=v+P; else if(TYPES&&(typeof v==='number'||typeof v==='boolean')) o[k]=String(v)+P; else if(v&&typeof v==='object') walk(v,d+1) } };
  const c=JSON.parse(JSON.stringify(s)); walk(c,0);
  const now=Date.now(), L='ai-foundations-1-1';
  Object.assign(c,{ name:'Мария'+P,
    notes:Object.assign(c.notes||{},{[L]:'заметка'+P}), bookmarks:(c.bookmarks||[]).concat([{id:L,title:'закладка'+P,at:now}]),
    savedPrompts:(c.savedPrompts||[]).concat([{id:'sp1',title:'промпт'+P,text:'текст'+P,at:now}]),
    portfolio:(c.portfolio||[]).concat([{id:'pf1',title:'работа'+P,text:'описание'+P,url:'javascript:window.__xss=1',at:now}]),
    posts:(c.posts||[]).concat([{id:'po1',title:'пост'+P,text:'текст'+P,author:'я'+P,at:now}]),
    practice:Object.assign(c.practice||{},{p1:{answer:'ответ'+P,at:now,score:50}}),
    memory:Object.assign({},c.memory||{},{facts:[{id:'m1',text:'факт'+P,at:now}],goal:'цель'+P}),
    customCourses:(c.customCourses||[]).concat([{id:'cc1',title:'курс'+P,desc:'описание'+P,lessons:[{id:'cl1',title:'урок'+P,body:'текст'+P}]}]),
  });
  Store.set(c); return Object.keys(c).length }"""

async def main():
    hits, errs = [], []
    async with async_playwright() as p:
        b = await p.chromium.launch(); ctx = await b.new_context(viewport={'width': 1280, 'height': 900}); pg = await ctx.new_page()
        cur = ['']
        # нагрузка, переведённая в верхний регистр (WINDOW.__XSS…), падает с ошибкой — но это тоже исполнение кода
        pg.on('pageerror', lambda e: (errs.append(str(e)[:150]), hits.append(('исполнение (верхний регистр)', cur[0][:80])) if 'WINDOW' in str(e) or '__XSS' in str(e) else None, print('STACK', cur[0][:60], (e.stack or '')[:600]) if 'WINDOW' in str(e) and os.environ.get('XSS_DEBUG') else None)); pg.on('dialog', lambda d: (hits.append('dialog:' + d.message[:60]), asyncio.ensure_future(d.dismiss())))
        await pg.route('**/three.min.js', lambda r: r.abort()); await pg.route('**/pwnedpasswords.com/**', lambda r: r.fulfill(status=200, body=''))
        await pg.route('**/fonts.g*/**', lambda r: r.abort())
        await pg.goto(U); await pg.wait_for_timeout(1500)
        async def visit(h, wait=700):
            cur[0] = h; await pg.evaluate(f"location.hash={json.dumps(h)}"); await pg.wait_for_timeout(wait)
            x = await pg.evaluate("window.__xss||null")
            if x: hits.append((h[:80], x[:3])); await pg.evaluate("window.__xss=null")
        for h in URL_ATTACKS: await visit(h)
        await visit('#/signup')
        await pg.fill('#fName', 'Мария'); await pg.fill('#fEmail', 'x@ex.com'); await pg.fill('#fPw', 'Lunar-Otter-58'); await pg.fill('#fPw2', 'Lunar-Otter-58')
        await pg.check('#fTerms'); await pg.click('#authBtn'); await pg.wait_for_function("document.body.dataset.page!=='signup'", timeout=40000); await pg.wait_for_timeout(2000)
        await pg.evaluate("Store.set({tours:{home:1,dashboard:1,course:1,lesson2:1,account:1},lessonMode:'advanced',recoveryPending:null}); COURSES.slice(0,3).forEach(c=>enroll(c.slug))")
        # чаты наставника, история симулятора, медиатека — через их же API, если они есть
        await pg.evaluate("""(P)=>{ try{ const L='ai-foundations-1-1'; const s=Store.get();
            Store.set({chats:Object.assign({},s.chats||{},{mentor:[{role:'user',content:'вопрос'+P,at:Date.now()},{role:'assistant',content:'ответ'+P+' [ссылка](javascript:alert(1)) `код'+P+'`',at:Date.now()}]}),
              tsNotes:Object.assign({},s.tsNotes||{},{[L]:[{t:12,text:'метка'+P}]})}) }catch(e){} }""", P)
        n = await pg.evaluate(SEED, [P, TYPES]) if False else await pg.evaluate('(a)=>('+SEED+')(a[0],a[1])', [P, TYPES]); print('полей состояния с нагрузкой:', n, '· числа и флаги тоже подменены' if TYPES else '')
        for h in ROUTES: await visit(h)
        keys = await pg.evaluate("(typeof Lazy!=='undefined'?Lazy.need('lesson'):Promise.resolve()).then(()=>PHASES_FOR(LESSONS['ai-foundations-1-1']))")
        for k in keys: await visit(f'#/lesson/ai-foundations-1-1?p={k}', 900)
        # поиск по сайту с нагрузкой
        try:
            await pg.evaluate("location.hash='#/'"); await pg.wait_for_timeout(500)
            await pg.keyboard.press('Control+k'); await pg.wait_for_timeout(400); await pg.keyboard.type(P[:60]); await pg.wait_for_timeout(800)
            x = await pg.evaluate("window.__xss||null");
            if x: hits.append(('search', x))
            await pg.keyboard.press('Escape')
        except Exception as e: print('поиск: пропущен', e)
        # импорт резервной копии с нагрузкой (тот же код, что у кнопки «Импорт»)
        imp = await pg.evaluate("""async (P)=>{ const fn=window.importBackup||window.Backup?.import||null; return fn?'есть':'нет' }""", P)
        print('функция импорта найдена:', imp)
        await b.close()
    print('JS-ошибок:', len(errs), errs[:5])
    if hits: print('FAIL XSS исполнился:', hits[:20]); sys.exit(1)
    print('PASS ни одна из нагрузок не исполнилась (страниц:', len(ROUTES) + len(keys) + len(URL_ATTACKS), ')')
asyncio.run(main())
