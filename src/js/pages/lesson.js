/* ---------- страница урока v7 ---------- */
let LX=null;
const phOK=(id,k)=>!!phMap(id)[k];
function phBlurb(L,k){ const st=k==='theory'?theorySteps(L).length:0, qn=quizStats(L).n;
  return ({intro:$t('lesso.goal_lesson_path'),video:$t('lesso.slides_with_chapters'),theory:$t('lesso.0_short_parts',[st]),deep:$t('lesso.mechanics_what_ifs'),podcast:$t('lesso.a_skeptic_and'),check:$t('lesso.0_applied_questions',[qn]),practice:lessonType(L)==='practical'?$t('lesso.try_it_before'):$t('lesso.your_prompt_on'),lab:$t('lesso.a_rubric_graded'),summary:$t('lesso.recap_notes_and')})[k]||'' }
function gate7(L,key){ const lg=lessonLang(L); if(key==='check'){ const s=quizStats(L); return s.n===0||s.ok>=s.need?null:T(lg,'gateCheck',{need:s.need,n:s.n}) }
  if(key==='lab'){ const lb=lessonBlocks(L).find(b=>b.type==='lab'); return !lb||(Store.get().labs||{})[L.id]?.n?null:T(lg,'gateLab') } return null }
function l7Remaining(){ const {L,keys,ph,sub}=LX; const wt=phaseWeights(L); let m=0; keys.forEach((k,j)=>{ if(j<ph||(j>ph&&phOK(L.id,k))) return; if(j===ph){ if(LX.inter) return; m+=k==='theory'?wt[k]*(1-sub/theorySteps(L).length):wt[k]*.7 } else m+=wt[k] }); return Math.max(1,Math.round(m)) }
function scrollBox(){ const ps=$('#pScroll'); return ps&&ps.scrollHeight>ps.clientHeight+4?ps:document.scrollingElement }

Pages.lesson=(q,id)=>{ const L=LESSONS[id]; if(!L) return notFound(); const c=findCourse(L.course); const lg=lessonLang(L); const ls=allLessons(c); const d=Store.get().done; const p=courseProgress(c); const keys=lessonKeys(L); const wt=phaseWeights(L); const simple=keys.length<PHASES_FOR(L).length;
  Store.set({lastLesson:id});
  return `<div class="player l7${simple?' simple':''}">
    <aside class="p-left" id="pLeft" aria-label="${$t('lesso.course_syllabus')}"><button type="button" class="sheet-x" data-act="sheetClose" aria-label="${$t('lesso.close_panel')}">✕</button><a href="#/course/${c.slug}" class="small" style="display:block;padding:0 8px 4px;font-weight:600">${esc(cTitle(c))}</a>
      <div style="padding:6px 8px 4px">${UI.bar(p)}<div class="xs muted" style="margin-top:6px">${p}% ${T(lg,'done')} · ${T(lg,'left')} ≈ ${Math.round(ls.filter(l=>!d[l.id]).reduce((a,l)=>a+l.mins,0)/60*10)/10} ${T(lg,'h')}</div></div>
      ${c.modules.map((m,mi)=>`<div class="pl-mod">${T(lg,'module')} ${String(mi+1).padStart(2,'0')} · ${esc(mTitle(c,mi))}</div>${m.lessons.map(l=>`<a class="pl-les" href="#/lesson/${l.id}" ${l.id===id?'aria-current="page"':''}><span class="status ${d[l.id]?'done':''}">${d[l.id]?'✓':''}</span><span>${esc(lTitle(l))}<span class="xs muted" style="display:block">${l.mins} ${T(lg,'min')}</span></span></a>`).join('')}${c.slug==='ai-foundations'&&mi<5?`<a class="pl-les" href="#/exam/${mi+1}"><span class="status ${(Store.get().exams||{})[mi+1]?.passed?'done':''}">✎</span>${T(lg,'modExam')}</a>`:''}`).join('')}
    </aside>
    <section class="p-center" aria-labelledby="lessonTitle"><div class="p-scroll" id="pScroll">
      <div class="lesson-mobile-bar"><button class="btn sm" data-act="sheet" data-t="#pLeft">${T(lg,'program')}</button><button class="btn sm" data-act="sheet" data-t="#pRight">${T(lg,'tutorNotes')}</button></div>
      <div class="content">
        <div class="read-prog" aria-hidden="true"><i id="readProg"></i></div>
        <nav class="crumbs" aria-label="${$t('lesso.where_you_are')}"><a href="#/course/${c.slug}">${esc(cTitle(c))}</a><span>›</span><a href="#/course/${c.slug}/program">${T(lg,'module')} ${L.module+1}</a><span>›</span><span>${T(lg,'lesson')} ${L.idx+1} ${T(lg,'of')} ${c.modules[L.module].lessons.length}</span><span>›</span><b id="crumbPh"></b></nav>
        <h1 class="h2 l7-title" id="lessonTitle">${esc(lTitle(L))}</h1>
        <div class="l7-meta"><span class="xs muted">≈ ${simple?keys.reduce((a,k)=>a+(wt[k]||0),0):L.mins} ${T(lg,'min')} · ${keys.length} ${$t('lesso.steps')} · <button class="lang-pill" data-act="courseLang" data-c="${c.slug}" title="${$t('lesso.course_language')}">${lg.toUpperCase()}</button></span>
          <div class="lesson-tools"><span class="save-ind ok" id="saveInd" aria-live="polite"><i></i>${$t('lesso.saved')}</span><span class="seg lmode" role="group" aria-label="${$t('lesso.lesson_mode')}"><button type="button" class="btn sm ${simple?'primary':'ghost'}" data-lmode="simple" aria-pressed="${simple}" title="${$t('lesso.just_the_essentials')}">${$t('lesso.simple')}</button><button type="button" class="btn sm ${simple?'ghost':'primary'}" data-lmode="advanced" aria-pressed="${!simple}" title="${$t('lesso.all_steps_and')}">${$t('lesso.advanced')}</button></span><button class="btn sm ghost" id="slowBtn" aria-pressed="${!!Work.get(id).slow}" title="S">🐢 ${$t('lesso.slow_mode')}</button><button class="btn sm ghost" data-act="textSize" data-d="-1" aria-label="${$t('lesso.smaller_text')}">A−</button><button class="btn sm ghost" data-act="textSize" data-d="1" aria-label="${$t('lesso.larger_text')}">A+</button><button class="btn sm ghost" data-act="focus" aria-pressed="false" title="F">${T(lg,'focus')}</button><button class="btn sm ghost icon" id="kbdBtn" title="${$t('lesso.keyboard_shortcuts')} (?)">?</button></div></div>
        <nav class="phases l7-path" id="l7Path" aria-label="${$t('lesso.lesson_steps')}">${keys.map((k,j)=>`<button class="ph" data-ph="${j}" data-key="${k}"><i>${j+1}</i><span>${esc(phName(L,k))}<em>${wt[k]} ${T(lg,'min')}</em></span></button>`).join('')}</nav>
        ${simple?`<p class="xs muted l7-simple-note">${$t('lesso.simple_mode_just')} <button type="button" class="link-btn" data-lmode="advanced">${$t('lesso.show_everything')}</button></p>`:''}<div class="l7-now" id="l7Now" aria-live="polite"></div>
        <div id="resumeHost"></div>
        <div id="phaseHost" class="phase-host"><div class="skeleton" style="height:320px"></div></div>
        <div id="slowHost"></div>
      </div></div>
      <div class="p-bottom glass"><button class="btn sm" id="phPrev">← ${T(lg,'back')}</button><div style="flex:1;min-width:0"><div class="bar"><i id="l7Bar" style="width:0%"></i></div><div class="xs muted" style="margin-top:4px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis" id="lessonStatus"></div></div><button class="btn sm primary" id="phNext">${T(lg,'next')}</button></div>
    </section>
    <aside class="p-right" id="pRight" aria-label="${$t('lesso.tutor_panel')}"><button type="button" class="sheet-x" data-act="sheetClose" aria-label="${$t('lesso.close_panel')}">✕</button>
      <div class="tabs" role="tablist"><button class="tab" role="tab" aria-selected="true" data-tab="tutor">${T(lg,'tutor')}</button><button class="tab" role="tab" aria-selected="false" data-tab="notes">${T(lg,'notes')}</button><button class="tab" role="tab" aria-selected="false" data-tab="res">${T(lg,'res')}</button></div>
      <div class="tabpanel" data-panel="tutor" id="tutorHost"></div>
      <div class="tabpanel" data-panel="notes" hidden><div class="row between"><label class="label" for="noteArea" style="margin:0">${T(lg,'notesLabel')}</label><button class="btn sm ghost" id="noteHist">↺ ${$t('lesso.history')}</button></div><textarea class="textarea" id="noteArea" style="flex:1;min-height:200px;margin-top:8px">${esc(Work.get(id).notes||'')}</textarea><span class="xs muted" id="noteSaved" style="margin-top:6px"></span>
        <div class="ts-box"><b class="small">${$t('lessoexpor.timestamped_notes')}</b><div id="tsList"></div></div></div>
      <div class="tabpanel" data-panel="res" hidden><div class="stack" style="gap:8px"><button class="tile link small" data-l7dl="md">⤓ ${$t('lesso.lesson_notes_md')}</button><button class="tile link small" data-l7dl="pod">⤓ ${$t('lesso.podcast_transcript_md')}</button><button class="tile link small" data-l7dl="html">⤓ ${$t('lesso.offline_lesson_html')}</button>
        <a class="tile link small" href="#/prompts">${$t('lesso.prompt_library')}</a><a class="tile link small" href="#/review">${$t('lesso.mistake_review')}</a><a class="tile link small" href="#/account?tab=media">${$t('lesso.media_notes')}</a><button class="tile link small" id="kbdBtn2">⌨ ${$t('lesso.keyboard_shortcuts')}</button><button class="tile link small" id="tourBtn">◎ ${$t('lesso.show_the_lesson')}</button></div></div>
    </aside></div>` };

