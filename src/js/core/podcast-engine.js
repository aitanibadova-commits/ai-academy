/* ---------- PodcastEngine: «Скептик» и «Практик», тихий режим по умолчанию ---------- */
function podLines(L){ const X=proX(L); if(X) return X.pod.map(([s,t])=>[s?1:0,t]); const P=podcastScript(L).map(([v,t])=>[v?1:0,t]); if(P.length>6) return P;
  const t=lTitle(L), paras=lessonBlocks(L).filter(b=>b.type==='text').flatMap(b=>b.paras), sn=paras.flatMap(p=>splitSent(p)); const pr=lessonBlocks(L).find(b=>b.type==='prompt');
  return [[0,$t('podcaengin.today_0_honestly',[t])],[1,sn[0]||t],[0,$t('podcaengin.sure_but_that')],[1,sn.slice(1,3).join(' ')||sn[0]||''],[0,$t('podcaengin.fine_and_if')],[1,$t('podcaengin.the_model_answers')],[0,$t('podcaengin.i_disagree_sometimes')],[1,$t('podcaengin.it_happens_for')],[0,$t('podcaengin.okay_what_should')],[1,pr?$t('podcaengin.take_the_0',[pr.title]):$t('podcaengin.take_one_work')]].filter(x=>x[1]) }
function podTimeline(lines){ let t=0; return lines.map(([,x])=>{ const s=t; t+=Math.max(2.2,x.length/14.5)+.6; return s }).concat([t]) }
function podMarkdown(L){ const lines=podLines(L), tl=podTimeline(lines), en=lessonLang(L)==='en'; const N=en?['Alex (skeptic)','Sam (practitioner)']:[$t('podcaengin.lena_skeptik'),$t('podcaengin.artem_praktik')];
  return `# ${en?'Podcast':$t('podcaengin.podkast')}: ${lTitle(L)}\n\n_${en?'Two voices: a skeptic and a practitioner. Timestamps are for the reading version.':$t('podcaengin.dva_golosa_skeptik')}_\n\n`+lines.map(([s,t],k)=>`**[${fmtT(tl[k])}] ${N[s]}:** ${t}`).join('\n\n')+'\n' }
