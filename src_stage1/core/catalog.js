/* core/catalog.js — Каталог: сборка COURSES/LESSONS/MODELS/TOOLS/PROMPTS из данных, поиск курса/урока, запись на курс. */
const COURSES=[];
const LESSONS={};
COURSE_DEF.forEach(([slug,title,cat,level,hours,models,skills,instructor,desc,mods],ci)=>{
  const modules=mods.map((m,mi)=>{
    const [mt,ls]=m.split('|');
    const lessons=ls.split(';').map((lt,li)=>{
      const id=`${slug}-${mi+1}-${li+1}`;
      const L={id,title:lt,course:slug,module:mi,idx:li,mins:6+((hash(id)%9)),kind:LESSON_KIND[hash(id)%3]}; if(slug==='ai-foundations'&&typeof PRO_MINS!=='undefined'&&PRO_MINS[lt]) L.mins=PRO_MINS[lt];
      LESSONS[id]=L;return L;});
    return {title:mt,lessons,practice:`Практика: ${mt.toLowerCase()}`,project:mi===mods.length-1};
  });
  const count=modules.reduce((a,m)=>a+m.lessons.length,0);
  COURSES.push({slug,title,cat,level,hours,models,skills,instructor,desc,modules,lessonCount:count,
    practices:modules.length,projects:1,popularity:4200-ci*310+(hash(slug)%400),rating:(4.6+(hash(slug)%4)/10).toFixed(1),
    format:ci%3===0?'Видео + практика':ci%3===1?'Интерактив':'Проектный',
    version:`${2+ci%3}.${hash(slug)%9}`,updated:ci===9?'Сентябрь 2026':['Август 2026','Сентябрь 2026','Июль 2026'][ci%3],
    changelog:[
      {v:`${2+ci%3}.${hash(slug)%9}`,date:ci===9?'Сентябрь 2026':'Август 2026',items:ci===9?['Добавлены уроки по Claude Opus 5.5 и Sonnet 5','Обновлён модуль «Claude API»: промпт-кэширование','Новый симулятор Claude Code']:['Обновлены примеры под актуальные версии моделей','Добавлена практика с оценкой AI','Переписан урок про ограничения моделей']},
      {v:`${1+ci%3}.9`,date:'Май 2026',items:['Новый итоговый проект','Исправлены неточности в двух уроках']}
    ]});
});
const courseBy=s=>COURSES.find(c=>c.slug===s);
const allLessons=c=>c.modules.flatMap(m=>m.lessons);
const MODELS=MODEL_DEF.map(([name,vendor,type,desc,strengths,limits,pricing])=>({slug:slugify(name),name,vendor,type,desc,strengths,limits,pricing,
  updated:['Сентябрь 2026','Август 2026','Июль 2026'][hash(name)%3],
  bestFor:[`Быстрый старт с ${name}`,`${name} для рабочих задач`,`Продвинутые сценарии ${name}`],
  changelog:[{date:'Сентябрь 2026',text:`Обновлён курс под текущую версию ${name}: новые уроки и примеры`},{date:'Июнь 2026',text:'Добавлен симулятор интерфейса и практические задания'}]}));
const modelBy=s=>MODELS.find(m=>m.slug===s);
const TOOLS=TOOL_DEF.map(([name,cat],i)=>({slug:slugify(name),name,cat,
  desc:{Text:'Написание, редактура и анализ текстов.',Image:'Генерация и редактирование изображений.',Video:'Создание и монтаж видео с помощью AI.',Audio:'Голос, речь и музыка.',Coding:'Написание, объяснение и отладка кода.',Research:'Поиск, анализ источников и данных.',Automation:'Связывает сервисы и автоматизирует процессы.',Agents:'Платформа для создания AI-агентов.',Productivity:'Встречи, заметки, документы и презентации.'}[cat],
  pricing:['Freemium','Бесплатно','Платно','Freemium'][hash(name)%4],rating:(4+(hash(name)%10)/10).toFixed(1),
  uses:{Text:['Письма','Статьи','Редактура'],Image:['Креативы','Мудборды','Иллюстрации'],Video:['Реклама','Обучение','Соцсети'],Audio:['Озвучка','Подкасты','Транскрибация'],Coding:['Прототипы','Рефакторинг','Дебаг'],Research:['Обзоры','Факт-чекинг','Данные'],Automation:['CRM','Отчёты','Уведомления'],Agents:['Поддержка','Ресёрч','Операции'],Productivity:['Встречи','Презентации','Заметки']}[cat]}));
