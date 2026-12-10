# Этап 2: контент уроков — по требованию; код, которому нужна только сводка, читает LESSON_META.
import sys, os
SRC = __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.dirname(__import__('os').path.abspath(__file__))), 'src')

def edit(path, pairs):
    p = os.path.join(SRC, path); s = open(p, encoding='utf-8').read()
    for old, new in pairs:
        c = s.count(old)
        if c != 1: sys.exit(f'{path}: {c}× {old[:90]!r}')
        s = s.replace(old, new)
    open(p, 'w', encoding='utf-8').write(s)

edit('core/catalog.js', [
 ("const isPro=L=>L&&L.course==='ai-foundations'&&PRO[L.title];",
  "/* isPro: урок курса «AI Pro» с отдельным контентом (известно и до загрузки контента — из LESSON_META) */\nconst isPro=L=>!!(L&&L.course==='ai-foundations'&&(PRO[L.title]||LESSON_META[L.id]?.pro));"),
 ("Object.values(LESSONS).forEach(L=>{ if(L.course==='ai-foundations'&&typeof PRO_X!=='undefined'&&PRO_X[L.title]) L.mins=PRO_X[L.title].mins });\n", ""),
])
edit('app.js', [
 ("Object.values(LESSONS).forEach(L=>{ try{ if(isPro(L)&&!PRO[L.title]?.lab?.capstone){ const r=phaseRaw(L); const sum=PHASES_FOR(L).reduce((a,k)=>a+(r[k]||0),0); L.mins=Math.round(Math.max(25,Math.min(45,sum,(PRO_X[L.title]?.mins||sum)+8))) } }catch(e){} });",
  "/* длительность уроков «AI Pro» — из сводки (считается по этапам урока при сборке, см. tools/gen_meta.py) */\nObject.values(LESSONS).forEach(L=>{ const m=LESSON_META[L.id]; if(m) L.mins=typeof m.mins==='object'?(m.mins[courseLang(L.course)]||m.mins.ru):m.mins });"),
])
edit('core/lessons.js', [
 ("function lessonType(L){ if(!isPro(L)) return 'short';",
  "/* lessonType: short | practical | deep | capstone. До загрузки контента — из LESSON_META. */\nfunction lessonType(L){ if(!isPro(L)) return 'short'; const M=LESSON_META[L.id]; if(M&&!PRO[L.title]) return (lessonLang(L)==='en'&&M.typeEn)||M.type;"),
 ("function PHASES_FOR(L){ const t=lessonType(L);",
  "/* PHASES_FOR: этапы урока по его типу. До загрузки контента — из LESSON_META. */\nfunction PHASES_FOR(L){ const M=LESSON_META[L.id]; if(M&&!PRO[L.title]) return ((lessonLang(L)==='en'&&M.phasesEn)||M.phases).slice(); const t=lessonType(L);"),
 ("const EXAM_PASS=70;", "const EXAM_PASS=70;\n/* examCount: число вопросов экзамена без загрузки контента (для страницы курса) */\nconst examCount=m=>EXAM_META[m]??examQuestions(m).length;"),
])
edit('core/progress.js', [
 ("const cap=allLessons(c).find(l=>PRO[l.title]?.lab?.capstone);", "const cap=allLessons(c).find(l=>LESSON_META[l.id]?.capstone);"),
])
edit('pages/course.js', [
 ("${examQuestions(mi+1).length} вопросов", "${examCount(mi+1)} вопросов"),
])
edit('core/ai.js', [
 ("  return { search(q,k=4){ if(!idx) build();", "  return { reset(){ idx=null }, search(q,k=4){ if(!idx) build();"),
 ("  async ask(o){ Signals.log(o.ctx.role==='mentor'?'mentor':'tutor'); if(o.ctx.role==='mentor'&&AI.current.id==='mock') return mentorOffline(); return this.coreAsk(o) },",
  "  async ask(o){ Signals.log(o.ctx.role==='mentor'?'mentor':'tutor'); if(o.ctx.role==='mentor'&&AI.current.id==='mock') return mentorOffline();\n    const all=Content.ensureAll(); if(all) await all.catch(()=>{}); /* поиск по материалам курса нужен весь контент */\n    return this.coreAsk(o) },"),
])
edit('ui/nav.js', [
 ("function openSearch(){ $('#searchModal').classList.add('open'); $('#scrim').classList.add('open'); const i=$('#searchInput'); i.value=''; drawSearch(''); setTimeout(()=>i.focus(),50) }",
  "function openSearch(){ $('#searchModal').classList.add('open'); $('#scrim').classList.add('open'); const i=$('#searchInput'); i.value=''; drawSearch(''); setTimeout(()=>i.focus(),50);\n  /* «моменты уроков» ищутся по контенту уроков — подгружаем его, пока человек печатает */\n  const p=Content.ensureAll(); p&&p.then(()=>{ if($('#searchModal').classList.contains('open')&&i.value) drawSearch(i.value) }).catch(()=>{}) }"),
])
edit('core/router.js', [
 ("    main.innerHTML=matched?Pages[page](q,arg,arg2):notFound();",
  "    /* данные страницы: если их ещё нет — показываем «загрузку», догружаем и рисуем заново */\n    const need=matched&&ROUTE_DATA[page]?ROUTE_DATA[page](q,arg,arg2):null;\n    if(need){ const tok=render.tok=(render.tok||0)+1; main.innerHTML=loadingView(page); document.body.dataset.page=page;\n      need.then(()=>{ if(render.tok===tok) render() },err=>{ if(render.tok!==tok) return; main.innerHTML=loadErrorView(err); $('#loadRetry').onclick=()=>render() }); return }\n    main.innerHTML=matched?Pages[page](q,arg,arg2):notFound();"),
 ("const Router=(()=>{", "/* ROUTE_DATA: что нужно загрузить до показа страницы. Возвращает Promise или null (всё уже есть). */\nconst ROUTE_DATA={\n  lesson:(q,id)=>{ const L=LESSONS[id]; return L?Content.ensure(id):null },\n  exam:(q,m)=>m==='final'?Content.ensureCourse('ai-foundations'):Content.ensure((courseBy('ai-foundations').modules[+m-1]?.lessons||[]).map(L=>L.id)),\n  review:()=>Content.ensure(Object.keys(Store.get().review||{}).map(k=>k.split(':')[0])),\n  account:q=>q.get('tab')==='media'?Content.ensure(Object.keys(Work.cache)):null,\n  admin:()=>Content.ensureAll(),\n  studio:()=>Content.ensureAll()\n};\nconst Router=(()=>{"),
])
edit('ui/components.js', [
 ("function notFound(){", "/* loadingView / loadErrorView: состояние «загружаем» и «не удалось загрузить» для страниц с догружаемыми данными */\nfunction loadingView(page){ return `<div class=\"wrap\" aria-busy=\"true\"><div class=\"skeleton\" style=\"height:48px;width:40%\"></div><div class=\"skeleton\" style=\"height:260px;margin-top:20px\"></div><p class=\"small muted\" style=\"margin-top:14px\" role=\"status\">${page==='lesson'?tx('Загружаем урок…','Loading the lesson…'):tx('Загружаем…','Loading…')}</p></div>` }\nfunction loadErrorView(err){ return `<div class=\"wrap\"><div class=\"panel pad\" role=\"alert\"><h1 class=\"h2\">${tx('Не удалось загрузить страницу','Could not load the page')}</h1><p class=\"t2\" style=\"margin-top:8px\">${tx('Проверьте подключение к интернету и попробуйте ещё раз.','Check your connection and try again.')}</p><div class=\"row\" style=\"margin-top:16px\"><button class=\"btn primary\" id=\"loadRetry\">${tx('Повторить','Retry')}</button><a class=\"btn ghost\" href=\"#/\">${tx('На главную','Home')}</a></div></div></div>` }\nfunction notFound(){"),
])
edit('pages/lesson/lesson.js', [
 ("Pages.lesson.after=(q,id)=>{ const L=LESSONS[id]; const keys=PHASES_FOR(L);",
  "Pages.lesson.after=(q,id)=>{ const L=LESSONS[id]; const keys=PHASES_FOR(L); const nx=nextLessonOf(L); nx&&Content.prefetch(nx.id); /* следующий урок — заранее, в фоне */"),
])
print('ok')
