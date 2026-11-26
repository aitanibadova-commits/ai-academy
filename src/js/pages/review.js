/* ---------- Review (интервальное повторение ошибок) ---------- */
const BOX_DAYS=[1,3,7,14,30];
const addDays=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10);
function reviewAdd(key){ Store.set(s=>({review:{...(s.review||{}),[key]:{box:0,due:addDays(1)}}})) }
/* после завершения урока его вопросы (до трёх) встают в колоду: повторить завтра, затем через 3 и 7 дней (BOX_DAYS) —
   ответили верно → следующая ступень, ошиблись → снова завтра. Вопросы, уже стоящие в колоде, не трогаем. */
function reviewSeed(id){ const L=LESSONS[id]; if(!L) return 0; let B; try{ B=lessonBlocks(L) }catch(e){ ErrorLog.add('review-seed',e); return 0 }
  const R=Store.get().review||{}, add={}; B.forEach((b,bi)=>{ if(b.type==='quiz'&&!b.x&&Object.keys(add).length<3&&!R[id+':'+bi]) add[id+':'+bi]={box:0,due:addDays(1),seed:1} });
  if(Object.keys(add).length) Store.set(s=>({review:{...(s.review||{}),...add}})); return Object.keys(add).length }
function reviewDue(){ const r=Store.get().review||{}; return Object.entries(r).filter(([,v])=>v.due<=today()).map(([k])=>k) }
function quizByKey(k){ const [lid,bi]=k.split(':'); const L=LESSONS[lid]; if(!L) return null; const b=lessonBlocks(L)[+bi]; return b&&b.type==='quiz'?{L,b}:null }
Pages.review=()=>{ const due=reviewDue().filter(quizByKey); const total=Object.keys(Store.get().review||{}).length;
  return `<div class="wrap" style="max-width:760px"><h1 class="h1">${$t('revie.povtorenie')}</h1><p class="lead" style="margin-top:10px">${$t('revie.voprosy_v_kotoryh')}</p>
  <div class="row" style="margin:18px 0"><span class="badge iris">${$t('revie.segodnya')} ${due.length}</span><span class="badge">${$t('revie.vsego_v_kolode')} ${total}</span></div>
  <div id="revHost">${due.length?'':`<div class="empty">${$t('revie.na_segodnya_povtoreniy')}</div>`}</div></div>` };
Pages.review.after=()=>{ const due=reviewDue().filter(quizByKey); let i=0; const host=$('#revHost'); if(!due.length) return;
  const draw=()=>{ if(i>=due.length){ host.innerHTML=`<div class="empty" data-float="4"><b>${$t('revie.gotovo')}</b><p style="margin-top:6px">${$t('revie.vse_povtoreniya_na')}</p><a class="btn primary" style="margin-top:14px" href="#/dashboard">${$t('revie.v_kabinet')}</a></div>`; Phys.scan(host); return }
    const k=due[i]; const {L,b}=quizByKey(k);
    host.innerHTML=`<div class="panel pad review-card" style="--dir:1"><div class="row between"><span class="xs muted">${esc(lTitle(L))}</span><span class="xs muted">${i+1} / ${due.length}</span></div><p style="font-weight:600;margin:10px 0">${esc(b.q)}</p>${b.opts.map((o,j)=>`<button class="quiz-opt" data-j="${j}"><span class="k">${'ABCD'[j]}</span>${esc(o)}</button>`).join('')}<p class="small" data-fb style="margin-top:12px"></p><div class="row" style="justify-content:flex-end"><button class="btn primary" id="revNext" hidden>${$t('revie.dalshe')}</button></div></div>`;
    $$('[data-j]',host).forEach(btn=>btn.onclick=()=>{ const j=+btn.dataset.j; const ok=j===b.a; $$('[data-j]',host).forEach(x=>{ x.disabled=true; if(+x.dataset.j===b.a) x.classList.add('right') }); if(!ok) btn.classList.add('wrong');
      $('[data-fb]',host).innerHTML=(ok?$t('revie.b_style_color'):$t('revie.b_style_color_2'))+esc(b.ex||'');
      const cur=(Store.get().review||{})[k]||{box:0}; const box=ok?Math.min(4,cur.box+1):0;
      Store.set(s=>({review:{...(s.review||{}),[k]:{box,due:addDays(ok?BOX_DAYS[box]:1)}}})); Signals.log(ok?'review_ok':'review_bad'); if(ok) addXP(3,$t('revie.povtorenie_2'));
      $('#revNext').hidden=false; $('#revNext').focus() });
    $('#revNext').onclick=()=>{ i++; draw() } };
  draw() };

