/* core/media.js — Медиа: хранение видео/озвучки, YouTube, голос браузера, сценарии озвучки (Narr), робот-ведущий, конвейер сборки. */
/* =========================================================
   VIDEO — YouTube: встраивание на собственном хостинге, карточка-ссылка в среде Claude
   (политика безопасности опубликованной страницы не разрешает сторонние iframe)
   ========================================================= */
const EMBED_VIDEOS=location.protocol.startsWith('http')&&!window.claude;
const ytUrl=(id,start)=>`https://www.youtube.com/watch?v=${id}${start?'&t='+start+'s':''}`;
const ytSearch=q=>`https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
function videoBlock(list,q,lg='ru'){ const [a,b]=pal(q||'v');
  return `<div class="blk"><div class="row between" style="margin-bottom:10px"><b class="small">${T(lg,'videos')}</b><a class="xs muted" href="${ytSearch(q)}" target="_blank" rel="noopener" data-ext>${T(lg,'moreYt')}</a></div>
  ${list.length?`<div class="vids">${list.map(([id,t,au,dur,st],i)=>{ const [c1,c2]=pal(id); return `<a class="vid ${i===0?'main':''}" href="${ytUrl(id,st)}" target="_blank" rel="noopener" data-yt="${id}" data-start="${st||''}" data-tilt>
    <span class="vid-poster" style="background:radial-gradient(circle at 70% 30%,${c1}55,transparent 55%),radial-gradient(circle at 20% 80%,${c2}44,transparent 50%),var(--bg-3)"><span class="vid-play" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span><span class="vid-dur">${esc(dur)}</span></span>
    <span class="vid-meta"><b>${esc(t)}</b><span class="xs muted">${esc(au)} · ${T(lg,'ytMeta')}${st?' · '+(lg==='en'?'from ':'с ')+Math.floor(st/60)+':'+String(st%60).padStart(2,'0'):''}</span></span></a>` }).join('')}</div>`
  :`<a class="vid" href="${ytSearch(q)}" target="_blank" rel="noopener" data-ext><span class="vid-poster" style="background:radial-gradient(circle at 70% 30%,${a}55,transparent 55%),var(--bg-3)"><span class="vid-play" aria-hidden="true">⌕</span></span><span class="vid-meta"><b>${T(lg,'ytSearch')}</b><span class="xs muted">YouTube: «${esc(q)}»</span></span></a>`}</div>` }
function bindVideos(root){ if(!EMBED_VIDEOS) return; $$('.vid[data-yt]',root).forEach(v=>v.addEventListener('click',e=>{ e.preventDefault(); const f=document.createElement('iframe');
  f.src=`https://www.youtube-nocookie.com/embed/${v.dataset.yt}?autoplay=1${v.dataset.start?'&start='+v.dataset.start:''}`; f.allow='autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen=true; f.title='YouTube';
  f.className='vid-frame'; v.replaceWith(f) },{once:true})) }
const Voice={ v:null, lg:'ru', ready:false, pick(lg){ lg=lg||this.lg; this.lg=lg; if(!('speechSynthesis' in window)) return null; const vs=speechSynthesis.getVoices(); const re=new RegExp('^'+lg,'i'); const pref=lg==='en'?/google us|samantha|aria|jenny|guy|natural|daniel/i:/google|milena|irina|svetlana|dmitry|pavel|yandex|natural/i; this.v=vs.find(v=>re.test(v.lang)&&pref.test(v.name))||vs.find(v=>re.test(v.lang))||null; this.ready=true; return this.v } };
if('speechSynthesis' in window){ Voice.pick(); speechSynthesis.onvoiceschanged=()=>Voice.pick() }
/* YouTube: открытие в новой вкладке с запасным вариантом, если браузер блокирует окно */
document.addEventListener('click',e=>{ const a=e.target.closest('a.vid[data-yt],a[data-ext]'); if(!a||EMBED_VIDEOS&&a.dataset.yt) return; e.preventDefault(); let w=null; try{ w=window.open(a.href,'_blank') }catch(x){}
  if(w){ try{ w.opener=null }catch(x){} return }
  openModal(`<h2 class="h3">Открыть видео на YouTube</h2><p class="small t2" style="margin:8px 0 14px">Браузер заблокировал новое окно. Скопируйте ссылку или разрешите всплывающие окна для этого сайта.</p><input class="input" readonly value="${esc(a.href)}" onclick="this.select()"><div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn" data-copy="${esc(a.href)}">Скопировать ссылку</button><button class="btn primary" data-act="close">Готово</button></div>`,'Ссылка на видео') },true);
