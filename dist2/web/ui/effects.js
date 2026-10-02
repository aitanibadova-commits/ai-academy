/* ui/effects.js — Анимации и атмосфера: физика карточек, главы-палитры, переходы страниц, эффекты, 3D-фон. */
/* ---------- ACCOUNT (личный кабинет) ---------- */

/* =========================================================
   PHYSICS — пружинная физика (масса–пружина–демпфер) для «плавучего» 4D-интерфейса
   tilt: карточки наклоняются за курсором с инерцией и лёгким перелётом
   float: элементы дрейфуют и отталкиваются от курсора
   depth + jelly: секции выплывают из глубины и пружинят от скорости скролла
   magnetic: кнопки притягиваются к курсору
   ========================================================= */
const Phys=(()=>{
  class Spr{ constructor(k=170,c=15,x=0){ this.k=k; this.c=c; this.x=x; this.v=0; this.t=x } step(dt){ const a=-this.k*(this.x-this.t)-this.c*this.v; this.v+=a*dt; this.x+=this.v*dt } get rest(){ return Math.abs(this.x-this.t)<.0008&&Math.abs(this.v)<.002 } snap(){ this.x=this.t; this.v=0 } }
  const on=()=>!REDUCED&&!Store.get().noPhysics; const fine=matchMedia('(hover: hover)').matches;
  let bodies=new Set(), raf=0, last=0, scrollV=0, lastY=scrollY, lastT=performance.now(), mouse={x:-1e4,y:-1e4};
  const loop=ts=>{ const dt=Math.min(.034,Math.max(.001,(ts-last)/1000)); last=ts; let alive=false;
    bodies.forEach(b=>{ if(!b.el.isConnected){ bodies.delete(b); return } if(b.update(dt,ts/1000)) alive=true });
    scrollV*=.9; raf=alive?requestAnimationFrame(loop):0 };
  const kick=()=>{ if(!raf&&on()){ last=performance.now(); raf=requestAnimationFrame(loop) } };
  addEventListener('pointermove',e=>{ mouse.x=e.clientX; mouse.y=e.clientY; if(floats.size) kick() },{passive:true});
  addEventListener('scroll',()=>{ const now=performance.now(); const v=(scrollY-lastY)/Math.max(8,now-lastT)*16; scrollV=scrollV*.6+v*.4; lastY=scrollY; lastT=now; kick() },{passive:true});
  const floats=new Set();
  function tilt(el){ const b={el,rx:new Spr(160,13),ry:new Spr(160,13),lz:new Spr(200,17),layers:$$('[data-layer]',el).map(l=>[l,+l.dataset.layer]),
    update(){ this.rx.step(1/60); this.ry.step(1/60); this.lz.step(1/60);
      el.style.transform=`perspective(1000px) rotateX(${(this.rx.x*8).toFixed(3)}deg) rotateY(${(this.ry.x*9).toFixed(3)}deg) translate3d(0,${(-this.lz.x*6).toFixed(2)}px,${(this.lz.x*18).toFixed(1)}px)`;
      this.layers.forEach(([l,d])=>l.style.transform=`translate3d(${(this.ry.x*d*16).toFixed(2)}px,${(-this.rx.x*d*12).toFixed(2)}px,0)`);
      const r=this.rx.rest&&this.ry.rest&&this.lz.rest; if(r&&!this.lz.t){ el.style.transform=''; this.layers.forEach(([l])=>l.style.transform='') } return !r }};
    el.addEventListener('pointermove',e=>{ if(!on()) return; const r=el.getBoundingClientRect(); b.ry.t=(e.clientX-r.left)/r.width-.5; b.rx.t=-((e.clientY-r.top)/r.height-.5); b.lz.t=1; bodies.add(b); kick() });
    el.addEventListener('pointerleave',()=>{ b.rx.t=0; b.ry.t=0; b.lz.t=0; bodies.add(b); kick() });
    el.addEventListener('pointerdown',()=>{ b.lz.v-=6; bodies.add(b); kick() }) }
  function float(el){ const amp=+el.dataset.float||6; const ph=Math.random()*6.28; const b={el,idle:true,ox:new Spr(90,9),oy:new Spr(90,9),
    update(dt,t){ const r=el.getBoundingClientRect(); const cx=r.left+r.width/2, cy=r.top+r.height/2; const dx=cx-mouse.x, dy=cy-mouse.y; const d=Math.hypot(dx,dy); const R=Math.max(160,r.width*.9);
      if(d<R&&d>0){ const f=(1-d/R)*amp*3.2; this.ox.t=dx/d*f; this.oy.t=dy/d*f } else { this.ox.t=0; this.oy.t=0 }
      this.ox.step(dt); this.oy.step(dt);
      const bx=Math.sin(t*.7+ph)*amp*.45, by=Math.sin(t*.9+ph*1.3)*amp, rz=Math.sin(t*.5+ph)*.6;
      el.style.transform=`translate3d(${(bx+this.ox.x).toFixed(2)}px,${(by+this.oy.x).toFixed(2)}px,0) rotate(${rz.toFixed(2)}deg)`; return true }};
    const io=new IntersectionObserver(([en])=>{ if(en.isIntersecting){ bodies.add(b); floats.add(b); kick() } else { bodies.delete(b); floats.delete(b) } }); io.observe(el) }
  function depth(el){ el.style.transformOrigin='50% 0'; const b={el,v:new Spr(70,13,0),j:new Spr(120,11,0),
    update(dt){ const r=el.getBoundingClientRect(); const vh=innerHeight; this.v.t=Math.max(0,Math.min(1,(vh-r.top)/(vh*.3))); this.j.t=Math.max(-28,Math.min(28,-scrollV*1.1)); this.v.step(dt); this.j.step(dt);
      const v=this.v.x; el.style.transform=`perspective(1400px) translate3d(0,${((1-v)*40+this.j.x).toFixed(1)}px,${((1-v)*-90).toFixed(1)}px) rotateX(${((1-v)*7+this.j.x*.08).toFixed(2)}deg)`; el.style.opacity=Math.min(1,.35+.65*v).toFixed(3);
      return !(this.v.rest&&this.j.rest&&Math.abs(scrollV)<.05) }};
    const r=el.getBoundingClientRect(); if(r.top<innerHeight){ b.v.x=.35 } bodies.add(b) }
  function magnetic(el){ if(el._mag) return; el._mag=1; const b={el,x:new Spr(220,14),y:new Spr(220,14),update(dt){ this.x.step(dt); this.y.step(dt); el.style.transform=`translate3d(${this.x.x.toFixed(2)}px,${this.y.x.toFixed(2)}px,0)`; const r=this.x.rest&&this.y.rest; if(r&&!this.x.t) el.style.transform=''; return !r }};
    el.addEventListener('pointermove',e=>{ if(!on()) return; const r=el.getBoundingClientRect(); b.x.t=(e.clientX-r.left-r.width/2)*.22; b.y.t=(e.clientY-r.top-r.height/2)*.32; bodies.add(b); kick() });
    el.addEventListener('pointerleave',()=>{ b.x.t=0; b.y.t=0; bodies.add(b); kick() }) }
  return {
    scan(root=document){ if(!on()){ $$('[data-s3d]',root).forEach(e=>{ e.style.opacity=1; e.style.transform='' }); return }
      if(fine){ $$('[data-tilt]',root).forEach(el=>{ if(!el._ph){ el._ph=1; tilt(el) } }); $$('.magnetic',root).forEach(magnetic) }
      $$('[data-float]',root).forEach(el=>{ if(!el._ph){ el._ph=1; float(el) } });
      $$('[data-s3d]',root).forEach(el=>{ if(!el._ph){ el._ph=1; depth(el) } }); kick() },
    pop(el){ if(!on()||!el||!el.animate) return; el.animate([{transform:'scale(.96)'},{transform:'scale(1.015)'},{transform:'scale(.998)'},{transform:'scale(1)'}],{duration:620,easing:'cubic-bezier(.2,.8,.2,1)'}) },
    get scrollV(){ return scrollV }
  };
})();
/* =========================================================
   ДИЗАЙН: 10 глав со своим настроением, фон переливается за 800 мс,
   4 типа переходов, смысловые эффекты, контекстные подсказки.
   Правила комфорта: фон ≤ 12% яркости, текст ≥ 7:1, ничего не мигает.
   ========================================================= */
