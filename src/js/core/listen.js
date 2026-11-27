/* =========================================================
   «Слушать курс» — весь курс подряд, как аудиокнига, по записанной озвучке (голос «М4»).
   Плеер — полоска внизу экрана: не останавливается при переходах по сайту, играет в фоне и с выключенным
   экраном; на телефоне управление есть и на экране блокировки (Media Session). Место (урок и секунда)
   запоминается на устройстве — в следующий раз курс продолжится с него.
   Только в версии для сайта: в одном файле (ai-academy.html) звука озвучки нет.
   ========================================================= */
const Listen=(()=>{
  const KEY='aia:listen'; let A=null, list=[], i=0, slug=null, bar=null, rate=1;
  const pos=()=>{ try{ return JSON.parse(localStorage.getItem(KEY)||'{}') }catch(e){ return {} } };
  const savePos=()=>{ if(!slug||!A) return; const p=pos(); p[slug]={id:list[i]&&list[i].id,t:Math.floor(A.currentTime||0),rate}; try{ localStorage.setItem(KEY,JSON.stringify(p)) }catch(e){ /* хранилище недоступно — место не запомнится */ } };
  const en=s=>courseLang(s)==='en';
  /* уроки курса, у которых есть запись на языке курса */
  function tracks(s){ const c=courseBy(s); if(!c) return []; const E=en(s), V=E?(typeof VOICE_EN_FILES!=='undefined'?VOICE_EN_FILES:{}):(typeof VOICE_FILES!=='undefined'?VOICE_FILES:{});
    return allLessons(c).filter(L=>V[L.id]).map(L=>({id:L.id,title:lTitle(L),src:mediaURL((E?'media/voice-en/':'media/voice/')+L.id+'.mp3')})) }
  const available=s=>!!window.__MEDIA&&tracks(s).length>0;
  function draw(){ if(!bar){ bar=document.createElement('div'); bar.id='listenBar'; bar.className='listen-bar'; bar.setAttribute('role','region'); bar.setAttribute('aria-label',$t('listen.title')); document.body.appendChild(bar);
      bar.addEventListener('click',e=>{ const b=e.target.closest('[data-l]'); if(!b) return; const k=b.dataset.l;
        if(k==='play') A.paused?A.play():A.pause(); if(k==='prev') go(i-1,0); if(k==='next') go(i+1,0); if(k==='back') A.currentTime=Math.max(0,A.currentTime-15); if(k==='fwd') A.currentTime=Math.min(A.duration||0,A.currentTime+15);
        if(k==='rate'){ const R=[1,1.15,1.3,1.5,0.85]; rate=R[(R.indexOf(rate)+1)%R.length]; A.playbackRate=rate; savePos() }
        if(k==='close') stop(); draw() }); }
    const t=list[i]; if(!t){ bar.hidden=true; return } bar.hidden=false;
    const c=courseBy(slug), d=A&&A.duration||0, cur=A&&A.currentTime||0;
    bar.innerHTML=`<div class="lb-prog"><i style="width:${d?Math.min(100,cur/d*100):0}%"></i></div>
      <div class="lb-row"><div class="lb-meta"><span class="xs muted">${esc(cTitle(c))} · ${i+1} / ${list.length}</span><a class="lb-title" href="#/lesson/${t.id}">${esc(t.title)}</a></div>
      <div class="lb-ctl"><button data-l="prev" aria-label="${$t('listen.prev')}">⏮</button><button data-l="back" aria-label="−15 s">↺15</button>
      <button data-l="play" class="lb-play" aria-label="${A&&!A.paused?$t('listen.pause'):$t('listen.play')}">${A&&!A.paused?'❚❚':'▶'}</button>
      <button data-l="fwd" aria-label="+15 s">15↻</button><button data-l="next" aria-label="${$t('listen.next')}">⏭</button>
      <button data-l="rate" class="lb-rate" aria-label="${$t('listen.speed')}">${rate}×</button><span class="xs muted lb-time">${fmtT(cur)} / ${fmtT(d)}</span>
      <button data-l="close" aria-label="${$t('listen.close')}">✕</button></div></div>` }
  function session(){ if(!('mediaSession' in navigator)) return; const t=list[i], c=courseBy(slug);
    try{ navigator.mediaSession.metadata=new MediaMetadata({title:t.title,artist:'AI Academy',album:cTitle(c),artwork:[{src:'icon-512.png',sizes:'512x512',type:'image/png'}]});
      const h={play:()=>A.play(),pause:()=>A.pause(),previoustrack:()=>go(i-1,0),nexttrack:()=>go(i+1,0),seekbackward:()=>{A.currentTime-=15},seekforward:()=>{A.currentTime+=15}};
      Object.entries(h).forEach(([k,f])=>{ try{ navigator.mediaSession.setActionHandler(k,f) }catch(e){ /* браузер не поддерживает это действие */ } }) }catch(e){ ErrorLog.add('listen-session',e) } }
  function go(k,t){ if(k<0||k>=list.length){ if(k>=list.length){ toast($t('listen.done')); savePos() } return } i=k; A.src=list[i].src; A.playbackRate=rate;
    const start=()=>{ if(t) A.currentTime=t; A.play().catch(()=>draw()) }; A.addEventListener('loadedmetadata',start,{once:true}); session(); draw(); savePos() }
  function start(s){ if(!available(s)) return toast($t('listen.na')); slug=s; list=tracks(s);
    if(!A){ A=new Audio(); A.preload='auto'; let last=0;
      A.addEventListener('timeupdate',()=>{ const n=Date.now(); if(n-last>1000){ last=n; draw(); if(Math.floor(A.currentTime)%10===0) savePos() } });
      A.addEventListener('ended',()=>go(i+1,0)); A.addEventListener('play',draw); A.addEventListener('pause',()=>{ draw(); savePos() });
      A.addEventListener('error',()=>{ ErrorLog.add('listen',new Error('audio '+(list[i]&&list[i].src))); toast($t('listen.err')) });
      addEventListener('pagehide',savePos) }
    const p=pos()[s]; rate=p&&p.rate||1; const k=p?Math.max(0,list.findIndex(x=>x.id===p.id)):0; go(k,p&&list[k]&&list[k].id===p.id?p.t:0) }
  function stop(){ if(A){ savePos(); A.pause() } if(bar) bar.hidden=true; slug=null }
  return { start, stop, available, tracks, get playing(){ return !!(A&&!A.paused) }, get course(){ return slug }, resumeOf:s=>pos()[s]||null };
})();
