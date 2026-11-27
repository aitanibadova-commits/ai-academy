/* =========================================================
   ДИЗАЙН: 10 глав со своим настроением, фон переливается за 800 мс,
   4 типа переходов, смысловые эффекты, контекстные подсказки.
   Правила комфорта: фон ≤ 12% яркости, текст ≥ 7:1, ничего не мигает.
   ========================================================= */
const CHAPTERS=(()=>{ const P={dawn:[$t('chapt.rassvet'),'#6C7CFF','#B46BFF','#22D3EE'],lib:[$t('chapt.biblioteka'),'#22D3EE','#6C7CFF','#34E0A1'],route:[$t('chapt.marshrut'),'#5B8CFF','#22D3EE','#B46BFF'],focus:[$t('i18n.fokus'),'#6366F1','#9B6BFF','#22D3EE'],work:[$t('chapt.masterskaya'),'#FF9F43','#FF5FA2','#B46BFF'],path:[$t('chapt.put'),'#34E0A1','#3B9CFF','#B46BFF'],talk:[$t('compo.dialog'),'#B46BFF','#FF5FA2','#6C7CFF'],home:[$t('chapt.dom'),'#3BB8FF','#B46BFF','#FF8FD0'],test:[$t('chapt.ispytanie'),'#FFB547','#FF5F7E','#B46BFF'],club:[$t('chapt.soobschestvo'),'#FF7A59','#FF5FA2','#8B5CF6'],kit:[$t('chapt.arsenal'),'#5B8CFF','#2DD4BF','#A78BFA'],hello:[$t('chapt.znakomstvo'),'#8B5CF6','#3B9CFF','#FF5FA2']};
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
function parseRoute(h){ const raw=(h||'').slice(1)||'/'; const [path]=raw.split('?'); for(const [re,name] of ROUTES){ const m=path.match(re); if(m) return {page:name,arg:m[1],path} } return {page:'home',path} }
addEventListener('pointerdown',e=>{ Transit.point=[e.clientX,e.clientY] },{capture:true,passive:true});
function enterAnim(main){ const k=Transit.cur||'dissolve'; if(REDUCED||!main.animate) return; const d=Transit.d||1;
  if(k==='wave'){ const [x,y]=Transit.point||[innerWidth/2,innerHeight/2]; const r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y)); main.animate([{clipPath:`circle(0px at ${x}px ${y}px)`},{clipPath:`circle(${r}px at ${x}px ${y}px)`}],{duration:700,easing:'cubic-bezier(.2,.7,.2,1)'}); return }
  main.animate(Transit.in[k](d),{duration:k==='dissolve'?620:520,easing:'cubic-bezier(.2,.7,.2,1)'}) }

/* смысловые эффекты: визуальный + звуковой (тихо, отключается в настройках) */
const Effects=(()=>{ let ac=null; const tone=(notes,type='sine',vol=.05)=>{ if(Store.get().sound===false) return; try{ ac=ac||new (window.AudioContext||window.webkitAudioContext)(); const t0=ac.currentTime;
    notes.forEach(([f,t,d])=>{ const o=ac.createOscillator(), g=ac.createGain(); o.type=type; o.frequency.value=f; g.gain.setValueAtTime(0,t0+t); g.gain.linearRampToValueAtTime(vol,t0+t+.02); g.gain.exponentialRampToValueAtTime(.0001,t0+t+d); o.connect(g); g.connect(ac.destination); o.start(t0+t); o.stop(t0+t+d+.05) }) }catch(e){ /* необязательная возможность браузера — без неё всё работает */ } };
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
const Nudge={ check(page){ if(!Auth.user||['signup','login','reset','onboarding','exam'].includes(page)) return; const s=Store.get(); if(s.plan?.answers?.reminders===$t('chapt.ne_napominat')) return;
    if(Date.now()-(s.nudgeAt||0)<180000||$('#nudge')) return; const g=s.sig||{}; const h=new Date().getHours(); const seen=s.nudgeSeen||{}; const key=id=>id+':'+today(); let n=null;
    const cand=[
      [(g.gapDays||0)>=3&&!seen[key('back')],'back',$t('chapt.s_vozvrascheniem'),`${$t('chapt.vas_ne_bylo')} ${g.gapDays} ${$t('chapt.dn_nachnem_s')}`,$t('chapt.povtorit'),'#/review','return'],
      [(h>=23||h<5)&&page==='lesson'&&!seen[key('late')]&&Object.keys(s.done||{}).length>0,'late',$t('chapt.uzhe_pozdno'),`${$t('chapt.mozg_luchshe_zakreplya')}${s.plan?.answers?.when?`, ${s.plan.answers.when.toLowerCase()}`:''}.`,$t('chapt.ponyatno'),null],
      [(g.skipPractice||0)>=2&&page==='lesson'&&!seen[key('practice')],'practice',$t('chapt.praktika_glavnoe'),$t('chapt.vy_propustili_trenazhe'),$t('chapt.otkryt_trenazher'),'practice'],
      [page==='lesson'&&(window.__lesson&&(Store.get().qAns||{})&&Object.keys(Store.get().review||{}).filter(k=>k.startsWith(window.__lesson.id)).length>=2)&&!seen[key('wrong')],'wrong',$t('chapt.sprosite_nastavnika'),$t('chapt.v_etom_uroke'),$t('chapt.sprosit'),'tutor'],
      [window.__sessionStart&&Date.now()-window.__sessionStart>50*60000&&!seen[key('break')],'break',$t('chapt.vremya_pauzy'),$t('chapt.vy_uchites_pochti'),$t('chapt.horosho'),null],
      [reviewDue().length>=5&&page==='dashboard'&&!seen[key('rev')],'rev',$t('chapt.povtorenie_zhdet'),`${reviewDue().length} ${$t('chapt.kartochek_na_segodnya')}`,$t('chapt.povtorit'),'#/review']];
    for(const c of cand) if(c[0]){ n=c; break } if(!n) return; const [,id,t,msg,btn,go,fx]=n;
    Store.set({nudgeAt:Date.now(),nudgeSeen:{...seen,[key(id)]:1}}); Signals.log('nudge',{id});
    document.body.insertAdjacentHTML('beforeend',`<div id="nudge" class="nudge glass" role="status"><b class="small">${esc(t)}</b><p class="xs t2" style="margin:4px 0 10px">${esc(msg)}</p><div class="row" style="gap:6px"><button class="btn sm primary" id="nudgeGo">${esc(btn)}</button><button class="btn sm ghost" id="nudgeX" aria-label="${$t('chapt.zakryt_podskazku')}">${$t('chat.zakryt')}</button></div></div>`);
    const nd=$('#nudge'); Phys.pop(nd); if(fx) Effects.play(fx,nd);
    const close=()=>{ nd.animate&&!REDUCED?nd.animate([{opacity:1},{opacity:0,transform:'translateY(10px)'}],{duration:220}).onfinish=()=>nd.remove():nd.remove() };
    $('#nudgeX').onclick=close; $('#nudgeGo').onclick=()=>{ close(); if(!go) return; if(go==='practice') $('.ph[data-key="practice"]')?.click(); else if(go==='tutor'){ $('.tab[data-tab=tutor]')?.click(); if(innerWidth<=1180) Actions.sheet({dataset:{t:'#pRight'}}) } else Router.go(go) }; setTimeout(()=>$('#nudge')&&close(),20000) } };
setInterval(()=>{ if(document.visibilityState==='visible') Nudge.check(document.body.dataset.page) },60000);   /* в свёрнутой вкладке не проверяем */
window.__sessionStart=Date.now();

