/* ---------- Store: состояние приложения ----------
   Одно состояние в памяти (Store.get / Store.set / Store.sub), а в localStorage оно лежит по частям — «слайсами»:
     aia:state:<uid>:user      имя, тема, язык, размер текста, звук и анимация
     aia:state:<uid>:progress  уроки, тесты, опыт, практика, лабораторные, экзамены, повторение, портфолио
     aia:state:<uid>:plan      план, программа, память методолога, курсы, сигналы обучения
     aia:state:<uid>:content   заметки, закладки, промпты, свои курсы, посты, библиотека, корзина
     aia:state:<uid>:ui        туры, режим урока, уведомления, черновики, отложенные вопросы
     aia:state:<uid>:misc      всё, что не попало в схему (новые поля) · :meta — время изменения (_ts)
   Store.set помечает только затронутые слайсы; запись — через 120 мс (несколько изменений подряд = одна запись)
   и сразу при уходе со страницы. Старый формат (один ключ aia:state:<uid>) переносится автоматически.
   В облако (Vault → документ state) уходит всё состояние, как раньше: Vault сам копит изменения и шлёт пачкой,
   формат облака не меняется. Правило источников данных — в шапке core/vault.js. */
const Store=(()=>{
  const P='aia:state:'; let uid=null; try{ uid=localStorage.getItem('aia:session') }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ }
const initial=()=>({name:'',xp:0,done:{},quiz:{},notes:{},bookmarks:[],savedPrompts:[],portfolio:[],practice:{},activity:{},projectsProgress:{},
    customCourses:[],customLessons:{},posts:[],lastLesson:null,curV:2,theme:'dark',notifsRead:false,achievements:[],plan:null,tasks:{},textSize:1,labs:{},exams:{},review:{},enrolled:{},phases:{},qAns:{},setup:0,lastPhase:{}});
  /* Типы полей проверяются при КАЖДОМ поступлении данных (загрузка, вход, синхронизация с облака, Store.set):
     поле, которое по умолчанию число, может быть только числом и т. д. Без этого испорченное или подделанное состояние
     (например, xp: "<img onerror=…>", записанное в облачную копию с другого устройства) попадало бы в разметку как HTML. */
  const DEF=initial(), WORD=/^[\w.-]{0,40}$/;
  const fit=o=>{ if(!o||typeof o!=='object'||Array.isArray(o)) return o; let r=null;
    for(const k of Object.keys(o)){ const v=o[k]; let w=v;
      if(k in DEF&&v!=null){ const d=DEF[k];
        if(typeof d==='number') w=Number.isFinite(+v)&&typeof v!=='object'?+v:d;
        else if(typeof d==='boolean') w=typeof v==='boolean'?v:!!v;
        else if(typeof d==='string') w=typeof v==='string'?v:d;
        else if(Array.isArray(d)) w=Array.isArray(v)?v:d;
        else if(d&&typeof d==='object') w=typeof v==='object'&&!Array.isArray(v)?v:d }
      if((k==='lang'||k==='lessonMode'||k==='theme')&&v!=null&&!(typeof v==='string'&&WORD.test(v))) w=undefined;
      if(w!==v){ r=r||{...o}; if(w===undefined) delete r[k]; else r[k]=w } }
    return r||o };
  const SLICES={
    user:['name','avatar','theme','textSize','lang','noPhysics','sound','vOn','vVoice','registered','createdAt'],
    progress:['xp','done','quiz','qAns','activity','achievements','practice','labs','exams','review','projectsProgress','portfolio','phases','lastPhase','lastLesson','bestPrompt','tasks'],
    plan:['plan','program','memory','setup','enrolled','courseLang','adapt','sig','moods'],
    content:['notes','bookmarks','savedPrompts','customCourses','customLessons','posts','library','trash','liked'],
    ui:['tours','tourDone','notifsRead','lessonMode','fuSnooze','fuSkip','onbDraft','nudgeAt','nudgeSeen','recoveryPending','storageWarn','secNotices']};
  const sliceOf={}; Object.entries(SLICES).forEach(([sl,ks])=>ks.forEach(k=>sliceOf[k]=sl));
  const slice=k=>k==='_ts'?'meta':(sliceOf[k]||'misc'); const NAMES=[...Object.keys(SLICES),'misc','meta'];
  const mem={}; let s; const base=id=>P+(id||'guest');
  const rd=k=>{ let v=mem[k]; try{ const x=localStorage.getItem(k); if(x!=null) v=x }catch(e){ /* хранилище браузера недоступно — читаем из памяти */ } return v };
  /* большой слайс (тысячи заметок, библиотека) может не влезть в localStorage (~5 МБ на сайт): тогда он уходит в IndexedDB,
     а в localStorage остаётся метка {"__idb":1}; при загрузке такие слайсы дочитываются из IndexedDB (Store.hydrate) */
  const MARK='{"__idb":1}', inIdb=new Set(), unhydrated=new Set();   /* unhydrated — вынесенные слайсы, ещё не дочитанные: их не перезаписываем */
  const wr=(k,v)=>{ mem[k]=v; try{ v==null?localStorage.removeItem(k):localStorage.setItem(k,v); if(inIdb.has(k)){ inIdb.delete(k); if(typeof IDB!=='undefined') IDB.put('__store',k,null) } }
    catch(e){ if(v!=null&&typeof IDB!=='undefined'&&IDB.ok!==undefined){ try{ localStorage.setItem(k,MARK); inIdb.add(k); IDB.put('__store',k,v) }catch(e2){ /* хранилище браузера недоступно — данные остаются в памяти */ } } } };
  /* Испорченный слайс (не читается как JSON) раньше молча заменялся значениями по умолчанию при следующей записи —
     данные пропадали без следа. Теперь исходный текст сначала откладывается в aia:corrupt:<ключ> (одна копия на ключ,
     последняя): его можно вручную восстановить или передать в поддержку. Нет места — только запись в журнал. */
  function keepBroken(k,v,e){ let kept=false; try{ localStorage.setItem('aia:corrupt:'+k,JSON.stringify({at:Date.now(),raw:String(v).slice(0,2e6)})); kept=true }catch(x){ /* нет места или хранилище недоступно */ }
    ErrorLog.add('store','повреждённые данные «'+k.split(':').pop()+'»'+(kept?' — копия сохранена в aia:corrupt':' — копию сохранить не удалось'),{warn:true}) }
  /** peek(id) — сохранённое состояние пользователя без загрузки (слайсы или старый формат); null, если ничего нет */
  function peek(id){ const b=base(id); let found=false, out={};
    for(const n of NAMES){ const v=rd(b+':'+n); if(v!=null){ found=true; if(v===MARK){ inIdb.add(b+':'+n); unhydrated.add(b+':'+n); continue } try{ Object.assign(out,JSON.parse(v)) }catch(e){ keepBroken(b+':'+n,v,e) } } }
    if(found) return out; const old=rd(b); if(old!=null){ try{ return JSON.parse(old) }catch(e){ ErrorLog.add('store',e,{warn:true}) } } return null }
  function writeSlices(id,state,names){ const b=base(id); const parts={}; names.forEach(n=>parts[n]={});
    for(const [k,v] of Object.entries(state)){ const n=slice(k); if(parts[n]) parts[n][k]=v }
    names.forEach(n=>{ if(!unhydrated.has(b+':'+n)) wr(b+':'+n,JSON.stringify(parts[n])) }) }
  let dirty=new Set(), timer=0, dirtyUid=null;
  const flush=()=>{ clearTimeout(timer); timer=0; if(!dirty.size) return; const names=[...dirty]; dirty=new Set(); writeSlices(dirtyUid,s,names) };
  /* программа v2 (ноябрь 2026): уроки переставлены и объединены — прогресс по старым id переносится на новые (CURRICULUM_MOVES в courses.js).
     Ключи вида «<id урока>…» в карточках прогресса и заметках переименовываются разом (не по цепочке), уроки, которых больше нет, убираются. */
  const migrate=st=>{ if(!st||st.curV>=2||typeof CURRICULUM_MOVES==='undefined') return st; const MV=CURRICULUM_MOVES;
    const nid=k=>{ const m=/^([a-z-]+-\d+-\d+)(.*)$/.exec(k); if(!m||!(m[1] in MV)) return k; return MV[m[1]]===null?null:MV[m[1]]+m[2] };
    const out={...st,curV:2};
    ['done','quiz','qAns','phases','lastPhase','notes','labs','review'].forEach(f=>{ const o=st[f]; if(!o||typeof o!=='object'||Array.isArray(o)) return; const n={};
      Object.keys(o).forEach(k=>{ const k2=nid(k); if(k2!==null&&!(k2 in n&&k2===k)) n[k2]=o[k] }); out[f]=n });
    if(Array.isArray(st.bookmarks)) out.bookmarks=st.bookmarks.map(b=>typeof b==='string'?nid(b):b).filter(b=>b!==null);
    if(typeof st.lastLesson==='string'){ const l=nid(st.lastLesson); out.lastLesson=l }
    return out };
  const load=()=>{ const raw=peek(uid), st=fit(migrate(raw)); s={...initial(),...(st||{})};
    /* перенос старого формата: один большой ключ → слайсы */
    const b=base(uid); if(st&&rd(b+':meta')==null&&rd(b)!=null){ writeSlices(uid,s,NAMES); wr(b,null) }
    else if(raw&&st!==raw) writeSlices(uid,s,NAMES) };   /* перенос на программу v2 сохраняется сразу */
  const save=(keys)=>{ if(dirtyUid!==uid){ flush(); dirtyUid=uid } (keys||NAMES).forEach(k=>dirty.add(NAMES.includes(k)&&!keys?k:slice(k))); dirty.add('meta');
    if(!keys){ flush(); } else if(!timer) timer=setTimeout(flush,120); if(api.remote) api.remote(s) };
  addEventListener('pagehide',flush); document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='hidden') flush() }); addEventListener('beforeunload',flush);
  load(); const subs=new Set(); setTimeout(()=>{ if(unhydrated.size) hydrate() },0);   /* гость или до входа: вынесенные слайсы дочитываются сразу после загрузки скриптов */
  /* дочитать слайсы, вынесенные в IndexedDB (см. wr); вызывается при входе до первой отрисовки данных пользователя */
  async function hydrate(){ const b=base(uid)+':'; const ks=[...inIdb].filter(k=>k.startsWith(b)); if(!ks.length||typeof IDB==='undefined') return;
    for(const k of ks){ if(!unhydrated.has(k)) continue; const v=mem[k]&&mem[k]!==MARK?mem[k]:await IDB.get('__store',k); if(v){ try{ const part=fit(JSON.parse(v)); const cur={...s}; Object.keys(part).forEach(f=>{ if(!(f in cur)||JSON.stringify(cur[f])===JSON.stringify(initial()[f])) cur[f]=part[f] }); s=cur }catch(e){ ErrorLog.add('store',e,{warn:true}) } } unhydrated.delete(k) }
    subs.forEach(f=>f(s)) }
  const api={remote:null,get:()=>s,peek,flush,hydrate,
    set(patch){ const p=fit(typeof patch==='function'?patch(s):patch); s={...s,...p,_ts:Date.now()}; save(Object.keys(p||{})); subs.forEach(f=>f(s)) },
    sub(f){subs.add(f);return()=>subs.delete(f)}, switchUser(id,preload){ flush(); uid=id; load(); if(preload) s={...initial(),...fit(migrate(preload))}; save() },
    reset(){ const keep={name:s.name,registered:s.registered,createdAt:s.createdAt,theme:s.theme}; s={...initial(),...keep}; save(); location.hash='#/dashboard'; (api.remote&&typeof Vault!=='undefined'?Vault.flushNow().catch(()=>{}):Promise.resolve()).then(()=>location.reload()) }};
  return api;
})();

