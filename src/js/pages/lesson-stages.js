/* =========================================================
   УРОК ПО ЭТАПАМ: Цели → Видеоурок → Теория → Проверка → Тренажёр → Лабораторная → Итоги
   ========================================================= */

const THEORY_TYPES=['section','text','interactive','case','mistakes','tpl','prompt','code','checklist','image','download','assignment','simulator'];
/* v7: этапы хранятся по ключу (урок может иметь 5–9 этапов в своём порядке); старые массивы читаются как раньше */
const LEGACY_PH=['intro','video','theory','check','practice','lab','summary'];
const phMap=id=>{ const s=Store.get(); const m={...((s.phk||{})[id]||{})}; ((s.phases||{})[id]||[]).forEach((v,k)=>{ if(v&&LEGACY_PH[k]) m[LEGACY_PH[k]]=1 }); return m };

const setPhase=(id,k)=>{ const key=typeof k==='number'?LEGACY_PH[k]:k; if(!key||phMap(id)[key]) return; Store.set(s=>({phk:{...(s.phk||{}),[id]:{...phMap(id),[key]:1}}})); window.__l7upd&&window.__l7upd() };
function quizStats(L){ const B=lessonBlocks(L); let n=0,ok=0,ans=0; B.forEach((b,bi)=>{ if(b.type==='quiz'){ n++; const v=Store.get().quiz[L.id+':'+bi]; if(v!==undefined) ok++; if((Store.get().qAns||{})[L.id+':'+bi]!==undefined) ans++ } }); return {n,ok,ans,need:Math.ceil(n*2/3)} }

