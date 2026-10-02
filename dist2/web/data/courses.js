/* data/courses.js — Данные каталога курсов: направления, уровни, структура курсов и уроков (RU), английские названия. */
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
 ['ai-foundations','AI Pro: системная работа с LLM','work','Beginner',26,['Claude','ChatGPT','Gemini'],['Prompt Engineering','AI Research','AI Automation'],'Анна Лебедева','Профессиональный курс: как устроены модели, промпт-инжиниринг уровня ТЗ, работа с документами и данными, безопасность, оценка качества и автоматизация. 21 урок, лабораторные с рубриками, экзамены по модулям и итоговый проект.',[
  'Как устроены LLM|Как LLM генерирует текст;Обучение моделей и что оно значит для вас;Контекстное окно и внимание;Токены, стоимость и скорость;Где модели ошибаются',
  'Промпт-инжиниринг|Анатомия сильного промпта;Few-shot и эталоны качества;Рассуждение и декомпозиция задач;Структурированный вывод;Цепочки промптов и итерации',
  'Документы и данные|Длинные документы;Извлечение данных в схему;Таблицы и расчёты;Факты, источники и RAG',
  'Инструменты и риски|Выбор модели под задачу;Экономика: подписки и API;Безопасность и prompt injection',
  'Системы и автоматизация|Системные промпты и персональные ассистенты;Оценка качества: evals;От промпта к workflow и агентам',
  'Итоговый проект|Capstone: AI-система для вашей работы']],
 ['prompt-engineering','Prompt Engineering Pro','work','Intermediate',12,['Claude','ChatGPT','Gemini'],['Prompt Engineering'],'Илья Орлов','Системный подход к промптам: структура, контекст, примеры, форматы вывода и оценка качества ответов.',[
  'Анатомия промпта|Роль, задача, контекст;Ограничения и критерии качества;Формат вывода',
  'Техники|Few-shot примеры;Пошаговое рассуждение;Цепочки промптов',
  'Структурированные данные|JSON и таблицы на выходе;XML-теги для разметки контекста;Шаблоны с переменными',
  'Оценка и итерации|Как оценивать ответ модели;A/B-тест промптов;Библиотека рабочих промптов',
  'Системные промпты|Проектирование системного промпта;Персоны и тон;Защита от prompt injection',
  'Финальный проект|Промпт-система для отдела;Документация промптов;Защита проекта']],
 ['ai-marketing','AI для маркетинга: от ресёрча до кампании','marketing','Intermediate',16,['ChatGPT','Claude','Midjourney','Perplexity'],['AI Research','Prompt Engineering'],'Мария Ким','Исследование аудитории, позиционирование, контент-план, креативы и аналитика кампаний с AI на каждом шаге.',[
  'Исследование рынка|Портрет аудитории с AI;Анализ конкурентов;Поиск инсайтов в отзывах',
  'Позиционирование|УТП и месседжинг;Tone of voice бренда;Тестирование гипотез',
  'Контент и SEO|Контент-план на квартал;SEO-структура статьи;Рерайт без потери смысла',
  'Креативы|Визуалы для рекламы;Тексты объявлений;Видео-креативы',
  'Аналитика кампаний|Разбор метрик с AI;Отчёт для руководителя;Оптимизация бюджета',
  'Проект|Маркетинговая кампания под ключ;Презентация стратегии;Разбор результатов']],
 ['ai-business','AI для бизнеса и операций','business','Intermediate',15,['Claude','ChatGPT','n8n'],['AI Automation','AI Research'],'Дмитрий Соколов','Как встроить AI в процессы компании: продажи, поддержка, финансы, операционка — с расчётом эффекта.',[
  'Карта процессов|Где AI даёт эффект;Оценка ROI автоматизации;Риски и контроль качества',
  'Продажи и CRM|Квалификация лидов;Персонализированные письма;Разбор звонков',
  'Поддержка клиентов|База знаний для AI;Черновики ответов;Эскалация и контроль',
  'Финансы и отчётность|Анализ P&L;Финансовые модели с AI;Управленческие отчёты',
  'Операции|Регламенты и SOP;Автоматизация согласований;Проект: автоматизированный workflow']],
 ['ai-design','AI для дизайна','design','Intermediate',13,['Midjourney','Flux','Runway'],['AI Research','AI Product Development'],'Вера Ньютон','Генерация изображений, мудборды, UI-концепты, брендинг и видео — как часть профессионального процесса дизайнера.',[
  'Генерация изображений|Язык визуальных промптов;Стиль, свет, композиция;Консистентность серии',
  'UI/UX с AI|Исследование пользователей;Wireframes из текста;UX-тексты',
  'Брендинг|Нейминг;Логотип и айдентика;Брендбук',
  'Видео и motion|Видео из изображения;Сторибординг;Монтаж с AI',
  'Проект|Brand identity с нуля;Презентация клиенту;Портфолио-кейс']],
 ['vibe-coding','Vibe coding: разработка с AI','dev','Beginner',18,['Cursor','Claude Code','Lovable','Replit'],['AI Product Development','AI Automation'],'Артём Грин','Создавайте работающие приложения, описывая их словами. Без магии: как ставить задачи, проверять код и деплоить.',[
  'Мышление разработчика|Как AI пишет код;Постановка задачи для кода;Чтение и проверка кода',
  'Первое приложение|Лендинг за вечер;Формы и данные;Деплой',
  'Frontend|Компоненты и состояние;Стили и адаптив;Доступность',
  'Backend и данные|API и базы данных;Авторизация;Интеграция AI API',
  'Качество|Дебаг с AI;Code review;Тесты',
  'Проект|AI-powered web application;Публикация;Итерации по фидбэку']],
 ['ai-analytics','AI-аналитика: Excel, SQL, Python','analytics','Intermediate',16,['ChatGPT','Claude','Gemini'],['AI Research','AI Automation'],'Олег Ветров','От формул и сводных таблиц до SQL и Python — аналитика, где AI пишет код, а вы задаёте правильные вопросы.',[
  'Таблицы|Формулы с AI;Чистка данных;Сводные таблицы',
  'SQL|Запросы из текста;Джойны и агрегаты;Проверка запросов',
  'Python для аналитика|pandas с AI;Визуализация;Автоматизация отчётов',
  'Дашборды|Метрики и KPI;Дашборд за час;Сторителлинг данными',
  'Проект|Аналитическое исследование;Выводы и рекомендации;Защита']],
 ['ai-content','AI-контент: текст, видео, голос','content','Beginner',12,['ChatGPT','ElevenLabs','Kling','Runway'],['Prompt Engineering','AI Automation'],'Лиза Мартин','Контент-система, которая работает каждую неделю: сценарии, тексты, визуалы, озвучка, видео и публикация.',[
  'Контент-стратегия|Рубрикатор;Контент-план;Голос автора',
  'Тексты|Посты и статьи;Сценарии;Редактура',
  'Визуал и видео|Обложки;Короткие видео;Аватары',
  'Голос и музыка|Озвучка;Подкасты;Фоновая музыка',
  'Проект|Контент-система на месяц;Автопубликация;Аналитика контента']],
 ['ai-agents','AI-агенты и автоматизация','business','Advanced',20,['Claude','ChatGPT','n8n','Make'],['AI Automation','AI Agents'],'Никита Жуков','Агенты, которые выполняют работу: инструменты, память, оркестрация, оценка и безопасность в продакшене.',[
  'Что такое агент|Агент vs чат-бот;Инструменты и tool use;Когда агент не нужен',
  'No-code автоматизация|Сценарии в n8n;Триггеры и вебхуки;Обработка ошибок',
  'Агенты на API|Tool use через API;Память и контекст;MCP-серверы',
  'Мультиагентные системы|Оркестратор и исполнители;Оценка агентов;Стоимость и лимиты',
  'Безопасность|Права доступа;Prompt injection;Human-in-the-loop',
  'Проект|Агент для бизнес-процесса;Мониторинг;Масштабирование']],
 ['claude-mastery','Claude: полный курс','work','Beginner',11,['Claude','Claude Code'],['Prompt Engineering','AI Agents'],'Анна Лебедева','Всё о работе с Claude: чат, проекты, артефакты, работа с файлами, Claude Code и API. Курс обновляется вместе с моделями.',[
  'Знакомство|Модели Claude и их различия;Интерфейс и настройки;Проекты и знания',
  'Работа с документами|Длинные документы;Сравнение и анализ;Артефакты',
  'Claude для разработки|Claude Code в терминале;Работа с репозиторием;Code review',
  'Claude API|Первый запрос к API;Tool use;Промпт-кэширование',
  'Проект|Личный рабочий процесс на Claude;Автоматизация задачи;Итоговый разбор']]
];
const LESSON_KIND=['video','interactive','text'];
const PRO_MINS={'Как LLM генерирует текст':28,'Обучение моделей и что оно значит для вас':30,'Контекстное окно и внимание':26,'Токены, стоимость и скорость':24,'Где модели ошибаются':28,'Анатомия сильного промпта':30,'Few-shot и эталоны качества':26,'Рассуждение и декомпозиция задач':28,'Структурированный вывод':24,'Цепочки промптов и итерации':26,'Длинные документы':28,'Извлечение данных в схему':24,'Таблицы и расчёты':26,'Факты, источники и RAG':28,'Выбор модели под задачу':22,'Экономика: подписки и API':22,'Безопасность и prompt injection':28,'Системные промпты и персональные ассистенты':26,'Оценка качества: evals':26,'От промпта к workflow и агентам':30,'Capstone: AI-система для вашей работы':120};
const SKILLS=['Prompt Engineering','AI Research','AI Automation','AI Agents','AI Product Development'];
const COURSE_EN={
 'ai-foundations':['AI Pro: Working Systematically with LLMs','A professional course: how models work, brief-quality prompt engineering, documents and data, security, quality evaluation and automation. 21 lessons, rubric-graded labs, module exams and a capstone project.',[['How LLMs Work',['How an LLM Generates Text','How Models Are Trained and Why It Matters to You','The Context Window and Attention','Tokens, Cost and Speed','Where Models Go Wrong']],['Prompt Engineering',['Anatomy of a Strong Prompt','Few-Shot Examples and Quality Benchmarks','Reasoning and Task Decomposition','Structured Output','Prompt Chains and Iteration']],['Documents and Data',['Long Documents','Extracting Data into a Schema','Spreadsheets and Calculations','Facts, Sources and RAG']],['Tools and Risks',['Choosing a Model for the Task','Economics: Subscriptions and APIs','Security and Prompt Injection']],['Systems and Automation',['System Prompts and Personal Assistants','Measuring Quality: Evals','From Prompt to Workflow and Agents']],['Capstone Project',['Capstone: An AI System for Your Work']]]],
 'prompt-engineering':['Prompt Engineering Pro','A systematic approach to prompts: structure, context, examples, output formats and evaluating answer quality.',[['Anatomy of a Prompt',['Role, Task, Context','Constraints and Quality Criteria','Output Format']],['Techniques',['Few-Shot Examples','Step-by-Step Reasoning','Prompt Chains']],['Structured Data',['JSON and Tables as Output','XML Tags for Context','Templates with Variables']],['Evaluation and Iteration',['How to Evaluate Model Output','A/B Testing Prompts','A Library of Working Prompts']],['System Prompts',['Designing a System Prompt','Personas and Tone','Defending Against Prompt Injection']],['Final Project',['A Prompt System for Your Team','Documenting Prompts','Project Defense']]]],
 'ai-marketing':['AI for Marketing: From Research to Campaign','Audience research, positioning, content plans, creatives and campaign analytics with AI at every step.',[['Market Research',['Audience Personas with AI','Competitor Analysis','Finding Insights in Reviews']],['Positioning',['USP and Messaging','Brand Tone of Voice','Testing Hypotheses']],['Content and SEO',['A Quarterly Content Plan','SEO Article Structure','Rewriting Without Losing Meaning']],['Creatives',['Ad Visuals','Ad Copy','Video Creatives']],['Campaign Analytics',['Analyzing Metrics with AI','A Report for Leadership','Budget Optimization']],['Project',['An End-to-End Marketing Campaign','Strategy Presentation','Results Review']]]],
 'ai-business':['AI for Business and Operations','How to embed AI in company processes — sales, support, finance, operations — with a calculated impact.',[['Process Map',['Where AI Creates Value','Estimating Automation ROI','Risks and Quality Control']],['Sales and CRM',['Lead Qualification','Personalized Emails','Call Analysis']],['Customer Support',['A Knowledge Base for AI','Reply Drafts','Escalation and Oversight']],['Finance and Reporting',['P&L Analysis','Financial Models with AI','Management Reports']],['Operations',['Procedures and SOPs','Automating Approvals','Project: An Automated Workflow']]]],
 'ai-design':['AI for Design','Image generation, moodboards, UI concepts, branding and video as part of a professional design process.',[['Image Generation',['The Language of Visual Prompts','Style, Light, Composition','Consistency Across a Series']],['UI/UX with AI',['User Research','Wireframes from Text','UX Writing']],['Branding',['Naming','Logo and Identity','Brand Book']],['Video and Motion',['Video from an Image','Storyboarding','Editing with AI']],['Project',['Brand Identity from Scratch','Client Presentation','Portfolio Case Study']]]],
 'vibe-coding':['Vibe Coding: Building with AI','Build working applications by describing them in words. No magic: how to frame tasks, review code and deploy.',[['The Developer Mindset',['How AI Writes Code','Framing a Coding Task','Reading and Reviewing Code']],['Your First App',['A Landing Page in One Evening','Forms and Data','Deployment']],['Frontend',['Components and State','Styles and Responsiveness','Accessibility']],['Backend and Data',['APIs and Databases','Authentication','Integrating an AI API']],['Quality',['Debugging with AI','Code Review','Tests']],['Project',['An AI-Powered Web Application','Publishing','Iterating on Feedback']]]],
 'ai-analytics':['AI Analytics: Excel, SQL, Python','From formulas and pivot tables to SQL and Python — analytics where AI writes the code and you ask the right questions.',[['Spreadsheets',['Formulas with AI','Data Cleaning','Pivot Tables']],['SQL',['Queries from Plain Language','Joins and Aggregates','Validating Queries']],['Python for Analysts',['pandas with AI','Visualization','Automating Reports']],['Dashboards',['Metrics and KPIs','A Dashboard in an Hour','Storytelling with Data']],['Project',['An Analytical Study','Findings and Recommendations','Defense']]]],
 'ai-content':['AI Content: Text, Video, Voice','A content system that works every week: scripts, copy, visuals, voiceover, video and publishing.',[['Content Strategy',['Content Pillars','Content Plan','Author Voice']],['Writing',['Posts and Articles','Scripts','Editing']],['Visuals and Video',['Covers and Thumbnails','Short Videos','Avatars']],['Voice and Music',['Voiceover','Podcasts','Background Music']],['Project',['A Month-Long Content System','Auto-Publishing','Content Analytics']]]],
 'ai-agents':['AI Agents and Automation','Agents that do the work: tools, memory, orchestration, evaluation and security in production.',[['What Is an Agent',['Agent vs Chatbot','Tools and Tool Use','When You Don’t Need an Agent']],['No-Code Automation',['Scenarios in n8n','Triggers and Webhooks','Error Handling']],['Agents via API',['Tool Use via API','Memory and Context','MCP Servers']],['Multi-Agent Systems',['Orchestrator and Workers','Evaluating Agents','Cost and Limits']],['Security',['Access Rights','Prompt Injection','Human-in-the-Loop']],['Project',['An Agent for a Business Process','Monitoring','Scaling']]]],
 'claude-mastery':['Claude: The Complete Course','Everything about working with Claude: chat, projects, artifacts, files, Claude Code and the API. Updated alongside the models.',[['Getting Started',['Claude Models and Their Differences','Interface and Settings','Projects and Knowledge']],['Working with Documents',['Long Documents','Comparison and Analysis','Artifacts']],['Claude for Development',['Claude Code in the Terminal','Working with a Repository','Code Review']],['Claude API',['Your First API Request','Tool Use','Prompt Caching']],['Project',['Your Personal Claude Workflow','Automating a Task','Final Review']]]]
};
