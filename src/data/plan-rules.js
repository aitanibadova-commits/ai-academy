/* data/plan-rules.js — Данные: цели, роли, время и их соответствие курсам — по ним собирается учебный план. */
/* =========================================================
   ONBOARDING — вопросы и маппинг на курсы
   ========================================================= */
const GOALS=[
 ['Экономить время на рутине','◷',['ai-foundations','prompt-engineering']],['Писать тексты и письма','✉',['ai-foundations','ai-content']],['Делать презентации','▭',['ai-foundations','ai-design']],
 ['Работать с таблицами и отчётами','▦',['ai-analytics']],['Анализировать данные','◔',['ai-analytics']],['Маркетинг и продвижение','◉',['ai-marketing']],
 ['Продажи и работа с клиентами','⇄',['ai-business']],['Вести соцсети и блог','✦',['ai-content','ai-marketing']],['Создавать изображения','◐',['ai-design']],
 ['Делать видео','▶',['ai-content','ai-design']],['Озвучка, подкасты и музыка','♪',['ai-content']],['Дизайн интерфейсов и брендинг','◇',['ai-design']],
 ['Программировать с AI','⌘',['vibe-coding','claude-mastery']],['Сайт или приложение без кода','⬚',['vibe-coding']],['Автоматизировать процессы','⟳',['ai-agents','ai-business']],
 ['Создавать AI-агентов','◎',['ai-agents']],['Запустить свой бизнес или стартап','△',['ai-business','vibe-coding','ai-marketing']],['Управлять командой','⌂',['ai-business']],
 ['Нанимать и развивать людей','☺',['ai-business','prompt-engineering']],['Договоры и юридические документы','§',['claude-mastery','ai-foundations']],['Финансы и планирование','₽',['ai-analytics','ai-business']],
 ['Учёба и экзамены','✎',['ai-foundations','prompt-engineering']],['Преподавать и создавать курсы','◈',['ai-content','prompt-engineering']],['Исследования и наука','⚲',['prompt-engineering','claude-mastery']],
 ['Сменить профессию','↗',['prompt-engineering','vibe-coding']],['Освоить Claude','✳',['claude-mastery']],['Просто разобраться, что такое AI','?',['ai-foundations']]
];
const ROLE_MAP={'Студент':['ai-foundations'],'Специалист в офисе':['ai-foundations','prompt-engineering'],'Руководитель':['ai-business'],'Предприниматель':['ai-business','ai-marketing'],'Фрилансер':['ai-content','vibe-coding'],'Маркетолог':['ai-marketing'],'Менеджер по продажам':['ai-business'],'Дизайнер':['ai-design'],'Разработчик':['vibe-coding','claude-mastery'],'Аналитик':['ai-analytics'],'HR-специалист':['ai-business'],'Юрист':['claude-mastery'],'Финансист или бухгалтер':['ai-analytics'],'Преподаватель':['ai-content'],'Создатель контента':['ai-content'],'Ищу работу':['prompt-engineering'],'Другое':[]};
const OUTCOME_MAP={'Работать в 2 раза быстрее':['prompt-engineering'],'Освоить новую профессию':['vibe-coding'],'Запустить свой проект':['vibe-coding','ai-business'],'Вырасти в должности или доходе':['prompt-engineering'],'Автоматизировать бизнес':['ai-agents'],'Собрать портфолио':['ai-design','ai-content'],'Разобраться для себя':['ai-foundations']};
const TIME_OPTS=[['15 минут в день',1.75],['30 минут в день',3.5],['1 час в день',7],['2–3 часа в неделю',2.5],['Интенсив: 10+ часов в неделю',10]];
const ONBOARDING=[
 {id:'goals',type:'multi',title:'Для чего вам AI?',hint:'Выберите всё, что откликается. Чем точнее, тем точнее план.',search:true,options:GOALS.map(g=>[g[0],g[1]])},
 {id:'role',type:'single',title:'Кем вы работаете или учитесь?',hint:'Подберём примеры и задания под вашу сферу.',options:Object.keys(ROLE_MAP).map(r=>[r])},
 {id:'exp',type:'single',title:'Какой у вас опыт с AI?',hint:'Честный ответ поможет не повторять то, что вы уже знаете.',options:[['Ни разу не пользовался'],['Пробовал пару раз'],['Пользуюсь иногда'],['Пользуюсь каждый день'],['Строю продукты на AI']]},
 {id:'tools',type:'multi',title:'Какими инструментами уже пользовались?',hint:'Можно пропустить.',optional:true,options:['ChatGPT','Claude','Gemini','DeepSeek','Perplexity','Midjourney','Cursor','GitHub Copilot','Notion AI','Пока ничем'].map(x=>[x])},
 {id:'outcome',type:'single',title:'Какой результат хотите через 3 месяца?',hint:'Главная цель определит финальный проект.',options:Object.keys(OUTCOME_MAP).map(x=>[x])},
 {id:'time',type:'single',title:'Сколько времени готовы уделять?',hint:'План подстроится под ваш темп. Изменить можно в любой момент.',options:TIME_OPTS.map(x=>[x[0]])},
 {id:'days',type:'multi',title:'В какие дни удобно учиться?',hint:'Распределим занятия по этим дням.',options:['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(x=>[x]),compact:true},
 {id:'when',type:'single',title:'Когда вам удобнее заниматься?',hint:'Подскажем лучший формат занятий на это время.',options:[['Утром, до работы'],['В обед'],['Вечером'],['По дороге, с телефона'],['По-разному']]},
 {id:'lang',type:'single',title:'На каком языке учиться?',hint:'Курсы будут открываться на этом языке. Язык любого курса можно поменять на его странице.',options:[['Русский','RU'],['English','EN']]},
 {id:'format',type:'multi',title:'Как вам удобнее учиться?',hint:'Выберите один или несколько вариантов.',options:[['Короткие уроки'],['Чтение'],['Видео'],['Практика в тренажёрах'],['Проекты'],['Разбор с AI-наставником']]}
];