function l7Update(){ if(!LX||!$('#l7Path')) return; const {L,keys,ph,sub}=LX; const lg=lessonLang(L); const m=phMap(L.id); const wt=phaseWeights(L); const fu=keys.findIndex(k=>!m[k]); const reach=fu<0?keys.length-1:fu;
  $$('#l7Path .ph').forEach((b,j)=>{ const k=keys[j], done=!!m[k]; b.classList.toggle('cur',j===ph); b.classList.toggle('done',done); b.setAttribute('aria-current',j===ph?'step':'false'); $('i',b).textContent=done?'✓':j+1; if(done||j<=reach||j===ph) b.removeAttribute('data-locked'); else b.dataset.locked='1' });
  const path=$('#l7Path'), cur=$('.ph.cur',path); if(cur){ const want=cur.offsetLeft-path.clientWidth/2+cur.offsetWidth/2; path.scrollTo({left:want,behavior:REDUCED?'auto':'smooth'}) }
  const key=keys[ph], nk=keys[ph+1], st=key==='theory'?theorySteps(L):null;
  $('#crumbPh').textContent=`${$t('lesso.step')} ${ph+1} ${$t('lesso.of')} ${keys.length}`;
  $('#l7Now').innerHTML=`<span class="now"><b>${$t('lesso.now')}:</b> ${esc(phName(L,key))}${st&&!LX.inter?` · ${$t('lesso.part')} ${sub+1} ${$t('lesso.of')} ${st.length}`:''}</span>${nk?`<span>${$t('lesso.next')}: <b>${esc(phName(L,nk))}</b> · ${wt[nk]} ${T(lg,'min')}</span>`:`<span>${$t('lesso.final_step_of')}</span>`}<span>⏱ ${$t('lesso.left')} ≈ ${l7Remaining()} ${T(lg,'min')}</span>`;
  const doneN=keys.filter(k=>m[k]).length; $('#l7Bar').style.width=Math.round(doneN/keys.length*100)+'%';
  const g=LX.inter?null:gate7(L,key); const nx=$('#phNext'); const nxL=nextLessonOf(L); const done=!!Store.get().done[L.id];
  let label; if(LX.inter) label=`${$t('lesso.next')}: ${phName(L,nk)} →`; else if(st&&sub<st.length-1) label=`${$t('lesso.next_2')}: ${st[sub+1].h.length>34?st[sub+1].h.slice(0,32)+'…':st[sub+1].h} →`; else if(key==='summary') label=done?(nxL?T(lg,'nextBtn')+' →':T(lg,'toCourse')):T(lg,'completeBtn')+' ✓'; else label=`${$t('lesso.finish_step')} →`;
  nx.textContent=label; nx.disabled=!!g; nx.title=g||''; $('#phPrev').disabled=ph===0&&!LX.inter&&!(st&&sub>0);
  $('#lessonStatus').textContent=g?g:`${$t('lesso.step')} ${ph+1} ${$t('lesso.of')} ${keys.length} · ${phName(L,key)}${nk?` · ${$t('lesso.next_3')}: ${phName(L,nk)}`:''}` }
function updPhaseNav(){ l7Update() }

function l7Show(k,o={}){ if(!LX) return; const {L}=LX; $$('[data-media]').forEach(h=>h.__stop&&h.__stop()); MediaCtl.clear(); $$('.hint-bub,.sel-bar').forEach(x=>x.remove()); if(LX.shown&&$('#resumeHost')) $('#resumeHost').innerHTML=''; LX.shown=1;
  LX.ph=Math.max(0,Math.min(LX.keys.length-1,k)); LX.inter=false; const key=LX.keys[LX.ph]; const n=key==='theory'?theorySteps(L).length:1; LX.sub=key==='theory'?(o.sub==='last'?n-1:Math.max(0,Math.min(n-1,+o.sub||0))):0; window.__lesson={id:L.id,ph:key};
  renderPhase7(L,key,LX.sub); l7Update(); Keeper.pos(L.id,{ph:key,sub:LX.sub,scroll:o.scroll||0}); l7Scroll(o.scroll) }
