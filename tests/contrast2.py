# Контраст текста по реальным пикселям: фон берётся со скриншота вокруг текста (учитывает градиенты, стекло, «аврору»).
# python3 tests/contrast2.py [light|dark] [mobile]
import asyncio, os, sys, json, collections, io
from PIL import Image
from playwright.async_api import async_playwright
U=os.environ.get('APP','file://'+__import__('os').path.abspath('dist/web/index.html')); THEME=sys.argv[1] if len(sys.argv)>1 else 'dark'; MOB='mobile' in sys.argv
CAND=r"""()=>{ const P=s=>{ const m=s.match(/rgba?\(([^)]+)\)/); if(!m) return null; const p=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return [p[0],p[1],p[2],p.length>3?p[3]:1] };
 const out=[]; const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT); const seen=new Set();
 while(w.nextNode()){ const t=w.currentNode; if(!t.textContent.trim()) continue; const el=t.parentElement; if(!el||seen.has(el)) continue; seen.add(el);
  if(el.closest('[aria-hidden=true],#tour,.skip,svg,canvas,noscript,option')) continue; const cs=getComputedStyle(el); if(cs.visibility==='hidden') continue;
  const rg=document.createRange(); rg.selectNodeContents(t); const rs=[...rg.getClientRects()].filter(r=>r.width>3&&r.height>6&&r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth); if(!rs.length) continue;
  let op=1; for(let e=el;e;e=e.parentElement) op*=+getComputedStyle(e).opacity; if(op<.3) continue;
  const fg=P(cs.color); if(!fg||fg[3]===0) continue; const clip=cs.webkitBackgroundClip==='text'||cs.backgroundClip==='text'; if(clip) continue;
  const r=rs[0]; out.push({x:r.left,y:r.top,w:r.width,h:r.height,fg:[...fg.slice(0,3),fg[3]*op],size:parseFloat(cs.fontSize),bold:+cs.fontWeight>=700,sel:el.tagName.toLowerCase()+(typeof el.className==='string'&&el.className.trim()?'.'+el.className.trim().split(/\s+/).slice(0,2).join('.'):''),text:t.textContent.trim().slice(0,36)}) }
 return out }"""
def lum(c):
    f=lambda v:(v/255)/12.92 if v/255<=.03928 else ((v/255+.055)/1.055)**2.4
    return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])
def bgcolor(img,c,dpr):
    # фон: пиксели внутри прямоугольника текста, наиболее далёкие по яркости от цвета текста (то есть не сами буквы)
    x0,y0,x1,y1=int(c['x']*dpr),int(c['y']*dpr),int((c['x']+c['w'])*dpr),int((c['y']+c['h'])*dpr)
    px=[img.getpixel((x,y)) for x in range(max(0,x0),min(img.width,x1),max(1,(x1-x0)//12)) for y in range(max(0,y0),min(img.height,y1),max(1,(y1-y0)//4))]
    if not px: return None
    fl=lum(c['fg'][:3]); px.sort(key=lambda p:abs(lum(p[:3])-fl),reverse=True)
    top=px[:max(1,len(px)//3)]; return [sum(p[i] for p in top)/len(top) for i in range(3)]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':390,'height':800} if MOB else {'width':1280,'height':860},is_mobile=MOB,device_scale_factor=1); pg=await ctx.new_page()
    await pg.route('**/*', lambda r: r.fulfill(status=200,body='') if 'pwnedpasswords' in r.request.url else (r.abort() if r.request.url.startswith('http') else r.continue_()))
    await pg.emulate_media(reduced_motion='reduce')
    await pg.goto(U); await pg.wait_for_timeout(800)
    T=f"Store.set({{tours:{{home:1,dashboard:1,course:1,lesson2:1,account:1,simulator:1,practice:1}},theme:'{THEME}'}}); document.documentElement.dataset.theme='{THEME}'; try{{localStorage.setItem('aia:localBannerOk','1')}}catch(e){{}}"
    await pg.evaluate(T)
    res=collections.defaultdict(lambda:{'n':0,'min':99,'ex':''})
    async def visit(h,screens=4):
      await pg.evaluate(f"location.hash={json.dumps(h)}"); await pg.wait_for_timeout(1200)
      await pg.wait_for_function("!document.querySelector('#main [aria-busy=true]')",timeout=20000); await pg.wait_for_timeout(600)
      for s in range(screens):
        await pg.evaluate(f"window.scrollTo(0,{s*700})"); await pg.wait_for_timeout(350)
        img=Image.open(io.BytesIO(await pg.screenshot())).convert('RGB'); cands=await pg.evaluate(CAND)
        for c in cands:
          bg=bgcolor(img,c,1)
          if not bg: continue
          a=c['fg'][3]; fg=[c['fg'][i]*a+bg[i]*(1-a) for i in range(3)]
          l1,l2=lum(fg),lum(bg); ratio=(max(l1,l2)+.05)/(min(l1,l2)+.05); need=3 if (c['size']>=24 or (c['size']>=18.66 and c['bold'])) else 4.5
          if ratio<need:
            k=c['sel']; r=res[k]; r['n']+=1
            if ratio<r['min']: r['min']=round(ratio,2); r['ex']=f"{h} «{c['text']}» fg{[int(x) for x in fg]} bg{[int(x) for x in bg]}"
            r['need']=need
    for h in ['#/','#/courses','#/course/ai-foundations','#/models','#/prompts','#/practice','#/signup']: await visit(h)
    await pg.fill('#fName','Мария'); await pg.fill('#fEmail','m@ex.com'); await pg.fill('#fPw','Lunar-Otter-58'); await pg.fill('#fPw2','Lunar-Otter-58'); await pg.check('#fTerms'); await pg.click('#authBtn')
    await pg.wait_for_function("document.body.dataset.page==='onboarding'",timeout=40000); await visit('#/onboarding',2); await pg.click('[data-act=onbSkipAll]'); await pg.wait_for_timeout(1000)
    await pg.evaluate(T+"; enroll('ai-foundations'); Store.set({lessonMode:'advanced'})")
    for h in ['#/dashboard','#/plan','#/account?tab=settings','#/lesson/ai-foundations-1-1?p=intro','#/lesson/ai-foundations-1-1?p=theory','#/lesson/ai-foundations-1-1?p=check','#/simulator']: await visit(h)
    await b.close()
  rows=sorted(res.items(),key=lambda x:x[1]['min'])
  print(THEME,'mobile' if MOB else 'desktop','failing selectors',len(rows))
  for sel,r in rows[:70]: print(f"{r['min']:5} need {r['need']} ×{r['n']:3} {sel[:42]:42s} {r['ex'][:120]}")
asyncio.run(main())