/* =========================================================
   ПОДКАСТ-РЕЖИМ: диалог двух голосов по материалам урока с синхронным транскриптом
   (синтезированные голоса браузера; для записей живым голосом есть место загрузки)
   ========================================================= */
function podcastScript(L){ const B=lessonBlocks(L); const en=courseLang(L.course)==='en'; const S=[]; const H=0, E=1;
  const lead=B.find(b=>b.type==='lead'); S.push([H,en?`Hi! Today’s episode: “${lt(L)}”. Let’s get into it.`:`Привет! Сегодня в выпуске — «${lt(L)}». Давай разбираться.`]);
  if(lead) S.push([E,lead.text]);
  const qs=en?['So, what’s the key idea behind “%”?','And “%” — why does it matter in practice?','Tell me about “%”.','What about “%”?']:['Хорошо. А что главное в теме «%»?','А «%» — почему это важно на практике?','Расскажи про «%».','И последнее — «%»?'];
  B.filter(b=>b.type==='section').forEach((b,k)=>{ S.push([H,qs[k%qs.length].replace('%',b.h)]); splitSent(b.p).reduce((a,s,i)=>{ if(i%2===0) a.push(s); else a[a.length-1]+=' '+s; return a },[]).forEach(p=>S.push([E,p])) });
  const cs=B.find(b=>b.type==='case'); if(cs){ S.push([H,en?`Give me a real example.`:`Приведи реальный пример.`]); S.push([E,`${cs.title}. ${cs.before}`]); S.push([H,en?'And what did they change?':'И что изменили?']); S.push([E,`${cs.after} ${cs.result}`]) }
  const er=B.find(b=>b.type==='mistakes'); if(er){ S.push([H,en?'What mistakes do people make most often?':'Какие ошибки делают чаще всего?']); S.push([E,er.items.slice(0,3).join('. ')+'.']) }
  S.push([H,en?'Great. Next step — the check questions and the lab. See you there!':'Отлично. Дальше — вопросы на проверку и лабораторная. Увидимся там!']); return S }