const CHAPTERS=(()=>{ const P={dawn:['Рассвет','#6C7CFF','#B46BFF','#22D3EE'],lib:['Библиотека','#22D3EE','#6C7CFF','#34E0A1'],route:['Маршрут','#5B8CFF','#22D3EE','#B46BFF'],focus:['Фокус','#6366F1','#9B6BFF','#22D3EE'],work:['Мастерская','#FF9F43','#FF5FA2','#B46BFF'],path:['Путь','#34E0A1','#3B9CFF','#B46BFF'],talk:['Диалог','#B46BFF','#FF5FA2','#6C7CFF'],home:['Дом','#3BB8FF','#B46BFF','#FF8FD0'],test:['Испытание','#FFB547','#FF5F7E','#B46BFF'],club:['Сообщество','#FF7A59','#FF5FA2','#8B5CF6'],kit:['Арсенал','#5B8CFF','#2DD4BF','#A78BFA'],hello:['Знакомство','#8B5CF6','#3B9CFF','#FF5FA2']};
  return {home:P.dawn,courses:P.lib,course:P.route,lesson:P.focus,practice:P.work,simulator:P.work,projects:P.work,admin:P.work,dashboard:P.path,plan:P.path,progress:P.path,mycourses:P.lib,program:P.path,mentor:P.talk,signals:P.talk,account:P.home,portfolio:P.home,exam:P.test,review:P.test,community:P.club,prompts:P.kit,tools:P.kit,models:P.kit,model:P.kit,onboarding:P.hello,signup:P.hello,login:P.hello,reset:P.hello} })();