const PROMPTS=[];
Object.entries(PROMPT_CATS).forEach(([cat,titles])=>titles.forEach((t,i)=>{
  const vars=['контекст','цель',i%2?'аудитория':'ограничения'];
  const model=['Claude','ChatGPT','Gemini'][hash(t)%3];
  PROMPTS.push({id:`${cat.toLowerCase()}-${i}`,cat,title:t,model,vars,
    task:`${t}: получить структурированный результат, который можно сразу использовать в работе.`,
    text:`Ты — опытный специалист в области «${cat}».\nЗадача: ${t.toLowerCase()}.\n\nКонтекст: {{контекст}}\nЦель: {{цель}}\n${i%2?'Аудитория: {{аудитория}}':'Ограничения: {{ограничения}}'}\n\nСначала задай до 3 уточняющих вопросов, если данных не хватает.\nФормат ответа:\n1. Краткий вывод (2–3 предложения)\n2. Основная часть — таблица или список\n3. Риски и допущения\n4. Следующие шаги`,
    example:{контекст:'SaaS для малого бизнеса, 1200 клиентов',цель:'увеличить конверсию на 15%',ограничения:'бюджет 300 000 ₽',аудитория:'владельцы кофеен'},
    result:'Краткий вывод, таблица с вариантами, 3 риска и план из 5 шагов с ответственными.',
    uses:120+hash(t)%900});
}));
const USERS_SEED=Array.from({length:14},(_,i)=>({name:['Анна К.','Илья П.','Мария С.','Олег Т.','Вера Н.','Тимур А.','Ксения Р.','Максим Л.','Алина В.','Павел Д.','Нина Ф.','Глеб Ш.','Юлия М.','Рустам Б.'][i],course:COURSES[i%10].title,progress:(hash('u'+i)%95)+3,xp:(hash('x'+i)%4000)+200,last:['сегодня','вчера','3 дня назад','неделю назад'][i%4]}));
function hydrateCustom(c){ const modules=c.modules.map((m,mi)=>({title:m.title,practice:'Практика',project:false,lessons:m.lessons.map((l,li)=>{ const L={id:l.id,title:l.title,course:c.slug,module:mi,idx:li,mins:8,kind:'text'}; LESSONS[l.id]=L; return L })}));
  return {...c,modules,lessonCount:modules.reduce((a,m)=>a+m.lessons.length,0),practices:modules.length,projects:0,popularity:0,rating:'—',format:'Интерактив',version:'1.0',updated:'Сентябрь 2026',changelog:[{v:'1.0',date:'Сентябрь 2026',items:['Курс создан в Admin CMS']}],models:c.models||['Claude'],skills:c.skills||['Prompt Engineering']} }
function findCourse(slug){ return courseBy(slug)||Store.get().customCourses.map(hydrateCustom).find(c=>c.slug===slug) }
/* =========================================================
   PRO LESSONS — блоки, лабораторные, экзамены, повторение
   ========================================================= */
const isPro=L=>L&&L.course==='ai-foundations'&&PRO[L.title];
const isEnrolled=slug=>!!(Store.get().enrolled||{})[slug];
function enroll(slug){ if(isEnrolled(slug)) return; Store.set(s=>({enrolled:{...(s.enrolled||{}),[slug]:today()},courseLang:{...(s.courseLang||{}),[slug]:courseLang(slug)}})); addXP(10,'запись на курс') }
/* =========================================================
   v7 · ПОЭТАПНЫЕ УРОКИ, НАСТОЯЩИЕ МЕДИА, УДОБСТВО
   Модули: LessonContent · Keeper (ProgressKeeper) · MediaStore · VideoPlayer · Deck · PodcastEngine · Comfort
   ========================================================= */

/* ---------- LessonContent ---------- */
const proX=L=>{ if(!L||L.course!=='ai-foundations'||typeof PRO_X==='undefined'||!PRO_X[L.title]) return null; return lessonLang(L)==='en'&&PRO_X_EN[L.title]?PRO_X_EN[L.title]:PRO_X[L.title] };
Object.values(LESSONS).forEach(L=>{ if(L.course==='ai-foundations'&&typeof PRO_X!=='undefined'&&PRO_X[L.title]) L.mins=PRO_X[L.title].mins });
/* Каталог настоящих записей уроков. Пусто, пока видео не опубликованы: никаких выдуманных src.
   Формат: { [lessonId]: { sources:{mp4, hls}, poster, duration, chapters:[{t,title}], transcript:[{t,text}] } } */
const LESSON_MEDIA={};
const nextLessonOf=L=>{ const ls=allLessons(findCourse(L.course)); return ls[ls.findIndex(x=>x.id===L.id)+1]||null };
const lessonByTitle=(t,slug)=>Object.values(LESSONS).find(l=>l.title===t&&(!slug||l.course===slug));
