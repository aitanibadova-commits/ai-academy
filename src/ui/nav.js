/* ui/nav.js — Навигация: меню пользователя в шапке, поиск (Ctrl+K), компактная шапка при прокрутке. */
const SEARCH_STOP=new Set(['как','что','для','сделать','с','и','в','на','мне','это','ai','ии']);
/* searchCatalog: поиск по курсам, урокам, промптам, инструментам, проектам и моделям */
/* searchAll: каталог + «моменты уроков» (разделы теории, реплики подкаста, заметки к таймкодам) */
function searchAll(qs){ const r=searchCatalog(qs); if(!r) return r; const terms=qs.toLowerCase().split(/\s+/).map(stem).filter(t=>t.length>=3); if(!terms.length) return r; const hit=s=>{ s=String(s).toLowerCase(); return terms.reduce((a,t)=>a+(s.includes(t)?1:0),0) };
  const out=[]; Object.values(LESSONS).filter(L=>L.course==='ai-foundations'&&PRO[L.title]).forEach(L=>{ theorySteps(L).forEach((st,k)=>{ if(st.k!=='sec') return; const sc=hit(st.h)*2+hit(st.p); if(sc>=terms.length) out.push([sc,{ico:'¶',t:st.h,s:`${lTitle(L)} · ${tx('теория','theory')}`,go:`#/lesson/${L.id}?p=theory&s=${st.ref}`}]) });
    const X=proX(L); if(X&&PHASES_FOR(L).some(k=>k==='video'||k==='podcast')){ const tl=podTimeline(podLines(L)); X.pod.forEach(([,t],k)=>{ const sc=hit(t); if(sc>=Math.max(1,terms.length)&&sc>0) out.push([sc-.5,{ico:'◉',t:t.slice(0,90)+(t.length>90?'…':''),s:`${lTitle(L)} · ${tx('подкаст','podcast')} ${fmtT(tl[k])}`,go:`#/lesson/${L.id}?p=${PHASES_FOR(L).includes('podcast')?'podcast':'video'}&t=${Math.round(tl[k])}&tab=podcast`}]) }) }
    (Work.get(L.id).tsn||[]).forEach(n=>{ if(hit(n.text)) out.push([9,{ico:'✎',t:n.text,s:`${lTitle(L)} · ${n.label}`,go:`#/lesson/${L.id}?p=${n.src==='podcast'&&PHASES_FOR(L).includes('podcast')?'podcast':'video'}&t=${n.t}&tab=${n.src}`}]) }) });
  const key=CUR_LANG==='en'?'Lesson moments':'Моменты уроков'; return {[key]:out.sort((a,b)=>b[0]-a[0]).slice(0,5).map(x=>x[1]),...r} }
function searchCatalog(q){
  const terms=q.split(/\s+/).filter(w=>!SEARCH_STOP.has(w.toLowerCase().replace(/[^a-zа-яё0-9]/gi,''))).map(stem).filter(t=>t.length>=2);
  if(!terms.length) return null;
  const score=txt=>{ const s=txt.toLowerCase(); return terms.reduce((a,t)=>a+(s.includes(t)?1:0),0) };
  const syn={'презе':'презентац gamma slides','табли':'excel sheets табл','код':'coding cursor vibe'}; // простые синонимы
  terms.forEach(t=>{ if(syn[t]) syn[t].split(' ').forEach(x=>terms.push(stem(x))) });
  const pick=(arr,fn,n=4)=>arr.map(x=>[x,score(fn(x))]).filter(([,s])=>s>0).sort((a,b)=>b[1]-a[1]).slice(0,n).map(([x])=>x);
  return {
    Courses:pick(COURSES,c=>c.title+' '+c.desc+' '+c.models.join(' ')).map(c=>({ico:'◧',t:c.title,s:`${LEVEL_RU[c.level]} · ${c.lessonCount} уроков`,go:`#/course/${c.slug}`})),
    Lessons:pick(Object.values(LESSONS),l=>l.title+' '+courseBy(l.course).title).map(l=>({ico:'▸',t:l.title,s:courseBy(l.course).title,go:`#/lesson/${l.id}`})),
    Prompts:pick(PROMPTS,p=>p.title+' '+p.cat).map(p=>({ico:'✦',t:p.title,s:`Prompt · ${p.cat}`,go:`#/prompts?q=${encodeURIComponent(p.title)}`})),
    Tools:pick(TOOLS,t=>t.name+' '+t.cat+' '+t.desc+' '+t.uses.join(' ')).map(t=>({ico:'◉',t:t.name,s:t.desc,go:`#/tools?t=${t.slug}`})),
    Projects:pick(PROJECTS,p=>p.title+' '+p.desc).map(p=>({ico:'△',t:p.title,s:p.desc,go:`#/projects`})),
    Models:pick(MODELS,m=>m.name+' '+m.desc+' '+m.type).map(m=>({ico:'◈',t:m.name,s:m.type,go:`#/model/${m.slug}`}))
  };
}
/* ---------- Nav auth area ---------- */
function renderNavAuth(){ const u=Auth.user; const box=$('#navAuth'); if(!box) return; const lb=$('#langBtn'); if(lb) lb.textContent=prefLang().toUpperCase();
  const st={saved:['ok','Сохранено в облаке'],saving:['warn','Сохраняем…'],offline:['err','Нет связи — повторим автоматически'],local:['muted','Данные на этом устройстве']}[Vault.status]||['muted',''];
  box.innerHTML=u?`<span class="sync-dot ${st[0]}" title="${st[1]}" aria-label="${st[1]}"></span><button class="avatar" data-act="userMenu" aria-label="Меню профиля" aria-haspopup="true" style="overflow:hidden;padding:0">${u.avatar?`<img src="${esc(u.avatar)}" alt="" width="34" height="34" style="object-fit:cover">`:esc((Store.get().name||u.name||'?')[0].toUpperCase())}</button><a href="${Store.get().plan?'#/plan':'#/onboarding'}" class="btn primary start magnetic" style="height:38px">${Store.get().plan?'Мой план':'Собрать план'}</a>`
    :`<a href="#/login" class="btn ghost" style="height:38px">Войти</a><a href="#/signup" class="btn primary start magnetic" style="height:38px">Регистрация</a>`;
  const n=notifications().length; const dot=$('#notifDot'); if(dot) dot.hidden=!n||Store.get().notifsSeen===today()+':'+n; Phys.scan(box) }