/* ---------- MediaStore: видео/аудио урока. Облако (assets + db, общий для всех учеников) или это устройство (IndexedDB) ---------- */
const MediaStore={ shared:{}, mem:{}, urls:{},
  /* voice: озвучка урока — сначала общая (облако), затем загруженная на это устройство */
  async voice(L){ const sh=await this.loadShared(L.id); if(sh?.voice?.id) return {url:'/_blob/'+sh.voice.id,name:sh.voice.name,timings:sh.voice.timings||[],kind:'cloud'}; const lo=await this.getLocal(L.id,'voice'); return lo?{url:this.url(this.lkey(L.id,'voice'),lo.blob),name:lo.name,timings:lo.timings||[],kind:'local'}:null },
  async cap(n){ try{ return window.claude?.use?await window.claude.use(n):null }catch(e){ return null } },
  async loadShared(lid,force){ if(!force&&lid in this.shared) return this.shared[lid]; let d=null; try{ const db=await this.cap('db'); if(db){ const s=await db.doc('media/'+lid).get(); d=s.exists?s.data():null } }catch(e){} return this.shared[lid]=d },
  lkey:(lid,kind)=>`media_${lid}_${kind}`,
  async getLocal(lid,kind){ const k=this.lkey(lid,kind); if(this.mem[k]) return this.mem[k]; try{ if(await IDB.ready){ const v=await IDB.get(Vault.__uid()||'guest',k); if(v&&v.blob) return this.mem[k]=v } }catch(e){} return null },
  url(k,blob){ if(!this.urls[k]) this.urls[k]=URL.createObjectURL(blob); return this.urls[k] },
  async video(L){ const lm=LESSON_MEDIA[L.id]; if(lm&&(lm.sources?.mp4||lm.src)) return {url:lm.sources?.mp4||lm.src,poster:lm.poster,chapters:lm.chapters||[],transcript:lm.transcript||[],kind:'catalog'};
    const sh=await this.loadShared(L.id); if(sh?.video?.id) return {url:'/_blob/'+sh.video.id,name:sh.video.name,chapters:sh.video.chapters||[],transcript:sh.video.transcript||[],kind:'cloud'};
    const lo=await this.getLocal(L.id,'video'); if(lo) return {url:this.url(this.lkey(L.id,'video'),lo.blob),name:lo.name,chapters:lo.chapters||[],transcript:lo.transcript||[],kind:'local'}; return null },
  async audio(L){ const sh=await this.loadShared(L.id); if(sh?.audio?.id) return {url:'/_blob/'+sh.audio.id,name:sh.audio.name,kind:'cloud'}; const lo=await this.getLocal(L.id,'audio'); return lo?{url:this.url(this.lkey(L.id,'audio'),lo.blob),name:lo.name,blob:lo.blob,kind:'local'}:null },
  async putLocal(lid,kind,rec){ rec={...rec,at:Date.now()}; const k=this.lkey(lid,kind); this.mem[k]=rec; setTimeout(()=>typeof StorageMgr!=='undefined'&&StorageMgr.enforce(),500); delete this.urls[k]; let ok=false; try{ if(await IDB.ready){ await IDB.put(Vault.__uid()||'guest',k,rec); ok=true } }catch(e){} return ok },
  /* загрузка: видео mp4/webm → в облако урока (если у вас есть права автора), иначе на это устройство */
  async upload(L,kind,file){ const rec={blob:file,name:file.name,type:file.type,size:file.size,date:today()};
    if(kind==='video'&&/^video\/(mp4|webm)$/.test(file.type)&&file.size<=20*1048576){ const as=await this.cap('assets'), db=await this.cap('db');
      if(as&&db){ try{ const r=await as.upload(file); const cur=(await this.loadShared(L.id,true))||{}; await db.doc('media/'+L.id).set({...cur,video:{id:r.id,name:file.name,size:r.sizeBytes,date:today(),chapters:[],transcript:[]}}); this.shared[L.id]=null; await this.loadShared(L.id,true); return {where:'cloud'} }catch(e){} } }
    const ok=await this.putLocal(L.id,kind,rec); return {where:ok?'local':'session'} },
  async patchMeta(L,kind,patch){ const sh=await this.loadShared(L.id); if(sh?.[kind]?.id){ try{ const db=await this.cap('db'); await db.doc('media/'+L.id).set({...sh,[kind]:{...sh[kind],...patch}}); this.shared[L.id]={...sh,[kind]:{...sh[kind],...patch}}; return }catch(e){} }
    const lo=await this.getLocal(L.id,kind); if(lo) await this.putLocal(L.id,kind,{...lo,...patch}) },
  async removeLocal(lid,kind){ const k=this.lkey(lid,kind); delete this.mem[k]; if(this.urls[k]){ URL.revokeObjectURL(this.urls[k]); delete this.urls[k] } try{ await IDB.put(Vault.__uid()||'guest',k,null) }catch(e){} },
  async listLocal(){ try{ if(!await IDB.ready) return Object.entries(this.mem).map(([k,v])=>({k,...v})); const o=await IDB.list(Vault.__uid()||'guest','media_'); return Object.entries(o).filter(([,v])=>v&&v.blob).map(([k,v])=>({k,...v})) }catch(e){ return [] } } };