function l7Scroll(y){ const box=scrollBox(); requestAnimationFrame(()=>{ if(y){ box.scrollTop=y; return } const path=$('#l7Path'); if(!path) return; const top=path.getBoundingClientRect().top; if(top<0||top>innerHeight*.5){ if(box===document.scrollingElement) window.scrollTo({top:scrollY+top-(parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'))||64)-12,behavior:REDUCED?'auto':'smooth'}); else box.scrollTo({top:Math.max(0,path.offsetTop-20),behavior:REDUCED?'auto':'smooth'}) } }) }
function l7Sub(n){ const {L}=LX; const st=theorySteps(L); LX.sub=Math.max(0,Math.min(st.length-1,n)); renderPhase7(L,'theory',LX.sub); l7Update(); Keeper.pos(L.id,{ph:'theory',sub:LX.sub,scroll:0}); Keeper.save(L.id,w=>({subSeen:{...(w.subSeen||{}),[LX.sub]:1}})); l7Scroll() }
function l7Next(){ if(!LX) return; const {L,keys,ph,sub}=LX; const key=keys[ph];
  if(LX.inter) return l7Show(ph+1);
  if(key==='theory'){ const st=theorySteps(L); if(sub<st.length-1) return l7Sub(sub+1) }
  const g=gate7(L,key); if(g){ toast(g); Effects.play('error',$('#phNext')); return }
  if(key==='video'&&!phOK(L.id,'video')) Signals.log('skip_video'); if(key==='practice'&&!(Work.get(L.id).runs||[]).length) Signals.log('skip_practice');
  if(key==='summary'){ const b=$('#l7Complete'); if(b) b.click(); else Router.go('#/course/'+L.course); return }
  setPhase(L.id,key); l7Inter() }
function l7Prev(){ if(!LX) return; const {ph,sub,keys}=LX; if(LX.inter) return l7Show(ph); if(keys[ph]==='theory'&&sub>0) return l7Sub(sub-1); if(ph>0) l7Show(ph-1,{sub:'last'}) }
function l7Inter(){ const {L,keys,ph}=LX; const key=keys[ph], nk=keys[ph+1]; const wt=phaseWeights(L); const pts=phaseTakeaways(L,key).filter(Boolean); LX.inter=true;
  $$('[data-media]').forEach(h=>h.__stop&&h.__stop()); MediaCtl.clear();
  $('#phaseHost').innerHTML=`<div class="phase-card inter panel pad"><div class="inter-ok" aria-hidden="true">✓</div><div class="kick">${$t('lesso.step_complete')} · ${esc(phName(L,key))}</div>${pts.length?`<h2 class="h3" style="margin-top:10px">${$t('lesso.key_points')}</h2><ul class="l7-list">${pts.slice(0,2).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
    <div class="inter-next"><div><span class="xs muted">${$t('lesso.next')}</span><b>${esc(phName(L,nk))}</b><span class="small t2">${esc(phBlurb(L,nk))} · ≈ ${wt[nk]} ${$t('lesso.min')}</span></div>
    <div class="row"><button class="btn primary lg" id="interGo">${$t('lesso.continue')}: ${esc(phName(L,nk))} →</button>${keys.indexOf('theory')>=0&&keys.indexOf('theory')<ph?`<button class="btn ghost" id="interBack">↩ ${$t('lesso.go_back_if')}</button>`:''}</div></div></div>`;
  $('#slowHost').innerHTML=''; Effects.play('success',$('.inter-ok')); $('#interGo').onclick=()=>l7Show(ph+1); $('#interGo').focus({preventScroll:true});
  const bk=$('#interBack'); bk&&(bk.onclick=()=>{ const t=keys.indexOf('theory'); const ref=key==='check'&&LX.weak?LX.weak:null; l7Show(t,{sub:ref?subByRef(L,ref):0}) }); l7Update(); l7Scroll() }

/* ---------- рендер этапов ---------- */
function renderPhase7(L,key,sub){ const host=$('#phaseHost'); const B=lessonBlocks(L), P=isPro(L)?proData(L):null, X=proX(L), lg=lessonLang(L); let h='';
  const lead=B.find(b=>b.type==='lead')?.text||B.find(b=>b.type==='text')?.paras[0]||lTitle(L); const A=Store.get().plan?.answers||{}; const wt=phaseWeights(L);
  if(key==='intro'){ const learn=X?.learn||(P?P.s.map(x=>x[0]):T(lg,'canDef')); const before=(X?.before||[]).map(([t,why])=>{ const l=lessonByTitle(t,'ai-foundations'); return l?`<a class="link-card" href="#/lesson/${l.id}"><span class="kick">${Store.get().done[l.id]?'✓ '+$t('lesso.done'):$t('lesso.before_this_lesson')}</span><b>${esc(lTitle(l))}</b><span class="xs t2">${esc(why)}</span></a>`:'' }).join('');
    h=`<div class="l7-hero panel pad" data-float="2"><span class="kick">${T(lg,'lesson')} ${L.idx+1} · ${T(lg,'module')} ${L.module+1} · ≈ ${L.mins} ${T(lg,'min')}</span>${X?`<p class="l7-hook">${esc(X.hook)}</p>`:''}<p class="lead-blk" style="margin-top:12px">${esc(lead)}</p>${X?`<p class="small t2" style="margin-top:10px">${$t('lesso.keep_your_answer')}</p>`:''}</div>
    <div class="grid g2 blk"><div class="panel pad"><b>${T(lg,'can')}</b><ul class="l7-list">${learn.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></div>
      <div class="panel pad"><b>${$t('lesso.lesson_path')} · ≈ ${L.mins} ${T(lg,'min')}</b><ol class="l7-steps">${LX.keys.map(k=>`<li class="${phOK(L.id,k)?'done':''}"><span>${esc(phName(L,k))}<span class="xs muted" style="display:block">${esc(phBlurb(L,k))}</span></span><em>${wt[k]} ${T(lg,'min')}</em></li>`).join('')}</ol></div></div>
    ${A.taskText?`<div class="blk callout"><b style="color:var(--text)">${$t('lesso.your_task_in')}:</b> ${esc(A.taskText)}. ${$t('lesso.in_practice_and')}</div>`:A.role?`<div class="blk callout"><b style="color:var(--text)">${$t('lesso.for_your_work')}:</b> ${$t('lesso.keep_the_examples',[A.role,A.industry?` ${$t('lesso.i_otrasli')}${A.industry}»`:'',A.industry?` in “${A.industry}”`:''])}</div>`:''}
    ${before?`<div class="blk"><b class="small">${$t('lesso.helpful_before_this')}</b><div class="link-grid">${before}</div></div>`:''}
    <div class="blk" id="pexHost"></div>` }
  if(key==='video'){ h=`<div id="mediaTop"></div><div class="chips media-tabs" id="mediaTabs" role="tablist"></div><div id="mediaHost" data-media><div class="skeleton" style="aspect-ratio:16/9;border-radius:var(--r-lg)"></div></div>${B.filter(b=>b.type==='videos').map(b=>videoBlock(b.list,b.q,lg)).join('')}` }
  if(key==='podcast') h=`<p class="t2" style="margin-bottom:var(--s4)">${$t('lesso.a_live_conversation')}</p><div id="podHost" data-media></div>`;
  if(key==='theory'){ const st=theorySteps(L), s=st[sub]; const seen=Work.get(L.id).subSeen||{};
    const nav=st.length>1?`<nav class="t-sub" aria-label="${$t('lesso.theory_parts')}">${st.map((x,i)=>`<button class="sn ${i===sub?'cur':''} ${seen[i]||i<sub?'seen':''}" data-sub="${i}" title="${esc(x.h)}" aria-current="${i===sub}"><i>${i+1}</i><span>${esc(x.h)}</span></button>`).join('')}</nav>`:'';
    let body='';
    if(s.k==='sec') body=`<article class="blk sec-blk l7-sec" id="sec-${s.ref}"><div class="row between" style="gap:10px;flex-wrap:wrap"><span class="kick">${$t('lesso.part_2')} ${sub+1} ${$t('lesso.of')} ${st.length}${s.x?' · '+$t('lesso.in_depth'):''}</span><button type="button" class="btn sm ghost" data-explain="${esc(s.h)}" title="${$t('lesso.shows_a_plain')}">🐢 ${$t('lesso.explain_it_simpler')}</button></div><h2>${esc(s.h)}</h2>${splitSent(s.p).reduce((a,x,i)=>{ if(i%3===0) a.push(x); else a[a.length-1]+=' '+x; return a },[]).map(p=>`<p>${esc(p)}</p>`).join('')}</article>${sub===1?pauseHtml(L):''}${s.micro?microHtml(L,s.micro,s.mi):''}`;
    if(s.k==='widget') body=`<div class="blk"><span class="kick">${$t('lesso.interactive')}</span><h2 class="h3" style="margin:6px 0 14px">${esc(s.h)}</h2><div class="panel pad" data-widget="${s.w}"></div></div>`;
    if(s.k==='case') body=`${renderBlock({type:'case',...P.cs},0,L)}${X?`<div class="blk callout">${$t('lesso.recall_the_situation')}: <i>${esc(X.hook)}</i> ${$t('lesso.compare_your_answer')}</div>`:''}`;
    if(s.k==='tools'){ const errs=[...P.err,...(X?X.err2:[])]; body=`<div class="blk"><span class="kick">${$t('lesso.what_to_avoid')}</span><h2 class="h3" style="margin:6px 0 12px">${T(lg,'mistakes')}</h2><ol class="mistakes num">${errs.map(e=>`<li>${esc(e)}</li>`).join('')}</ol></div>
      <div class="blk"><span class="kick">${$t('lesso.take_these_to')}</span><h2 class="h3" style="margin:6px 0 0">${$t('lessoexpor.working_templates')}</h2></div>${[P.tpl,...(X?X.tpl2:[])].filter(Boolean).map(t=>renderBlock({type:'tpl',...t},0,L)+`<div class="row" style="margin:-18px 0 0;justify-content:flex-end"><a class="btn sm ghost" href="#/practice?p=${encodeURIComponent(t.text)}">${$t('lesso.open_in_the')} →</a></div>`).join('')}
      ${A.role||A.taskText?`<div class="blk callout">${$t('lesso.try_filling_a')}${A.taskText?`: «${esc(A.taskText)}»`:''}. ${$t('lesso.you_will_test')}</div>`:''}` }
    if(s.k==='blocks'){ let sc=0; body=B.map((b,bi)=>{ if(!THEORY_TYPES.includes(b.type)) return ''; let x=renderBlock(b,bi,L); if(b.type==='section'&&++sc===2) x+=pauseHtml(L); return x }).join('') }
    h=nav+body }
  if(key==='deep'&&X){ const card=(t,why,kick,slug)=>{ const l=lessonByTitle(t,slug||'ai-foundations'); if(!l) return ''; return `<a class="link-card" href="#/lesson/${l.id}"><span class="kick">${kick}</span><b>${esc(lTitle(l,lg))}</b><span class="xs t2">${esc(why)}</span>${slug?`<span class="xs muted">${esc(cTitle(courseBy(slug)))}</span>`:''}</a>` };
    h=`<div class="blk"><span class="kick">${$t('deck.why_it_works')}</span><h2 class="h3" style="margin:6px 0 12px">${$t('lesso.the_mechanics')}</h2>${X.why.map(p=>`<p class="t2 l7-p">${esc(p)}</p>`).join('')}</div>
    <div class="blk"><span class="kick">${$t('lessoexpor.what_if')}</span><h2 class="h3" style="margin:6px 0 12px">${$t('lesso.edge_cases')}</h2>${X.edge.map(([q,a],i)=>`<details class="edge" ${i===0?'open':''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
    <div class="blk"><span class="kick">${$t('lesso.connections')}</span><h2 class="h3" style="margin:6px 0 12px">${$t('lesso.how_this_lesson')}</h2><div class="link-grid">${X.before.map(([t,w])=>card(t,w,$t('lesso.before_this'))).join('')}${X.after.map(([t,w])=>card(t,w,$t('lesso.after_this'))).join('')}${X.see.map(([sl,t,w])=>card(t,w,$t('lesso.see_also'),sl)).join('')}</div></div>
    ${X.read.length?`<div class="blk"><span class="kick">${$t('lessoexpor.further_reading')}</span><div class="stack" style="gap:8px;margin-top:10px">${X.read.map(([t,u,s])=>`<a class="link-card ext" href="${esc(u)}" target="_blank" rel="noopener" data-ext><b>${esc(t)} ↗</b><span class="xs muted">${esc(s)}</span></a>`).join('')}</div></div>`:''}` }
  if(key==='check'){ const s=quizStats(L); let qi=0; const qs=B.map((b,bi)=>b.type==='quiz'?{b,bi,qi:qi++}:null).filter(Boolean);
    h=`<p class="t2">${T(lg,'checkIntro',{need:s.need,n:s.n})} ${$t('lesso.every_wrong_option')}</p>`+qs.map(x=>quizCard(L,x.b,x.bi,x.qi,qs.length)).join('')+`<p class="small" id="checkState" style="margin-top:8px"></p>` }
  if(key==='practice') h=`${lessonType(L)==='practical'?`<div class="blk callout" style="margin-top:0"><b style="color:var(--text)">${$t('lesso.try_it_yourself')}</b> ${$t('lesso.write_the_prompt')}</div>`:''}${sandboxHtml(L)}`;
  if(key==='lab') h=B.map((b,bi)=>b.type==='lab'?renderBlock(b,bi,L):'').join('');
  if(key==='summary'){ const s=quizStats(L); const lab=(Store.get().labs||{})[L.id]; const runs=(Work.get(L.id).runs||[]).length; const nx=nextLessonOf(L); const NX=nx?proX(nx):null; const done=!!Store.get().done[L.id];
    const pts=P?[...P.s,...(X?X.sx:[])].slice(0,6).map(([hh,p])=>`**${hh}.** ${splitSent(p)[0]}`):B.filter(b=>b.type==='text').flatMap(b=>b.paras.map(p=>splitSent(p)[0]));
    const card=(t,why,kick,slug)=>{ const l=lessonByTitle(t,slug||'ai-foundations'); return l?`<a class="link-card" href="#/lesson/${l.id}"><span class="kick">${kick}</span><b>${esc(lTitle(l,lg))}</b><span class="xs t2">${esc(why)}</span></a>`:'' };
    h=`<div class="blk takeaways md" style="margin-top:0">${MD('**'+T(lg,'sumH')+'**\n'+pts.map(x=>'- '+x).join('\n'))}</div>
    <div class="grid g3 blk">${[[T(lg,'sumQuiz'),`${s.ok}/${s.n}`,s.ok>=s.need],[T(lg,'sumLab'),lab?.best!=null?lab.best+'/100':'—',lab?.best>=70],[T(lg,'sumRuns'),runs,runs>0]].map(([k,v,ok])=>`<div class="tile stat"><span class="xs muted">${k}</span><b style="color:${ok?'var(--ok)':'inherit'}">${v}</b></div>`).join('')}</div>
    <div class="blk"><label class="label" for="reflIn">${T(lg,'refl')}</label><textarea class="textarea" id="reflIn" placeholder="${T(lg,'reflPh')}">${esc(Work.get(L.id).reflection||'')}</textarea></div>
    <div class="blk panel pad row between done-card"><div><b>${done?T(lg,'lessonDone'):T(lg,'finish')}</b><p class="small muted">${done?$t('lesso.lesson_complete_you'):$t('lesso.mark_it_complete')}</p></div><button class="btn primary" id="l7Complete" data-act="complete" data-id="${L.id}" data-next="${nx?nx.id:''}">${done?(nx?T(lg,'nextBtn')+' →':T(lg,'toCourse')):T(lg,'completeBtn')+' ✓'}</button></div>
    ${nx?`<div class="blk panel pad next-card"><span class="kick">${$t('lesso.next_lesson')}</span><h3 class="h3" style="margin:6px 0 4px">${esc(lTitle(nx))}</h3><p class="xs muted">≈ ${nx.mins} ${T(lg,'min')} · ${PHASES_FOR(nx).length} ${$t('lesso.steps')}</p>${NX?`<b class="small" style="display:block;margin-top:12px">${$t('lesso.you_will_learn')}</b><ol class="l7-list num">${NX.learn.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:''}
      <div class="row" style="margin-top:14px"><button class="btn primary" data-act="complete" data-id="${L.id}" data-next="${nx.id}">${$t('lesso.start_the_next')} →</button><button class="btn ghost" id="l7Break">☕ ${$t('lesso.take_a_break')}</button></div></div>`:''}
    ${X?`<div class="blk"><b class="small">${$t('lesso.where_to_go')}</b><div class="link-grid" style="margin-top:10px">${X.after.map(([t,w])=>card(t,w,$t('lesso.after_this_lesson'))).join('')}${X.see.map(([sl,t,w])=>card(t,w,$t('lesso.see_also'),sl)).join('')}</div></div>`:''}
    <div class="blk row" style="gap:8px"><button class="btn sm" data-l7dl="md">⤓ ${$t('lesso.notes_md')}</button><button class="btn sm ghost" data-l7dl="pod">⤓ ${$t('lesso.podcast_transcript')}</button><button class="btn sm ghost" data-l7dl="html">⤓ ${$t('lesso.offline_lesson_html_2')}</button></div>` }
  host.innerHTML=`<div class="phase-card">${h}</div>`;
  /* привязки */
  if(key==='intro') bindPex(L);
  if(key==='video') mountVideoPhase(L);
  if(key==='podcast') mountPodcast7($('#podHost'),L);
  if(key==='theory'){ mountWidgets(host); bindMicro(host,L); $$('[data-sub]',host).forEach(b=>b.onclick=()=>l7Sub(+b.dataset.sub)); const sn=$('.sn.cur',host); if(sn) sn.parentElement.scrollLeft=sn.offsetLeft-40 }
  if(key==='check') bindCheck(host,L);
  if(key==='practice') bindSandbox(host,L);
  if(key==='lab'){ const lb=B.find(b=>b.type==='lab'); if(lb){ bindLab(host,L,lb); const sb=$('[data-lab-submit]',host); sb&&sb.addEventListener('click',()=>{ window.__labSnap={lid:L.id,attempts:(Work.get(L.id).attempts||[]).slice(),labs:JSON.parse(JSON.stringify((Store.get().labs||{})[L.id]||null)),xp:Store.get().xp,portfolio:Store.get().portfolio,phk:{...((Store.get().phk||{})[L.id]||{})},ph:JSON.parse(JSON.stringify((Store.get().phases||{})[L.id]||null))} },true) } }
  if(key==='summary'&&lessonLang(L)==='ru'){ const fu=FollowUp.html('lesson'), tk=$('.takeaways'); if(fu&&tk) tk.parentElement.insertAdjacentHTML('beforeend',fu) }
  if(key==='summary'){ const r=$('#reflIn'); let t; r.oninput=()=>{ SaveInd.set('saving'); clearTimeout(t); t=setTimeout(()=>Keeper.save(L.id,{reflection:r.value}),300) }; const br=$('#l7Break'); br&&(br.onclick=()=>{ Keeper.flushAll(); toast($t('lesso.lesson_saved_come')); Router.go('#/dashboard') }) }
  $$('[data-l7dl]',host).forEach(b=>b.onclick=()=>l7Download(L,b.dataset.l7dl));
  bindVideos(host); Phys.scan(host); drawSlow(L) }
function l7Download(L,kind){ const nm=fileSlug(lTitle(L)); if(kind==='md') saveFile(`${nm}.md`,lessonMarkdown(L)); if(kind==='pod') saveFile(`podcast-${nm}.md`,podMarkdown(L)); if(kind==='html') saveFile(`${nm}-offline.html`,lessonOfflineHtml(L),'text/html') }

/* видеоэтап: настоящий плеер, если запись есть; иначе честная заглушка + «слайды + транскрипт» */
async function mountVideoPhase(L){ const src=await MediaStore.video(L); const top=$('#mediaTop'), tabsEl=$('#mediaTabs'), host=$('#mediaHost'); if(!host) return;
  const hasPod=!LX.keys.includes('podcast')&&!LessonMode.simple(); const tabs=[...(src?[['video',$t('lesso.video')]]:[]),['slides',$t('lesso.slides_transcript')],...(hasPod?[['podcast',$t('lesso.two_voice_podcast')]]:[])];
  if(!src) top.innerHTML=`<div class="vp-ph panel"><div class="vp-ph-poster" style="background-image:url(&quot;${posterSvg(L)}&quot;)"><span class="badge warn">${$t('lesso.video_in_production')}</span></div><div class="vp-ph-body"><b>${$t('lesso.the_recording_for')}</b><p class="small t2">${$t('lesso.meanwhile_the_lesson')}</p>
    <div class="row" style="margin-top:10px"><button class="btn sm" id="vNotify">${Store.get().sig?.notifyVideo?.includes(L.id)?'✓ '+$t('lesso.we_ll_notify'):'🔔 '+$t('lesso.notify_me_when')}</button><label class="btn sm ghost" style="cursor:pointer">⤒ ${$t('lesso.upload_a_video')}<input type="file" hidden accept="video/mp4,video/webm" id="vUp"></label><a class="btn sm ghost" href="#/studio">${$t('lesso.for_authors_studio')} →</a></div></div></div>`;
  const pos=Work.get(L.id).pos||{}; let tab=window.__l7tab||pos.mtab; window.__l7tab=null; if(!tabs.some(t=>t[0]===tab)) tab=src?'video':'slides';
  const mount=t=>{ host.__stop&&host.__stop(); MediaCtl.clear(); tab=t; tabsEl.innerHTML=tabs.map(([k,l])=>`<button class="chip" role="tab" data-mt="${k}" aria-pressed="${k===t}">${l}</button>`).join(''); $$('[data-mt]',tabsEl).forEach(b=>b.onclick=()=>mount(b.dataset.mt)); Keeper.pos(L.id,{mtab:t});
    if(t==='video') mountVideo(host,L,src,()=>{ toast($t('lesso.this_recording_can')); tabs.splice(0,1); mount('slides') });
    else if(t==='podcast') mountPodcast7(host,L); else mountDeck(host,L) };
  mount(tab);
  const nb=$('#vNotify'); nb&&(nb.onclick=()=>{ const s=Store.get(); const list=[...new Set([...(s.sig?.notifyVideo||[]),L.id])]; Store.set({sig:{...(s.sig||{}),notifyVideo:list}}); Signals.log('notify_video',{lid:L.id}); nb.textContent='✓ '+$t('lesso.we_ll_notify'); toast($t('lesso.as_soon_as')) });
  const up=$('#vUp'); up&&(up.onchange=async()=>{ const f=up.files[0]; if(!f) return; if(!/^video\//.test(f.type)){ toast($t('lesso.please_choose_an')); return } top.innerHTML=`<div class="skeleton" style="height:120px"></div><p class="xs muted" style="margin-top:6px">${$t('lesso.uploading')}</p>`; const r=await MediaStore.upload(L,'video',f);
    toast(r.where==='cloud'?$t('lesso.video_published_to'):r.where==='local'?$t('lesso.video_saved_on'):$t('lesso.video_attached_until')); window.__l7tab='video'; l7Show(LX.ph) }) }

/* микро-проверки внутри теории */
function microHtml(L,m,mi){ const [q,opts,a,ex]=m; const lg=lessonLang(L); const ans=(Work.get(L.id).micro||{})[mi];
  return `<div class="blk micro panel pad" data-micro="${mi}" data-a="${a}" data-ex="${esc(ex)}"><div class="row between"><span class="kick">✦ ${$t('lesso.quick_check')}</span><span class="xs muted">${$t('lesso.not_graded')}</span></div><p class="mq">${esc(q)}</p><div>${opts.map((o,i)=>`<button class="quiz-opt ${ans!=null&&i===a?'right':''} ${ans===i&&i!==a?'wrong':''}" data-mo="${i}"><span class="k">${'ABC'[i]}</span>${esc(o)}</button>`).join('')}</div><div class="small" data-mfb style="margin-top:10px">${ans!=null?(ans===a?`<b style="color:var(--ok)">${T(lg,'right')}</b> `:`<b style="color:var(--warn)">${T(lg,'wrong')}</b> `)+esc(ex):''}</div></div>` }
function bindMicro(root,L){ const lg=lessonLang(L); $$('[data-micro]',root).forEach(box=>{ const a=+box.dataset.a, mi=box.dataset.micro; $$('[data-mo]',box).forEach(b=>b.onclick=()=>{ const i=+b.dataset.mo; $$('[data-mo]',box).forEach(x=>x.classList.remove('right','wrong')); b.classList.add(i===a?'right':'wrong'); if(i!==a) $(`[data-mo="${a}"]`,box).classList.add('right');
    const w=Work.get(L.id); const miss=i===a?0:(w.microMiss||0)+1; Keeper.save(L.id,{micro:{...(w.micro||{}),[mi]:i},microMiss:miss}); Signals.log(i===a?'micro_ok':'micro_bad');
    const fb=$('[data-mfb]',box); fb.innerHTML=(i===a?`<b style="color:var(--ok)">${T(lg,'right')}</b> `:`<b style="color:var(--warn)">${T(lg,'wrong')}</b> `)+esc(box.dataset.ex);
    if(miss>=2&&!Work.get(L.id).slow){ fb.insertAdjacentHTML('beforeend',`<div class="callout" style="margin-top:10px">${$t('lesso.two_misses_in')} <button class="btn sm" data-slow-on>🐢 ${$t('lesso.explain_it_simply')}</button> <button class="btn sm ghost" data-ask-tutor>${$t('tsnote.ask_the_tutor')}</button></div>`); $('[data-slow-on]',fb).onclick=()=>toggleSlow(true); $('[data-ask-tutor]',fb).onclick=()=>askTutor($t('lesso.i_m_confused',[$('.mq',box).textContent])) }
    Effects.play(i===a?'success':'error',b); l7Update() }) }) }

/* проверка: разбор каждого неверного варианта + ссылка на раздел */
function quizCard(L,b,bi,qi,n){ const lg=lessonLang(L); const k=L.id+':'+bi; const ans=(Store.get().qAns||{})[k]; const ok=Store.get().quiz[k]!==undefined;
  return `<div class="blk panel pad qcard" data-q7="${bi}" data-qi="${qi}" data-a="${b.a}" data-ex="${esc(b.ex||'')}"><div class="row between"><span class="xs muted">${$t('lesso.question')} ${qi+1} ${$t('lesso.of')} ${n}</span>${ok?`<span class="badge ok">✓ ${$t('lesso.counted')}</span>`:''}</div><p style="font-weight:600;margin:8px 0 6px">${esc(b.q)}</p>${b.opts.map((o,i)=>`<button class="quiz-opt ${ok&&i===b.a?'right':''} ${ans===i&&i!==b.a?'wrong':''}" data-opt="${i}"><span class="k">${'ABCD'[i]}</span>${esc(o)}</button>`).join('')}<div class="small" data-fb style="margin-top:10px;min-height:1.2em">${ok?`<b style="color:var(--ok)">${T(lg,'right')}</b> ${esc(b.ex||'')}`:''}</div></div>` }
function bindCheck(root,L){ const lg=lessonLang(L); const X=proX(L); const st=theorySteps(L);
  const upd=()=>{ const s=quizStats(L); const el=$('#checkState'); if(el) el.innerHTML=s.ok>=s.need?`<b style="color:var(--ok)">${T(lg,'checkPass',{ok:s.ok,n:s.n})}</b>`:T(lg,'checkNeed',{ok:s.ok,n:s.n,need:s.need}); l7Update() };
  $$('[data-q7]',root).forEach(qz=>{ const a=+qz.dataset.a, qi=+qz.dataset.qi; const k=L.id+':'+qz.dataset.q7; $$('[data-opt]',qz).forEach(b=>b.addEventListener('click',()=>{ const i=+b.dataset.opt; $$('[data-opt]',qz).forEach(x=>x.classList.remove('right','wrong')); b.classList.add(i===a?'right':'wrong');
    Store.set(s=>({qAns:{...(s.qAns||{}),[k]:i}})); if(i!==a&&!(Store.get().review||{})[k]) reviewAdd(k);
    const why=X?.quizWhy?.[qi]; let fb;
    if(i===a) fb=`<b style="color:var(--ok)">${T(lg,'right')}</b> ${esc(qz.dataset.ex)}`;
    else { const ref=why?secRef(why.sec):null; const target=ref?st.find(s=>s.ref===ref):null; if(ref) LX.weak=ref;
      fb=`<b style="color:var(--warn)">${T(lg,'wrong')}</b> ${esc(why?.why?.[i]||T(lg,'wrongHint'))}${target?`<div style="margin-top:8px"><button class="btn sm ghost" data-goto="${ref}">↩ ${$t('lesso.review')}: «${esc(target.h)}»</button> <span class="xs muted">${$t('lesso.added_to_your')}</span></div>`:''}` }
    $('[data-fb]',qz).innerHTML=fb; const g=$('[data-goto]',qz); g&&(g.onclick=()=>l7Show(LX.keys.indexOf('theory'),{sub:subByRef(L,g.dataset.goto)}));
    if(i===a&&Store.get().quiz[k]===undefined){ Store.set(s=>({quiz:{...s.quiz,[k]:1}})); addXP(XP_RULES.quiz,$t('lesso.quiz')) } Phys.pop(qz); Effects.play(i===a?'success':'error',b); Signals.log(i===a?'quiz_ok':'quiz_bad'); upd() })) }); upd() }

/* медленный режим: «совсем просто» под текущим этапом */
function slowHtml(L){ const X=proX(L); const lg=lessonLang(L);
  const ask=`<button class="btn sm" data-slow-ask>${$t('lesso.ask_the_tutor')}</button>`;
  if(X){ const s=X.slow; return `<div class="slow panel pad"><div class="row between"><span class="kick">🐢 ${$t('lesso.in_plain_words')}</span><button class="btn sm ghost" data-slow-off>${$t('lesso.hide')}</button></div><p class="slow-an">${esc(s.analogy)}</p><b class="small">${$t('lesso.step_by_step')}</b><ol class="l7-list num">${s.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><b class="small" style="display:block;margin-top:12px">${$t('lesso.beginner_questions')}</b>${s.faq.map(([q,a])=>`<details class="edge"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}<div style="margin-top:12px">${ask}</div></div>` }
  const first=(lessonBlocks(L).find(b=>b.type==='text')?.paras||[lTitle(L)])[0];
  return `<div class="slow panel pad"><div class="row between"><span class="kick">🐢 ${$t('lesso.in_plain_words')}</span><button class="btn sm ghost" data-slow-off>${$t('lesso.hide')}</button></div><p class="slow-an">${$t('lesso.the_core_idea')}: ${esc(splitSent(first)[0])}</p><ol class="l7-list num"><li>${$t('lesso.reread_the_part')}</li><li>${$t('lesso.retell_it_to')}</li><li>${$t('lesso.ask_the_tutor_2')}</li></ol>${ask}</div>` }
function drawSlow(L){ const host=$('#slowHost'); if(!host) return; const on=!!Work.get(L.id).slow&&!LX?.inter; host.innerHTML=on?slowHtml(L):''; $('#slowBtn')?.setAttribute('aria-pressed',on);
  if(on){ $('[data-slow-off]',host).onclick=()=>toggleSlow(false); $('[data-slow-ask]',host).onclick=()=>askTutor(LX&&LX.slowSec?$t('lesso.explain_the_part',[LX.slowSec,lTitle(L)]):$t('lesso.explain_0_very',[lTitle(L)])) } }
function toggleSlow(force){ if(!LX) return; const L=LX.L; const on=force!=null?force:!Work.get(L.id).slow; Keeper.save(L.id,{slow:on}); if(on){ Signals.log('slow_mode_on',{lid:L.id}); toast($t('lesso.slow_mode_the')) } drawSlow(L); if(on) setTimeout(()=>{ const el=$('#slowHost .slow'), box=scrollBox(); if(!el) return; const r=el.getBoundingClientRect(); if(r.top>innerHeight*.75) box===document.scrollingElement?window.scrollBy({top:r.top-innerHeight*.35,behavior:REDUCED?'auto':'smooth'}):box.scrollBy({top:r.top-innerHeight*.35,behavior:REDUCED?'auto':'smooth'}) },60) }

/* заметки: история изменений и заметки к моментам */
function bindNotes7(L){ const na=$('#noteArea'); let nt, lastSnap=Date.now(), prev=na.value;
  na.addEventListener('input',()=>{ clearTimeout(nt); $('#noteSaved').textContent=T(lessonLang(L),'saving'); SaveInd.set('saving'); nt=setTimeout(()=>{ const patch={notes:na.value}; if(prev&&prev!==na.value&&Date.now()-lastSnap>60000){ lastSnap=Date.now(); patch.notesHist=[{t:Date.now(),text:prev},...(Work.get(L.id).notesHist||[])].slice(0,30) } prev=na.value; Keeper.save(L.id,patch); $('#noteSaved').textContent=T(lessonLang(L),'saved') },300) });
  na.addEventListener('blur',()=>{ const h=Work.get(L.id).notesHist||[]; if(na.value&&(!h[0]||h[0].text!==na.value)&&Date.now()-(h[0]?.t||0)>20000) Keeper.save(L.id,{notesHist:[{t:Date.now(),text:na.value},...h].slice(0,30)}) });
  $('#noteHist').onclick=()=>{ const h=Work.get(L.id).notesHist||[]; openModal(`<h2 class="h3">${$t('lesso.notes_history')}</h2><p class="xs muted" style="margin:6px 0 12px">${$t('lesso.versions_are_saved')}</p>${h.length?h.map((x,i)=>`<div class="tile" style="margin-top:8px"><div class="row between"><span class="xs muted">${new Date(x.t).toLocaleString(lessonLang(L)==='en'?'en-GB':'ru-RU')}</span><button class="btn sm" data-rest="${i}">${$t('lesso.restore')}</button></div><p class="small t2" style="margin-top:6px;white-space:pre-wrap;max-height:120px;overflow:auto">${esc(x.text.slice(0,600))}</p></div>`).join(''):`<p class="small muted">${$t('lesso.no_versions_yet')}</p>`}`,$t('lesso.notes_history'));
    $$('[data-rest]').forEach(b=>b.onclick=()=>{ const cur=na.value; const v=h[+b.dataset.rest].text; na.value=v; Keeper.save(L.id,{notes:v,notesHist:[{t:Date.now(),text:cur},...h].slice(0,30)}); closeAll(); undoToast($t('lesso.notes_restored'),()=>{ na.value=cur; Keeper.save(L.id,{notes:cur}) }) }) };
  const icon={video:'▶',slides:'▤',podcast:'◉'};
  window.__l7notes=()=>{ const box=$('#tsList'); if(!box) return; const list=TsNotes.list(L.id); box.innerHTML=list.length?list.map(n=>`<div class="tsn"><button class="tsn-go" data-tj="${n.id}" title="${$t('lesso.jump_to_this')}">${icon[n.src]||'•'} ${esc(n.label)}</button><span class="small">${esc(n.text)}</span><button class="btn sm ghost icon" data-td="${n.id}" aria-label="${$t('lesso.delete')}">✕</button></div>`).join(''):`<p class="xs muted" style="margin-top:6px">${$t('lesso.press_note_in')}</p>`;
    $$('[data-tj]',box).forEach(b=>b.onclick=()=>{ const n=list.find(x=>x.id===b.dataset.tj); jumpToMoment(L,n.src,n.t) }); $$('[data-td]',box).forEach(b=>b.onclick=()=>{ TsNotes.del(L.id,b.dataset.td); window.__l7notes() }) };
  window.__l7notes() }
function jumpToMoment(L,src,t){ window.__l7seek=t; if(src==='podcast'&&LX.keys.includes('podcast')){ l7Show(LX.keys.indexOf('podcast')); return } window.__l7tab=src==='video'?'video':src==='podcast'?'podcast':'slides'; const vi=LX.keys.indexOf('video'); if(vi>=0) l7Show(vi); if(innerWidth<=1480) closeAll() }

/* горячие клавиши и тур */

Pages.lesson.after=(q,id)=>{ const L=LESSONS[id]; const keys=lessonKeys(L); if(window.__lessonId!==id){ window.__lessonId=id; window.__lessonT0=Date.now() }
  if((Store.get().setup||0)<4&&Auth.user){ Store.set({setup:4}); toast($t('lesso.registration_complete_')) }
  const pos=Work.get(id).pos||{}; const m=phMap(id); let pk=q.get('p'); if(pk!=null&&/^\d+$/.test(pk)) pk=LEGACY_PH[+pk]; if(pk&&!keys.includes(pk)&&PHASES_FOR(L).includes(pk)){ LessonMode.set('advanced'); toast($t('lesso.switched_to_advanced',[phName(L,pk)])); Router.render.keepScroll=true; Router.render(); return }
  if(!keys.includes(pk)) pk=null;
  const fu=keys.findIndex(k=>!m[k]); let ph=pk?keys.indexOf(pk):pos.ph&&keys.includes(pos.ph)?keys.indexOf(pos.ph):(fu<0?keys.length-1:fu);
  const sub=q.get('s')!=null?subByRef(L,q.get('s')):(pos.ph===keys[ph]?pos.sub||0:0); const scroll=!pk&&pos.ph===keys[ph]?pos.scroll||0:0;
  if(q.get('t')!=null) window.__l7seek=q.get('t'); if(q.get('tab')) window.__l7tab=q.get('tab');
  LX={L,id,keys,ph,sub:0,inter:false}; l7Show(ph,{sub,scroll}); if(!['video','podcast'].includes(keys[ph])){ window.__l7seek=null; window.__l7tab=null }
  if(pk||q.get('t')!=null||q.get('tab')||q.get('s')!=null){ try{ history.replaceState(null,'','#/lesson/'+id) }catch(e){ /* необязательная возможность браузера — без неё всё работает */ } lastRoute=parseRoute(location.hash) }
  /* «вернули туда, где остановились» */
  if(!pk&&pos.at&&(ph>0||sub>0)){ const w=Work.get(id); const bits=[`${$t('lesso.step_2')} «${phName(L,keys[ph])}»`]; if(keys[ph]==='theory') bits.push(`${$t('lesso.part')} ${sub+1}`); if(w.vid?.t>5) bits.push(`${$t('lesso.video_2')} ${fmtT(w.vid.t)}`); if(w.slide) bits.push(`${$t('slideplaye.slide_2')} ${w.slide+1}`); if(w.podT>3) bits.push(`${$t('lesso.podcast')} ${fmtT(w.podT)}`);
    $('#resumeHost').innerHTML=`<div class="resume-bar glass"><span class="small">↺ ${$t('lesso.picked_up_where')}: ${bits.join(' · ')}</span><span class="row" style="gap:6px"><button class="btn sm ghost" id="rsStart">${$t('lesso.restart_lesson')}</button><button class="btn sm ghost icon" id="rsX" aria-label="${$t('lesso.dismiss')}">✕</button></span></div>`;
    $('#rsStart').onclick=()=>{ $('#resumeHost').innerHTML=''; l7Show(0) }; $('#rsX').onclick=()=>$('#resumeHost').innerHTML='' }
  mountChat($('#tutorHost'),{key:'l_'+id,lessonId:id,greet:T(lessonLang(L),'tutorGreet',{t:lTitle(L)})});
  const rtab=pos.rtab||'tutor'; $$('.tab').forEach(t=>{ t.addEventListener('click',()=>{ $$('.tab').forEach(x=>x.setAttribute('aria-selected',x===t)); $$('[data-panel]').forEach(p=>p.hidden=p.dataset.panel!==t.dataset.tab); Keeper.pos(id,{rtab:t.dataset.tab}) }); if(t.dataset.tab===rtab&&rtab!=='tutor'){ $$('.tab').forEach(x=>x.setAttribute('aria-selected',x===t)); $$('[data-panel]').forEach(p=>p.hidden=p.dataset.panel!==rtab) } });
  bindNotes7(L); $$('#pRight [data-l7dl]').forEach(b=>b.onclick=()=>l7Download(L,b.dataset.l7dl));
  $$('#l7Path .ph').forEach(b=>b.onclick=()=>{ if(b.dataset.locked){ const fu2=keys.findIndex(k=>!phMap(id)[k]); toast($t('lesso.finish_0_first',[phName(L,keys[fu2])])); return } l7Show(+b.dataset.ph) });
  $$('[data-lmode]').forEach(b=>b.onclick=()=>{ const m=b.dataset.lmode; if(m===LessonMode.get()) return; LessonMode.set(m); Keeper.flushAll(); Router.render.keepScroll=true; Router.render(); toast(m==='simple'?$t('lesso.simple_mode_just_2'):$t('lesso.advanced_mode_all')) });
  $('#phPrev').onclick=l7Prev; $('#phNext').onclick=l7Next; $('#slowBtn').onclick=()=>{ if(LX) LX.slowSec=null; toggleSlow() }; $('#kbdBtn').onclick=showHotkeys; $('#kbdBtn2').onclick=showHotkeys; $('#tourBtn').onclick=()=>startTour(true);
  $('.content').style.setProperty('--rs',Store.get().textSize||1);
  const ps=$('#pScroll'), rp=$('#readProg'); let st; const onScroll=()=>{ const sc=scrollBox(); rp.style.width=Math.min(100,sc.scrollTop/Math.max(1,sc.scrollHeight-sc.clientHeight)*100)+'%'; clearTimeout(st); st=setTimeout(()=>{ if(LX&&LX.id===id) Keeper.pos(id,{scroll:Math.round(sc.scrollTop)}) },400) };
  ps.addEventListener('scroll',onScroll,{passive:true}); addEventListener('scroll',onScroll,{passive:true});
  const keysH=e=>{ const ae=document.activeElement; if(/INPUT|TEXTAREA|SELECT/.test(ae?.tagName)||ae?.isContentEditable||e.metaKey||e.ctrlKey||e.altKey||$('#modal.open')) return; const k=e.key.toLowerCase(); const mc=MediaCtl.active;
    if(mc&&(k===' '||k==='k'||k===$t('lesso.l'))){ e.preventDefault(); mc.toggle(); return } if(mc&&e.key==='ArrowRight'){ e.preventDefault(); mc.skip(5); return } if(mc&&e.key==='ArrowLeft'){ e.preventDefault(); mc.skip(-5); return }
    if(k==='f'||k===$t('lesso.a')){ e.preventDefault(); mc?mc.fs():Actions.focus($('[data-act=focus]')); return } if(mc&&(k==='m'||k===$t('lesso.text'))){ mc.mute(); return }
    if(k==='s'||k===$t('lesso.y')){ toggleSlow(); return } if(k==='n'||k===$t('lesso.t')){ l7Next(); return } if(k==='p'||k===$t('lesso.z')){ l7Prev(); return } };
  addEventListener('keydown',keysH);
  /* свайпы между шагами на телефоне */
  let tx0=null; const ts=e=>{ const t=e.touches[0]; tx0=e.target.closest('.deck,.vp,.pod2,textarea,input,.phases,.t-sub,.viz-table,pre,.chips,.tr')?null:[t.clientX,t.clientY,Date.now()] };
  const te=e=>{ if(!tx0) return; const t=e.changedTouches[0]; const dx=t.clientX-tx0[0], dy=t.clientY-tx0[1]; if(Math.abs(dx)>80&&Math.abs(dy)<50&&Date.now()-tx0[2]<600){ if(dx<0){ if(!$('#phNext').disabled) l7Next() } else l7Prev() } tx0=null };
  ps.addEventListener('touchstart',ts,{passive:true}); ps.addEventListener('touchend',te,{passive:true});
  Router.onLeave(()=>{ removeEventListener('scroll',onScroll); removeEventListener('keydown',keysH); Keeper.flushAll(); $$('.sel-bar,.hint-bub').forEach(x=>x.remove()); if(LX&&LX.id===id) LX=null });
  window.__l7upd=l7Update; SaveInd.set();
  /* предзагрузка следующего урока */
  const nx=nextLessonOf(L); const pre=()=>{ if(!nx) return; try{ lessonBlocks(nx); Deck.build(nx); theorySteps(nx); MediaStore.loadShared(nx.id) }catch(e){ ErrorLog.add('lesson',e,{warn:true}) } }; ('requestIdleCallback' in window)?requestIdleCallback(pre,{timeout:3000}):setTimeout(pre,1500);
  startTour() };
/* «Объясни проще» у каждого раздела теории: включает объяснение «совсем просто» (доступно сразу, не только после ошибок) */
document.addEventListener('click',e=>{ const b=e.target.closest('[data-explain]'); if(!b||!LX) return; LX.slowSec=b.dataset.explain; toggleSlow(true) });