const Ambient=(()=>{ let el=null; const ensure=()=>{ if(el) return; document.body.insertAdjacentHTML('afterbegin','<div id="ambient" aria-hidden="true"><i></i><i></i><i></i><i></i></div>'); el=$('#ambient') };
  return { set(page){ ensure(); const c=CHAPTERS[page]||CHAPTERS.home; const r=document.documentElement.style; r.setProperty('--c1',c[1]); r.setProperty('--c2',c[2]); r.setProperty('--c3',c[3]); document.body.dataset.chapter=c[0] } } })();
/* переходы: сдвиг (соседние страницы), растворение (смена главы), масштаб (вглубь), волна (завершение) */
const Transit={ last:null, point:null, wave:false,
  kind(from,to){ if(this.wave){ this.wave=false; return 'wave' } if(!from) return 'dissolve'; if(from.page===to.page) return 'slide';
    const deeper={courses:['course'],course:['lesson'],models:['model'],practice:['practice'],projects:['projects'],dashboard:['plan','mentor','account','review','progress','portfolio','mycourses','program','signals','lesson'],plan:['lesson','program'],mentor:['signals'],mycourses:['course']}; if((deeper[from.page]||[]).includes(to.page)) return 'scale';
    if((deeper[to.page]||[]).includes(from.page)) return 'scale-out'; return (CHAPTERS[from.page]||[])[0]===(CHAPTERS[to.page]||[])[0]?'slide':'dissolve' },
  dir(from,to){ if(to.page==='lesson'&&from.page==='lesson'){ const ids=Object.keys(LESSONS); return ids.indexOf(to.arg)>=ids.indexOf(from.arg)?1:-1 } return 1 },
  out:{slide:d=>[{opacity:1,transform:'none'},{opacity:0,transform:`translate3d(${-d*40}px,0,0)`}],dissolve:()=>[{opacity:1,filter:'blur(0)'},{opacity:0,filter:'blur(6px)'}],scale:()=>[{opacity:1,transform:'none'},{opacity:0,transform:'scale(.97)'}],'scale-out':()=>[{opacity:1,transform:'none'},{opacity:0,transform:'scale(1.02)'}],wave:()=>[{opacity:1},{opacity:.85}]},
  in:{slide:d=>[{opacity:0,transform:`translate3d(${d*40}px,0,0)`},{opacity:1,transform:'none'}],dissolve:()=>[{opacity:0,filter:'blur(6px)'},{opacity:1,filter:'blur(0)'}],scale:()=>[{opacity:0,transform:'scale(1.03)'},{opacity:1,transform:'none'}],'scale-out':()=>[{opacity:0,transform:'scale(.97)'},{opacity:1,transform:'none'}],wave:()=>[{opacity:1},{opacity:1}]} };
