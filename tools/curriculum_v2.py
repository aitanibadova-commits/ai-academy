"""Программа курсов v2 (ноябрь 2026): лучшее из известных открытых программ, собранное под AI Academy.
Источники структуры (только как ориентир по темам и порядку, тексты уроков свои): Google AI Essentials и Google AI
Professional Certificate, DeepLearning.AI (Generative AI for Everyone, Agentic AI, Vibe Coding 101), учебник Anthropic
по промптингу и курсы Anthropic Academy (AI Fluency), Google Data Analytics / Digital Marketing / UX Design,
HubSpot Content Marketing, Microsoft Generative AI for Beginners (MIT).

Каждый курс: [описание RU, описание EN, модули]; модуль: [название RU, название EN, уроки]; урок: [RU, EN, источник]:
  'm-n'          — урок программы v1 с этим номером (файлы сценария, расширения переносятся под новый id);
  'new'          — новый урок (сценарий и расширение пишутся с нуля);
  ('m-n','m-n')  — объединение двух уроков v1: разделы обоих, вступление пишется заново (tools/curriculum_merge.py);
  'pro'          — урок AI Pro с полным двуязычным контентом (ключ — название урока, файл data/lessons/...).
Запуск: python3 tools/curriculum_v2.py — переносит файлы и печатает карту «старый id → новый id» для переноса прогресса.
"""
P = 'pro'
C = {
 'ai-foundations': [None, None, [
  ['Как устроены LLM', 'How LLMs Work', [['Как LLM генерирует текст', 'How an LLM Generates Text', P], ['Обучение моделей и что оно значит для вас', 'How Models Are Trained and Why It Matters to You', P], ['Контекстное окно и внимание', 'The Context Window and Attention', P], ['Токены, стоимость и скорость', 'Tokens, Cost and Speed', P], ['Где модели ошибаются', 'Where Models Go Wrong', P]]],
  ['Работа с AI как навык', 'Working with AI as a Skill', [['Анатомия сильного промпта', 'Anatomy of a Strong Prompt', P], ['Few-shot и эталоны качества', 'Few-Shot Examples and Quality Benchmarks', P], ['Рассуждение и декомпозиция задач', 'Reasoning and Task Decomposition', P], ['Структурированный вывод', 'Structured Output', P], ['Цепочки промптов и итерации', 'Prompt Chains and Iteration', P]]],
  ['AI в рабочих задачах', 'AI in Everyday Work', [['Длинные документы', 'Long Documents', P], ['Извлечение данных в схему', 'Extracting Data into a Schema', P], ['Таблицы и расчёты', 'Spreadsheets and Calculations', P], ['Факты, источники и RAG', 'Facts, Sources and RAG', P]]],
  ['Ответственное использование', 'Responsible Use', [['Выбор модели под задачу', 'Choosing a Model for the Task', P], ['Экономика: подписки и API', 'Economics: Subscriptions and APIs', P], ['Предвзятость, приватность и авторское право', 'Bias, Privacy and Copyright', 'new'], ['Безопасность и prompt injection', 'Security and Prompt Injection', P]]],
  ['Системы и автоматизация', 'Systems and Automation', [['Системные промпты и персональные ассистенты', 'System Prompts and Personal Assistants', P], ['Оценка качества: evals', 'Quality Evaluation: Evals', P], ['От промпта к workflow и агентам', 'From Prompt to Workflows and Agents', P]]],
  ['Итоговый проект', 'Capstone Project', [['Capstone: AI-система для вашей работы', 'Capstone: An AI System for Your Work', P]]]]],
 'prompt-engineering': ['Промпт-инжиниринг по шагам учебника Anthropic и курсов DeepLearning.AI: структура и роли сообщений, ясность, данные и формат, борьба с выдумками, типовые задачи, оценка и защита.',
  'Prompt engineering along the lines of Anthropic’s tutorial and DeepLearning.AI courses: structure and message roles, clarity, data and format, preventing hallucinations, common tasks, evaluation and defense.', [
  ['Основа промпта', 'Prompt Foundations', [['Структура промпта и роли сообщений', 'Prompt Structure and Message Roles', 'new'], ['Ясность и конкретность', 'Being Clear and Specific', '1-2'], ['Роли и персоны', 'Roles and Personas', '5-2']]],
  ['Данные и формат', 'Data and Format', [['XML-теги и шаблоны', 'XML Tags and Templates', ('3-2', '3-3')], ['Формат вывода и JSON', 'Output Format and JSON', '3-1'], ['Few-shot примеры', 'Few-Shot Examples', '2-1']]],
  ['Точность', 'Accuracy', [['Пошаговое рассуждение', 'Step-by-Step Reasoning', '2-2'], ['Как не дать модели выдумывать', 'Keeping the Model from Making Things Up', 'new'], ['Сложный промпт с нуля', 'A Complex Prompt from Scratch', 'new']]],
  ['Типовые задачи', 'Common Tasks', [['Суммаризация и извлечение', 'Summarizing and Extracting', 'new'], ['Классификация и тональность', 'Classification and Sentiment', 'new'], ['Перевод, стиль и формат', 'Translation, Style and Format', 'new']]],
  ['Процесс и качество', 'Process and Quality', [['Цепочки промптов', 'Prompt Chains', '2-3'], ['Оценка и A/B-тесты промптов', 'Evaluation and A/B Testing', ('4-1', '4-2')], ['Системный промпт и защита от инъекций', 'System Prompts and Injection Defense', ('5-1', '5-3')], ['Библиотека рабочих промптов', 'A Library of Working Prompts', '4-3']]],
  ['Финальный проект', 'Final Project', [['Промпт-система для отдела', 'A Prompt System for Your Team', '6-1'], ['Документация и защита проекта', 'Documentation and Project Defense', ('6-2', '6-3')]]]]],
 'ai-agents': ['Агентные системы по программе Agentic AI (DeepLearning.AI) и практике Anthropic: спектр автономии, паттерны (цепочки, маршрутизация, рефлексия, оркестратор), инструменты и MCP, no-code, оценка, безопасность, планирование.',
  'Agentic systems following DeepLearning.AI’s Agentic AI program and Anthropic’s practice: the autonomy spectrum, patterns (chains, routing, reflection, orchestrator), tools and MCP, no-code, evaluation, security and planning.', [
  ['Что такое агентная система', 'What Is an Agentic System', [['Спектр автономии', 'The Autonomy Spectrum', '1-1'], ['Workflow или агент', 'Workflow or Agent', '1-3'], ['Разбиение задачи на шаги', 'Breaking a Task into Steps', 'new']]],
  ['Паттерны', 'Patterns', [['Цепочки и маршрутизация', 'Chaining and Routing', 'new'], ['Оркестратор и исполнители', 'Orchestrator and Workers', '4-1'], ['Рефлексия', 'Reflection', 'new']]],
  ['Инструменты', 'Tools', [['Tool use', 'Tool Use', ('3-1', '1-2')], ['MCP-серверы', 'MCP Servers', '3-3'], ['Память и контекст', 'Memory and Context', '3-2']]],
  ['Автоматизация без кода', 'No-Code Automation', [['Сценарии в n8n', 'Scenarios in n8n', '2-1'], ['Триггеры и вебхуки', 'Triggers and Webhooks', '2-2'], ['Обработка ошибок', 'Error Handling', '2-3']]],
  ['Качество и безопасность', 'Quality and Security', [['Оценка агентов и разбор ошибок', 'Evaluating Agents and Error Analysis', '4-2'], ['Стоимость и лимиты', 'Cost and Limits', '4-3'], ['Безопасность и человек в контуре', 'Security and Human-in-the-Loop', ('5-1', '5-3')]]],
  ['Автономность и проект', 'Autonomy and Project', [['Планирование и мультиагентные системы', 'Planning and Multi-Agent Systems', 'new'], ['Агент для бизнес-процесса', 'An Agent for a Business Process', '6-1'], ['Мониторинг и масштабирование', 'Monitoring and Scaling', ('6-2', '6-3')]]]]],
 'claude-mastery': ['Всё о работе с Claude по курсам Anthropic Academy: модели, проекты, артефакты, исследование источников, Claude Code со Skills и субагентами, API, кэширование и свои MCP-инструменты.',
  'Everything about working with Claude, following Anthropic Academy courses: models, projects, artifacts, source research, Claude Code with Skills and subagents, the API, caching and your own MCP tools.', [
  ['Знакомство', 'Getting Started', [['Модели Claude и их различия', 'Claude Models and Their Differences', '1-1'], ['Интерфейс и память', 'Interface and Memory', '1-2'], ['Проекты и знания', 'Projects and Knowledge', '1-3']]],
  ['Работа с материалами', 'Working with Materials', [['Длинные документы', 'Long Documents', '2-1'], ['Артефакты', 'Artifacts', '2-3'], ['Исследование и сравнение источников', 'Researching and Comparing Sources', '2-2']]],
  ['Claude Code', 'Claude Code', [['Claude Code: первые шаги', 'Claude Code: First Steps', '3-1'], ['Репозиторий и CLAUDE.md', 'The Repository and CLAUDE.md', '3-2'], ['Skills и субагенты', 'Skills and Subagents', 'new'], ['Code review', 'Code Review', '3-3']]],
  ['Claude API', 'Claude API', [['Первый запрос к API', 'Your First API Request', '4-1'], ['Tool use', 'Tool Use', '4-2'], ['Промпт-кэширование', 'Prompt Caching', '4-3'], ['MCP: свои инструменты', 'MCP: Your Own Tools', 'new']]],
  ['Проект', 'Project', [['Личный рабочий процесс на Claude', 'Your Personal Claude Workflow', '5-1'], ['Автоматизация задачи', 'Automating a Task', '5-2'], ['Итоговый разбор', 'Final Review', '5-3']]]]],
 'vibe-coding': ['Разработка с AI по мотивам Vibe Coding 101 (DeepLearning.AI): пять навыков, PRD и вайрфрейм до первой строки кода, первое приложение, интерфейс, backend, отладка, безопасность и публикация.',
  'Building with AI inspired by Vibe Coding 101 (DeepLearning.AI): five skills, a PRD and wireframe before the first line of code, a first app, interface, backend, debugging, security and shipping.', [
  ['Основы', 'Foundations', [['Как AI пишет код: пять навыков', 'How AI Writes Code: Five Skills', '1-1'], ['PRD и вайрфрейм', 'PRD and Wireframe', 'new'], ['Чтение и проверка кода', 'Reading and Reviewing Code', '1-3']]],
  ['Первое приложение', 'Your First App', [['Лендинг за вечер', 'A Landing Page in One Evening', '2-1'], ['Формы и данные', 'Forms and Data', '2-2'], ['Деплой', 'Deployment', '2-3']]],
  ['Интерфейс', 'Interface', [['Компоненты и состояние', 'Components and State', '3-1'], ['Стили, адаптив и доступность', 'Styles, Responsiveness and Accessibility', ('3-2', '3-3')]]],
  ['Backend и данные', 'Backend and Data', [['API и базы данных', 'APIs and Databases', '4-1'], ['Авторизация и доступ', 'Authentication and Access', '4-2'], ['Интеграция AI API', 'Integrating an AI API', '4-3']]],
  ['Качество', 'Quality', [['Отладка с AI', 'Debugging with AI', '5-1'], ['Code review и безопасность', 'Code Review and Security', '5-2'], ['Тесты', 'Tests', '5-3']]],
  ['Проект', 'Project', [['AI-приложение', 'An AI-Powered Web Application', '6-1'], ['Публикация', 'Shipping', '6-2'], ['Итерации по отзывам', 'Iterating on Feedback', '6-3']]]]],
 'ai-analytics': ['Аналитика по циклу Google Data Analytics — спросить, подготовить, обработать, проанализировать, показать, действовать — где AI пишет формулы, SQL и Python, а вы задаёте правильные вопросы.',
  'Analytics along the Google Data Analytics cycle — ask, prepare, process, analyze, share, act — where AI writes the formulas, SQL and Python and you ask the right questions.', [
  ['Правильный вопрос', 'The Right Question', [['Аналитическое мышление и правильный вопрос', 'Analytical Thinking and the Right Question', 'new'], ['Метрики и KPI', 'Metrics and KPIs', '4-1']]],
  ['Подготовка данных', 'Preparing Data', [['Источники и качество данных', 'Data Sources and Quality', 'new'], ['Чистка данных', 'Data Cleaning', '1-2']]],
  ['Таблицы', 'Spreadsheets', [['Формулы с AI', 'Formulas with AI', '1-1'], ['Сводные таблицы', 'Pivot Tables', '1-3']]],
  ['SQL', 'SQL', [['Запросы из текста', 'Queries from Plain Language', '2-1'], ['Джойны и агрегаты', 'Joins and Aggregates', '2-2'], ['Проверка запросов', 'Validating Queries', '2-3']]],
  ['Python для аналитика', 'Python for Analysts', [['pandas с AI', 'pandas with AI', '3-1'], ['Визуализация', 'Visualization', '3-2'], ['Автоматизация отчётов', 'Automating Reports', '3-3']]],
  ['Показать и действовать', 'Share and Act', [['Дашборд за час', 'A Dashboard in an Hour', '4-2'], ['Сторителлинг данными', 'Storytelling with Data', '4-3'], ['Проект: аналитическое исследование', 'Project: An Analytical Study', '5-1'], ['Выводы, рекомендации и защита', 'Findings, Recommendations and Defense', ('5-2', '5-3')]]]]],
 'ai-business': ['AI в компании по программам Generative AI for Everyone и Google AI Essentials: что AI может и не может, выбор проекта и пилот, продажи, поддержка, финансы, операции, стратегия и команда.',
  'AI in the company following Generative AI for Everyone and Google AI Essentials: what AI can and can’t do, choosing a project and a pilot, sales, support, finance, operations, strategy and the team.', [
  ['Возможности AI', 'What AI Can Do', [['Что AI может и не может в бизнесе', 'What AI Can and Can’t Do in Business', 'new'], ['Где AI даёт эффект', 'Where AI Creates Value', '1-1']]],
  ['AI-проекты', 'AI Projects', [['Выбор проекта и ROI', 'Choosing a Project and ROI', '1-2'], ['Пилот: от идеи до решения', 'The Pilot: From Idea to Decision', 'new'], ['Риски и контроль качества', 'Risks and Quality Control', '1-3']]],
  ['Продажи и поддержка', 'Sales and Support', [['Продажи: лиды и письма', 'Sales: Leads and Emails', ('2-1', '2-2')], ['Разбор звонков', 'Call Analysis', '2-3'], ['Поддержка: база знаний и ответы', 'Support: Knowledge Base and Replies', ('3-1', '3-2')], ['Эскалация и контроль', 'Escalation and Oversight', '3-3']]],
  ['Финансы и операции', 'Finance and Operations', [['P&L и управленческие отчёты', 'P&L and Management Reports', ('4-1', '4-3')], ['Финансовые модели с AI', 'Financial Models with AI', '4-2'], ['Регламенты и SOP', 'Procedures and SOPs', '5-1'], ['Автоматизация согласований', 'Automating Approvals', '5-2']]],
  ['Трансформация', 'Transformation', [['AI-стратегия и дорожная карта', 'AI Strategy and Roadmap', 'new'], ['Команда и правила работы с AI', 'The Team and Rules for Working with AI', 'new'], ['Проект: автоматизированный workflow', 'Project: An Automated Workflow', '5-3']]]]],
 'ai-marketing': ['Маркетинг по программе Google Digital Marketing & E-commerce: стратегия и воронка, аудитория, позиционирование, SEO и реклама, соцсети и email, измерение, удержание — с AI на каждом шаге.',
  'Marketing following Google’s Digital Marketing & E-commerce program: strategy and funnel, audience, positioning, SEO and ads, social and email, measurement and retention — with AI at every step.', [
  ['Стратегия и аудитория', 'Strategy and Audience', [['Стратегия и воронка', 'Strategy and the Funnel', 'new'], ['Портрет аудитории с AI', 'Audience Personas with AI', '1-1'], ['Конкуренты и отзывы', 'Competitors and Reviews', ('1-2', '1-3')]]],
  ['Позиционирование', 'Positioning', [['УТП и месседжинг', 'USP and Messaging', '2-1'], ['Tone of voice бренда', 'Brand Tone of Voice', '2-2']]],
  ['Привлечение', 'Acquisition', [['SEO и контент-план', 'SEO and the Content Plan', ('3-2', '3-1')], ['Тексты объявлений', 'Ad Copy', '4-2'], ['Визуалы и видео для рекламы', 'Ad Visuals and Video', ('4-1', '4-3')]]],
  ['Вовлечение', 'Engagement', [['Соцсети: от охвата к заявкам', 'Social Media: From Reach to Leads', 'new'], ['Email-маркетинг', 'Email Marketing', 'new']]],
  ['Измерение', 'Measurement', [['Разбор метрик с AI', 'Analyzing Metrics with AI', '5-1'], ['A/B-тесты и гипотезы', 'A/B Tests and Hypotheses', '2-3'], ['Отчёт и бюджет', 'Report and Budget', ('5-2', '5-3')]]],
  ['Лояльность и проект', 'Loyalty and Project', [['Удержание клиентов', 'Customer Retention', 'new'], ['Маркетинговая кампания под ключ', 'A Turnkey Marketing Campaign', '6-1'], ['Презентация и разбор результатов', 'Presentation and Results Review', ('6-2', '6-3')]]]]],
 'ai-content': ['Контент-система по мотивам программы HubSpot Content Marketing: сторителлинг, стратегия, идеи, тексты, визуал, голос, переупаковка и распространение, аналитика — каждую неделю с AI.',
  'A content system inspired by HubSpot’s Content Marketing program: storytelling, strategy, ideas, writing, visuals, voice, repurposing and distribution, analytics — every week with AI.', [
  ['Стратегия', 'Strategy', [['Сторителлинг', 'Storytelling', 'new'], ['Рубрикатор', 'Content Pillars', '1-1'], ['Контент-план', 'Content Plan', '1-2'], ['Голос автора', 'Author Voice', '1-3']]],
  ['Тексты', 'Writing', [['Генерация идей', 'Generating Ideas', 'new'], ['Посты и статьи', 'Posts and Articles', '2-1'], ['Сценарии', 'Scripts', '2-2'], ['Редактура', 'Editing', '2-3']]],
  ['Визуал и видео', 'Visuals and Video', [['Обложки', 'Covers and Thumbnails', '3-1'], ['Короткие видео', 'Short Videos', '3-2'], ['Аватары', 'Avatars', '3-3']]],
  ['Голос и звук', 'Voice and Sound', [['Озвучка', 'Voiceover', '4-1'], ['Подкасты и музыка', 'Podcasts and Music', ('4-2', '4-3')]]],
  ['Распространение', 'Distribution', [['Переупаковка контента', 'Repurposing Content', 'new'], ['Продвижение и автопубликация', 'Promotion and Auto-Publishing', '5-2'], ['Аналитика контента', 'Content Analytics', '5-3'], ['Проект: контент-система на месяц', 'Project: A Month-Long Content System', '5-1']]]]],
 'ai-design': ['Дизайн по процессу Google UX Design — исследовать, придумать, прототипировать, проверить — и с генеративным AI для визуала, бренда и motion; итог — айдентика и кейс в портфолио.',
  'Design along the Google UX Design process — research, ideate, prototype, test — with generative AI for visuals, brand and motion; the result is an identity and a portfolio case study.', [
  ['UX-основы', 'UX Foundations', [['Процесс дизайна и место AI', 'The Design Process and Where AI Fits', 'new'], ['Исследование пользователей', 'User Research', '2-1'], ['От инсайта к концепту', 'From Insight to Concept', 'new']]],
  ['Прототипы', 'Prototypes', [['Вайрфреймы из текста', 'Wireframes from Text', '2-2'], ['UX-тексты', 'UX Writing', '2-3'], ['Юзабилити-тест', 'Usability Testing', 'new']]],
  ['Генерация изображений', 'Image Generation', [['Язык визуальных промптов', 'The Language of Visual Prompts', '1-1'], ['Стиль, свет, композиция', 'Style, Light, Composition', '1-2'], ['Консистентность серии', 'Consistency Across a Series', '1-3']]],
  ['Брендинг', 'Branding', [['Нейминг', 'Naming', '3-1'], ['Логотип и айдентика', 'Logo and Identity', '3-2'], ['Брендбук', 'Brand Book', '3-3']]],
  ['Видео и motion', 'Video and Motion', [['Видео из изображения и сторибординг', 'Video from an Image and Storyboarding', ('4-1', '4-2')], ['Монтаж с AI', 'Editing with AI', '4-3']]],
  ['Проект', 'Project', [['Айдентика с нуля', 'Brand Identity from Scratch', '5-1'], ['Презентация клиенту и портфолио', 'Client Presentation and Portfolio', ('5-2', '5-3')]]]]],
}


def plan():
    """[(курс, новый 'm-n', название, источник)]"""
    out = []
    for slug, (_, _, mods) in C.items():
        for mi, (_, _, ls) in enumerate(mods, 1):
            for li, (t, _, src) in enumerate(ls, 1):
                out.append((slug, f'{mi}-{li}', t, src))
    return out


if __name__ == '__main__':
    import collections
    p = plan(); k = collections.Counter('new' if s == 'new' else 'merge' if isinstance(s, tuple) else 'pro' if s == P else 'move' for *_, s in p)
    print(len(p), 'уроков', dict(k))
