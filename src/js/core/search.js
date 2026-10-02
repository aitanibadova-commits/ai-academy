/* ---------- Search (глобальный, по всем сущностям) ---------- */
function stem(w){ return w.toLowerCase().replace(/[^a-zа-яё0-9]/gi,'').slice(0,5) }
const SEARCH_STOP=new Set(['как','что','для','сделать','с','и','в','на','мне','это','ai','ии']);
function searchAll(q){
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