addEventListener('pointerdown',e=>{ Transit.point=[e.clientX,e.clientY] },{capture:true,passive:true});
function enterAnim(main){ const k=Transit.cur||'dissolve'; if(REDUCED||!main.animate) return; const d=Transit.d||1;
  if(k==='wave'){ const [x,y]=Transit.point||[innerWidth/2,innerHeight/2]; const r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y)); main.animate([{clipPath:`circle(0px at ${x}px ${y}px)`},{clipPath:`circle(${r}px at ${x}px ${y}px)`}],{duration:700,easing:'cubic-bezier(.2,.7,.2,1)'}); return }
  main.animate(Transit.in[k](d),{duration:k==='dissolve'?620:520,easing:'cubic-bezier(.2,.7,.2,1)'}) }
/* смысловые эффекты: визуальный + звуковой (тихо, отключается в настройках) */
const Effects=(()=>{ let ac=null; const tone=(notes,type='sine',vol=.05)=>{ if(Store.get().sound===false) return; try{ ac=ac||new (window.AudioContext||window.webkitAudioContext)(); const t0=ac.currentTime;
    notes.forEach(([f,t,d])=>{ const o=ac.createOscillator(), g=ac.createGain(); o.type=type; o.frequency.value=f; g.gain.setValueAtTime(0,t0+t); g.gain.linearRampToValueAtTime(vol,t0+t+.02); g.gain.exponentialRampToValueAtTime(.0001,t0+t+d); o.connect(g); g.connect(ac.destination); o.start(t0+t); o.stop(t0+t+d+.05) }) }catch(e){} };
  const center=el=>{ if(!el||!el.getBoundingClientRect) return [innerWidth/2,innerHeight/2]; const r=el.getBoundingClientRect(); return [r.left+r.width/2,r.top+r.height/2] };
  const burst=(x,y,n,colors,spread)=>{ if(REDUCED||Store.get().noPhysics) return; for(let i=0;i<n;i++){ const d=document.createElement('i'); d.className='fx-dot'; d.style.cssText=`left:${x}px;top:${y}px;background:${colors[i%colors.length]}`; document.body.appendChild(d);
      const a=Math.random()*6.283, r=spread*(.5+Math.random()*.7); d.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:.9},{transform:`translate(calc(-50% + ${Math.cos(a)*r}px),calc(-50% + ${Math.sin(a)*r+20}px)) scale(.4)`,opacity:0}],{duration:700+Math.random()*400,easing:'cubic-bezier(.2,.7,.2,1)'}).onfinish=()=>d.remove() } };
  const ring=(x,y,color)=>{ if(REDUCED) return; const d=document.createElement('i'); d.className='fx-ring'; d.style.cssText=`left:${x}px;top:${y}px;border-color:${color}`; document.body.appendChild(d); d.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:.7},{transform:'translate(-50%,-50%) scale(2.2)',opacity:0}],{duration:650,easing:'ease-out'}).onfinish=()=>d.remove() };
  return { play(kind,el){ const [x,y]=center(el);
    if(kind==='tick'){ tone([[880,0,.06]],'sine',.02) }
    else if(kind==='success'){ ring(x,y,'#7FE0B5'); burst(x,y,8,['#7FE0B5','#9CD6FF'],60); tone([[660,0,.12],[990,.08,.18]]) }
    else if(kind==='error'){ if(el&&el.animate&&!REDUCED) el.animate([{transform:'translateX(0)'},{transform:'translateX(-5px)'},{transform:'translateX(4px)'},{transform:'translateX(0)'}],{duration:300}); tone([[220,0,.18]],'triangle',.035) }
    else if(kind==='finish'){ burst(innerWidth/2,innerHeight*.35,26,['#9CD6FF','#B7A4FF','#7FE0B5','#F2EEFF'],180); tone([[523,0,.25],[659,.1,.25],[784,.2,.35],[1046,.32,.45]],'sine',.045) }
    else if(kind==='levelup'){ ring(innerWidth/2,innerHeight/2,'#B7A4FF'); burst(innerWidth/2,innerHeight/2,18,['#B7A4FF','#F2C77A'],140); tone([[587,0,.2],[880,.12,.35]]) }
    else if(kind==='return'){ ring(x,y,'#9CD6FF'); tone([[440,0,.2],[660,.15,.3]],'sine',.03) } } } })();