const XP_RULES={lesson:20,quiz:10,practice:0,project:300,prompt:5};
function addXP(n,reason){ const s=Store.get(); const lv0=levelOf(s.xp).i; setTimeout(()=>{ if(levelOf(Store.get().xp).i>lv0){ Effects.play('levelup'); toast($t('store.novyy_uroven')+levelOf(Store.get().xp).name) } },50); const a={...s.activity}; a[today()]=(a[today()]||0)+1; Store.set({xp:s.xp+n,activity:a}); toast(`+${n} XP · ${reason}`); checkAchievements(); }
function streak(){ const a=Store.get().activity; let n=0; for(let i=0;i<400;i++){ const d=new Date(Date.now()-i*864e5).toISOString().slice(0,10); if(a[d]) n++; else if(i>0) break; } return n }
function courseProgress(c){ const ls=allLessons(c); const d=Store.get().done; return ls.length?Math.round(ls.filter(l=>d[l.id]).length/ls.length*100):0 }
function levelOf(xp){ const t=[0,500,1500,3500,7000]; let i=0; while(i<t.length-1&&xp>=t[i+1]) i++; return {i,name:['Explorer','Practitioner','Builder','Architect','Master'][i],next:t[i+1]||t[i],prev:t[i]} }
function skillLevels(){
  const s=Store.get(); const out={};
  SKILLS.forEach(k=>{ let pts=0;
    COURSES.forEach(c=>{ if(c.skills.includes(k)) pts+=courseProgress(c) });
    Object.keys(s.practice).forEach(pid=>{ const p=PRACTICE.find(x=>x.id===pid); if(p&&courseBy(p.course).skills.includes(k)) pts+=40 });
    s.portfolio.forEach(p=>{ const pr=PROJECTS.find(x=>x.id===p.id); if(pr&&courseBy(pr.course).skills.includes(k)) pts+=80 });
    out[k]=Math.min(4,Math.floor(pts/45)); });
  return out;
}
const ACHIEVEMENTS=[
 {id:'first',ico:'◇',name:$t('store.pervyy_shag'),desc:$t('store.zavershite_pervyy_urok'),test:s=>Object.keys(s.done).length>=1},
 {id:'ten',ico:'◈',name:$t('store.desyatka'),desc:$t('store.10_urokov'),test:s=>Object.keys(s.done).length>=10},
 {id:'prompt90',ico:'✦',name:$t('store.tochnyy_prompt'),desc:'Prompt Score 90+',test:s=>Object.values(s.practice).some(p=>p.score>=90)||s.bestPrompt>=90},
 {id:'streak7',ico:'◉',name:$t('store.nedelya_podryad'),desc:$t('store.seriya_7_dney'),test:()=>streak()>=7},
 {id:'builder',ico:'△',name:$t('store.stroitel'),desc:$t('store.pervyy_proekt_v'),test:s=>s.portfolio.length>=1},
 {id:'library',ico:'▦',name:$t('store.kollekcioner'),desc:$t('store.sohranite_5_promptov'),test:s=>s.savedPrompts.length>=5}
];
function checkAchievements(){ const s=Store.get(); const got=ACHIEVEMENTS.filter(a=>a.test(s)).map(a=>a.id); const fresh=got.filter(x=>!s.achievements.includes(x)); if(fresh.length){ Store.set({achievements:[...s.achievements,...fresh]}); setTimeout(()=>toast(`${$t('store.dostizhenie')} ${ACHIEVEMENTS.find(a=>a.id===fresh[0]).name}`),900) } }

