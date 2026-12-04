"use strict";
/* Курсы и уроки: компактные описания (COURSE_DEF) → COURSES и LESSONS.
   Длительность pro-уроков уточняется по контенту при сборке (data/lesson-index.js). */
const CATEGORIES=[
 {id:'work',ico:'◧',name:'AI для работы',desc:'Документы, презентации, таблицы, email, встречи и личная продуктивность'},
 {id:'business',ico:'◈',name:'AI для бизнеса',desc:'Стратегия, продажи, CRM, поддержка, финансы, операционка и агенты'},
 {id:'marketing',ico:'◉',name:'AI для маркетинга',desc:'Контент, SEO, SMM, реклама, копирайтинг и исследования аудитории'},
 {id:'design',ico:'◐',name:'AI для дизайна',desc:'Изображения, UI/UX, брендинг, продуктовый дизайн, видео и 3D'},
 {id:'dev',ico:'⌘',name:'AI для программирования',desc:'Vibe coding, frontend, backend, дебаг, code review и AI-приложения'},
 {id:'analytics',ico:'▦',name:'AI для аналитики',desc:'Excel, Google Sheets, Python, SQL, дашборды и визуализация'},
 {id:'content',ico:'✦',name:'AI для контента',desc:'Тексты, изображения, видео, музыка, голос, аватары и сценарии'},
 {id:'edu',ico:'◇',name:'AI для образования',desc:'Преподаватели, студенты, исследователи и персональные AI-тьюторы'},
 {id:'hr',ico:'◎',name:'AI для HR',desc:'Рекрутинг, резюме, интервью, онбординг и HR-аналитика'},
 {id:'legal',ico:'§',name:'AI для юристов',desc:'Анализ договоров, юридический ресёрч и рабочие процессы'},
 {id:'startup',ico:'△',name:'AI для предпринимателей',desc:'MVP, исследование рынка, бизнес-план, лендинги и продажи'}
];
const LEVELS=['Beginner','Intermediate','Advanced','Expert'];
const LEVEL_RU={Beginner:'С нуля',Intermediate:'Средний',Advanced:'Продвинутый',Expert:'Эксперт'};