/* контекстные подсказки: не чаще 1 раза в 3 минуты, без мигания, всегда можно закрыть */
const Nudge={ check(page){ if(!Auth.user||['signup','login','reset','onboarding','exam'].includes(page)) return; const s=Store.get(); if(s.plan?.answers?.reminders==='Не напоминать') return;
    if(Date.now()-(s.nudgeAt||0)<180000||$('#nudge')) return; const g=s.sig||{}; const h=new Date().getHours(); const seen=s.nudgeSeen||{}; const key=id=>id+':'+today(); let n=null;
    const cand=[
      [(g.gapDays||0)>=3&&!seen[key('back')],'back','С возвращением!',`Вас не было ${g.gapDays} дн. Начнём с 10 минут повторения — это самый мягкий вход.`,'Повторить','#/review','return'],
      [(h>=23||h<5)&&page==='lesson'&&!seen[key('late')],'late','Уже поздно',`Мозг лучше закрепляет знания после сна. Короткий шаг сейчас — и продолжим завтра${s.plan?.answers?.when?`, ${s.plan.answers.when.toLowerCase()}`:''}.`,'Понятно',null],
      [(g.skipPractice||0)>=2&&page==='lesson'&&!seen[key('practice')],'practice','Практика — главное','Вы пропустили тренажёр несколько раз. Одна попытка на настоящей модели закрепляет больше, чем прочитанная теория.','Открыть тренажёр','practice'],
      [page==='lesson'&&(window.__lesson&&(Store.get().qAns||{})&&Object.keys(Store.get().review||{}).filter(k=>k.startsWith(window.__lesson.id)).length>=2)&&!seen[key('wrong')],'wrong','Спросите наставника','В этом уроке несколько ошибок — это нормально. Наставник объяснит на примере из вашей работы.','Спросить','tutor'],
      [window.__sessionStart&&Date.now()-window.__sessionStart>50*60000&&!seen[key('break')],'break','Время паузы','Вы учитесь почти час. 5 минут перерыва помогут удержать фокус.','Хорошо',null],
      [reviewDue().length>=5&&page==='dashboard'&&!seen[key('rev')],'rev','Повторение ждёт',`${reviewDue().length} карточек на сегодня — пара минут.`,'Повторить','#/review']];
    for(const c of cand) if(c[0]){ n=c; break } if(!n) return; const [,id,t,msg,btn,go,fx]=n;
    Store.set({nudgeAt:Date.now(),nudgeSeen:{...seen,[key(id)]:1}}); Signals.log('nudge',{id});
    document.body.insertAdjacentHTML('beforeend',`<div id="nudge" class="nudge glass" role="status"><b class="small">${esc(t)}</b><p class="xs t2" style="margin:4px 0 10px">${esc(msg)}</p><div class="row" style="gap:6px"><button class="btn sm primary" id="nudgeGo">${esc(btn)}</button><button class="btn sm ghost" id="nudgeX" aria-label="Закрыть подсказку">Закрыть</button></div></div>`);
    const nd=$('#nudge'); Phys.pop(nd); if(fx) Effects.play(fx,nd);
    const close=()=>{ nd.animate?nd.animate([{opacity:1},{opacity:0,transform:'translateY(10px)'}],{duration:220}).onfinish=()=>nd.remove():nd.remove() };
    $('#nudgeX').onclick=close; $('#nudgeGo').onclick=()=>{ close(); if(!go) return; if(go==='practice') $('.ph[data-key="practice"]')?.click(); else if(go==='tutor'){ $('.tab[data-tab=tutor]')?.click(); if(innerWidth<=1180) Actions.sheet({dataset:{t:'#pRight'}}) } else Router.go(go) }; setTimeout(()=>$('#nudge')&&close(),20000) } };
setInterval(()=>Nudge.check(document.body.dataset.page),60000);
/* ---------- цветная волна между страницами ---------- */
const Wash=(()=>{ let el=null; return { play(){ if(REDUCED) return; if(!el){ el=document.createElement('div'); el.id='wash'; el.setAttribute('aria-hidden','true'); document.body.appendChild(el) }
  const [x,y]=Transit.point||[innerWidth/2,innerHeight*.4]; el.style.setProperty('--wx',x+'px'); el.style.setProperty('--wy',y+'px');
  el.getAnimations().forEach(a=>a.cancel()); el.animate([{opacity:0},{opacity:.3,offset:.35},{opacity:0}],{duration:1100,easing:'ease-in-out'}) } } })();