function mountPodcast7(host,L){ const lg=lessonLang(L), en=lg==='en'; const lines=podLines(L); let tl=podTimeline(lines), total=tl[lines.length];
  const N=en?['Alex','Sam']:[$t('podcaengin.lena'),$t('podcaengin.artem')], R=en?['skeptic','practitioner']:[$t('podcaengin.skeptik'),$t('podcaengin.praktik')]; const w=Work.get(L.id);
  let pt=Math.min(w.podT||0,total-1), playing=false, voiceOn=false, rate=Store.get().pRate||1, timer=null, tok=0, audio=null, lastSave=0, lastK=-1;
  host.innerHTML=`<div class="pod2"><div class="pod2-head"><div class="pod-av s0" aria-hidden="true">${N[0][0]}</div><div class="pod-av s1" aria-hidden="true">${N[1][0]}</div><div style="flex:1;min-width:200px"><b>${$t('podcaengin.podcast')} · ${esc(lTitle(L))}</b><div class="xs muted">${N[0]} — ${R[0]}, ${$t('podcaengin.pushes_back_and')}; ${N[1]} — ${R[1]}, ${$t('podcaengin.explains_through_real')} · <span data-p="dur"></span></div></div></div>
    <div class="pod2-resume glass" data-p="resume" hidden></div>
    <div class="pod2-ctrl"><button class="btn sm icon" data-p="b15" aria-label="−15 ${$t('videoplaye.s')}">↺15</button><button class="btn sm primary" data-p="play" style="min-width:112px">▶ ${$t('podcaengin.listen')}</button><button class="btn sm icon" data-p="f15" aria-label="+15 ${$t('videoplaye.s')}">15↻</button><span class="mono xs" data-p="time"></span>
      <div class="pod2-tl" data-p="tl" role="slider" tabindex="0" aria-label="${$t('podcaengin.seek_podcast')}"><i data-p="fill"></i></div>
      <select class="select sm" data-p="rate" aria-label="${$t('slideplaye.speed')}">${[.75,1,1.25,1.5,2].map(r=>`<option value="${r}" ${r==rate?'selected':''}>${r}×</option>`).join('')}</select>
      <button class="btn sm ghost" data-p="voice" aria-pressed="false">🔇 ${$t('podcaengin.browser_voices')}</button></div>
    <div class="pod2-voices" data-p="voices" hidden></div>
    <div class="pod-tr pod2-tr" data-p="tr">${lines.map(([s,t],k)=>`<button class="pod-line s${s}" data-k="${k}"><time>${fmtT(tl[k])}</time><b>${N[s]}</b><span>${esc(t)}</span></button>`).join('')}</div>
    <div class="pod2-foot"><button class="btn sm ghost" data-p="md">⤓ ${$t('podcaengin.transcript_md')}</button><span data-p="afile"></span><label class="btn sm ghost" style="cursor:pointer">⤒ ${$t('podcaengin.upload_recording_mp3')}<input type="file" hidden accept="audio/*" data-p="up"></label><button class="btn sm ghost" data-p="note">✎ ${$t('podcaengin.note_on_this')}</button></div>
    <p class="xs muted" data-p="mode" style="padding:0 16px 14px"></p></div>`;
  const q=s=>host.querySelector(`[data-p="${s}"]`);
  const idxAt=t=>{ let k=0; for(let j=0;j<lines.length;j++) if(tl[j]<=t+.01) k=j; return k };
  const mark=(scroll=true)=>{ const k=idxAt(pt); q('time').textContent=`${fmtT(pt)} / ${fmtT(total)}`; q('fill').style.width=(pt/total*100)+'%'; if(k!==lastK){ $$('.pod-line',host).forEach((b,j)=>b.classList.toggle('cur',j===k)); lastK=k; const c=$('.pod-line.cur',host), box=q('tr'); if(c&&scroll&&playing) box.scrollTo({top:c.offsetTop-box.offsetTop-50,behavior:REDUCED?'auto':'smooth'}) }
    if(Date.now()-lastSave>4000){ lastSave=Date.now(); Keeper.save(L.id,{podT:pt,pod:k}) } if(pt/total>.85) setPhase(L.id,'podcast') };
  const modeNote=()=>{ q('mode').textContent=audio?$t('podcaengin.playing_the_uploaded'):voiceOn?$t('podcaengin.browser_voices_each'):$t('podcaengin.silent_mode_lines') };
  const stopAll=()=>{ tok++; clearInterval(timer); timer=null; try{ speechSynthesis.cancel() }catch(e){ /* необязательная возможность браузера — без неё всё работает */ } if(audio) audio.pause() };
  const voices=()=>{ const vs=('speechSynthesis' in window)?speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith(lg)):[]; const pick=Store.get().podVoices||{}; const a=vs.find(v=>v.name===pick[0])||vs[0]||null; const b=vs.find(v=>v.name===pick[1])||vs.find(v=>v!==a&&v.name.split(' ')[0]!==a?.name.split(' ')[0])||vs.find(v=>v!==a)||a; return [a,b,vs] };
  const speakFrom=()=>{ const my=++tok; const k=idxAt(pt); const [s,t]=lines[k]; const [a,b]=voices(); const vv=s?b:a; if(!vv){ voiceOn=false; q('voice').setAttribute('aria-pressed','false'); q('voice').innerHTML=`🔇 ${$t('podcaengin.browser_voices')}`; toast(T(lg,'noVoice')); runSilent(); return }
    try{ const u=new SpeechSynthesisUtterance(t); u.voice=vv; u.lang=vv.lang; u.rate=rate*(s?.97:1.03); u.pitch=s?.9:1.12; const st=Date.now(); const tick=setInterval(()=>{ if(my!==tok){ clearInterval(tick); return } pt=Math.min(tl[k+1]-.05,tl[k]+(Date.now()-st)/1000*rate); mark() },250);
      u.onend=u.onerror=()=>{ clearInterval(tick); if(my!==tok) return; pt=tl[k+1]; if(k+1>=lines.length){ end(); return } mark(); speakFrom() }; speechSynthesis.speak(u) }catch(e){ runSilent() } };
  const runSilent=()=>{ clearInterval(timer); timer=setInterval(()=>{ pt+=.25*rate; if(pt>=total){ end(); return } mark() },250) };
  const end=()=>{ stopAll(); playing=false; pt=total-.01; mark(); ui(); setPhase(L.id,'podcast'); Signals.log('podcast') };
  const start=()=>{ if(audio){ audio.currentTime=pt*(audio.duration||total)/total; audio.playbackRate=rate; audio.play().catch(()=>{}); return } voiceOn?speakFrom():runSilent() };
  const ui=()=>{ q('play').innerHTML=playing?`❚❚ ${$t('lessorhyth.pause')}`:`▶ ${pt>1&&pt<total-1?$t('podcaengin.resume'):$t('podcaengin.listen')}` };
  const toggle=()=>{ if(playing){ playing=false; stopAll(); ui(); Keeper.save(L.id,{podT:pt,pod:idxAt(pt)}); return } if(pt>=total-.1) pt=0; playing=true; q('resume').hidden=true; ui(); start() };
  const seek=t=>{ const was=playing; stopAll(); pt=Math.max(0,Math.min(total-.01,t)); mark(); if(was){ playing=true; start() } };
  q('play').onclick=toggle; q('b15').onclick=()=>{ seek(pt-15); Signals.log('audio_skip',{d:-15}) }; q('f15').onclick=()=>{ seek(pt+15); Signals.log('audio_skip',{d:15}) };
  q('tl').addEventListener('click',e=>{ const r=q('tl').getBoundingClientRect(); seek((e.clientX-r.left)/r.width*total); Signals.log('audio_skip',{seek:1}) });
  q('tl').addEventListener('keydown',e=>{ if(e.key==='ArrowRight'){ e.preventDefault(); e.stopPropagation(); seek(pt+5) } if(e.key==='ArrowLeft'){ e.preventDefault(); e.stopPropagation(); seek(pt-5) } });
  $$('.pod-line',host).forEach(b=>b.onclick=()=>{ if(String(getSelection()).length>2) return; seek(tl[+b.dataset.k]); if(!playing) toggle() });
  q('rate').onchange=e=>{ rate=+e.target.value; Store.set({pRate:rate}); if(audio) audio.playbackRate=rate; if(playing&&voiceOn&&!audio){ stopAll(); start() } };
  const drawVoices=()=>{ const [a,b,vs]=voices(); const box=q('voices'); box.hidden=!voiceOn||!!audio; if(box.hidden) return; box.innerHTML=vs.length?[0,1].map(s=>`<label class="xs muted">${N[s]} (${R[s]}) <select class="select sm" data-vs="${s}">${vs.map(v=>`<option ${v===(s?b:a)?'selected':''}>${esc(v.name)}</option>`).join('')}</select></label>`).join(''):`<span class="xs muted">${T(lg,'noVoice')}</span>`;
    $$('[data-vs]',box).forEach(sel=>sel.onchange=()=>{ const p={...(Store.get().podVoices||{})}; p[+sel.dataset.vs]=sel.value; Store.set({podVoices:p}); if(playing){ stopAll(); start() } }) };
  q('voice').onclick=()=>{ voiceOn=!voiceOn; q('voice').setAttribute('aria-pressed',voiceOn); q('voice').innerHTML=`${voiceOn?'🔊':'🔇'} ${$t('podcaengin.browser_voices')}`; drawVoices(); modeNote(); if(playing){ stopAll(); start() } };
  if('speechSynthesis' in window) speechSynthesis.addEventListener?.('voiceschanged',drawVoices);
  q('md').onclick=()=>saveFile(`podcast-${fileSlug(lTitle(L))}.md`,podMarkdown(L));
  q('note').onclick=()=>{ const k=idxAt(pt); noteDialog(L,'podcast',Math.round(pt),fmtT(pt),lines[k][1]) };
  q('up').onchange=async e=>{ const f=e.target.files[0]; if(!f) return; if(!/^audio\//.test(f.type)){ toast($t('podcaengin.please_choose_an')); return } q('afile').innerHTML='<span class="skeleton" style="display:inline-block;width:120px;height:24px"></span>'; const r=await MediaStore.upload(L,'audio',f); toast(r.where==='session'?$t('podcaengin.recording_attached_unt'):$t('podcaengin.recording_saved_on')); stopAll(); playing=false; attachAudio() };
  const attachAudio=async()=>{ const a=await MediaStore.audio(L); if(!document.body.contains(host)) return; if(!a){ q('afile').innerHTML=''; modeNote(); ui(); return }
    audio=new Audio(a.url); audio.preload='metadata'; audio.addEventListener('loadedmetadata',()=>{ const k=(audio.duration||total)/total; tl=tl.map(x=>x*k); total=tl[lines.length]; pt=Math.min(pt*k,total-.01); $$('.pod-line time',host).forEach((t,j)=>t.textContent=fmtT(tl[j])); q('dur').textContent=fmtT(total); mark(false) });
    audio.addEventListener('timeupdate',()=>{ pt=audio.currentTime; mark() }); audio.addEventListener('ended',end); audio.addEventListener('pause',()=>{ if(playing&&!audio.ended&&document.hidden){ playing=false; ui() } });
    q('afile').innerHTML=`<button class="btn sm ghost" data-p="mp3">⤓ ${esc(a.name||'audio')}</button>`; q('mp3').onclick=()=>{ if(a.blob) saveFile(a.name||'podcast.mp3',a.blob); else window.open(a.url,'_blank') }; q('voice').hidden=true; drawVoices(); modeNote(); ui() };
  bindSelBar(q('tr'),L,()=>({src:'podcast',t:Math.round(pt),label:fmtT(pt)}));
  const vis=()=>{ if(document.hidden&&playing&&!audio&&!voiceOn){ playing=false; stopAll(); ui() } }; document.addEventListener('visibilitychange',vis);
  const ctl={ toggle, skip:d=>seek(pt+(d>0?15:-15)), fs:()=>{}, mute:()=>q('voice').click() }; MediaCtl.set(ctl);
  Router.onLeave(()=>{ document.removeEventListener('visibilitychange',vis); playing=false; stopAll(); Keeper.save(L.id,{podT:pt,pod:idxAt(pt)}); MediaCtl.clear(ctl) }); host.__stop=()=>{ playing=false; stopAll(); ui() };
  q('dur').textContent=fmtT(total); if(window.__l7seek!=null&&!isNaN(+window.__l7seek)){ pt=Math.min(+window.__l7seek,total-1); window.__l7seek=null }
  else if(pt>3&&pt<total-3){ const r=q('resume'); r.hidden=false; r.innerHTML=`<span class="small">${$t('videoplaye.you_stopped_at')} <b>${fmtT(pt)}</b></span><button class="btn sm primary" data-p="rs">▶ ${$t('videoplaye.resume_from')} ${fmtT(pt)}</button><button class="btn sm ghost" data-p="rs0">${$t('videoplaye.from_start')}</button>`; q('rs').onclick=()=>{ r.hidden=true; if(!playing) toggle() }; q('rs0').onclick=()=>{ r.hidden=true; seek(0); if(!playing) toggle() } }
  modeNote(); mark(false); ui(); { const c=$('.pod-line.cur',host), box=q('tr'); if(c) box.scrollTop=c.offsetTop-box.offsetTop-50 } attachAudio();
  setTimeout(()=>MediaHint.show('pvoice',$t('podcaengin.the_podcast_runs'),q('voice')),1200) }