function parseSubs(text){ const out=[]; const blocks=String(text).replace(/\r/g,'').split(/\n\n+/); const ts=s=>{ const m=s.match(/(?:(\d+):)?(\d+):(\d+)[.,](\d+)/); return m?(+(m[1]||0))*3600+(+m[2])*60+(+m[3])+(+m[4])/1000:null };
  blocks.forEach(b=>{ const lines=b.split('\n').filter(Boolean); const i=lines.findIndex(l=>l.includes('-->')); if(i<0) return; const t=ts(lines[i].split('-->')[0]); const txt=lines.slice(i+1).join(' ').replace(/<[^>]+>/g,'').trim(); if(t!=null&&txt) out.push({t,text:txt}) }); return out }
/* единая точка управления активным медиа (горячие клавиши) */
const MediaCtl={ active:null, set(c){ this.active=c }, clear(c){ if(!c||this.active===c) this.active=null } };
/* ---------- PodcastEngine: «Скептик» и «Практик», тихий режим по умолчанию ---------- */
function podLines(L){ const X=proX(L); if(X) return X.pod.map(([s,t])=>[s?1:0,t]); const P=podcastScript(L).map(([v,t])=>[v?1:0,t]); if(P.length>6) return P;
  const t=lTitle(L), paras=lessonBlocks(L).filter(b=>b.type==='text').flatMap(b=>b.paras), sn=paras.flatMap(p=>splitSent(p)); const pr=lessonBlocks(L).find(b=>b.type==='prompt');
  return [[0,tx(`Сегодня — «${t}». Скажу честно: звучит как очередная модная тема. Зачем это вообще?`,`Today: “${t}”. Honestly, it sounds like another buzzword. Why bother?`)],[1,sn[0]||t],[0,tx('Угу. Но это общие слова. Где тут конкретика?','Sure. But that’s generic. Where’s the substance?')],[1,sn.slice(1,3).join(' ')||sn[0]||''],[0,tx('Хорошо, а если сделать это кое-как — что будет?','Fine. And if you do it sloppily — what happens?')],[1,tx('Модель ответит так же расплывчато, как вы спросили. Качество входа почти всегда равно качеству выхода.','The model answers as vaguely as you asked. Input quality nearly always equals output quality.')],[0,tx('Не соглашусь: иногда и на короткий запрос выходит отлично.','I disagree: sometimes a short request works great.')],[1,tx('Бывает — когда задача типовая. Но на рабочей задаче с вашим контекстом без деталей не обойтись.','It happens — for generic tasks. For a real work task with your context you need the details.')],[0,tx('Ладно. Что сделать завтра?','Okay. What should I do tomorrow?')],[1,pr?tx(`Взять шаблон «${pr.title}» из урока, подставить свою задачу и сравнить два ответа — до и после.`,`Take the “${pr.title}” template from the lesson, plug in your task and compare the two answers — before and after.`):tx('Взять одну рабочую задачу, описать её с контекстом и критериями и сравнить ответы до и после.','Take one work task, describe it with context and criteria, and compare the answers before and after.')]].filter(x=>x[1]) }
function podTimeline(lines){ let t=0; return lines.map(([,x])=>{ const s=t; t+=Math.max(2.2,x.length/14.5)+.6; return s }).concat([t]) }
function podMarkdown(L){ const lines=podLines(L), tl=podTimeline(lines), en=lessonLang(L)==='en'; const N=en?['Alex (skeptic)','Sam (practitioner)']:['Лена (скептик)','Артём (практик)'];
  return `# ${en?'Podcast':'Подкаст'}: ${lTitle(L)}\n\n_${en?'Two voices: a skeptic and a practitioner. Timestamps are for the reading version.':'Два голоса: скептик и практик. Таймкоды — для версии с чтением.'}_\n\n`+lines.map(([s,t],k)=>`**[${fmtT(tl[k])}] ${N[s]}:** ${t}`).join('\n\n')+'\n' }