/* ---------- Search UI ---------- */
function openSearch(){ $('#searchModal').classList.add('open'); $('#scrim').classList.add('open'); const i=$('#searchInput'); i.value=''; drawSearch(''); setTimeout(()=>i.focus(),50);
  /* промпты и «моменты уроков» ищутся по догружаемым данным — подгружаем их, пока человек печатает */
  const p=both(Content.ensureAll(),needData('prompts')); p&&p.then(()=>{ if($('#searchModal').classList.contains('open')&&i.value) drawSearch(i.value) }).catch(()=>{}) }
function drawSearch(q){
  const r=searchAll(q); const box=$('#searchResults');
  if(!r){ box.innerHTML=`<div class="sr-group"><h4>Популярные запросы</h4>${['Как сделать презентацию с AI?','Промпт для анализа кампании','Claude Code','AI агенты'].map(t=>`<div class="sr-item" data-q="${t}"><span class="sr-ico">⌕</span><span class="small">${t}</span></div>`).join('')}</div>`; return }
  const groups=Object.entries(r).filter(([,v])=>v.length);
  box.innerHTML=groups.length?groups.map(([k,v])=>`<div class="sr-group"><h4>${k}</h4>${v.map(x=>`<a class="sr-item" href="${x.go}" role="option"><span class="sr-ico">${x.ico}</span><span style="min-width:0"><span class="small" style="display:block">${esc(x.t)}</span><span class="xs muted" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(x.s)}</span></span></a>`).join('')}</div>`).join(''):`<div class="empty" style="margin:16px;border:0">Ничего не найдено. Попробуйте «презентация», «SQL» или «агент».</div>`;
}
$('#searchInput').addEventListener('input',e=>drawSearch(e.target.value));
$('#searchInput').addEventListener('keydown',e=>{ const items=$$('#searchResults .sr-item'); if(!items.length) return; let i=items.findIndex(x=>x.classList.contains('active'));
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){ e.preventDefault(); items[i]&&items[i].classList.remove('active'); i=e.key==='ArrowDown'?Math.min(items.length-1,i+1):Math.max(0,i-1); items[i].classList.add('active'); items[i].scrollIntoView({block:'nearest'}) }
  if(e.key==='Enter'){ const it=items[Math.max(0,i)]; if(it.dataset.q){ $('#searchInput').value=it.dataset.q; drawSearch(it.dataset.q) } else { closeAll(); location.hash=it.getAttribute('href') } } });
$('#searchResults').addEventListener('click',e=>{ const it=e.target.closest('[data-q]'); if(it){ $('#searchInput').value=it.dataset.q; drawSearch(it.dataset.q) } });
/* ---------- navbar compaction on scroll ---------- */
let navTick=false;
 addEventListener('scroll',()=>{ if(navTick) return; navTick=true; requestAnimationFrame(()=>{ $('#nav').classList.toggle('compact',scrollY>40); navTick=false }) },{passive:true});
