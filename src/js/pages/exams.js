/* ---------- Exams ---------- */
const EXAM_PASS=70;
function examQuestions(mi){ const c=courseBy('ai-foundations'); const mods=mi==='final'?c.modules.slice(0,5):[c.modules[+mi-1]]; const qs=[];
  mods.forEach(m=>m.lessons.forEach(L=>{ const P=isPro(L)?proData(L):null; P&&P.quiz.forEach((q,qi)=>qs.push({L,q,qi})) }));
  let pool=qs; if(mi==='final'){ pool=qs.filter((_,k)=>k%2===0).slice(0,25) } return pool }
function seededShuffle(arr,seed){ const a=[...arr]; let h=seed; for(let i=a.length-1;i>0;i--){ h=Math.imul(h^(h>>>15),2246822507)>>>0; const j=h%(i+1); [a[i],a[j]]=[a[j],a[i]] } return a }
Pages.exam=(q,mi)=>{ const c=courseBy('ai-foundations'); if(!(mi==='final'||(+mi>=1&&+mi<=5))) return notFound(); const lg=courseLang('ai-foundations');
  const title=mi==='final'?T(lg,'examFinal'):`${T(lg,'exam')} ${String(mi).padStart(2,'0')}: ${mTitle(c,+mi-1)}`; const prev=(Store.get().exams||{})[mi];
  const seed=Date.now()%100000; const qs=seededShuffle(examQuestions(mi),seed);
  window.__exam={mi,qs,seed,start:Date.now()};
  return `<div class="wrap" style="max-width:860px"><a class="small muted" href="#/course/ai-foundations">${esc(cTitle(c))}</a>
  <div class="row between" style="margin:12px 0 6px;align-items:flex-end"><h1 class="h2">${esc(title)}</h1><span class="badge" id="examTimer">20:00</span></div>
  <p class="t2">${T(lg,'examMeta',{n:qs.length,p:EXAM_PASS})}${prev?` · ${T(lg,'labBest').toLowerCase()} ${prev.best}%`:''}</p>
  <form id="examForm" style="margin-top:22px">${qs.map(({q},k)=>{ const order=seededShuffle(q[1].map((_,j)=>j),seed+k); return `<fieldset class="panel pad exam-q"><legend class="xs muted">${T(lg,'examQ')} ${k+1}</legend><p style="font-weight:600;margin:0 0 8px">${esc(q[0])}</p>${order.map(j=>`<label class="quiz-opt" style="cursor:pointer"><input type="radio" name="q${k}" value="${j}" style="accent-color:var(--iris)"> ${esc(q[1][j])}</label>`).join('')}</fieldset>` }).join('')}
  <div class="row between exam-bar glass"><span class="small muted" id="examProg">${T(lg,'examAns',{k:0,n:qs.length})}</span><button class="btn primary" type="submit" id="examSubmit" disabled>${T(lg,'examSubmit')}</button></div></form></div>`; };
Pages.exam.after=(q,mi)=>{ const E=window.__exam; const f=$('#examForm'); const n=E.qs.length; const lg=courseLang('ai-foundations');
  const upd=()=>{ const a=new FormData(f); const k=[...a.keys()].length; $('#examProg').textContent=T(lg,'examAns',{k,n}); $('#examSubmit').disabled=k<n }; f.addEventListener('change',upd);
  const t=setInterval(()=>{ const left=Math.max(0,1200-Math.floor((Date.now()-E.start)/1000)); $('#examTimer').textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`; if(!left){ clearInterval(t); toast($t('exams.vremya_vyshlo_mozhno')) } },1000); Router.onLeave(()=>clearInterval(t));
  f.addEventListener('submit',e=>{ e.preventDefault(); clearInterval(t); const a=new FormData(f); let right=0; const res=E.qs.map(({L,q,qi},k)=>{ const v=+a.get('q'+k); const ok=v===q[2]; if(ok) right++; else { const bi=lessonBlocks(L).findIndex(b=>b.type==='quiz'&&b.q===q[0]); if(bi>=0) reviewAdd(L.id+':'+bi) } return {L,q,v,ok} });
    const pct=Math.round(right/n*100); const prev=(Store.get().exams||{})[mi]||{}; const passed=pct>=EXAM_PASS; const first=passed&&!prev.passed;
    Store.set(s=>({exams:{...(s.exams||{}),[mi]:{best:Math.max(prev.best||0,pct),passed:prev.passed||passed,date:today(),last:pct}}})); if(first) addXP(mi==='final'?250:100,$t('exams.ekzamen_sdan')); Signals.log('exam',{passed}); setTimeout(()=>Effects.play(passed?'finish':'error',$('#main .panel')),250);
    $('#main').innerHTML=`<div class="wrap page-enter" style="max-width:860px"><div class="panel pad" style="text-align:center" data-float="4"><div class="medal3d" style="${passed?'':'filter:grayscale(1);opacity:.5'}"></div><h1 class="h2">${passed?T(lg,'examPass'):T(lg,'examFail')}</h1><p class="lead" style="margin:8px auto 0">${right} ${$t('exams.iz')} ${n} · ${pct}${$t('exams.porog')} ${EXAM_PASS}%)</p><p class="small muted" style="margin-top:8px">${passed?$t('exams.rezultat_sohranen_v'):$t('exams.oshibki_dobavleny_v')}</p>
      <div class="row" style="justify-content:center;margin-top:18px"><a class="btn" href="#/review">${$t('exams.povtorit_oshibki')}</a><a class="btn primary" href="#/course/ai-foundations">${$t('commo.k_kursu')}</a></div></div>
      <h2 class="h3" style="margin:28px 0 12px">${T(lg,'examReview')}</h2>${res.map(({L,q,v,ok},k)=>`<div class="tile" style="margin-bottom:8px"><div class="row between"><b class="small">${k+1}. ${esc(q[0])}</b><span class="badge ${ok?'ok':'warn'}">${ok?T(lg,'ok'):T(lg,'err')}</span></div>${ok?'':`<p class="small" style="margin-top:6px;color:var(--err)">${T(lg,'yourAns')}: ${esc(q[1][v])}</p>`}<p class="small" style="margin-top:4px;color:var(--ok)">${T(lg,'correctAns')}: ${esc(q[1][q[2]])}</p><p class="xs t2" style="margin-top:4px">${esc(q[3])} · <a href="#/lesson/${L.id}" style="color:var(--ice)">«${esc(lTitle(L))}»</a></p></div>`).join('')}</div>`;
    window.scrollTo(0,0); Phys.scan($('#main')) }) };
function courseCert(c){ if(c.slug!=='ai-foundations') return {ok:courseProgress(c)===100,missing:[]}; const s=Store.get(); const miss=[];
  const lessonsLeft=allLessons(c).filter(l=>!s.done[l.id]).length; if(lessonsLeft) miss.push(`${$t('exams.zavershit_uroki_ostalo')} ${lessonsLeft}`);
  [1,2,3,4,5].forEach(m=>{ if(!(s.exams||{})[m]?.passed) miss.push(`${$t('exams.sdat_ekzamen_modulya')} ${m}`) });
  const cap=allLessons(c).find(l=>lessonMeta(l)?.capstone); if(!((s.labs||{})[cap.id]?.best>=70)) miss.push($t('exams.zaschitit_itogovyy_pro'));
  return {ok:!miss.length,missing:miss} }
