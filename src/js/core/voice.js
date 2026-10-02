/* ---------- озвучка урока: запись (из пайплайна) или голос браузера по кнопке ---------- */
MediaStore.voice=async function(L){ const sh=await this.loadShared(L.id); if(sh?.voice?.id) return {url:'/_blob/'+sh.voice.id,name:sh.voice.name,timings:sh.voice.timings||[],kind:'cloud'}; const lo=await this.getLocal(L.id,'voice'); return lo?{url:this.url(this.lkey(L.id,'voice'),lo.blob),name:lo.name,timings:lo.timings||[],kind:'local'}:null };
/* расширяем плеер слайдов: робот-ведущий + человеческий голос из записи, если он есть */
const _mountDeck8=mountDeck;
mountDeck=function(host,L){ _mountDeck8(host,L); const deck=$('.deck',host); if(!deck) return; const lg=lessonLang(L); deck.insertAdjacentHTML('beforeend',RoboHost.html(lg));
  const play=host.querySelector('[data-d="play"]'); const mo=new MutationObserver(()=>RoboHost.set(host,/Пауза|Pause|❚❚/.test(play.textContent))); mo.observe(play,{childList:true,characterData:true,subtree:true}); Router.onLeave(()=>mo.disconnect());
  MediaStore.voice(L).then(v=>{ if(!v||!document.body.contains(host)||!(v.timings||[]).length) return; attachVoiceTrack(host,L,v) }) };
function attachVoiceTrack(host,L,v){ const S=Deck.build(L), tm=v.timings; const au=new Audio(v.url); au.preload='metadata'; let on=true; const q=s=>host.querySelector(`[data-d="${s}"]`);
  const tools=host.querySelector('.mtools'); tools.insertAdjacentHTML('afterbegin',`<span class="badge ok" title="Озвучка урока записана голосом платформы">🎙 ${tx('Голос урока','Lesson voice')}</span>`);
  const slideAt=t=>{ let k=0; tm.forEach((x,i)=>{ if(x.start<=t+.05) k=i }); return k };
  const ctl=q('play'), vbtn=q('voice'); vbtn.innerHTML=`🎙 ${tx('Запись','Recording')}`; vbtn.setAttribute('aria-pressed','true');
  const goSlide=k=>{ const b=host.querySelector(`[data-go-s="${k}"]`); if(b&&!b.classList.contains('cur')){ b.dispatchEvent(new MouseEvent('click',{bubbles:true})); if(!au.paused){ ctl.textContent=T(lessonLang(L),'pause'); RoboHost.set(host,true) } } };
  /* перехватываем управление: при включённой записи слайды следуют за звуком */
  ctl.addEventListener('click',e=>{ if(!on) return; e.stopImmediatePropagation(); if(au.paused){ const cur=+(host.querySelector('[data-go-s].cur')?.dataset.goS||0); if(Math.abs(slideAt(au.currentTime)-cur)>0) au.currentTime=tm[cur]?.start||0; au.playbackRate=+q('rate').value||1; au.play().catch(()=>{}); ctl.textContent=T(lessonLang(L),'pause'); RoboHost.set(host,true); q('big').hidden=true } else { au.pause() } },true);
  q('big').addEventListener('click',e=>{ if(!on) return; e.stopImmediatePropagation(); ctl.click() },true);
  au.addEventListener('pause',()=>{ ctl.textContent=T(lessonLang(L),'watch'); RoboHost.set(host,false); Keeper.save(L.id,{voiceT:au.currentTime}) });
  au.addEventListener('timeupdate',()=>{ const k=slideAt(au.currentTime); goSlide(k); const cc=q('cc'); const s=tm[k]; if(cc&&s){ const sn=splitSent(S[k].say); const f=(au.currentTime-s.start)/Math.max(.1,s.end-s.start); const j=Math.min(sn.length-1,Math.floor(f*sn.length)); cc.hidden=false; cc.textContent=sn[j]||''; $$('.tr-line',host).forEach(b=>b.classList.toggle('cur',+b.dataset.sl===k&&+b.dataset.si===j)) } if(au.currentTime/(au.duration||1)>.8) setPhase(L.id,'video') });
  au.addEventListener('ended',()=>{ RoboHost.set(host,false); setPhase(L.id,'video') });
  host.addEventListener('click',e=>{ const b=e.target.closest('[data-go-s],.tr-line,[data-ch]'); if(!b||!on||!e.isTrusted) return; setTimeout(()=>{ const cur=+(host.querySelector('[data-go-s].cur')?.dataset.goS||0); au.currentTime=(tm[cur]?.start||0) },0) });
  q('rate').addEventListener('change',()=>au.playbackRate=+q('rate').value||1);
  vbtn.addEventListener('click',e=>{ e.stopImmediatePropagation(); on=!on; if(!on){ au.pause() } vbtn.innerHTML=on?`🎙 ${tx('Запись','Recording')}`:`🔇 ${tx('Тихий режим','Silent')}`; vbtn.setAttribute('aria-pressed',on) },true);
  const w=Work.get(L.id); if(w.voiceT>3) au.currentTime=w.voiceT;
  document.addEventListener('visibilitychange',function vis(){ if(document.hidden) au.pause(); if(!document.body.contains(host)) document.removeEventListener('visibilitychange',vis) });
  Router.onLeave(()=>{ if(au.currentTime>0) Keeper.save(L.id,{voiceT:au.currentTime}); au.pause(); au.src='' }); const st=host.__stop; host.__stop=()=>{ au.pause(); st&&st() } }

/* постер видео — тот же робот и фирменный фон */
function posterSvg(L){ const [a,b]=pal(L.id); const words=lTitle(L).split(' '), lines=['']; words.forEach(w=>{ if((lines[lines.length-1]+' '+w).trim().length>24&&lines.length<3) lines.push(w); else lines[lines.length-1]=(lines[lines.length-1]+' '+w).trim() });
  const t=lines.map((x,i)=>`<tspan x="80" dy="${i?58:0}">${esc(x)}</tspan>`).join(''); const robot=ROBOT_SVG(420).replace('<svg ','<svg x="820" y="170" ');
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720"><defs><radialGradient id="g" cx="75%" cy="30%" r="80%"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="#1a1d3a"/><stop offset="1" stop-color="#0a0d1f"/></radialGradient></defs><rect width="1280" height="720" fill="url(#g)"/><circle cx="1030" cy="380" r="250" fill="${b}" opacity=".22"/>${robot}<text x="80" y="${320-(lines.length-1)*29}" font-family="Inter,Arial" font-size="50" font-weight="600" fill="#fff">${t}</text><text x="80" y="${390+(lines.length-1)*29}" font-family="Inter,Arial" font-size="24" fill="#fff" fill-opacity=".7">AI Academy · ${esc(mediaCfg().avatar.name)}</text></svg>`) };