const mediaCfg=()=>{ const o=Store.get().mediaCfg||{}; return {voice:{...MEDIA_CONFIG.voice,...(o.voice||{})},voiceEn:{...MEDIA_CONFIG.voiceEn,...(o.voiceEn||{})},avatar:{...MEDIA_CONFIG.avatar,...(o.avatar||{})},video:{...MEDIA_CONFIG.video,...(o.video||{})}} };
/* ---------- Narr: разметка сценария (*ударение*, // пауза, ~медленно~) → SSML и части для озвучки ---------- */
const Narr={ SPELL:/\b(API|LLM|CRM|SQL|HR|KPI|ROI|PDF|CSV|AI|GPT|TTS|SSML|ID|URL|B2B|B2C|IT|UI|UX|SEO|SMM|NDA|VAT|CEO|CFO|PII|RLHF|SFT|MCP)\b/g,
  plain:t=>String(t).replace(/\s*\/\/\s*/g,' ').replace(/\*([^*]+)\*/g,'$1').replace(/~([^~]+)~/g,'$1').replace(/\s{2,}/g,' ').trim(),
  parts(t){ const out=[]; String(t).split(/(?<=[.!?…»”])\s+|\s*\/\/\s*/).forEach((seg,i,arr)=>{ const raw=seg.trim(); if(!raw) return; out.push({text:this.plain(raw),slow:/~[^~]+~/.test(raw),pause:0}) });
    const pauses=[]; let acc=''; String(t).split(/(\/\/)/).forEach(x=>{ if(x==='//') pauses.push(this.plain(acc).length); else acc+=x }); let pos=0; out.forEach(p=>{ pos+=p.text.length+1; if(pauses.some(q=>Math.abs(q-pos)<=2)) p.pause=450 }); return out },
  xml:s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'),
  ssml(t,lg='ru'){ const x=this.xml(String(t))
      .replace(/\b(\d{1,2})\.(\d{1,2})\.(\d{4})\b/g,'<say-as interpret-as="date" format="dmy">$1.$2.$3</say-as>').replace(/(\d+(?:[.,]\d+)?)\s?%/g,'<say-as interpret-as="percentage">$1%</say-as>')
      .replace(/(^|[\s(«"])(\d{1,3}(?:[  ]\d{3})+|\d+)(?=[\s.,!?)»"]|$)/g,(m,a,n)=>`${a}<say-as interpret-as="cardinal">${n.replace(/[  ]/g,'')}</say-as>`).replace(this.SPELL,'<say-as interpret-as="characters">$1</say-as>').replace(/\*([^*]+)\*/g,'<emphasis level="strong">$1</emphasis>').replace(/~([^~]+)~/g,'<prosody rate="88%">$1</prosody>');
    const sents=x.split(/\s*\/\/\s*/).map(chunk=>chunk.split(/(?<=[.!?…»”])\s+/).filter(Boolean).map(s=>/\?\s*$/.test(s)?`<s><prosody pitch="+1st">${s}</prosody></s>`:`<s>${s}</s>`).join('<break time="250ms"/>')).join('<break time="450ms"/>');
    return `<speak xml:lang="${lg==='en'?'en-US':'ru-RU'}"><p>${sents}</p></speak>` } };
/* сценарий подключается к раскадровке: слайд говорит живым текстом, транскрипт = то, что произносит ведущий */
function lessonScript(L){ const lg=lessonLang(L); return Deck.build(L).map((s,i)=>({i,chapter:s.chapter,title:s.title,plain:s.say,ssml:Narr.ssml(s.narr||s.say,lg)})) }
Object.values(LESSONS).forEach(L=>{ if(L.course!=='ai-foundations') return; const cur=LESSON_MEDIA[L.id]||{}; Object.defineProperty(cur,'script',{get:()=>lessonScript(L),enumerable:false,configurable:true}); LESSON_MEDIA[L.id]=cur });
/* ---------- RoboHost: единый робот-ведущий платформы ---------- */
const ROBOT_SVG=(sz=160,bg=null)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="${sz}" height="${sz}" role="img" aria-label="Робот-ведущий">${bg?`<rect width="200" height="200" fill="${bg}"/><circle cx="100" cy="92" r="92" fill="#1B2150"/>`:''}
  <defs><linearGradient id="rb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F2F5FF"/><stop offset="1" stop-color="#AFC4FF"/></linearGradient><linearGradient id="rv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141A3D"/><stop offset="1" stop-color="#0A0D22"/></linearGradient><radialGradient id="re" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#CFF6FF"/><stop offset=".55" stop-color="#57D1FF"/><stop offset="1" stop-color="#57D1FF" stop-opacity="0"/></radialGradient></defs>
  <g class="rb-body"><rect x="58" y="150" width="84" height="40" rx="18" fill="url(#rb)"/><rect x="88" y="138" width="24" height="16" rx="6" fill="#98A9E8"/></g>
  <g class="rb-head"><line x1="100" y1="22" x2="100" y2="40" stroke="#AFC4FF" stroke-width="4" stroke-linecap="round"/><circle class="rb-ant" cx="100" cy="18" r="7" fill="#FF8FD0"/>
   <rect x="34" y="38" width="132" height="104" rx="40" fill="url(#rb)"/><rect x="26" y="74" width="14" height="32" rx="7" fill="#98A9E8"/><rect x="160" y="74" width="14" height="32" rx="7" fill="#98A9E8"/>
   <rect x="48" y="54" width="104" height="72" rx="30" fill="url(#rv)"/>
   <g class="rb-eyes"><circle cx="78" cy="84" r="15" fill="url(#re)"/><circle cx="122" cy="84" r="15" fill="url(#re)"/><ellipse class="rb-eye" cx="78" cy="84" rx="7" ry="8" fill="#E9FBFF"/><ellipse class="rb-eye" cx="122" cy="84" rx="7" ry="8" fill="#E9FBFF"/></g>
   <circle cx="60" cy="106" r="5" fill="#FF8FD0" opacity=".55"/><circle cx="140" cy="106" r="5" fill="#FF8FD0" opacity=".55"/>
   <rect class="rb-mouth" x="86" y="106" width="28" height="7" rx="3.5" fill="#7FE0FF"/></g></svg>`;
const RoboHost={ html(lg){ const c=mediaCfg().avatar; return `<div class="robo" aria-hidden="true"><div class="robo-disc">${ROBOT_SVG(120)}</div><span class="robo-name">${esc(lg==='en'?c.nameEn:c.name)}</span></div>` },
  set(host,on){ const r=host&&host.querySelector('.robo'); r&&r.classList.toggle('talk',!!on) },
  async png(){ const svg=ROBOT_SVG(1024,'#0A0D1F'); const img=new Image(); img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg); await img.decode(); const c=document.createElement('canvas'); c.width=c.height=1024; c.getContext('2d').drawImage(img,0,0,1024,1024); return await new Promise(r=>c.toBlob(r,'image/png')) } };
/* ---------- озвучка урока: запись (из пайплайна) или голос браузера по кнопке ---------- */
/* расширяем плеер слайдов: робот-ведущий + человеческий голос из записи, если он есть */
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
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720"><defs><radialGradient id="g" cx="75%" cy="30%" r="80%"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="#1a1d3a"/><stop offset="1" stop-color="#0a0d1f"/></radialGradient></defs><rect width="1280" height="720" fill="url(#g)"/><circle cx="1030" cy="380" r="250" fill="${b}" opacity=".22"/>${robot}<text x="80" y="${320-(lines.length-1)*29}" font-family="Inter,Arial" font-size="50" font-weight="600" fill="#fff">${t}</text><text x="80" y="${390+(lines.length-1)*29}" font-family="Inter,Arial" font-size="24" fill="#fff" fill-opacity=".7">AI Academy · ${esc(mediaCfg().avatar.name)}</text></svg>`) }
/* ---------- MediaPipeline (клиентская часть): пакет урока → сервер → импорт результата ---------- */
const MediaPipeline={
  pack(L){ const lg=lessonLang(L), c=mediaCfg(); return {format:'ai-academy-lesson-package',version:1,lessonId:L.id,title:lTitle(L),lang:lg,config:{voice:lg==='en'?c.voiceEn:c.voice,avatar:c.avatar,video:c.video},slides:lessonScript(L)} },
  async exportOne(L){ if(!mediaCfg()[lessonLang(L)==='en'?'voiceEn':'voice'].voiceId) toast('Voice ID не задан — укажите его в «Голос платформы», иначе пайплайн попросит его перед озвучкой'); await saveFile(`package-${L.id}-${lessonLang(L)}.json`,JSON.stringify(this.pack(L),null,1),'application/json') },
  async exportAll(){ const files=Object.values(LESSONS).filter(L=>L.course==='ai-foundations').map(L=>({name:`package-${L.id}-${lessonLang(L)}.json`,data:JSON.stringify(this.pack(L),null,1)}));
    files.push({name:'robot_master.png',data:await RoboHost.png()}); const src=$('#pipelineSrc')?.textContent, rd=$('#pipelineReadme')?.textContent; if(src) files.push({name:'media_pipeline.py',data:src}); if(rd) files.push({name:'README.md',data:rd});
    await saveFile(`ai-academy-media-packages-${today()}.zip`,await Zip.make(files),'application/zip') },
  /* импорт результата сборки: lesson.mp4, voice.mp3, subtitles.vtt, chapters.json, timings.json, poster.jpg, manifest.json */
  async importFiles(L,files){ const by=re=>[...files].find(f=>re.test(f.name)); const rep=[];
    const J=async f=>{ try{ return JSON.parse(await f.text()) }catch(e){ return null } };
    const chapters=by(/chapters.*\.json$/i)?await J(by(/chapters.*\.json$/i)):null, timings=by(/timings.*\.json$/i)?await J(by(/timings.*\.json$/i)):null, manifest=by(/manifest.*\.json$/i)?await J(by(/manifest.*\.json$/i)):null;
    const vtt=by(/\.(vtt|srt)$/i), transcript=vtt?parseSubs(await vtt.text()):[];
    const vid=by(/\.(mp4|webm)$/i); if(vid){ const r=await MediaStore.upload(L,'video',vid); await MediaStore.patchMeta(L,'video',{chapters:chapters||[],transcript,manifest:manifest?{provider:manifest.provider||manifest.voice?.provider,duration:manifest.duration}:null}); rep.push(`видео → ${r.where==='cloud'?'опубликовано в курсе':r.where==='local'?'сохранено на этом устройстве':'подключено до перезагрузки'}`) }
    const voice=by(/voice.*\.(mp3|m4a|wav|ogg)$/i)||(!vid&&by(/\.(mp3|m4a|wav|ogg)$/i)); if(voice){ const ok=await MediaStore.putLocal(L.id,'voice',{blob:voice,name:voice.name,type:voice.type,size:voice.size,timings:timings||[]}); rep.push(`озвучка → ${ok?'на этом устройстве':'до перезагрузки'}${timings?'':' (нет timings.json — синхронизация со слайдами недоступна)'}`) }
    const poster=by(/poster.*\.(jpe?g|png|webp)$/i); if(poster){ await MediaStore.putLocal(L.id,'poster',{blob:poster,name:poster.name,type:poster.type,size:poster.size}); rep.push('постер') }
    if(!vid&&(chapters||transcript.length)){ await MediaStore.putLocal(L.id,'chapters',{blob:new Blob([JSON.stringify({chapters,transcript})],{type:'application/json'}),name:'chapters.json'}); rep.push('главы и транскрипт') }
    Deck.cache={}; return rep } };
