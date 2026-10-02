/* pages/lesson/deck.js — Урок: слайды (Deck), робот-ведущий. */
const Deck={ cache:{},
  build(L){ const key=L.id+':'+lessonLang(L)+':'+CUR_LANG; if(this.cache[key]) return this.cache[key]; const P=isPro(L)?proData(L):null, X=proX(L), lg=lessonLang(L), c=findCourse(L.course); let S=[];
    if(!P){ S=buildSlides(L).map(s=>({kind:s.k==='title'?'title':s.k==='end'?'cta':s.k==='case'?'case':'point',chapter:s.k==='title'?tx('Вступление','Intro'):s.k==='end'?tx('Итоги','Summary'):s.h,title:s.h,body:s.k==='title'?s.sub:'',bullets:s.bul,say:s.say})); return this.cache[key]=this.narrate(L,S) }
    const intro=tx('Вступление','Intro'), sum=tx('Итоги','Summary');
    S.push({kind:'title',chapter:intro,title:lTitle(L),body:cTitle(c),say:P.lead});
    if(X){ S.push({kind:'hook',chapter:intro,title:tx('Ситуация','The situation'),body:X.hook,say:X.hook}); S.push({kind:'list',chapter:intro,title:tx('После урока вы сможете','After this lesson you can'),bullets:X.learn,say:X.learn.join('. ')}) }
    const secs=[...P.s,...(X?X.sx:[])], viz=X?X.viz.slice():[];
    secs.forEach(([h,p],i)=>{ const sn=splitSent(p); S.push({kind:'point',chapter:h,title:h,body:sn[0],bullets:sn.slice(1,3),say:p}); if(viz.length&&i%2===1){ const v=viz.shift(); S.push({kind:'viz',chapter:h,title:v.title||h,visual:v,say:vizSay(v)}) } });
    viz.forEach(v=>S.push({kind:'viz',chapter:sum,title:v.title||'',visual:v,say:vizSay(v)}));
    if(P.cs) S.push({kind:'case',chapter:tx('Кейс','Case'),title:P.cs.title,bullets:[[T(lg,'before'),P.cs.before],[T(lg,'did'),P.cs.after],[T(lg,'result'),P.cs.result]],say:T(lg,'caseSay',{t:P.cs.title,b:P.cs.before,a:P.cs.after,r:P.cs.result})});
    const errs=[...P.err,...(X?X.err2:[])]; S.push({kind:'list',chapter:tx('Ошибки','Mistakes'),title:T(lg,'mistakes'),bullets:errs.slice(0,4),say:T(lg,'mistakes')+'. '+errs.slice(0,4).map(x=>x.replace(/\.?$/,'.')).join(' ')});
    if(X) S.push({kind:'quote',chapter:sum,title:tx('Почему это работает','Why it works'),body:splitSent(X.why[0])[0],say:X.why[0]});
    S.push({kind:'list',chapter:sum,title:T(lg,'sumH'),bullets:secs.slice(0,4).map(([h,p])=>`${h}: ${splitSent(p)[0]}`),say:secs.slice(0,4).map(([h,p])=>splitSent(p)[0]).join(' ')});
    S.push({kind:'cta',chapter:sum,title:T(lg,'endH'),bullets:T(lg,'endB'),say:T(lg,'endSay')});
    return this.cache[key]=this.narrate(L,S) },
  /* narrate: если для урока есть сценарий озвучки (NARR/NARR_EN) той же длины — подставить его в слайды */
  narrate(L,S){ const N=(lessonLang(L)==='en'&&typeof NARR_EN!=='undefined'?NARR_EN:typeof NARR!=='undefined'?NARR:{})[L.title];
    if(N&&N.length===S.length) S.forEach((s,i)=>{ s.narr=N[i]; s.say=Narr.plain(N[i]); s.parts=Narr.parts(N[i]) }); return S },
  card(s,i,n){ const num=`<span class="sl-n">${String(i+1).padStart(2,'0')} / ${String(n).padStart(2,'0')} · ${esc(s.chapter||'')}</span>`;
    const bul=s.bullets?`<ul class="sl-bul">${s.bullets.map((b,k)=>Array.isArray(b)?`<li data-b="${k}" class="on"><b>${esc(b[0])}</b><span>${esc(b[1])}</span></li>`:`<li data-b="${k}" class="on">${esc(b)}</li>`).join('')}</ul>`:'';
    if(s.kind==='title') return `<div class="sl-card sl-title">${num}<span class="sl-sub">${esc(s.body)}</span><h3 class="sl-h big">${esc(s.title)}</h3></div>`;
    if(s.kind==='hook') return `<div class="sl-card sl-hook">${num}<h3 class="sl-h">${esc(s.title)}</h3><p class="sl-body big">${esc(s.body)}</p></div>`;
    if(s.kind==='point') return `<div class="sl-card sl-point">${num}<h3 class="sl-h">${esc(s.title)}</h3><p class="sl-body big">${esc(s.body)}</p></div>`;
    if(s.kind==='viz') return `<div class="sl-card sl-viz">${num}<h3 class="sl-h">${esc(s.title)}</h3>${vizHtml(s.visual)}</div>`;
    if(s.kind==='quote') return `<div class="sl-card sl-quote">${num}<h3 class="sl-h">${esc(s.title)}</h3><blockquote class="viz-quote"><p>${esc(s.body)}</p></blockquote></div>`;
    if(s.kind==='case') return `<div class="sl-card sl-case">${num}<h3 class="sl-h">${esc(s.title)}</h3>${bul}</div>`;
    return `<div class="sl-card sl-${s.kind}">${num}<h3 class="sl-h">${esc(s.title)}</h3>${bul}</div>` } };
