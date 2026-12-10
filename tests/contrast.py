# Контраст текста (WCAG AA): для каждого видимого текста считаем цвет и фон (смешивая полупрозрачные фоны предков).
# python3 tests/contrast.py [light|dark]
import asyncio, os, sys, json, collections
from playwright.async_api import async_playwright
U=os.environ.get('APP','file://'+__import__('os').path.abspath('dist/web/index.html')); THEME=sys.argv[1] if len(sys.argv)>1 else 'dark'
JS=r"""()=>{ const P=s=>{ const m=s.match(/rgba?\(([^)]+)\)/); if(!m) return null; const p=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return [p[0],p[1],p[2],p.length>3?p[3]:1] };
 const L=c=>{ const f=v=>{ v/=255; return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4) }; return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2]) };
 const blend=(top,bot)=>{ const a=top[3]; return [top[0]*a+bot[0]*(1-a),top[1]*a+bot[1]*(1-a),top[2]*a+bot[2]*(1-a),1] };
 const base=P(getComputedStyle(document.body).backgroundColor)||[10,12,24,1]; const root=P(getComputedStyle(document.documentElement).backgroundColor);
 const out=[]; const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 const seen=new Set();
 while(walker.nextNode()){ const t=walker.currentNode; if(!t.textContent.trim()) continue; const el=t.parentElement; if(!el||seen.has(el)) continue; seen.add(el);
   const r=el.getBoundingClientRect(); if(r.width<2||r.height<2) continue; const cs=getComputedStyle(el); if(cs.visibility==='hidden'||cs.display==='none') continue;
   if(el.closest('[aria-hidden=true],#tour,.sr-only,.skip,svg,canvas,script,style,noscript')) continue;
   let op=1, chain=[]; for(let e=el;e&&e!==document.documentElement;e=e.parentElement){ const s=getComputedStyle(e); op*=+s.opacity; const bg=P(s.backgroundColor); if(bg&&bg[3]>0) chain.push(bg); if(bg&&bg[3]>=1) break }
   if(op<0.5) continue; let bg=base[3]<1&&root?blend(base,root):base; chain.reverse().forEach(c=>bg=blend(c,bg));
   let fg=P(cs.color); if(!fg) continue; fg=[...fg.slice(0,3),fg[3]*op]; fg=blend(fg,bg);
   const l1=L(fg), l2=L(bg); const ratio=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05); const size=parseFloat(cs.fontSize), bold=+cs.fontWeight>=700;
   const need=(size>=24||(size>=18.66&&bold))?3:4.5; if(ratio<need) out.push({sel:el.tagName.toLowerCase()+(el.className&&typeof el.className==='string'?'.'+el.className.trim().split(/\s+/).slice(0,2).join('.'):''),color:cs.color,ratio:Math.round(ratio*100)/100,need,text:t.textContent.trim().slice(0,40)}) }
 return out }"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':860})
    await pg.route('**/*', lambda r: r.fulfill(status=200,body='') if 'pwnedpasswords' in r.request.url else (r.abort() if r.request.url.startswith('http') else r.continue_()))
    await pg.goto(U); await pg.wait_for_timeout(800)
    await pg.evaluate(f"Store.set({{tours:{{home:1,dashboard:1,course:1,lesson2:1,account:1,simulator:1,practice:1}},theme:'{THEME}'}}); document.documentElement.dataset.theme='{THEME}'; try{{localStorage.setItem('aia:localBannerOk','1')}}catch(e){{}}")
    res=collections.defaultdict(lambda:{'n':0,'min':99,'ex':''})
    async def visit(h):
      await pg.evaluate(f"location.hash={json.dumps(h)}"); await pg.wait_for_timeout(1100)
      await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000); await pg.wait_for_timeout(500)
      for o in await pg.evaluate(JS):
        k=(o['sel'],o['color']); r=res[k]; r['n']+=1; r['min']=min(r['min'],o['ratio']); r['ex']=r['ex'] or (h+' «'+o['text']+'»'); r['need']=o['need']
    for h in ['#/','#/courses','#/course/ai-foundations','#/models','#/prompts','#/practice','#/signup']: await visit(h)
    await pg.fill('#fName','Мария'); await pg.fill('#fEmail','m@ex.com'); await pg.fill('#fPw','Lunar-Otter-58'); await pg.fill('#fPw2','Lunar-Otter-58'); await pg.check('#fTerms'); await pg.click('#authBtn')
    await pg.wait_for_function("document.body.dataset.page==='onboarding'",timeout=40000); await visit('#/onboarding'); await pg.click('[data-act=onbSkipAll]'); await pg.wait_for_timeout(1000)
    await pg.evaluate(f"enroll('ai-foundations'); Store.set({{tours:{{home:1,dashboard:1,course:1,lesson2:1,account:1,simulator:1,practice:1}},lessonMode:'advanced'}})")
    for h in ['#/dashboard','#/plan','#/account?tab=settings','#/lesson/ai-foundations-1-1?p=intro','#/lesson/ai-foundations-1-1?p=theory','#/lesson/ai-foundations-1-1?p=check','#/simulator']: await visit(h)
    await b.close()
  rows=sorted(res.items(),key=lambda x:x[1]['min'])
  print(THEME,'failing groups',len(rows))
  for (sel,col),r in rows[:60]: print(f"{r['min']:5} need {r['need']} ×{r['n']:3} {col:28s} {sel[:50]:50s} {r['ex'][:70]}")
asyncio.run(main())
