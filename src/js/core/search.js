/* ---------- Search (глобальный, по всем сущностям) ---------- */
function stem(w){ return w.toLowerCase().replace(/[^a-zа-яё0-9]/gi,'').slice(0,5) }
const SEARCH_STOP=new Set([$t('searc.kak'),$t('searc.chto'),$t('lessoblock.dlya'),$t('searc.sdelat'),$t('searc.s'),$t('searc.i'),$t('searc.v'),$t('searc.na'),$t('searc.mne'),$t('searc.eto'),'ai',$t('searc.ii')]);
function searchAll(q){
  const terms=q.split(/\s+/).filter(w=>!SEARCH_STOP.has(w.toLowerCase().replace(/[^a-zа-яё0-9]/gi,''))).map(stem).filter(t=>t.length>=2);
  if(!terms.length) return null;
  const score=txt=>{ const s=txt.toLowerCase(); return terms.reduce((a,t)=>a+(s.includes(t)?1:0),0) };
  const syn={'презе':$t('searc.prezentac_gamma_slides'),'табли':$t('searc.excel_sheets_tabl'),'код':'coding cursor vibe'}; // простые синонимы
  terms.forEach(t=>{ if(syn[t]) syn[t].split(' ').forEach(x=>terms.push(stem(x))) });
  const pick=(arr,fn,n=4)=>arr.map(x=>[x,score(fn(x))]).filter(([,s])=>s>0).sort((a,b)=>b[1]-a[1]).slice(0,n).map(([x])=>x);
  return {
    Courses:pick(COURSES,c=>c.title+' '+c.desc+' '+c.models.join(' ')).map(c=>({ico:'◧',t:c.title,s:`${LEVEL_RU[c.level]} · ${c.lessonCount} ${$t('searc.urokov')}`,go:`#/course/${c.slug}`})),
    Lessons:pick(Object.values(LESSONS),l=>l.title+' '+courseBy(l.course).title).map(l=>({ico:'▸',t:l.title,s:courseBy(l.course).title,go:`#/lesson/${l.id}`})),
    Prompts:pick(PROMPTS,p=>p.title+' '+p.cat).map(p=>({ico:'✦',t:p.title,s:`Prompt · ${p.cat}`,go:`#/prompts?q=${encodeURIComponent(p.title)}`})),
    Tools:pick(TOOLS,t=>t.name+' '+t.cat+' '+t.desc+' '+t.uses.join(' ')).map(t=>({ico:'◉',t:t.name,s:t.desc,go:`#/tools?t=${t.slug}`})),
    Projects:pick(PROJECTS,p=>p.title+' '+p.desc).map(p=>({ico:'△',t:p.title,s:p.desc,go:`#/projects`})),
    Models:pick(MODELS,m=>m.name+' '+m.desc+' '+m.type).map(m=>({ico:'◈',t:m.name,s:m.type,go:`#/model/${m.slug}`}))
  };
}