/* ---------- плеер слайдов: тихий режим по умолчанию, озвучка браузером — только по кнопке ---------- */
/* mountDeck: слайды урока + робот-ведущий + голосовая дорожка (если загружена) */
function mountDeck(host,L){ mountDeckCore(host,L); addRoboHost(host,L) }
/* addRoboHost: робот в углу слайдов «говорит», пока идёт воспроизведение */
function addRoboHost(host,L){ const deck=$('.deck',host); if(!deck) return; const lg=lessonLang(L); deck.insertAdjacentHTML('beforeend',RoboHost.html(lg));
  const play=host.querySelector('[data-d="play"]'); const mo=new MutationObserver(()=>RoboHost.set(host,/Пауза|Pause|❚❚/.test(play.textContent))); mo.observe(play,{childList:true,characterData:true,subtree:true}); Router.onLeave(()=>mo.disconnect());
  MediaStore.voice(L).then(v=>{ if(!v||!document.body.contains(host)||!(v.timings||[]).length) return; attachVoiceTrack(host,L,v) }) }
function mountDeckCore(host,L){ const S=Deck.build(L), lg=lessonLang(L); const w=Work.get(L.id); let i=Math.min(w.slide||0,S.length-1), si=0, playing=false, tok=0, timer=null, rate=Store.get().vRate||1, voiceOn=Store.get().vOn===true, cc=true; const seen=new Set(w.seen||[]);
  const sents=k=>splitSent(S[k].say); const chapters=[]; S.forEach((s,k)=>{ if(!chapters.length||chapters[chapters.length-1].t!==s.chapter) chapters.push({t:s.chapter,k}) });
  host.innerHTML=`<div class="deck" tabindex="0" aria-label="${tx('Видеоурок в формате слайдов','Slide video lesson')}"><div class="sl-bg" aria-hidden="true"><i></i><i></i><i></i></div><div class="dk-stage" data-d="stage"></div><div class="sl-cc" data-d="cc" aria-live="polite"></div>
    <button class="sl-big" data-d="big" aria-label="${tx('Смотреть','Play')}"><svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></button></div>
    <div class="mctrl"><button class="btn sm icon" data-d="prev" aria-label="${tx('Предыдущий слайд','Previous slide')}">‹</button><button class="btn sm primary" data-d="play" style="min-width:108px">${T(lg,'watch')}</button><button class="btn sm icon" data-d="next" aria-label="${tx('Следующий слайд','Next slide')}">›</button>
      <span class="xs muted mono" data-d="count"></span><div class="dk-prog" data-d="prog">${chapters.map((ch,j)=>{ const end=(chapters[j+1]?.k??S.length); return `<div class="dk-seg" style="flex:${end-ch.k}" title="${esc(ch.t)}">${S.slice(ch.k,end).map((_,m)=>`<button data-go-s="${ch.k+m}" aria-label="${tx('Слайд','Slide')} ${ch.k+m+1}"><i></i></button>`).join('')}</div>` }).join('')}</div>
      <select class="select sm" data-d="rate" aria-label="${tx('Скорость','Speed')}">${[.75,1,1.25,1.5,2].map(r=>`<option value="${r}" ${r==rate?'selected':''}>${r}×</option>`).join('')}</select>
      <button class="btn sm ghost" data-d="voice" aria-pressed="${voiceOn}" title="${tx('Озвучка голосом браузера','Browser voice narration')}">${voiceOn?'🔊':'🔇'} ${tx('Озвучка','Voice')}</button><button class="btn sm ghost" data-d="ccb" aria-pressed="true">CC</button><button class="btn sm ghost icon" data-d="fs" title="${tx('Во весь экран (F)','Fullscreen (F)')}">⤢</button></div>
    <div class="mtools"><button class="btn sm" data-d="note">✎ ${tx('Заметка к слайду','Note on this slide')} <span data-d="nlabel"></span></button><span class="xs muted">${tx('Тихий режим: слайды листаются сами в темпе чтения. Озвучка — по кнопке 🔇.','Silent mode: slides advance at reading pace. Voice is optional — 🔇 button.')}</span></div>
    <div class="media-side"><div class="ms-head"><b class="small">${tx('Главы','Chapters')}</b></div><div class="chips ms-chaps">${chapters.map(ch=>`<button class="chip" data-ch="${ch.k}">${esc(ch.t)}</button>`).join('')}</div>
      <div class="ms-head" style="margin-top:14px"><b class="small">${tx('Транскрипт','Transcript')}</b><input class="input sm" data-d="find" placeholder="${tx('Найти в транскрипте','Search transcript')}" aria-label="${tx('Поиск по транскрипту','Search transcript')}"></div>
      <div class="tr" data-d="tr">${S.map((s,k)=>`<div class="tr-slide" data-trs="${k}"><span class="tr-n">${String(k+1).padStart(2,'0')} · ${esc(s.title)}</span>${sents(k).map((t,j)=>`<button class="tr-line" data-sl="${k}" data-si="${j}">${esc(t)}</button>`).join('')}</div>`).join('')}</div></div>`;
  const q=s=>host.querySelector(`[data-d="${s}"]`); const stage=q('stage');
  const markTr=()=>{ $$('.tr-line',host).forEach(b=>b.classList.toggle('cur',+b.dataset.sl===i&&+b.dataset.si===si)); const c=$('.tr-line.cur',host)||$(`[data-trs="${i}"]`,host); const box=q('tr'); if(c&&box) box.scrollTo({top:c.offsetTop-box.offsetTop-60,behavior:REDUCED?'auto':'smooth'}) };
  const draw=(dir=1)=>{ const s=S[i]; seen.add(i); Keeper.save(L.id,{slide:i,seen:[...seen],sent:si}); if(seen.size/S.length>=.8) setPhase(L.id,'video');
    stage.innerHTML=Deck.card(s,i,S.length); stage.firstElementChild.style.setProperty('--dir',dir); q('count').textContent=`${i+1}/${S.length}`; q('nlabel').textContent=`· ${i+1}`;
    $$('[data-go-s]',host).forEach((b,k)=>{ b.className=k<i?'done':k===i?'cur':''; $('i',b).style.width=k<i?'100%':'0' }); $$('[data-ch]',host).forEach(b=>b.setAttribute('aria-pressed',String(S[+b.dataset.ch].chapter===S[i].chapter))); reveal(); if(typeof ui==='function') ui() };
  const reveal=()=>{ q('cc').textContent=cc&&playing?(sents(i)[si]||''):''; q('cc').hidden=!cc||!playing; const cur=$('[data-go-s].cur i',host); if(cur) cur.style.width=(playing?Math.round((si+1)/sents(i).length*100):0)+'%'; markTr() };
  const stop=()=>{ tok++; clearTimeout(timer); try{ speechSynthesis.cancel() }catch(e){} };
  const say=(text,done)=>{ const my=++tok; const fin=()=>{ if(my===tok) done() };
    if(voiceOn&&Voice.pick(lg)){ try{ const u=new SpeechSynthesisUtterance(text); u.voice=Voice.v; u.lang=Voice.v.lang; u.rate=rate; u.onend=fin; u.onerror=fin; speechSynthesis.speak(u); timer=setTimeout(fin,Math.max(4000,text.length*140/rate)); return }catch(e){} }
    timer=setTimeout(fin,Math.max(1800,text.length*62)/rate) };
  const step=()=>{ if(!playing) return; const n=sents(i); if(si>=n.length){ if(i<S.length-1){ i++; si=0; draw(1); timer=setTimeout(step,REDUCED?0:450) } else { playing=false; ui(); setPhase(L.id,'video') } return } reveal(); Keeper.save(L.id,{sent:si}); say(n[si],()=>{ si++; step() }) };
  function ui(){ q('play').textContent=playing?T(lg,'pause'):T(lg,'watch'); q('big').hidden=playing||seen.size>1||i>0 }
  const play=()=>{ if(playing){ playing=false; stop(); ui(); reveal(); return } if(i===S.length-1&&si>=sents(i).length){ i=0; si=0; draw() } playing=true; ui(); step(); MediaHint.show('tr',tx('Кликните по любой фразе транскрипта — откроется нужный слайд.','Click any transcript line to jump to its slide.'),q('tr')) };
  const goto=(k,sj=0)=>{ stop(); const dir=k>=i?1:-1; i=Math.max(0,Math.min(S.length-1,k)); si=sj; draw(dir); if(playing) step() };
  q('play').onclick=play; q('big').onclick=play; q('prev').onclick=()=>goto(i-1); q('next').onclick=()=>goto(i+1);
  $$('[data-go-s]',host).forEach(b=>b.onclick=()=>goto(+b.dataset.goS)); $$('[data-ch]',host).forEach(b=>b.onclick=()=>goto(+b.dataset.ch));
  $$('.tr-line',host).forEach(b=>b.onclick=()=>{ if(String(getSelection()).length>2) return; goto(+b.dataset.sl,+b.dataset.si) });
  q('rate').onchange=e=>{ rate=+e.target.value; Store.set({vRate:rate}); if(playing){ stop(); step() } };
  q('voice').onclick=()=>{ voiceOn=!voiceOn; Store.set({vOn:voiceOn}); q('voice').innerHTML=`${voiceOn?'🔊':'🔇'} ${tx('Озвучка','Voice')}`; q('voice').setAttribute('aria-pressed',voiceOn); if(voiceOn&&!Voice.pick(lg)) toast(T(lg,'noVoice')); if(playing){ stop(); step() } };
  q('ccb').onclick=()=>{ cc=!cc; q('ccb').setAttribute('aria-pressed',cc); reveal() };
  const fs=()=>{ const el=$('.deck',host); try{ document.fullscreenElement?document.exitFullscreen():el.requestFullscreen() }catch(e){ toast(tx('Полноэкранный режим недоступен','Fullscreen is unavailable')) } }; q('fs').onclick=fs;
  q('note').onclick=()=>noteDialog(L,'slides',i,`${tx('слайд','slide')} ${i+1}`,S[i].title);
  q('find').oninput=e=>{ const v=e.target.value.trim().toLowerCase(); $$('.tr-line',host).forEach(b=>{ const hit=v&&b.textContent.toLowerCase().includes(v); b.classList.toggle('hit',hit); b.hidden=!!v&&!hit }); $$('.tr-slide',host).forEach(d=>d.hidden=!!v&&!$$('.tr-line',d).some(b=>!b.hidden)) };
  bindSelBar(q('tr'),L,()=>({src:'slides',t:i,label:`${tx('слайд','slide')} ${i+1}`}));
  const ctl={ toggle:play, skip:d=>goto(i+(d>0?1:-1)), fs, mute:()=>q('voice').click() }; MediaCtl.set(ctl);
  document.addEventListener('visibilitychange',function vis(){ if(document.hidden&&playing){ playing=false; stop(); ui() } if(!document.body.contains(host)) document.removeEventListener('visibilitychange',vis) });
  Router.onLeave(()=>{ stop(); MediaCtl.clear(ctl) }); host.__stop=()=>{ playing=false; stop(); ui() };
  if(window.__l7seek!=null&&/^\d+$/.test(String(window.__l7seek))){ i=Math.min(+window.__l7seek,S.length-1); window.__l7seek=null } si=Math.min(w.sent&&i===(w.slide||0)?w.sent:0,sents(i).length-1); draw(); ui() }
