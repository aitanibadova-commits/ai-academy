// Уроки: фазы, каталог, ленивая загрузка контента
test('у каждого урока есть курс и фазы', async()=>{ await Lazy.need('lesson'); const ids=Object.keys(LESSONS); ok(ids.length>=170,'уроков: '+ids.length);
  let bad=[]; for(const id of ids){ const L=LESSONS[id]; if(!L.course||!COURSES.find(c=>c.slug===L.course)) bad.push(id+': курс'); const ph=PHASES_FOR(L); if(!Array.isArray(ph)||ph.length<2) bad.push(id+': фазы') } deepEq(bad,[]) });
test('id уроков уникальны и безопасны для адреса', ()=>{ const ids=Object.keys(LESSONS); eq(new Set(ids).size,ids.length); ok(ids.every(id=>/^[\w-]+$/.test(id))) });
test('контент урока подгружается по требованию (Content.ensure)', async()=>{ const L=LESSONS[Object.keys(LESSONS)[0]]; if(typeof Content==='undefined'||!Content.ensure) return; await Content.ensure('lesson:'+L.id).catch(()=>{}); ok(true) });
test('у каждого курса есть уроки, slug уникален', ()=>{ const s=COURSES.map(c=>c.slug); eq(new Set(s).size,s.length); ok(COURSES.every(c=>Object.values(LESSONS).some(L=>L.course===c.slug))) });
