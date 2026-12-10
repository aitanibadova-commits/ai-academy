import asyncio, json
from playwright.async_api import async_playwright
import os; U=os.environ.get('APP','file://'+__import__('os').path.abspath('dist/web/index.html'))
MOCK="""
(()=>{ const store=JSON.parse(localStorage.getItem('mockdb')||'{}'); const persist=()=>localStorage.setItem('mockdb',JSON.stringify(store));
 const mk=(path)=>({async get(){ const d=store[path]; return {id:path.split('/').pop(),exists:!!d,data:()=>d,metadata:{}} }, async set(d){ store[path]=JSON.parse(JSON.stringify(d)); persist() }, async delete(){ delete store[path]; persist() }});
 const db={doc:mk,collection:(cp)=>({async get(){ const docs=Object.keys(store).filter(k=>k.startsWith(cp+'/')&&k.slice(cp.length+1).indexOf('/')<0).map(k=>({id:k.split('/').pop(),exists:true,data:()=>store[k]})); return {docs,size:docs.length,empty:!docs.length} }})};
 const user={async me(){ return {id:'u_t1',name:'Тимур',avatarUrl:'',color:'#7a6cf0',email:null} }};
 const sample=async(turns,opts)=>{ const t='Ответ **модели**. [[pace:slow]]'; opts&&opts.onText&&opts.onText({text:t,delta:t}); return {text:t} }; sample.limits=async()=>({maxPromptBytes:65536});
 const assets={async upload(b){ return {id:'a'.repeat(32),url:'/_blob/'+'a'.repeat(32),sizeBytes:b.size,contentType:b.type} }}; const downloads={async save(r){ window.__saved=(window.__saved||[]).concat(r.filename); return {status:'saved'} }};
 window.claude={use:async(n)=>{ await new Promise(r=>setTimeout(r,60)); return n==='user'?user:n==='db'?db:n==='sample'?sample:n==='assets'?assets:n==='downloads'?downloads:null }};
})();"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); errs=[]
        ctx=await b.new_context(viewport={'width':1440,'height':900}); await ctx.add_init_script(MOCK); q=await ctx.new_page()
        q.on('pageerror',lambda e:errs.append(str(e))); await q.route('**/dexie*',lambda r:r.abort())
        await q.goto(U+'#/signup'); await q.wait_for_timeout(1000); await q.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000)
        await q.fill('#fName','Тимур'); await q.fill('#fEmail','t@ex.com'); await q.fill('#fPw','Secret123'); await q.fill('#fPw2','Secret123'); await q.check('#fTerms'); await q.click('#authBtn'); await q.wait_for_function("document.body.dataset.page!=='signup'",timeout=40000); await q.wait_for_timeout(1500)
        await q.click('[data-act=onbSkipAll]'); await q.wait_for_timeout(1500)
        await q.evaluate("location.hash='#/mentor'"); await q.wait_for_timeout(1000); await q.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000)
        await q.fill('#mentorHost textarea','Я отстаю'); await q.click('#mentorHost [data-c=send]'); await q.wait_for_timeout(1200)
        print('mentor action button:', await q.evaluate("!!document.querySelector('#mentorHost .mentor-act')"), '| label:', await q.inner_text('#mentorHost .chat-head b'))
        await q.wait_for_timeout(1500); await q.reload(); await q.wait_for_timeout(2000); await q.wait_for_function("typeof Auth!=='undefined'&&Auth.isReady&&!!Auth.user&&location.hash.indexOf('signup')<0",timeout=20000)
        print('after reload', await q.evaluate("location.hash"), await q.evaluate("Auth.user&&Auth.user.provider"))
        print('docs', sorted(json.loads(await q.evaluate("localStorage.getItem('mockdb')")).keys()))
        await q.evaluate("enroll('ai-foundations'); Store.set({lessonMode:'advanced',tourDone:1}); location.hash='#/lesson/ai-foundations-1-1?p=video'"); await q.wait_for_timeout(1800); await q.wait_for_function("document.body.dataset.page==='lesson'&&!!document.querySelector('#l7Path')&&!document.querySelector('#main [aria-busy=true]')",timeout=30000)
        await q.evaluate("document.body.insertAdjacentHTML('beforeend','<input type=file id=tUp hidden>')"); await q.set_input_files('#tUp', '/tmp/aia/test.webm'); await q.evaluate("MediaStore.upload(LESSONS['ai-foundations-1-1'],'video',document.querySelector('#tUp').files[0]).then(()=>{ window.__l7tab='video'; l7Show(LX.ph) })"); await q.wait_for_timeout(3000)
        print('shared doc', json.loads(await q.evaluate("localStorage.getItem('mockdb')")).get('media/ai-foundations-1-1'))
        print('tabs', await q.evaluate("[...document.querySelectorAll('[data-mt]')].map(b=>b.textContent+':'+b.getAttribute('aria-pressed')).join('|')"), 'deck', await q.evaluate("!!document.querySelector('.deck')"))
        await q.evaluate("document.querySelector('[data-l7dl]')||0"); await q.evaluate("location.hash='#/lesson/ai-foundations-1-1?p=summary'"); await q.wait_for_timeout(1200); await q.wait_for_function("document.body.dataset.page==='lesson'&&!!document.querySelector('#l7Path')&&!document.querySelector('#main [aria-busy=true]')",timeout=30000)
        await q.click('[data-l7dl=md]'); await q.wait_for_timeout(400); await q.click('[data-l7dl=html]'); await q.wait_for_timeout(400); print('saved', await q.evaluate('window.__saved'))
        await q.evaluate("location.hash='#/lesson/ai-foundations-1-1?p=theory'"); await q.wait_for_timeout(1000); await q.wait_for_function("document.body.dataset.page==='lesson'&&!!document.querySelector('#l7Path')&&!document.querySelector('#main [aria-busy=true]')",timeout=30000)
        await q.evaluate("askTutor('Объясни проще')"); await q.wait_for_timeout(400); print('prefill', await q.evaluate("document.querySelector('#tutorHost [data-c=in]').value"), 'sheet', await q.evaluate("document.querySelector('#pRight').classList.contains('sheet-open')")); await q.evaluate("document.querySelector('#tutorHost [data-c=send]').click()"); await q.wait_for_timeout(1500)
        print('tutor answered', await q.evaluate("document.querySelectorAll('#tutorHost .msg').length"))
        await q.evaluate("location.hash='#/signals'"); await q.wait_for_timeout(900); await q.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000); print('signals has micro', 'Микро' in await q.inner_text('main'))
        print('cloud enc', [k for k,v in json.loads(await q.evaluate("localStorage.getItem('mockdb')")).items() if isinstance(v,dict) and v.get('__enc')][:6]); print('ERRORS',errs); await b.close()
asyncio.run(main())
