/* ---------- плеер видеоурока: моушн-сцены (ui/motion-deck.js) + озвучка ----------
   Озвучка включена по умолчанию (её можно выключить кнопкой «Голос» — выбор запоминается). Голоса по порядку:
   голос курса «М4», записанный заранее (core/voice-track.js) → нейроголос сервера (если подключён) → голос браузера.
   Субтитр показывает фразу целиком и подсвечивает произносимое слово: по событиям голоса (onboundary),
   а если браузер их не присылает или голос выключен — по расчёту времени. Таймкод вверху — сколько осталось до конца. */
function mountDeck(host,L){ const S=Deck.build(L), lg=lessonLang(L), vk=VoiceTrack.key(L,lg); const w=Work.get(L.id); let i=Math.min(w.slide||0,S.length-1), si=0, playing=false, tok=0, timer=null, rate=Store.get().vRate||1, voiceOn=Store.get().vOn!==false, cc=true; const seen=new Set(w.seen||[]);
  const sents=k=>splitSent(S[k].say); const chapters=[]; S.forEach((s,k)=>{ if(!chapters.length||chapters[chapters.length-1].t!==s.chapter) chapters.push({t:s.chapter,k}) });
  host.innerHTML=`<div class="dk-wrap"><div class="deck mo" tabindex="0" aria-label="${$t('slideplaye.slide_video_lesson')}">${MotionDeck.chrome()}<div class="dk-stage" data-d="stage"></div><div class="sl-cc" data-d="cc" aria-live="polite"></div>
    <button class="sl-big" data-d="big" aria-label="${$t('slideplaye.play')}"><svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></button>
    <button class="dk-fs" data-d="fs2" aria-label="${$t('slideplaye.fullscreen_f')}" title="${$t('slideplaye.fullscreen_f')}"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button></div>
    <div class="mctrl"><button class="btn sm icon" data-d="prev" aria-label="${$t('slideplaye.previous_slide')}">‹</button><button class="btn sm primary" data-d="play" style="min-width:108px">${T(lg,'watch')}</button><button class="btn sm icon" data-d="next" aria-label="${$t('slideplaye.next_slide')}">›</button>
      <span class="xs muted mono" data-d="count"></span><div class="dk-prog" data-d="prog">${chapters.map((ch,j)=>{ const end=(chapters[j+1]?.k??S.length); return `<div class="dk-seg" style="flex:${end-ch.k}" title="${esc(ch.t)}">${S.slice(ch.k,end).map((_,m)=>`<button data-go-s="${ch.k+m}" aria-label="${$t('slideplaye.slide')} ${ch.k+m+1}"><i></i></button>`).join('')}</div>` }).join('')}</div>
      <select class="select sm" data-d="rate" aria-label="${$t('slideplaye.speed')}">${[.75,1,1.25,1.5,2].map(r=>`<option value="${r}" ${r==rate?'selected':''}>${r}×</option>`).join('')}</select>
      <button class="btn sm ghost" data-d="voice" aria-pressed="${voiceOn}" title="${$t('slideplaye.browser_voice_narratio')}">${voiceOn?'🔊':'🔇'} ${$t('slideplaye.voice')}</button><button class="btn sm ghost" data-d="ccb" aria-pressed="true">CC</button><button class="btn sm ghost icon" data-d="fs" title="${$t('slideplaye.fullscreen_f')}">⤢</button></div></div>
    <div class="mtools"><label class="xs muted mo-vlabel">${$t('motio.voice_label')} <select class="select sm" data-d="vsel" aria-label="${$t('motio.voice_label')}"></select></label><button class="btn sm" data-d="note">✎ ${$t('slideplaye.note_on_this')} <span data-d="nlabel"></span></button><span class="xs muted">${$t('slideplaye.silent_mode_slides')}</span></div>
    <div class="media-side"><div class="ms-head"><b class="small">${$t('slideplaye.chapters')}</b></div><div class="chips ms-chaps">${chapters.map(ch=>`<button class="chip" data-ch="${ch.k}">${esc(ch.t)}</button>`).join('')}</div>
      <div class="ms-head" style="margin-top:14px"><b class="small">${$t('slideplaye.transcript')}</b><input class="input sm" data-d="find" placeholder="${$t('slideplaye.search_transcript')}" aria-label="${$t('slideplaye.search_transcript_2')}"></div>
      <div class="tr" data-d="tr">${S.map((s,k)=>`<div class="tr-slide" data-trs="${k}"><span class="tr-n">${String(k+1).padStart(2,'0')} · ${esc(s.title)}</span>${sents(k).map((t,j)=>`<button class="tr-line" data-sl="${k}" data-si="${j}">${esc(String(t).replace(/(^|[^.])\.\.(?!\.)/g,'$1.').replace(/([!?…:])\./g,'$1'))}</button>`).join('')}</div>`).join('')}</div></div>`;
  const wrapEl=host.querySelector('.dk-wrap'); /* плеер может временно жить в <body> (полный экран на iPhone) — ищем и там */
  const q=s=>host.querySelector(`[data-d="${s}"]`)||wrapEl.querySelector(`[data-d="${s}"]`); const stage=q('stage'); const deckEl=$('.deck',wrapEl);
  /* расчёт длительности фраз — для таймкода «до конца» и подсветки слов без событий голоса */
  const est=t=>voiceOn?Math.max(900,t.length*66)/rate:Math.max(1800,t.length*62)/rate;
  /* у голоса курса длительность каждой фразы известна точно */
  const estAt=(k,j)=>{ const t=sents(k)[j]||''; const g=course()?VoiceTrack.seg(vk,k,j,t):null; return g?(g.end-g.start)*1000/rate+(j===sents(k).length-1?550:320)/rate:est(t) };
  let t0=0, raf=0, wordTimer=null, gotB=false;
  const left=()=>{ let ms=0; for(let k=i;k<S.length;k++){ const n=sents(k); for(let j=(k===i?si:0);j<n.length;j++) ms+=estAt(k,j); if(k>i&&!course()) ms+=450 } if(playing) ms-=Math.min(performance.now()-t0,estAt(i,si)); return Math.max(0,ms) };
  const tc=()=>{ const ms=left(), el=q('tc'); if(el) el.textContent=`${String(Math.floor(ms/60000)).padStart(2,'0')}:${String(Math.floor(ms/1000)%60).padStart(2,'0')}.${String(Math.floor(ms/10)%100).padStart(2,'0')}`; if(playing) raf=requestAnimationFrame(tc) };
  const markTr=()=>{ $$('.tr-line',host).forEach(b=>b.classList.toggle('cur',+b.dataset.sl===i&&+b.dataset.si===si)); const c=$('.tr-line.cur',host)||$(`[data-trs="${i}"]`,host); const box=q('tr'); if(c&&box) box.scrollTo({top:c.offsetTop-box.offsetTop-60,behavior:REDUCED?'auto':'smooth'}) };
  const draw=(dir=1)=>{ const s=S[i]; seen.add(i); Keeper.save(L.id,{slide:i,seen:[...seen],sent:si}); if(seen.size/S.length>=.8) setPhase(L.id,'video');
    stage.innerHTML=Deck.card(s,i,S.length); stage.firstElementChild.style.setProperty('--dir',dir); const g=MotionDeck.glow(i); deckEl.style.setProperty('--gx',g.x+'%'); deckEl.style.setProperty('--gy',g.y+'%'); q('count').textContent=`${i+1}/${S.length}`; q('nlabel').textContent=`· ${i+1}`;
    $$('[data-go-s]',wrapEl).forEach((b,k)=>{ b.className=k<i?'done':k===i?'cur':''; $('i',b).style.width=k<i?'100%':'0' }); $$('[data-ch]',host).forEach(b=>b.setAttribute('aria-pressed',String(S[+b.dataset.ch].chapter===S[i].chapter))); reveal(); if(typeof ui==='function') ui() };
  const reveal=()=>{ q('cc').innerHTML=cc&&playing?MotionDeck.caption(sents(i)[si]||''):''; if(!playing) tc(); q('cc').hidden=!cc||!playing; const cur=$('[data-go-s].cur i',wrapEl); if(cur) cur.style.width=(playing?Math.round((si+1)/sents(i).length*100):0)+'%'; markTr() };
  const stop=()=>{ tok++; clearTimeout(timer); if(au){ au.onended=au.onerror=null; au.pause() } if(cau) cau.pause(); cancelAnimationFrame(craf); clearInterval(wordTimer); cancelAnimationFrame(raf); try{ speechSynthesis.cancel() }catch(e){ /* необязательная возможность браузера — без неё всё работает */ } };
  /* нейроголос сервера (если включён на сайте и выбран) — один <audio> на плеер; следующая фраза загружается заранее */
  let au=null, cau=null, cseg=null, craf=0; const course=()=>voiceOn&&VoiceTrack.chosen(lg,vk); const neuro=()=>voiceOn&&!course()&&NeuroVoice.chosen(lg);
  VoiceTrack.ensure(vk).then(t=>{ if(t&&document.body.contains(host)){ fillVoices(); if(!playing) tc() } });
  const nextText=()=>sents(i)[si+1]||(S[i+1]?sents(i+1)[0]:'');
  const say=(text,done)=>{ const my=++tok; const fin=()=>{ if(my===tok){ clearInterval(wordTimer); MotionDeck.mark(q('cc'),text.length); done() } };
    /* подсветка слов: по событиям голоса браузера, по времени записи нейроголоса или по расчёту времени */
    t0=performance.now(); gotB=false; cseg=null; clearInterval(wordTimer); let dur=est(text); wordTimer=setInterval(()=>{ if(my!==tok){ clearInterval(wordTimer); return }
      if(cseg&&cau&&!cau.paused) MotionDeck.mark(q('cc'),Math.floor((cau.currentTime-cseg.start)/(cseg.end-cseg.start)*text.length));
      else if(au&&!au.paused&&au.duration>0) MotionDeck.mark(q('cc'),Math.floor(au.currentTime/au.duration*text.length)); else if(!gotB) MotionDeck.mark(q('cc'),Math.floor((performance.now()-t0)/dur*text.length)) },90);
    cancelAnimationFrame(raf); raf=requestAnimationFrame(tc);
    const browser=()=>{ if(my!==tok) return; t0=performance.now();
      if(voiceOn&&Voice.pick(lg)){ try{ const u=new SpeechSynthesisUtterance(text); u.voice=Voice.v; u.lang=Voice.v.lang; u.rate=rate; u.onend=fin; u.onerror=fin; u.onboundary=e=>{ if(my!==tok||e.charIndex==null) return; gotB=true; MotionDeck.mark(q('cc'),e.charIndex) }; speechSynthesis.speak(u); timer=setTimeout(fin,Math.max(4000,text.length*140/rate)); return }catch(e){ /* необязательная возможность браузера — без неё всё работает */ } }
      timer=setTimeout(fin,Math.max(1800,text.length*62)/rate) };
    /* голос курса: играем кусок общего файла урока; между фразами звук не останавливаем — паузы уже в записи */
    const g=course()?VoiceTrack.seg(vk,i,si,text):null;
    if(g){ cseg=g; cau=VoiceTrack.audio(vk); cau.playbackRate=rate; cau.onerror=()=>{ VoiceTrack.fail(cau.error&&cau.error.message); if(my===tok){ cseg=null; browser() } };
      if(cau.paused||Math.abs(cau.currentTime-g.start)>0.45) cau.currentTime=g.start;
      const tick=()=>{ if(my!==tok) return; if(cau.currentTime>=g.end-0.03||cau.ended){ fin(); return } craf=requestAnimationFrame(tick) };
      cau.play().then(()=>{ if(my===tok){ cancelAnimationFrame(craf); craf=requestAnimationFrame(tick) } }).catch(e=>{ if(my!==tok) return; if(e&&e.name==='NotAllowedError'){ playing=false; ui(); return } VoiceTrack.fail(e); cseg=null; browser() });
      timer=setTimeout(fin,(g.end-g.start)*1000/rate+5000); return }
    if(neuro()){ NeuroVoice.get(text,lg).then(url=>{ if(my!==tok) return; au=au||new Audio(); au.src=url; au.playbackRate=rate; au.onended=fin; au.onerror=browser;
        au.onloadedmetadata=()=>{ if(au.duration>0) dur=au.duration*1000/rate }; t0=performance.now(); au.play().then(()=>{ const nx=nextText(); if(nx) NeuroVoice.get(nx,lg).catch(()=>{}) }).catch(browser);
        timer=setTimeout(fin,Math.max(8000,text.length*200/rate)) })
      .catch(e=>{ NeuroVoice.failed(e); browser() }); return }
    browser() };
  const step=()=>{ if(!playing) return; const n=sents(i); if(si>=n.length){ if(i<S.length-1){ i++; si=0; draw(1); timer=setTimeout(step,REDUCED?0:450) } else { playing=false; ui(); setPhase(L.id,'video') } return } reveal(); Keeper.save(L.id,{sent:si}); say(n[si],()=>{ si++; step() }) };
  function ui(){ deckEl.classList.toggle('playing',playing); q('play').textContent=playing?T(lg,'pause'):T(lg,'watch'); q('big').hidden=playing||seen.size>1||i>0 }
  const play=()=>{ if(playing){ playing=false; stop(); ui(); reveal(); return } if(i===S.length-1&&si>=sents(i).length){ i=0; si=0; draw() } playing=true; ui(); step(); MediaHint.show('tr',$t('slideplaye.click_any_transcript'),q('tr')) };
  const goto=(k,sj=0)=>{ stop(); const dir=k>=i?1:-1; i=Math.max(0,Math.min(S.length-1,k)); si=sj; draw(dir); if(playing) step() };
  /* при запуске видео целиком в кадре: не уходит под закреплённую шапку и панель этапов */
  const inView=()=>{ if(wrapEl.classList.contains('is-fs')) return; const d=$('.deck',wrapEl).getBoundingClientRect(); let top=0; $$('#nav,.phases').forEach(e=>{ const r=e.getBoundingClientRect(); if(r.height&&getComputedStyle(e).position.match(/fixed|sticky/)&&r.top<innerHeight*.35&&r.bottom>top) top=r.bottom });
    if(d.top<top+8||d.bottom>innerHeight-70) scrollBy({top:d.top-top-12,behavior:REDUCED?'auto':'smooth'}) };
  const playV=()=>{ const was=playing; play(); if(!was) inView() };
  q('play').onclick=playV; q('big').onclick=playV; q('prev').onclick=()=>goto(i-1); q('next').onclick=()=>goto(i+1);
  $$('[data-go-s]',wrapEl).forEach(b=>b.onclick=()=>goto(+b.dataset.goS)); $$('[data-ch]',host).forEach(b=>b.onclick=()=>goto(+b.dataset.ch));
  $$('.tr-line',host).forEach(b=>b.onclick=()=>{ if(String(getSelection()).length>2) return; goto(+b.dataset.sl,+b.dataset.si) });
  q('rate').onchange=e=>{ rate=+e.target.value; Store.set({vRate:rate}); if(playing){ stop(); step() } };
  q('voice').onclick=()=>{ voiceOn=!voiceOn; Store.set({vOn:voiceOn}); q('voice').innerHTML=`${voiceOn?'🔊':'🔇'} ${$t('slideplaye.voice')}`; q('voice').setAttribute('aria-pressed',voiceOn); if(voiceOn&&!Voice.pick(lg)) toast(T(lg,'noVoice')); if(playing){ stop(); step() } };
  /* выбор голоса: список голосов браузера для языка урока, лучшие — сверху */
  const fillVoices=()=>{ const sel=q('vsel'); if(!sel) return; const vs=Voice.list(lg), nv=NeuroVoice.avail(), cv=VoiceTrack.ready(vk)&&VoiceTrack.has(vk); sel.closest('label').hidden=!vs.length&&!nv&&!cv; Voice.pick(lg); const cc0=cv&&VoiceTrack.chosen(lg,vk), nc=!cc0&&NeuroVoice.chosen(lg);
    sel.innerHTML=(cv?`<option value="__course" ${cc0?'selected':''}>✦ ${$t('motio.course_voice')}</option>`:'')+(nv?`<option value="__neuro" ${nc?'selected':''}>✦ ${$t('motio.neuro_voice')}</option>`:'')+vs.map(v=>`<option value="${esc(v.name)}" ${!nc&&!cc0&&Voice.v&&v.name===Voice.v.name?'selected':''}>${esc(v.name.replace(/^Microsoft\s+|\s+-\s+.*$/g,''))}</option>`).join('') };
  fillVoices(); try{ speechSynthesis.addEventListener('voiceschanged',fillVoices); Router.onLeave(()=>speechSynthesis.removeEventListener('voiceschanged',fillVoices)) }catch(e){ /* в браузере нет синтеза речи — список голосов скрыт */ }
  q('vsel').onchange=e=>{ Store.set(st=>({vVoice:{...(st.vVoice||{}),[lg]:e.target.value}})); Voice.pick(lg); if(!voiceOn){ voiceOn=true; Store.set({vOn:true}); q('voice').innerHTML=`🔊 ${$t('slideplaye.voice')}`; q('voice').setAttribute('aria-pressed',true) } if(playing){ stop(); step() } };
  q('ccb').onclick=()=>{ cc=!cc; q('ccb').setAttribute('aria-pressed',cc); reveal() };
  /* полный экран: видео + панель управления; на телефоне — ещё и поворот в альбомную ориентацию.
     Где браузер не умеет полноэкранный режим для страницы (iPhone) — растягиваем плеер на всё окно. */
  const wrap=wrapEl; const isFs=()=>document.fullscreenElement===wrap||wrap.classList.contains('dk-max');
  /* «растянуть на всё окно»: плеер переносится в <body>, иначе анимации страницы (transform у предков) мешают position:fixed */
  let ph=null; const maxOn=()=>{ if(wrap.classList.contains('dk-max')) return; ph=document.createComment('deck'); wrap.before(ph); document.body.appendChild(wrap); wrap.classList.add('dk-max') };
  const maxOff=()=>{ if(!wrap.classList.contains('dk-max')) return; wrap.classList.remove('dk-max'); if(ph&&ph.isConnected){ ph.replaceWith(wrap) } else wrap.remove(); ph=null };
  const fsSync=()=>{ const on=isFs(); wrap.classList.toggle('is-fs',on); document.documentElement.classList.toggle('dk-lock',wrap.classList.contains('dk-max')); $$('[data-d=fs],[data-d=fs2]',wrapEl).forEach(b=>b.setAttribute('aria-pressed',on)) };
  const fs=()=>{ if(isFs()){ if(document.fullscreenElement) document.exitFullscreen().catch(()=>{}); maxOff(); fsSync(); return }
    const req=wrap.requestFullscreen||wrap.webkitRequestFullscreen;
    if(req){ Promise.resolve(req.call(wrap,{navigationUI:'hide'})).then(()=>{ fsSync(); if(IS_M&&screen.orientation&&screen.orientation.lock) screen.orientation.lock('landscape').catch(()=>{}) }).catch(()=>{ maxOn(); fsSync() }) }
    else { maxOn(); fsSync() } };
  q('fs').onclick=fs; q('fs2').onclick=e=>{ e.stopPropagation(); fs() };
  document.addEventListener('fullscreenchange',fsSync); $('.deck',wrapEl).addEventListener('dblclick',e=>{ if(!e.target.closest('button')) fs() });
  wrap.addEventListener('keydown',e=>{ if(e.key==='Escape'&&wrap.classList.contains('dk-max')){ maxOff(); fsSync() } else if((e.key==='f'||e.key==='а')&&!e.target.closest('input,textarea,select')) fs() });
  q('note').onclick=()=>noteDialog(L,'slides',i,`${$t('slideplaye.slide_2')} ${i+1}`,S[i].title);
  q('find').oninput=e=>{ const v=e.target.value.trim().toLowerCase(); $$('.tr-line',host).forEach(b=>{ const hit=v&&b.textContent.toLowerCase().includes(v); b.classList.toggle('hit',hit); b.hidden=!!v&&!hit }); $$('.tr-slide',host).forEach(d=>d.hidden=!!v&&!$$('.tr-line',d).some(b=>!b.hidden)) };
  bindSelBar(q('tr'),L,()=>({src:'slides',t:i,label:`${$t('slideplaye.slide_2')} ${i+1}`}));
  const ctl={ toggle:play, skip:d=>goto(i+(d>0?1:-1)), fs, mute:()=>q('voice').click() }; MediaCtl.set(ctl);
  document.addEventListener('visibilitychange',function vis(){ if(document.hidden&&playing){ playing=false; stop(); ui() } if(!document.body.contains(host)) document.removeEventListener('visibilitychange',vis) });
  Router.onLeave(()=>{ stop(); MediaCtl.clear(ctl); document.removeEventListener('fullscreenchange',fsSync); document.documentElement.classList.remove('dk-lock'); maxOff(); if(document.fullscreenElement===wrap) document.exitFullscreen().catch(()=>{}) }); host.__stop=()=>{ playing=false; stop(); ui() };
  if(window.__l7seek!=null&&/^\d+$/.test(String(window.__l7seek))){ i=Math.min(+window.__l7seek,S.length-1); window.__l7seek=null } si=Math.min(w.sent&&i===(w.slide||0)?w.sent:0,sents(i).length-1); draw(); ui() }

