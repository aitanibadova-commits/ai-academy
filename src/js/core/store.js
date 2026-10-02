/* ---------- Store (Zustand-like): state + subscribe + persist ---------- */
const Store=(()=>{
  const P='aia:state:'; let uid=null; try{ uid=localStorage.getItem('aia:session') }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ }
  const initial=()=>({name:'',xp:0,done:{},quiz:{},notes:{},bookmarks:[],savedPrompts:[],portfolio:[],practice:{},activity:{},projectsProgress:{},
    customCourses:[],customLessons:{},posts:[],lastLesson:null,theme:'dark',notifsRead:false,achievements:[],plan:null,tasks:{},textSize:1,labs:{},exams:{},review:{},enrolled:{},phases:{},qAns:{},setup:0,lastPhase:{}});
  const mem={}; let s; const key=()=>P+(uid||'guest');
  const load=()=>{ let raw=mem[key()]; try{ raw=localStorage.getItem(key())||raw }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } try{ s={...initial(),...JSON.parse(raw||'{}')} }catch(e){ s=initial() } };
  const save=()=>{ const v=JSON.stringify(s); mem[key()]=v; try{ localStorage.setItem(key(),v) }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } if(api.remote) api.remote(s) };
  load(); const subs=new Set();
  const api={remote:null,get:()=>s,set(patch){ s={...s,...(typeof patch==='function'?patch(s):patch),_ts:Date.now()}; save(); subs.forEach(f=>f(s)) },
    sub(f){subs.add(f);return()=>subs.delete(f)}, switchUser(id,preload){ uid=id; load(); if(preload) s={...initial(),...preload}; save() },
    reset(){ const keep={name:s.name,registered:s.registered,createdAt:s.createdAt,theme:s.theme}; s={...initial(),...keep}; save(); location.hash='#/dashboard'; (api.remote&&typeof Vault!=='undefined'?Vault.flushNow().catch(()=>{}):Promise.resolve()).then(()=>location.reload()) }};
  return api;
})();

const XP_RULES={lesson:20,quiz:10,practice:0,project:300,prompt:5};
function addXP(n,reason){ const s=Store.get(); const lv0=levelOf(s.xp).i; setTimeout(()=>{ if(levelOf(Store.get().xp).i>lv0){ Effects.play('levelup'); toast('Новый уровень: '+levelOf(Store.get().xp).name) } },50); const a={...s.activity}; a[today()]=(a[today()]||0)+1; Store.set({xp:s.xp+n,activity:a}); toast(`+${n} XP · ${reason}`); checkAchievements(); }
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
 {id:'first',ico:'◇',name:'Первый шаг',desc:'Завершите первый урок',test:s=>Object.keys(s.done).length>=1},
 {id:'ten',ico:'◈',name:'Десятка',desc:'10 уроков',test:s=>Object.keys(s.done).length>=10},
 {id:'prompt90',ico:'✦',name:'Точный промпт',desc:'Prompt Score 90+',test:s=>Object.values(s.practice).some(p=>p.score>=90)||s.bestPrompt>=90},
 {id:'streak7',ico:'◉',name:'Неделя подряд',desc:'Серия 7 дней',test:()=>streak()>=7},
 {id:'builder',ico:'△',name:'Строитель',desc:'Первый проект в портфолио',test:s=>s.portfolio.length>=1},
 {id:'library',ico:'▦',name:'Коллекционер',desc:'Сохраните 5 промптов',test:s=>s.savedPrompts.length>=5}
];
function checkAchievements(){ const s=Store.get(); const got=ACHIEVEMENTS.filter(a=>a.test(s)).map(a=>a.id); const fresh=got.filter(x=>!s.achievements.includes(x)); if(fresh.length){ Store.set({achievements:[...s.achievements,...fresh]}); setTimeout(()=>toast(`Достижение: ${ACHIEVEMENTS.find(a=>a.id===fresh[0]).name}`),900) } }