/* course: [slug,title,cat,level,hours,models[],skills[],instructor,desc, modules "Title|l1;l2;l3" ] */
const COURSE_DEF=[
 ['ai-foundations','AI Pro: системная работа с LLM','work','Beginner',26,['Claude','ChatGPT','Gemini'],['Prompt Engineering','AI Research','AI Automation'],'Команда AI Academy','Профессиональный курс: как устроены модели, промпт-инжиниринг уровня ТЗ, работа с документами и данными, ответственное использование и безопасность, оценка качества и автоматизация. 22 урока, лабораторные с рубриками, экзамены по модулям и итоговый проект.',[
  'Как устроены LLM|Как LLM генерирует текст;Обучение моделей и что оно значит для вас;Контекстное окно и внимание;Токены, стоимость и скорость;Где модели ошибаются',
  'Работа с AI как навык|Анатомия сильного промпта;Few-shot и эталоны качества;Рассуждение и декомпозиция задач;Структурированный вывод;Цепочки промптов и итерации',
  'AI в рабочих задачах|Длинные документы;Извлечение данных в схему;Таблицы и расчёты;Факты, источники и RAG',
  'Ответственное использование|Выбор модели под задачу;Экономика: подписки и API;Предвзятость, приватность и авторское право;Безопасность и prompt injection',
  'Системы и автоматизация|Системные промпты и персональные ассистенты;Оценка качества: evals;От промпта к workflow и агентам',
  'Итоговый проект|Capstone: AI-система для вашей работы']],
 ['prompt-engineering','Prompt Engineering Pro','work','Intermediate',12,['Claude','ChatGPT','Gemini'],['Prompt Engineering'],'Команда AI Academy','Промпт-инжиниринг по мотивам публичного учебника Anthropic и курсов DeepLearning.AI (курс независимый, не официальный): структура и роли сообщений, ясность, данные и формат, борьба с выдумками, типовые задачи, оценка и защита.',[
  'Основа промпта|Структура промпта и роли сообщений;Ясность и конкретность;Роли и персоны',
  'Данные и формат|XML-теги и шаблоны;Формат вывода и JSON;Few-shot примеры',
  'Точность|Пошаговое рассуждение;Как не дать модели выдумывать;Сложный промпт с нуля',
  'Типовые задачи|Суммаризация и извлечение;Классификация и тональность;Перевод, стиль и формат',
  'Процесс и качество|Цепочки промптов;Оценка и A/B-тесты промптов;Системный промпт и защита от инъекций;Библиотека рабочих промптов',
  'Финальный проект|Промпт-система для отдела;Документация и защита проекта']],
 ['ai-marketing','AI для маркетинга: от ресёрча до кампании','marketing','Intermediate',16,['ChatGPT','Claude','Midjourney','Perplexity'],['AI Research','Prompt Engineering'],'Команда AI Academy','Маркетинг по мотивам публичной программы Google Digital Marketing & E-commerce (курс независимый, не официальный): стратегия и воронка, аудитория, позиционирование, SEO и реклама, соцсети и email, измерение, удержание — с AI на каждом шаге.',[
  'Стратегия и аудитория|Стратегия и воронка;Портрет аудитории с AI;Конкуренты и отзывы',
  'Позиционирование|УТП и месседжинг;Tone of voice бренда',
  'Привлечение|SEO и контент-план;Тексты объявлений;Визуалы и видео для рекламы',
  'Вовлечение|Соцсети: от охвата к заявкам;Email-маркетинг',
  'Измерение|Разбор метрик с AI;A/B-тесты и гипотезы;Отчёт и бюджет',
  'Лояльность и проект|Удержание клиентов;Маркетинговая кампания под ключ;Презентация и разбор результатов']],
 ['ai-business','AI для бизнеса и операций','business','Intermediate',15,['Claude','ChatGPT','n8n'],['AI Automation','AI Research'],'Команда AI Academy','AI в компании по мотивам публичных курсов Generative AI for Everyone и Google AI Essentials (курс независимый, не официальный): что AI может и не может, выбор проекта и пилот, продажи, поддержка, финансы, операции, стратегия и команда.',[
  'Возможности AI|Что AI может и не может в бизнесе;Где AI даёт эффект',
  'AI-проекты|Выбор проекта и ROI;Пилот: от идеи до решения;Риски и контроль качества',
  'Продажи и поддержка|Продажи: лиды и письма;Разбор звонков;Поддержка: база знаний и ответы;Эскалация и контроль',
  'Финансы и операции|P&L и управленческие отчёты;Финансовые модели с AI;Регламенты и SOP;Автоматизация согласований',
  'Трансформация|AI-стратегия и дорожная карта;Команда и правила работы с AI;Проект: автоматизированный workflow']],
 ['ai-design','AI для дизайна','design','Intermediate',13,['Midjourney','Flux','Runway'],['AI Research','AI Product Development'],'Команда AI Academy','Дизайн по циклу UX-дизайна, как в публичной программе Google UX Design (курс независимый, не официальный), — исследовать, придумать, прототипировать, проверить — с генеративным AI для визуала, бренда и motion; итог — айдентика и кейс в портфолио.',[
  'UX-основы|Процесс дизайна и место AI;Исследование пользователей;От инсайта к концепту',
  'Прототипы|Вайрфреймы из текста;UX-тексты;Юзабилити-тест',
  'Генерация изображений|Язык визуальных промптов;Стиль, свет, композиция;Консистентность серии',
  'Брендинг|Нейминг;Логотип и айдентика;Брендбук',
  'Видео и motion|Видео из изображения и сторибординг;Монтаж с AI',
  'Проект|Айдентика с нуля;Презентация клиенту и портфолио']],
 ['vibe-coding','Vibe coding: разработка с AI','dev','Beginner',18,['Cursor','Claude Code','Lovable','Replit'],['AI Product Development','AI Automation'],'Команда AI Academy','Разработка с AI по мотивам публичного курса Vibe Coding 101 (DeepLearning.AI; наш курс независимый, не официальный): пять навыков, PRD и вайрфрейм до первой строки кода, первое приложение, интерфейс, backend, отладка, безопасность и публикация.',[
  'Основы|Как AI пишет код: пять навыков;PRD и вайрфрейм;Чтение и проверка кода',
  'Первое приложение|Лендинг за вечер;Формы и данные;Деплой',
  'Интерфейс|Компоненты и состояние;Стили, адаптив и доступность',
  'Backend и данные|API и базы данных;Авторизация и доступ;Интеграция AI API',
  'Качество|Отладка с AI;Code review и безопасность;Тесты',
  'Проект|AI-приложение;Публикация;Итерации по отзывам']],
 ['ai-analytics','AI-аналитика: Excel, SQL, Python','analytics','Intermediate',16,['ChatGPT','Claude','Gemini'],['AI Research','AI Automation'],'Команда AI Academy','Аналитика по циклу из публичной программы Google Data Analytics (курс независимый, не официальный) — спросить, подготовить, обработать, проанализировать, показать, действовать — где AI пишет формулы, SQL и Python, а вы задаёте правильные вопросы.',[
  'Правильный вопрос|Аналитическое мышление и правильный вопрос;Метрики и KPI',
  'Подготовка данных|Источники и качество данных;Чистка данных',
  'Таблицы|Формулы с AI;Сводные таблицы',
  'SQL|Запросы из текста;Джойны и агрегаты;Проверка запросов',
  'Python для аналитика|pandas с AI;Визуализация;Автоматизация отчётов',
  'Показать и действовать|Дашборд за час;Сторителлинг данными;Проект: аналитическое исследование;Выводы, рекомендации и защита']],
 ['ai-content','AI-контент: текст, видео, голос','content','Beginner',12,['ChatGPT','ElevenLabs','Kling','Runway'],['Prompt Engineering','AI Automation'],'Команда AI Academy','Контент-система по мотивам публичной программы HubSpot Content Marketing (курс независимый, не официальный): сторителлинг, стратегия, идеи, тексты, визуал, голос, переупаковка и распространение, аналитика — каждую неделю с AI.',[
  'Стратегия|Сторителлинг;Рубрикатор;Контент-план;Голос автора',
  'Тексты|Генерация идей;Посты и статьи;Сценарии;Редактура',
  'Визуал и видео|Обложки;Короткие видео;Аватары',
  'Голос и звук|Озвучка;Подкасты и музыка',
  'Распространение|Переупаковка контента;Продвижение и автопубликация;Аналитика контента;Проект: контент-система на месяц']],
 ['ai-agents','AI-агенты и автоматизация','business','Advanced',20,['Claude','ChatGPT','n8n','Make'],['AI Automation','AI Agents'],'Команда AI Academy','Агентные системы по мотивам публичного курса Agentic AI (DeepLearning.AI) и материалов Anthropic (курс независимый, не официальный): спектр автономии, паттерны (цепочки, маршрутизация, рефлексия, оркестратор), инструменты и MCP, no-code, оценка, безопасность, планирование.',[
  'Что такое агентная система|Спектр автономии;Workflow или агент;Разбиение задачи на шаги',
  'Паттерны|Цепочки и маршрутизация;Оркестратор и исполнители;Рефлексия',
  'Инструменты|Tool use;MCP-серверы;Память и контекст',
  'Автоматизация без кода|Сценарии в n8n;Триггеры и вебхуки;Обработка ошибок',
  'Качество и безопасность|Оценка агентов и разбор ошибок;Стоимость и лимиты;Безопасность и человек в контуре',
  'Автономность и проект|Планирование и мультиагентные системы;Агент для бизнес-процесса;Мониторинг и масштабирование']],
 ['claude-mastery','Claude: полный курс','work','Beginner',11,['Claude','Claude Code'],['Prompt Engineering','AI Agents'],'Команда AI Academy','Всё о работе с Claude по мотивам публичных курсов Anthropic Academy (курс независимый, не официальный): модели, проекты, артефакты, исследование источников, Claude Code со Skills и субагентами, API, кэширование и свои MCP-инструменты.',[
  'Знакомство|Модели Claude и их различия;Интерфейс и память;Проекты и знания',
  'Работа с материалами|Длинные документы;Артефакты;Исследование и сравнение источников',
  'Claude Code|Claude Code: первые шаги;Репозиторий и CLAUDE.md;Skills и субагенты;Code review',
  'Claude API|Первый запрос к API;Tool use;Промпт-кэширование;MCP: свои инструменты',
  'Проект|Личный рабочий процесс на Claude;Автоматизация задачи;Итоговый разбор']]
];