/* =========================================================
   HERO 3D — lazy Three.js, paused off-screen, reduced-motion aware
   Абстрактная интеллектуальная система: ядро с френелевым свечением,
   стеклянные оболочки, нейросеть узлов на орбитах, поле частиц.
   ========================================================= */
const Hero3D=(()=>{
  let state=null, loading=null; const E={t:0,v:0,p:0};
  const load=()=>loading||(loading=new Promise((res,rej)=>{ if(window.THREE) return res(); const s=document.createElement('script'); s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'; s.async=true; s.onload=res; s.onerror=rej; document.head.appendChild(s) }));
  const webgl=()=>{ try{ const c=document.createElement('canvas'); return !!(c.getContext('webgl')||c.getContext('experimental-webgl')) }catch(e){ return false } };
  function build(el,opts={}){ const compact=!!opts.compact;
    const T=THREE; const W=el.clientWidth, H=el.clientHeight;
    const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.75)); renderer.setSize(W,H); el.appendChild(renderer.domElement);
    const scene=new T.Scene(); const cam=new T.PerspectiveCamera(38,W/H,.1,100); cam.position.set(0,0,9);
    const group=new T.Group(); scene.add(group);
    const fres=(c1,c2,power,alpha)=>new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.FrontSide,
      uniforms:{c1:{value:new T.Color(c1)},c2:{value:new T.Color(c2)},p:{value:power},a:{value:alpha},t:{value:0}},
      vertexShader:`varying vec3 vN;varying vec3 vV;varying vec3 vP;uniform float t;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);vP=position;gl_Position=projectionMatrix*mv;}`,
      fragmentShader:`varying vec3 vN;varying vec3 vV;varying vec3 vP;uniform vec3 c1;uniform vec3 c2;uniform float p;uniform float a;uniform float t;void main(){float f=pow(1.-max(dot(vN,vV),0.),p);float band=.5+.5*sin(vP.y*3.+t*.6);vec3 col=mix(c1,c2,band);gl_FragColor=vec4(col*f,f*a);}`});
    // core
    const core=new T.Mesh(new T.IcosahedronGeometry(1.35,compact?4:6),new T.ShaderMaterial({transparent:true,uniforms:{t:{value:0},lp:{value:new T.Vector3(.3,.5,1)},en:{value:0}},
      vertexShader:`varying vec3 vN;varying vec3 vV;varying vec3 vP;uniform float t;void main(){vec3 p=position;float d=sin(p.x*3.+t)*sin(p.y*3.+t*.8)*sin(p.z*3.+t*1.1)*.035;p+=normal*d;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(p,1.);vV=normalize(-mv.xyz);vP=p;gl_Position=projectionMatrix*mv;}`,
      fragmentShader:`varying vec3 vN;varying vec3 vV;varying vec3 vP;uniform float t;uniform vec3 lp;uniform float en;void main(){float f=max(dot(vN,vV),0.);float l=pow(max(dot(vN,normalize(lp)),0.),18.);vec3 ice=vec3(.61,.84,1.);vec3 iris=vec3(.72,.64,1.);vec3 deep=vec3(.06,.05,.16);vec3 col=mix(deep,mix(iris,ice,.5+.5*sin(vP.y*2.+t*.5)),pow(1.-f,1.6));col+=vec3(1.)*pow(f,14.)*.6+vec3(.95,.97,1.)*l*.45;col*=1.+en*.35;gl_FragColor=vec4(col,1.);}`}));
    group.add(core);
    const glow=new T.Mesh(new T.SphereGeometry(1.75,64,64),fres('#9CD6FF','#B7A4FF',2.2,.9)); group.add(glow);
    // glass layers
    const shells=[2.3,2.9].map((r,i)=>{ const m=new T.Mesh(new T.SphereGeometry(r,64,64),fres(i?'#B7A4FF':'#9CD6FF','#F2EEFF',3.4,.35)); group.add(m); return m });
    // neural network: nodes on shell + connections
    const N=90, nodes=[], pos=new Float32Array(N*3);
    for(let i=0;i<N;i++){ const phi=Math.acos(1-2*(i+.5)/N), th=Math.PI*(1+Math.sqrt(5))*i; const r=2.3+(i%3)*.3; const v=new T.Vector3(r*Math.cos(th)*Math.sin(phi),r*Math.sin(th)*Math.sin(phi),r*Math.cos(phi)); nodes.push(v); pos.set([v.x,v.y,v.z],i*3) }
    const ng=new T.BufferGeometry(); ng.setAttribute('position',new T.BufferAttribute(pos,3));
    const dotTex=(()=>{ const c=document.createElement('canvas'); c.width=c.height=64; const x=c.getContext('2d'); const g=x.createRadialGradient(32,32,0,32,32,32); g.addColorStop(0,'rgba(255,255,255,1)'); g.addColorStop(.3,'rgba(200,210,255,.8)'); g.addColorStop(1,'rgba(0,0,0,0)'); x.fillStyle=g; x.fillRect(0,0,64,64); return new T.CanvasTexture(c) })();
    const net=new T.Group(); group.add(net);
    net.add(new T.Points(ng,new T.PointsMaterial({size:.14,map:dotTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending,color:'#DDE6FF'})));
    const lp=[]; for(let i=0;i<N;i++) for(let j=i+1;j<N;j++) if(nodes[i].distanceTo(nodes[j])<1.05) lp.push(nodes[i].x,nodes[i].y,nodes[i].z,nodes[j].x,nodes[j].y,nodes[j].z);
    const lg=new T.BufferGeometry(); lg.setAttribute('position',new T.Float32BufferAttribute(lp,3));
    net.add(new T.LineSegments(lg,new T.LineBasicMaterial({color:'#9CD6FF',transparent:true,opacity:.16,blending:T.AdditiveBlending,depthWrite:false})));
    // orbit rings
    const rings=[3.4,3.9].map((r,i)=>{ const m=new T.Mesh(new T.TorusGeometry(r,.006,6,200),new T.MeshBasicMaterial({color:i?'#B7A4FF':'#9CD6FF',transparent:true,opacity:.35})); m.rotation.x=Math.PI/2+(i?.5:-.35); m.rotation.y=i?.3:-.2; group.add(m); return m });
    // particles (volumetric dust)
    const P=compact?380:900, pp=new Float32Array(P*3); for(let i=0;i<P;i++){ const r=4+Math.random()*9, a=Math.random()*Math.PI*2, b=Math.acos(2*Math.random()-1); pp.set([r*Math.sin(b)*Math.cos(a),r*Math.sin(b)*Math.sin(a)*.6,r*Math.cos(b)-2],i*3) }
    const pg=new T.BufferGeometry(); pg.setAttribute('position',new T.BufferAttribute(pp,3));
    const dust=new T.Points(pg,new T.PointsMaterial({size:.05,map:dotTex,transparent:true,opacity:.7,depthWrite:false,blending:T.AdditiveBlending,color:'#AFC2FF'})); scene.add(dust);
    const baseY=()=>compact?.1:el.clientWidth>980?0:1.9; let baseS=1; const place=()=>{ const w=el.clientWidth,h=el.clientHeight; group.position.x=compact?0:w>1200?3.1:w>980?2.7:0; group.position.y=baseY(); baseS=compact?Math.min(.62,.62*h/520+.08):w>980?.84:.62; group.scale.setScalar(baseS) }; place();
    let mx=0,my=0,tx=0,ty=0,scrollY=0,visible=true,running=true,raf;
    const onMove=e=>{ tx=e.clientX/innerWidth-.5; ty=e.clientY/innerHeight-.5 };
    const onScroll=()=>{ scrollY=window.scrollY };
    const onResize=()=>{ const w=el.clientWidth,h=el.clientHeight; renderer.setSize(w,h); cam.aspect=w/h; cam.updateProjectionMatrix(); place() };
    addEventListener('pointermove',onMove,{passive:true}); addEventListener('scroll',onScroll,{passive:true}); addEventListener('resize',onResize);
    const io=new IntersectionObserver(([en])=>{visible=en.isIntersecting; if(visible&&running) loop()}); io.observe(el);
    const onVis=()=>{ running=!document.hidden; if(running&&visible) loop() }; document.addEventListener('visibilitychange',onVis);
    const clock=new T.Clock();
    function loop(){ cancelAnimationFrame(raf); raf=requestAnimationFrame(tick) }
    let rot=0, last=0, spinV=0, tiltD=0, tiltV=0, drag=null;
    const host=compact?el.parentElement:el.closest('.hero');
    const pd=e=>{ if(e.target.closest('a,button,input,textarea,select,label,.float-card')) return; drag={x:e.clientX,y:e.clientY,t:performance.now()}; host.classList.add('grabbing') };
    const pm=e=>{ if(!drag) return; const now=performance.now(), dx=e.clientX-drag.x, dy=e.clientY-drag.y, dtm=Math.max(8,now-drag.t); spinV=spinV*.4+dx/dtm*.6*1.6; tiltV+=dy*.0008; drag={x:e.clientX,y:e.clientY,t:now}; if(!running||!visible) return; loop() };
    const pu=()=>{ drag=null; host&&host.classList.remove('grabbing') };
    if(host){ host.addEventListener('pointerdown',pd); addEventListener('pointermove',pm,{passive:true}); addEventListener('pointerup',pu); host.classList.add('grab') }
    function tick(){ if(!visible||!running) return; const t=clock.getElapsedTime(); const dt=Math.min(.05,t-last); last=t;
      mx+=(tx-mx)*.04; my+=(ty-my)*.04;
      E.v+=(E.t-E.v)*.045; E.p*=.93; spinV*=Math.pow(.2,dt); if(!compact) spinV+=(typeof Phys!=='undefined'?Phys.scrollV:0)*.002; rot+=dt*(.08+E.v*.45+E.p*1.2)+spinV*dt; tiltV+=(-tiltD*14-tiltV*4)*dt; tiltD+=tiltV*dt*8;
      core.material.uniforms.lp.value.set(mx*3,-my*3,1.2); core.material.uniforms.en.value=E.v+E.p;
      glow.material.uniforms.a.value=.9+E.v*.7+E.p; rings.forEach((r,k)=>r.material.opacity=.3+E.v*.35+E.p*.4);
      group.scale.setScalar(baseS*(1+E.v*.06+E.p*.09));
      core.material.uniforms.t.value=t; glow.material.uniforms.t.value=t; shells.forEach(s=>s.material.uniforms.t.value=t);
      group.rotation.y=rot+mx*.6; group.rotation.x=my*.35+tiltD;
      net.rotation.y=t*.05; net.rotation.z=Math.sin(t*.2)*.1; shells[1].rotation.y=-t*.04;
      rings[0].rotation.z=t*.12+rot*.6; rings[1].rotation.z=-t*.09-rot*.4;
      dust.rotation.y=t*.01+mx*.15;
      const s=compact?0:Math.min(scrollY/innerHeight,1); cam.position.z=9+s*3; cam.position.y=s*1.2; group.position.y=baseY()+s*.8;
      cam.position.x=mx*.8; cam.lookAt(group.position.x*.4,0,0);
      renderer.render(scene,cam); raf=requestAnimationFrame(tick) }
    if(REDUCED){ renderer.render(scene,cam) } else loop();
    el.style.opacity=0; el.style.transition='opacity 1.2s'; requestAnimationFrame(()=>{ el.style.opacity=1; const fb=el.parentElement.querySelector('.hero-fallback,.stage-fallback'); fb&&(fb.style.transition='opacity 1.2s',fb.style.opacity=0) });
    return {destroy(){ cancelAnimationFrame(raf); io.disconnect(); if(host){ host.removeEventListener('pointerdown',pd); removeEventListener('pointermove',pm); removeEventListener('pointerup',pu); host.classList.remove('grab','grabbing') } removeEventListener('pointermove',onMove); removeEventListener('scroll',onScroll); removeEventListener('resize',onResize); document.removeEventListener('visibilitychange',onVis);
      scene.traverse(o=>{ o.geometry&&o.geometry.dispose(); o.material&&o.material.dispose() }); renderer.dispose(); renderer.domElement.remove() }};
  }
  return {
    energy(v){ E.t=Math.max(0,Math.min(1,v)) }, pulse(){ E.p=1 },
    mount(el,opts){ E.t=0; E.v=0; if(!el||!webgl()) return; const go=()=>load().then(()=>{ if(document.body.contains(el)&&!state) state=build(el,opts) }).catch(()=>{});
      ('requestIdleCallback' in window)?requestIdleCallback(go,{timeout:600}):setTimeout(go,200) },
    unmount(){ if(state){ state.destroy(); state=null } }
  };
})();