/* Перенос прогресса на программу v2 (ноябрь 2026): старый id урока → новый id (null — урока больше нет; id, которых нет в карте, не менялись). См. tools/curriculum_v2.py */
const CURRICULUM_MOVES={"ai-foundations-4-3":"ai-foundations-4-4","prompt-engineering-5-2":"prompt-engineering-1-3","prompt-engineering-3-2":"prompt-engineering-2-1","prompt-engineering-3-3":"prompt-engineering-2-1","prompt-engineering-3-1":"prompt-engineering-2-2","prompt-engineering-2-1":"prompt-engineering-2-3","prompt-engineering-2-2":"prompt-engineering-3-1","prompt-engineering-2-3":"prompt-engineering-5-1","prompt-engineering-4-1":"prompt-engineering-5-2","prompt-engineering-4-2":"prompt-engineering-5-2","prompt-engineering-5-1":"prompt-engineering-5-3","prompt-engineering-4-3":"prompt-engineering-5-4","prompt-engineering-6-3":"prompt-engineering-6-2","ai-agents-1-3":"ai-agents-1-2","ai-agents-4-1":"ai-agents-2-2","ai-agents-1-2":"ai-agents-3-1","ai-agents-3-3":"ai-agents-3-2","ai-agents-3-2":"ai-agents-3-3","ai-agents-2-1":"ai-agents-4-1","ai-agents-2-2":"ai-agents-4-2","ai-agents-2-3":"ai-agents-4-3","ai-agents-4-2":"ai-agents-5-1","ai-agents-4-3":"ai-agents-5-2","ai-agents-5-1":"ai-agents-5-3","ai-agents-6-1":"ai-agents-6-2","ai-agents-6-2":"ai-agents-6-3","claude-mastery-2-3":"claude-mastery-2-2","claude-mastery-2-2":"claude-mastery-2-3","claude-mastery-3-3":"claude-mastery-3-4","vibe-coding-3-3":"vibe-coding-3-2","ai-analytics-4-1":"ai-analytics-1-2","ai-analytics-1-2":"ai-analytics-2-2","ai-analytics-1-1":"ai-analytics-3-1","ai-analytics-1-3":"ai-analytics-3-2","ai-analytics-2-1":"ai-analytics-4-1","ai-analytics-2-2":"ai-analytics-4-2","ai-analytics-2-3":"ai-analytics-4-3","ai-analytics-3-1":"ai-analytics-5-1","ai-analytics-3-2":"ai-analytics-5-2","ai-analytics-3-3":"ai-analytics-5-3","ai-analytics-4-2":"ai-analytics-6-1","ai-analytics-4-3":"ai-analytics-6-2","ai-analytics-5-1":"ai-analytics-6-3","ai-analytics-5-2":"ai-analytics-6-4","ai-analytics-5-3":"ai-analytics-6-4","ai-business-1-1":"ai-business-1-2","ai-business-1-2":"ai-business-2-1","ai-business-1-3":"ai-business-2-3","ai-business-2-1":"ai-business-3-1","ai-business-2-2":"ai-business-3-1","ai-business-2-3":"ai-business-3-2","ai-business-3-1":"ai-business-3-3","ai-business-3-2":"ai-business-3-3","ai-business-3-3":"ai-business-3-4","ai-business-4-3":"ai-business-4-1","ai-business-5-1":"ai-business-4-3","ai-business-5-2":"ai-business-4-4","ai-marketing-1-1":"ai-marketing-1-2","ai-marketing-1-2":"ai-marketing-1-3","ai-marketing-3-2":"ai-marketing-3-1","ai-marketing-4-2":"ai-marketing-3-2","ai-marketing-4-1":"ai-marketing-3-3","ai-marketing-4-3":"ai-marketing-3-3","ai-marketing-2-3":"ai-marketing-5-2","ai-marketing-5-2":"ai-marketing-5-3","ai-marketing-6-1":"ai-marketing-6-2","ai-marketing-6-2":"ai-marketing-6-3","ai-content-1-1":"ai-content-1-2","ai-content-1-2":"ai-content-1-3","ai-content-1-3":"ai-content-1-4","ai-content-2-1":"ai-content-2-2","ai-content-2-2":"ai-content-2-3","ai-content-2-3":"ai-content-2-4","ai-content-4-3":"ai-content-4-2","ai-content-5-1":"ai-content-5-4","ai-design-2-1":"ai-design-1-2","ai-design-2-2":"ai-design-2-1","ai-design-2-3":"ai-design-2-2","ai-design-1-1":"ai-design-3-1","ai-design-1-2":"ai-design-3-2","ai-design-1-3":"ai-design-3-3","ai-design-3-1":"ai-design-4-1","ai-design-3-2":"ai-design-4-2","ai-design-3-3":"ai-design-4-3","ai-design-4-1":"ai-design-5-1","ai-design-4-2":"ai-design-5-1","ai-design-4-3":"ai-design-5-2","ai-design-5-1":"ai-design-6-1","ai-design-5-2":"ai-design-6-2","ai-design-5-3":"ai-design-6-2","ai-agents-5-2":null,"ai-marketing-3-3":null,"prompt-engineering-1-1":null,"prompt-engineering-1-3":null,"vibe-coding-1-2":null};
const LESSON_KIND=['video','interactive','text'];
const PRO_MINS={'Как LLM генерирует текст':28,'Обучение моделей и что оно значит для вас':30,'Контекстное окно и внимание':26,'Токены, стоимость и скорость':24,'Где модели ошибаются':28,'Анатомия сильного промпта':30,'Few-shot и эталоны качества':26,'Рассуждение и декомпозиция задач':28,'Структурированный вывод':24,'Цепочки промптов и итерации':26,'Длинные документы':28,'Извлечение данных в схему':24,'Таблицы и расчёты':26,'Факты, источники и RAG':28,'Выбор модели под задачу':22,'Экономика: подписки и API':22,'Безопасность и prompt injection':28,'Системные промпты и персональные ассистенты':26,'Оценка качества: evals':26,'От промпта к workflow и агентам':30,'Capstone: AI-система для вашей работы':120};
const COURSES=[];const LESSONS={};
/* число исправленных неточностей по итогам экспертной вычитки (декабрь 2026, docs/CONTENT_REVIEW.md) */
const FIXED_BY_REVIEW={'prompt-engineering':10,'claude-mastery':2,'ai-agents':3,'vibe-coding':0,'ai-marketing':1,'ai-content':1,'ai-design':1,'ai-analytics':3,'ai-business':3,'ai-foundations':7};
COURSE_DEF.forEach(([slug,title,cat,level,hours,models,skills,instructor,desc,mods],ci)=>{
  const modules=mods.map((m,mi)=>{
    const [mt,ls]=m.split('|');
    const lessons=ls.split(';').map((lt,li)=>{
      const id=`${slug}-${mi+1}-${li+1}`;
      const L={id,title:lt,course:slug,module:mi,idx:li,mins:15,kind:'video'}; if(slug==='ai-foundations'&&typeof PRO_MINS!=='undefined'&&PRO_MINS[lt]) L.mins=PRO_MINS[lt];
      LESSONS[id]=L;return L;});
    return {title:mt,lessons,practice:`Практика: ${mt.toLowerCase()}`,project:mi===mods.length-1};
  });
  const count=modules.reduce((a,m)=>a+m.lessons.length,0);
  COURSES.push({slug,title,cat,level,hours,models,skills,instructor,desc,modules,lessonCount:count,
    /* без выдуманных цифр: рейтинга и числа учеников нет (нет данных) — «популярность» = порядок курса в программе;
       формат у всех курсов один; версия и журнал изменений — настоящие этапы проекта (история git) */
    practices:modules.length,projects:1,popularity:COURSE_DEF.length-ci,rating:null,
    format:'Видео + практика',
    version:'2.1',updated:'Декабрь 2026',
    changelog:[
      {v:'2.1',date:'Декабрь 2026',items:[FIXED_BY_REVIEW[slug]?`Экспертная вычитка всех уроков: исправлено неточностей — ${FIXED_BY_REVIEW[slug]} (реестр — docs/CONTENT_REVIEW.md)`:'Экспертная вычитка всех уроков: ошибок в содержании не найдено','Тесты: варианты ответов выровнены по длине, верный ответ не выдаёт себя']},
      {v:'2.0',date:'Ноябрь 2026',items:['Программа перестроена: новые модули и порядок уроков','Озвучка всех уроков голосом курса','Английская версия уроков']},
      {v:'1.0',date:'Октябрь 2026',items:['Первая версия курса']}
    ]});
});
