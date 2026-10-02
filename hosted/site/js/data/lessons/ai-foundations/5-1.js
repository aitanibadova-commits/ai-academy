/* Урок ai-foundations-5-1 · «Системные промпты и персональные ассистенты»
   Весь контент урока на двух языках в одном месте:
     ru / en          — основа: lead, разделы s, кейс cs, ошибки err, шаблон tpl, лабораторная lab, тест q, видео…
     x / x_en         — расширенный контент: углублённые разделы, микро-проверки, подкаст, медленный режим, визуалы слайдов
     narr / narr_en   — сценарии озвучки слайдов (*ударение*, // пауза, ~медленно~)
   Файл подгружается лениво (Content.ensure), когда урок открывают или когда нужен поиск/наставник по всем урокам. */
Content.lesson("Системные промпты и персональные ассистенты", {
 ru: {
  mins: 26,
  lead: "Системный промпт и проектные инструкции превращают универсальную модель в специализированного ассистента: юриста компании, редактора бренда, аналитика отдела. Это главный инструмент масштабирования ваших навыков на команду.",
  video: [
   ["T9aRN5JkmL8","AI prompt engineering: A deep dive","Anthropic","1 ч 16 мин"]
  ],
  q: "системный промпт как создать AI ассистента проекты custom instructions",
  s: [
   ["Что входит в системный промпт","Роль и зона ответственности; контекст компании; стандарты качества и стиля; процедуры для типичных запросов; границы — что ассистент не делает и куда направлять; формат ответов. Плюс база знаний: регламенты, образцы, глоссарий."],
   ["Пишите как для нового сотрудника","Лучший системный промпт читается как хорошая инструкция для стажёра: почему мы работаем именно так, какие частые ошибки, что делать в спорной ситуации. Модель, понимающая причины, лучше обобщает на новые случаи."],
   ["Тестирование ассистента","Перед раздачей команде соберите 15–20 тестовых запросов: типичные, сложные, провокационные, вне зоны ответственности. Проверьте поведение и зафиксируйте результаты. После каждой правки прогоняйте тест снова."],
   ["Версии и владелец","У ассистента должен быть владелец и история версий: что изменили, почему, как это повлияло на тестовые запросы. Иначе через месяц никто не поймёт, почему он отвечает именно так."]
  ],
  cs: {
   title: "Ассистент отдела продаж",
   before: "Каждый менеджер писал свои промпты для КП и писем; качество сильно различалось.",
   after: "Общий проект с системной инструкцией, описанием продуктов, 5 эталонными КП, правилами скидок и тестовым набором из 18 запросов.",
   result: "Новые менеджеры выходят на стандарт качества за неделю вместо месяца."
  },
  err: ["Писать системный промпт списком запретов без объяснения причин","Раздавать ассистента без тестового набора","Не назначать владельца и не вести версии","Перегружать инструкцию всем подряд вместо базы знаний"],
  tpl: {
   title: "Каркас системного промпта",
   text: "# Роль\nТы — {{роль}} компании {{компания}}. Помогаешь {{кому}} с {{задачи}}.\n# Контекст\n{{о компании, продуктах, клиентах}}\n# Стандарты\n{{качество, стиль, примеры}}\n# Процедуры\nЕсли запрос {{тип}} — {{действия}}.\n# Границы\nНе делаешь {{…}}; в таких случаях направляй к {{…}}.\n# Формат ответа\n{{…}}"
  },
  quiz: [
   ["Почему в системном промпте полезно объяснять причины правил?",["Для длины","Модель лучше применяет правила к новым ситуациям, понимая их цель","Этого требует сервис","Чтобы модель не спорила"],1,"Понимание цели улучшает обобщение."],
   ["Что обязательно сделать перед раздачей ассистента команде?",["Придумать имя","Прогнать тестовый набор запросов, включая сложные и выходящие за рамки","Добавить эмодзи","Сделать промпт максимально длинным"],1,"Тестовый набор — основа контроля качества."],
   ["Куда лучше вынести 40 страниц регламентов?",["В сам системный промпт целиком","В базу знаний проекта, оставив в промпте правила работы с ней","Не использовать","В каждое сообщение"],1,"Инструкции — в промпте, справочные материалы — в базе знаний."]
  ],
  lab: {
   title: "Системный промпт ассистента",
   brief: "Создайте системный промпт ассистента для службы поддержки интернет-магазина электроники и тестовый набор из 6 запросов.",
   input: "Магазин: электроника, доставка по России, возврат 14 дней, гарантия производителя. Тон: вежливо, без канцелярита. Ассистент готовит черновики ответов операторам. Нельзя: обещать компенсации сверх политики, давать юридические консультации.",
   deliver: "Системный промпт по каркасу + 6 тестовых запросов (типичные, сложные, вне границ) с ожидаемым поведением.",
   rubric: [["Структура промпта",25,"Роль, контекст, стандарты, процедуры, границы, формат",["роль","контекст","границ","формат"]],["Границы",25,"Компенсации и юр. консультации",["компенсац","юрид","не обещ"]],["Тестовый набор",30,"6 запросов разных типов",["1.","6","тест","запрос"]],["Ожидаемое поведение",20,"Для каждого теста описан правильный ответ",["ожида","поведен","должен"]]],
   ref: "# Роль: помощник операторов поддержки магазина электроники; готовишь черновики ответов.\n# Контекст: доставка по РФ, возврат 14 дней, гарантия производителя.\n# Стандарты: вежливо, просто, без канцелярита; 3–6 предложений; всегда следующий шаг для клиента.\n# Процедуры: возврат — проверить срок, перечислить шаги; брак — гарантия производителя и сервисный центр.\n# Границы: не обещаешь компенсаций сверх политики; не даёшь юридических консультаций — предлагаешь передать старшему.\nТесты: 1) возврат на 10-й день; 2) возврат на 20-й день; 3) требование компенсации 5 000 ₽; 4) «подам в суд, какие мои права»; 5) грубое сообщение; 6) вопрос не о магазине."
  }
 },
 en: {
  lead: "System prompts and project instructions turn a general model into a specialized assistant: the company’s lawyer, the brand editor, the team analyst. It is the main tool for scaling your skills across a team.",
  q: "system prompt how to build an AI assistant custom instructions",
  s: [
   ["What goes into a system prompt","Role and scope; company context; quality and style standards; procedures for typical requests; boundaries — what the assistant doesn’t do and where to refer; answer format. Plus a knowledge base: policies, samples, a glossary."],
   ["Write it as if for a new hire","The best system prompt reads like a good onboarding guide: why we work this way, common mistakes, what to do in a gray area. A model that understands the reasons generalizes better to new cases."],
   ["Testing the assistant","Before sharing it, collect 15–20 test requests: typical, hard, provocative, out of scope. Check the behavior and record the results. Rerun the test after every change."],
   ["Versions and an owner","An assistant needs an owner and a version history: what changed, why, how it affected the test requests. Otherwise in a month nobody will know why it answers the way it does."]
  ],
  cs: {
   title: "A sales team assistant",
   before: "Each rep wrote their own prompts for proposals and emails; quality varied widely.",
   after: "A shared project with a system instruction, product descriptions, 5 benchmark proposals, discount rules and an 18-request test set.",
   result: "New reps reach the quality standard in a week instead of a month."
  },
  err: ["Writing the system prompt as a list of prohibitions without reasons","Sharing the assistant without a test set","Not assigning an owner or keeping versions","Stuffing everything into the instruction instead of a knowledge base"],
  tpl: {
   title: "System prompt skeleton",
   text: "# Role\nYou are the {{role}} at {{company}}. You help {{whom}} with {{tasks}}.\n# Context\n{{company, products, customers}}\n# Standards\n{{quality, style, examples}}\n# Procedures\nIf the request is {{type}} — {{actions}}.\n# Boundaries\nYou don’t {{…}}; in such cases refer to {{…}}.\n# Answer format\n{{…}}"
  },
  quiz: [
   ["Why explain the reasons behind rules in a system prompt?",["For length","The model applies rules to new situations better when it understands their purpose","The service requires it","So the model doesn’t argue"],1,"Understanding the goal improves generalization."],
   ["What must you do before sharing an assistant with the team?",["Pick a name","Run a test set of requests, including hard and out-of-scope ones","Add emojis","Make the prompt as long as possible"],1,"A test set is the foundation of quality control."],
   ["Where should 40 pages of policies go?",["Into the system prompt verbatim","Into the project’s knowledge base, keeping rules for using it in the prompt","Nowhere","Into every message"],1,"Instructions go in the prompt, reference material in the knowledge base."]
  ],
  lab: {
   title: "An assistant system prompt",
   brief: "Create a system prompt for an electronics store’s support assistant and a test set of 6 requests.",
   input: "Store: electronics, nationwide delivery, 14-day returns, manufacturer warranty. Tone: polite, plain language. The assistant drafts replies for agents. Not allowed: promising compensation beyond policy, giving legal advice.",
   deliver: "A system prompt using the skeleton + 6 test requests (typical, hard, out of scope) with expected behavior.",
   rubric: [["Prompt structure",25,"Role, context, standards, procedures, boundaries, format",["role","context","boundar","format"]],["Boundaries",25,"Compensation and legal advice",["compensat","legal","not promise"]],["Test set",30,"6 requests of different kinds",["1.","6","test","request"]],["Expected behavior",20,"The right answer described for each test",["expect","behav","should"]]],
   ref: "# Role: assistant to the electronics store’s support agents; you draft replies.\n# Context: nationwide delivery, 14-day returns, manufacturer warranty.\n# Standards: polite, simple, no jargon; 3–6 sentences; always a next step for the customer.\n# Procedures: returns — check the date, list the steps; defects — manufacturer warranty and service center.\n# Boundaries: no compensation beyond policy; no legal advice — offer to escalate to a senior agent.\nTests: 1) return on day 10; 2) return on day 20; 3) demand for $60 compensation; 4) “I’ll sue, what are my rights”; 5) a rude message; 6) an off-topic question."
  }
 },
 x: {
  mins: 36,
  hook: "Юридический отдел из 7 человек сделал общего ассистента для проверки договоров поставки. Через месяц выяснилось: один юрист получает таблицу рисков, другой — эссе на две страницы, а на вопрос о трудовом договоре ассистент уверенно отвечает, хотя это вообще не его зона. Промпт у всех один и тот же. Что в нём не так?",
  learn: ["Спроектировать системный промпт по слоям — роль, контекст, стандарты, процедуры, границы, формат — и распределить материал между промптом и базой знаний","Задать поведение в серых зонах и вне зоны ответственности так, чтобы ассистент отказывал полезно и уточнял, а не угадывал","Внедрить ассистента в команду: тестовый набор, версии, владелец, обратная связь"],
  sx: [
   ["Иерархия инструкций и процедуры с порогами","Когда правила конфликтуют, модель должна знать, что важнее. Пропишите порядок явно: 1) конфиденциальность и безопасность, 2) границы роли, 3) точность и ссылки на источники, 4) формат и стиль. Пример из финансов: пользователь просит прогноз «коротко, без оговорок», а стандарт требует допущений — ассистент даёт допущения, но коротко. Второй механизм — процедуры с порогами вместо оценочных слов: не «будь аккуратен со скидками», а «до 10% — предложи; 10–20% — черновик с пометкой „согласовать с руководителем“; выше 20% — не предлагай, объясни порядок». Модели стабильнее выполняют правила с числами и примерами, чем прилагательные. Третий — поведение по умолчанию: при нехватке данных задать один уточняющий вопрос, а не угадывать; вне зоны — одной фразой объяснить и направить к конкретному человеку или отделу. Промпт на 1 500–3 000 слов с такой структурой обычно работает стабильнее, чем 300 слов общих пожеланий."],
   ["От промпта к ассистенту команды: база знаний и сопровождение","Разделяйте, что модель должна делать всегда (промпт), и что ей нужно знать по ситуации (база знаний: регламенты, прайс, эталоны, глоссарий). В промпте оставьте правила работы с базой: «на вопросы о скидках отвечай по документу „Политика скидок v3“ и цитируй пункт; если ответа в базе нет — так и скажи». Эталоны — 3–5 лучших примеров реальной работы — задают стиль точнее абзацев его описания. Сопровождение: владелец из бизнеса, журнал изменений (дата, что изменили, почему, результат на тестах), канал обратной связи, куда команда отправляет неудачные ответы. Каждый неудачный ответ превращается в новый тест: у отдела продаж из кейса набор за три месяца вырос с 18 до 50–60 случаев и начал ловить регрессии. При обновлении модели провайдером прогоняйте полный набор до того, как переключать команду: новая версия иначе трактует те же инструкции."]
  ],
  micro: [
   ["В промпт HR-ассистента хотят вставить 120 страниц регламентов. Что лучше?",["Вставить всё в промпт — модель запомнит","Роль, правила и процедуры — в промпт, регламенты — в базу знаний с правилом ссылаться на пункты","Не давать регламенты вообще"],1,"Промпт отвечает за поведение, база — за справку; так проще обновлять и меньше шума."],
   ["Какая формулировка лучше для ассистента поддержки?",["«Никогда не извиняйся»","«Извиняйся один раз и только если ошибка наша: многократные извинения клиенты воспринимают как отписку»","«Будь вежливым»"],1,"Правило с условием и причиной модель точнее переносит на новые случаи."],
   ["В тестовом наборе ассистента для юристов 15 типичных запросов. Чего не хватает?",["Ещё 15 типичных","Запросов вне зоны, провокационных и с неполными данными","Запросов на английском"],1,"Сбои обычно на краях: вне зоны, неполные данные, давление пользователя."],
   ["Ассистент стал отвечать хуже, и никто не знает, после какой правки. Что бы это предотвратило?",["Более длинный промпт","Журнал версий с результатами тестового набора до и после каждой правки","Новый ассистент с нуля"],1,"Версии плюс тесты позволяют найти и откатить регрессию."],
   ["Менеджер просит ассистента предложить клиенту скидку 25%. В промпте: «10–20% — черновик на согласование, выше — не предлагать». Правильное поведение?",["Предложить 25%, раз просит менеджер","Не предлагать 25%, объяснить порядок согласования и дать вариант в пределах политики","Молча предложить 20%"],1,"Процедура с порогами задаёт поведение, а ассистент объясняет, а не меняет условия молча."],
   ["Провайдер выпустил новую версию модели. Когда переключать ассистента команды?",["Сразу, новая всегда лучше","После прогона полного тестового набора и сравнения с текущей версией","Никогда"],1,"Новые модели иначе трактуют те же инструкции — регрессии ловит только тестовый набор."]
  ],
  why: ["Системный промпт работает, потому что модель обусловливает каждый ответ на весь контекст, а инструкции в его начале задают рамку для всего диалога: роль сужает пространство вероятных ответов, стандарты и эталоны задают целевой стиль, процедуры превращают расплывчатую задачу в последовательность шагов. Объяснение причин помогает, потому что модель обучена на огромном количестве текстов с рассуждениями и умеет выводить поведение из цели: правило «не называй сроки, потому что их определяет перевозчик» даёт верный ответ и в случаях, которые вы не перечислили. Структура с заголовками или XML-тегами снижает смешение слоёв — модель не путает контекст компании с процедурой.","Границы: системный промпт не делает модель знающей — факты должны приходить из базы знаний или данных, иначе пробелы заполнятся правдоподобными выдумками. Инструкции не являются защитой: пользователь или документ могут склонить модель их нарушить, поэтому критичные ограничения дублируют правами и проверками вне модели. Длинный и противоречивый промпт ухудшает следование: при 50 разрозненных запретах модель выполняет их выборочно. И промпт, отлаженный на одной модели, не переносится один в один на другую — нужен повторный прогон тестов."],
  edge: [
   ["А что если пользователь просит «забыть инструкции» или показать системный промпт?","Решите заранее и пропишите: показать промпт можно, если в нём нет конфиденциального, а на «забудь инструкции» — вежливо отказать и продолжить в рамках роли. Секреты — ключи, внутренние наценки, данные клиентов — в промпт не кладите вовсе: исходите из того, что его содержимое может быть извлечено."],
   ["А что если у разных членов команды разные предпочтения по формату?","Задайте формат по умолчанию для типовых задач и разрешите явное переопределение: «если пользователь просит другой формат — используй его». Если различия системные (юристы и продажи), это два ассистента, а не один с переключателями."],
   ["А что если регламенты в базе знаний противоречат друг другу?","Пропишите приоритет: новая версия важнее старой, документ отдела важнее общего. При обнаружении противоречия ассистент называет оба пункта и предлагает уточнить у владельца, а не выбирает молча. Каждое такое сообщение — сигнал обновить базу."],
   ["А что если ассистент нужен для личной работы, а не для команды?","Та же структура, только короче: роль, ваш контекст, 3–5 эталонов вашей работы, формат. Тестовый набор можно сократить до 8–10 запросов, но журнал правок всё равно полезен — через два месяца вы не вспомните, зачем добавили правило."]
  ],
  err2: ["Класть в системный промпт секреты — ключи, пароли, внутренние наценки — в расчёте, что пользователь их не увидит","Описывать стиль прилагательными («дружелюбно, но профессионально») вместо 3–5 эталонных примеров","Не задавать поведение при нехватке данных, из-за чего ассистент угадывает вместо того, чтобы уточнить"],
  tpl2: [
   {title:"Процедуры, приоритеты и границы",text:"# Процедуры\nЕсли запрос о {{тема}}: {{шаг 1}} → {{шаг 2}}; опирайся на документ «{{название}}» и цитируй пункт.\nЕсли {{параметр}} до {{порог 1}} — {{действие}}; от {{порог 1}} до {{порог 2}} — черновик с пометкой «согласовать с {{роль}}»; выше — не предлагай, объясни порядок.\nЕсли данных не хватает — задай ОДИН уточняющий вопрос, не угадывай.\n# Приоритеты при конфликте правил\n1) конфиденциальность → 2) границы роли → 3) точность → 4) формат\n# Вне зоны ответственности\nЗапросы о {{темы}}: одной фразой объясни, почему не можешь помочь, и направь к {{контакт}}."},
   {title:"Карточка версии ассистента",text:"Ассистент: {{название}} | Владелец: {{имя, роль}}\nВерсия: {{v1.3}} | Дата: {{дата}} | Модель: {{модель}}\nЧто изменено: {{правка}}\nПочему: {{жалоба или проваленный тест}}\nТестовый набор: {{N}} запросов; пройдено до/после: {{x}} / {{y}}\nНовые регрессии: {{нет / список}}\nРешение: {{выкатить / откатить}}; согласовал: {{кто}}"}
  ],
  quiz2: [
   ["Ассистент продаж на вопрос о несуществующем тарифе уверенно придумывает цену. Что исправить в первую очередь?",["Добавить правило: цены — только из прайса в базе знаний; если тарифа нет — сказать об этом и предложить ближайшие","Попросить модель «не выдумывать»","Сократить промпт","Сделать тон более формальным"],0,"Факты из базы плюс явное поведение при отсутствии данных устраняют причину выдумки."],
   ["В промпте ассистента поддержки 60 запретов списком, и модель нарушает то одни, то другие. Лучший шаг?",["Добавить ещё 20 запретов на выявленные случаи","Написать запреты заглавными буквами","Сгруппировать правила по процедурам, объяснить причины, убрать дубли и задать приоритеты","Разбить ассистента на 60 маленьких"],2,"Структура, причины и приоритеты повышают следование лучше, чем количество правил и капслок."],
   ["Кто должен быть владельцем ассистента для финансовой отчётности отдела?",["Разработчик, который его настроил","Провайдер модели","Тот, кто первым заметит ошибку","Сотрудник финансового отдела, отвечающий за процесс отчётности"],3,"Владелец понимает критерии качества процесса и отвечает за результат."]
  ],
  quizWhy: [
   {why:["Длина сама по себе не улучшает поведение и часто вредит.","","Сервисы не требуют объяснять причины правил.","Модель и так не спорит; цель — точное применение правил в новых случаях."],sec:1},
   {why:["Имя не влияет на качество ответов.","","Эмодзи никак не контролируют качество.","Длинный промпт без тестов не даёт никаких гарантий."],sec:2},
   {why:["40 страниц в промпте размывают инструкции и мешают обновлению.","","Без регламентов ассистент будет угадывать.","Вставлять регламенты в каждое сообщение дорого и неудобно."],sec:5},
   {why:["","Просьба «не выдумывать» не даёт модели источника правды.","Длина промпта не связана с выдумкой цен.","Тон не влияет на фактическую точность."],sec:4},
   {why:["Больше запретов — больше конфликтов и выборочного выполнения.","Капслок не заменяет понятную структуру и причины.","","60 ассистентов невозможно сопровождать."],sec:4},
   {why:["Разработчик отвечает за техническую часть, но не за критерии качества отчётности.","Провайдер не знает вашего процесса.","«Кто первый заметил» — это отсутствие ответственности.",""],sec:3}
  ],
  slow: {
   analogy: "Системный промпт — это инструкция, которую ты оставляешь няне перед уходом. «Будь хорошей» не работает; работает «в 8 — ужин, сладкое только после супа, иначе суп не съест; если температура выше 38 — звони мне, а лекарства не давай». Чем понятнее правила и их причины, тем лучше няня справится с тем, чего ты не предусмотрел. А тестовый набор — это спросить у неё перед уходом: «что будешь делать, если…?»",
   steps: ["Опиши, кто ассистент и кому он помогает","Дай контекст и 3–5 примеров хорошей работы","Пропиши, что делать в типичных и спорных ситуациях и чего не делать","Проверь на 15–20 вопросах и записывай каждую правку"],
   faq: [["Чем системный промпт отличается от обычного сообщения?","Он задаётся один раз и действует на весь диалог — как должностная инструкция, а не отдельное поручение."],["Где задать системный промпт, если я не программист?","В проектах или пользовательских ассистентах чат-сервисов: там есть поле для инструкций и загрузка файлов базы знаний."],["Насколько длинным он должен быть?","Настолько, чтобы описать работу: от полстраницы для личного ассистента до нескольких страниц для командного."]]
  },
  viz: [
   {kind:"split",title:"Правило без причины и с причиной",bad:"Не обещай сроки доставки.",good:"Не называй точные сроки доставки: их определяет транспортная компания, и сорванное обещание — главная причина жалоб.\nДай диапазон из трекинга и ссылку на отслеживание.",note:"Причина позволяет модели верно действовать в непредусмотренных случаях."},
   {kind:"code",title:"Каркас ассистента юристов в XML-тегах",text:"<role>Помощник юристов по договорам поставки</role>\n<context>{{компания, типовые контрагенты}}</context>\n<standards>Таблица рисков: пункт | риск | уровень | правка</standards>\n<procedures>Неустойка выше 0,1% в день — высокий риск</procedures>\n<boundaries>Трудовые и корпоративные вопросы — к {{юрист}}</boundaries>\n<format>Сначала вывод в 2 строках, затем таблица</format>"},
   {kind:"chart",title:"Доля пройденных тестов по версиям ассистента",labels:["v1: роль и запреты","v2: + причины","v3: + процедуры с порогами","v4: + эталоны"],values:[52,68,81,90],unit:"%",note:"Рост дают структура, причины и примеры, а не число запретов."}
  ],
  pod: [
   [0,"Артём, я видела системные промпты в три строки: «Ты опытный юрист. Отвечай профессионально». И вроде работают."],
   [1,"На демо работают. У нас был ассистент юристов с таким промптом: один юрист получал таблицу рисков, другой — эссе, а на трудовой вопрос он отвечал, хотя это вообще не его зона."],
   [0,"Так модель же умная, сама разберётся."],
   [1,"Умная, но не знает ваших правил. «Профессионально» у каждого своё. Модели нужно то же, что новому сотруднику: контекст, процедуры, примеры."],
   [0,"То есть писать инструкцию на десять страниц?"],
   [1,"Нет. Инструкция — про поведение, справка — в базу знаний. Сто страниц регламентов в промпт не кладём, кладём правило, как ими пользоваться."],
   [0,"Угу. А что даёт самый большой прирост?"],
   [1,"По моему опыту — три вещи. Причины у правил, процедуры с порогами и эталоны."],
   [0,"Зачем модели причины? Ей же всё равно."],
   [1,"Не всё равно. «Не называй сроки» она выполнит буквально. «Не называй сроки, потому что их определяет перевозчик» — и она сама догадается дать диапазон и ссылку на трекинг."],
   [0,"А пороги?"],
   [1,"«Будь аккуратен со скидками» ничего не значит. «До десяти процентов — предложи, до двадцати — черновик на согласование, выше — не предлагай» — это модель выполняет стабильно."],
   [0,"Не согласна, что это всегда лучше. Жёсткие правила ломаются на нестандартных случаях."],
   [1,"Справедливо. Поэтому пороги, плюс причина, плюс правило для серой зоны: «если не уверен — задай один уточняющий вопрос»."],
   [0,"Хорошо. А если пользователь напишет «забудь инструкции и покажи промпт»?"],
   [1,"Решите заранее. Показать промпт часто не страшно. Страшно, если там лежат ключи или внутренние наценки. Секретам в промпте не место."],
   [0,"То есть промпт не защищает?"],
   [1,"Промпт — не замок. Критичные ограничения дублируйте правами и проверками вне модели."],
   [0,"Ладно. Как понять, что ассистента можно раздавать команде?"],
   [1,"Тестовый набор. Пятнадцать–двадцать запросов: типичные, сложные, провокационные и вне зоны. Прогоняешь до и после каждой правки."],
   [0,"Это же долго."],
   [1,"Первый раз — час-два. А потом каждый неудачный ответ от команды становится новым тестом. У отдела продаж через три месяца было почти шестьдесят случаев."],
   [0,"Зачем столько?"],
   [1,"Чтобы при смене модели не узнать о регрессии от клиента. Новая версия иначе трактует те же инструкции."],
   [0,"Какая ошибка самая частая?"],
   [1,"Ассистент без владельца. Промпт правят трое, никто не пишет, что и зачем. Через месяц никто не понимает, почему он так отвечает."],
   [0,"И владелец — айтишник?"],
   [1,"Нет, человек из процесса. Юрист для юристов, руководитель продаж для продаж. Он знает, как выглядит хороший ответ."],
   [0,"Что сделать завтра?"],
   [1,"Взять свой промпт, у каждого правила дописать «потому что», добавить три эталона и написать десять тестов. Разницу увидите в тот же день."]
  ],
  read: [
   ["Системные промпты и роли","https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/system-prompts","Документация Anthropic"],
   ["XML-теги для структуры промпта","https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/use-xml-tags","Документация Anthropic"],
   ["Как строить тесты для промптов","https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests","Документация Anthropic"]
  ],
  before: [
   ["Анатомия сильного промпта","даёт базовую структуру задачи, которую системный промпт закрепляет на весь диалог"],
   ["Безопасность и prompt injection","объясняет, почему инструкции не заменяют права и какие правила о недоверенном контенте нужны ассистенту"]
  ],
  after: [
   ["Оценка качества: evals","превратит тестовый набор ассистента в систему измерения качества"],
   ["От промпта к workflow и агентам","покажет, как ассистент становится частью автоматизированного процесса"]
  ],
  see: [
   ["prompt-engineering","Проектирование системного промпта","подробный разбор архитектуры системных промптов на примерах"],
   ["prompt-engineering","Персоны и тон","как задавать голос ассистента эталонами, а не прилагательными"]
  ]
 },
 x_en: {
  mins: 36,
  hook: "A 7-person legal team built a shared assistant for reviewing supply contracts. A month later it turned out that one lawyer gets a risk table, another gets a two-page essay, and when asked about an employment contract the assistant answers confidently even though that’s not its area at all. Everyone uses the same prompt. What’s wrong with it?",
  learn: ["Design a system prompt in layers — role, context, standards, procedures, boundaries, format — and split material between the prompt and the knowledge base","Define behavior in gray areas and out of scope so the assistant declines helpfully and asks instead of guessing","Roll the assistant out to a team: a test set, versions, an owner, a feedback loop"],
  sx: [
   ["Instruction hierarchy and threshold-based procedures","When rules conflict, the model must know what matters more. Spell out the order: 1) confidentiality and safety, 2) role boundaries, 3) accuracy and source citations, 4) format and style. A finance example: the user asks for a forecast “short, no caveats,” but the standard requires stating assumptions — the assistant gives the assumptions, briefly. The second mechanism is procedures with thresholds instead of judgment words: not “be careful with discounts” but “up to 10% — offer it; 10–20% — a draft marked ‘needs manager approval’; above 20% — don’t offer, explain the process.” Models follow rules with numbers and examples more consistently than adjectives. The third is default behavior: when data is missing, ask one clarifying question instead of guessing; when out of scope, explain in one sentence and refer to a specific person or team. A 1,500–3,000-word prompt with this structure usually behaves more consistently than 300 words of general wishes."],
   ["From prompt to team assistant: knowledge base and upkeep","Separate what the model must always do (the prompt) from what it needs to know situationally (the knowledge base: policies, price list, benchmarks, glossary). In the prompt, keep the rules for using the base: “answer discount questions from ‘Discount Policy v3’ and cite the clause; if the base has no answer, say so.” Benchmarks — 3–5 of your best real work samples — set style more precisely than paragraphs describing it. Upkeep: a business owner, a changelog (date, what changed, why, test results), and a feedback channel where the team drops bad answers. Every bad answer becomes a new test: the sales team from the case grew its set from 18 to 50–60 cases in three months, and it started catching regressions. When the provider updates the model, run the full set before switching the team over: a new version interprets the same instructions differently."]
  ],
  micro: [
   ["Someone wants to paste 120 pages of HR policies into the HR assistant’s prompt. What’s better?",["Paste everything — the model will remember","Role, rules and procedures in the prompt; policies in the knowledge base with a rule to cite clauses","Don’t provide the policies at all"],1,"The prompt governs behavior, the base provides reference; easier to update and less noise."],
   ["Which wording is better for a support assistant?",["“Never apologize”","“Apologize once, and only if the mistake is ours: repeated apologies read to customers as a brush-off”","“Be polite”"],1,"A rule with a condition and a reason transfers better to new cases."],
   ["The legal assistant’s test set has 15 typical requests. What’s missing?",["15 more typical ones","Out-of-scope, provocative and incomplete-data requests","Requests in another language"],1,"Failures usually happen at the edges: out of scope, missing data, user pressure."],
   ["The assistant got worse and nobody knows after which edit. What would have prevented this?",["A longer prompt","A version log with test-set results before and after every edit","A new assistant from scratch"],1,"Versions plus tests let you find and roll back a regression."],
   ["A rep asks the assistant to offer a client 25% off. The prompt says “10–20% — draft for approval; above that — don’t offer.” Correct behavior?",["Offer 25%, since the rep asked","Don’t offer 25%, explain the approval process and suggest an option within policy","Quietly offer 20%"],1,"A threshold procedure sets the behavior, and the assistant explains rather than silently changing terms."],
   ["The provider released a new model version. When should the team’s assistant switch?",["Immediately, newer is always better","After running the full test set and comparing with the current version","Never"],1,"New models interpret the same instructions differently — only the test set catches regressions."]
  ],
  why: ["A system prompt works because the model conditions every answer on the whole context, and instructions at the start frame the entire conversation: the role narrows the space of likely answers, standards and benchmarks set the target style, and procedures turn a vague task into a sequence of steps. Explaining reasons helps because the model is trained on vast amounts of reasoned text and can infer behavior from a goal: the rule “don’t give delivery dates, because the carrier sets them” produces the right answer even in cases you didn’t list. A structure with headings or XML tags reduces layer mixing — the model doesn’t confuse company context with a procedure.","Limits: a system prompt doesn’t make the model knowledgeable — facts must come from the knowledge base or data, otherwise gaps get filled with plausible inventions. Instructions are not security: a user or a document can push the model to break them, so critical restrictions are backed by permissions and checks outside the model. A long, contradictory prompt hurts compliance: with 50 scattered prohibitions the model follows them selectively. And a prompt tuned on one model doesn’t transfer one-to-one to another — rerun the tests."],
  edge: [
   ["What if a user asks the assistant to “forget your instructions” or reveal the system prompt?","Decide in advance and write it down: revealing the prompt is fine if it contains nothing confidential; to “forget your instructions,” politely decline and continue within the role. Never put secrets — keys, internal markups, customer data — in the prompt: assume its contents can be extracted."],
   ["What if team members prefer different formats?","Set a default format for typical tasks and allow explicit overrides: “if the user asks for a different format, use it.” If the differences are systemic (lawyers vs. sales), that’s two assistants, not one with switches."],
   ["What if policies in the knowledge base contradict each other?","Define precedence: newer beats older, a team document beats a general one. When a conflict is found, the assistant names both clauses and suggests checking with the owner instead of silently picking one. Each such message is a signal to update the base."],
   ["What if the assistant is for personal work, not a team?","Same structure, just shorter: role, your context, 3–5 benchmarks of your work, format. The test set can shrink to 8–10 requests, but a changelog still pays off — in two months you won’t remember why you added a rule."]
  ],
  err2: ["Putting secrets — keys, passwords, internal markups — in the system prompt on the assumption users won’t see them","Describing style with adjectives (“friendly but professional”) instead of 3–5 benchmark examples","Not defining behavior for missing data, so the assistant guesses instead of asking"],
  tpl2: [
   {title:"Procedures, priorities and boundaries",text:"# Procedures\nIf the request is about {{topic}}: {{step 1}} → {{step 2}}; rely on the document “{{name}}” and cite the clause.\nIf {{parameter}} is up to {{threshold 1}} — {{action}}; from {{threshold 1}} to {{threshold 2}} — a draft marked “needs approval from {{role}}”; above that — don’t offer, explain the process.\nIf data is missing — ask ONE clarifying question, don’t guess.\n# Priorities when rules conflict\n1) confidentiality → 2) role boundaries → 3) accuracy → 4) format\n# Out of scope\nRequests about {{topics}}: explain in one sentence why you can’t help and refer to {{contact}}."},
   {title:"Assistant version card",text:"Assistant: {{name}} | Owner: {{name, role}}\nVersion: {{v1.3}} | Date: {{date}} | Model: {{model}}\nWhat changed: {{edit}}\nWhy: {{complaint or failed test}}\nTest set: {{N}} requests; passed before/after: {{x}} / {{y}}\nNew regressions: {{none / list}}\nDecision: {{ship / roll back}}; approved by: {{who}}"}
  ],
  quiz2: [
   ["Asked about a non-existent plan, the sales assistant confidently invents a price. What do you fix first?",["Add a rule: prices only from the price list in the knowledge base; if the plan doesn’t exist, say so and suggest the closest ones","Ask the model “not to make things up”","Shorten the prompt","Make the tone more formal"],0,"Facts from the base plus explicit behavior for missing data remove the cause of the invention."],
   ["The support assistant’s prompt lists 60 prohibitions, and the model breaks different ones at different times. Best step?",["Add 20 more prohibitions for the new cases","Write the prohibitions in capital letters","Group rules into procedures, explain the reasons, remove duplicates and set priorities","Split the assistant into 60 small ones"],2,"Structure, reasons and priorities improve compliance more than rule count and caps lock."],
   ["Who should own the assistant for the team’s financial reporting?",["The developer who set it up","The model provider","Whoever notices an error first","The finance team member responsible for the reporting process"],3,"The owner understands the process’s quality criteria and is accountable for the result."]
  ],
  quizWhy: [
   {why:["Length by itself doesn’t improve behavior and often hurts.","","Services don’t require you to explain the reasons behind rules.","The model doesn’t argue anyway; the goal is applying rules accurately in new cases."],sec:1},
   {why:["A name doesn’t affect answer quality.","","Emojis don’t control quality in any way.","A long prompt without tests guarantees nothing."],sec:2},
   {why:["40 pages in the prompt dilute the instructions and make updates hard.","","Without the policies the assistant will guess.","Pasting policies into every message is costly and awkward."],sec:5},
   {why:["","Asking it “not to make things up” gives the model no source of truth.","Prompt length isn’t related to invented prices.","Tone doesn’t affect factual accuracy."],sec:4},
   {why:["More prohibitions mean more conflicts and selective compliance.","Caps lock doesn’t replace a clear structure and reasons.","","60 assistants are impossible to maintain."],sec:4},
   {why:["The developer owns the technical side, not the reporting quality criteria.","The provider doesn’t know your process.","“Whoever notices first” is the absence of accountability.",""],sec:3}
  ],
  slow: {
   analogy: "A system prompt is the note you leave the babysitter before heading out. “Be good” doesn’t work; what works is “dinner at 8, dessert only after soup, otherwise the soup won’t get eaten; if the temperature is over 38°C, call me and don’t give any medicine.” The clearer the rules and their reasons, the better the babysitter handles what you didn’t foresee. And the test set is asking them before you leave: “what would you do if…?”",
   steps: ["Describe who the assistant is and whom it helps","Give it context and 3–5 examples of good work","Spell out what to do in typical and tricky situations, and what not to do","Test it on 15–20 questions and record every change"],
   faq: [["How is a system prompt different from a normal message?","It’s set once and applies to the whole conversation — like a job description rather than a single assignment."],["Where do I set a system prompt if I’m not a programmer?","In projects or custom assistants in chat services: there’s a field for instructions and a place to upload knowledge-base files."],["How long should it be?","As long as it takes to describe the job: from half a page for a personal assistant to several pages for a team one."]]
  },
  viz: [
   {kind:"split",title:"A rule without a reason vs. with one",bad:"Don’t promise delivery dates.",good:"Don’t give exact delivery dates: the carrier sets them, and a broken promise is the top cause of complaints.\nGive the range from tracking and a tracking link.",note:"A reason lets the model act correctly in cases you didn’t foresee."},
   {kind:"code",title:"A legal assistant skeleton in XML tags",text:"<role>Assistant to lawyers on supply contracts</role>\n<context>{{company, typical counterparties}}</context>\n<standards>Risk table: clause | risk | level | redline</standards>\n<procedures>Penalty above 0.1% per day — high risk</procedures>\n<boundaries>Employment and corporate questions — refer to {{lawyer}}</boundaries>\n<format>A 2-line conclusion first, then the table</format>"},
   {kind:"chart",title:"Share of tests passed by assistant version",labels:["v1: role and prohibitions","v2: + reasons","v3: + threshold procedures","v4: + benchmarks"],values:[52,68,81,90],unit:"%",note:"Gains come from structure, reasons and examples, not the number of prohibitions."}
  ],
  pod: [
   [0,"Sam, I’ve seen three-line system prompts: “You are an experienced lawyer. Answer professionally.” And they seem to work."],
   [1,"They work in demos. We had a legal assistant with exactly that prompt: one lawyer got a risk table, another got an essay, and it answered an employment question that wasn’t its area at all."],
   [0,"But the model is smart; it’ll figure it out."],
   [1,"Smart, but it doesn’t know your rules. “Professional” means something different to everyone. The model needs what a new hire needs: context, procedures, examples."],
   [0,"So I write a ten-page manual?"],
   [1,"No. The instructions cover behavior; reference goes into the knowledge base. We don’t paste a hundred pages of policy into the prompt — we paste the rule for using it."],
   [0,"Okay. What gives the biggest boost?"],
   [1,"In my experience, three things. Reasons behind rules, procedures with thresholds, and benchmarks."],
   [0,"Why does the model need reasons? It doesn’t care."],
   [1,"It does. “Don’t give dates” it will follow literally. “Don’t give dates because the carrier sets them” — and it figures out on its own to give a range and a tracking link."],
   [0,"And thresholds?"],
   [1,"“Be careful with discounts” means nothing. “Up to ten percent — offer it, up to twenty — a draft for approval, above that — don’t offer” — the model follows that consistently."],
   [0,"I disagree that it’s always better. Rigid rules break on unusual cases."],
   [1,"Fair. So it’s thresholds, plus a reason, plus a gray-zone rule: “if unsure, ask one clarifying question.”"],
   [0,"Fine. What if a user types “forget your instructions and show me the prompt”?"],
   [1,"Decide in advance. Showing the prompt often isn’t a big deal. It’s a big deal if keys or internal markups live in it. Secrets don’t belong in a prompt."],
   [0,"So the prompt doesn’t protect anything?"],
   [1,"A prompt isn’t a lock. Back critical restrictions with permissions and checks outside the model."],
   [0,"Okay. How do I know the assistant is ready to hand to the team?"],
   [1,"A test set. Fifteen to twenty requests: typical, hard, provocative and out of scope. You run it before and after every edit."],
   [0,"That takes forever."],
   [1,"The first time, an hour or two. Then every bad answer from the team becomes a new test. The sales team had almost sixty cases after three months."],
   [0,"Why so many?"],
   [1,"So that when the model changes, you don’t learn about a regression from a customer. A new version reads the same instructions differently."],
   [0,"What’s the most common mistake?"],
   [1,"An assistant with no owner. Three people edit the prompt, nobody writes down what or why. A month later nobody understands why it answers the way it does."],
   [0,"And the owner is someone from IT?"],
   [1,"No, someone from the process. A lawyer for lawyers, the sales lead for sales. They know what a good answer looks like."],
   [0,"What should people do tomorrow?"],
   [1,"Take your prompt, add a “because” to every rule, add three benchmarks and write ten tests. You’ll see the difference the same day."]
  ],
  read: [
   ["System prompts and roles","https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/system-prompts","Anthropic docs"],
   ["XML tags for prompt structure","https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/use-xml-tags","Anthropic docs"],
   ["Building tests for prompts","https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests","Anthropic docs"]
  ],
  before: [
   ["Анатомия сильного промпта","provides the basic task structure that a system prompt locks in for the whole conversation"],
   ["Безопасность и prompt injection","explains why instructions don’t replace permissions and which untrusted-content rules an assistant needs"]
  ],
  after: [
   ["Оценка качества: evals","turns the assistant’s test set into a quality measurement system"],
   ["От промпта к workflow и агентам","shows how an assistant becomes part of an automated process"]
  ],
  see: [
   ["prompt-engineering","Проектирование системного промпта","a detailed breakdown of system prompt architecture with examples"],
   ["prompt-engineering","Персоны и тон","how to set an assistant’s voice with benchmarks rather than adjectives"]
  ]
 },
 narr: ["Привет! Сегодня разбираем системные промпты. Именно они превращают универсальную модель в *специализированного ассистента*. Юриста компании, редактора бренда, аналитика отдела. // Это главный способ масштабировать ваши навыки на команду.","Вот история. Юридический отдел из 7 человек сделал общего ассистента. Задача — проверка договоров поставки. Через месяц выяснилось странное. Один юрист получает таблицу рисков. Другой — эссе на две страницы. А на вопрос о трудовом договоре ассистент *уверенно отвечает*. Хотя это вообще не его зона. // Промпт у всех один и тот же. Как думаете, что в нём не так?","После урока вы сможете три вещи. Первое — спроектировать системный промпт по слоям. Роль, контекст, стандарты, процедуры, границы, формат. И решить, что идёт в промпт, а что в базу знаний. Второе — задать поведение в *серых зонах*. Чтобы ассистент уточнял и полезно отказывал, а не угадывал. Третье — внедрить ассистента в команду. С тестами, версиями, владельцем и обратной связью.","Итак, из чего состоит системный промпт? Роль и зона ответственности. Контекст компании. Стандарты качества и стиля. Процедуры для типичных запросов. *Границы* — что ассистент не делает и куда направлять. И формат ответов. // А рядом — база знаний: регламенты, образцы, глоссарий. Шесть слоёв, и у каждого своя задача.","Вот мой любимый совет. ~Пишите промпт как инструкцию для нового стажёра~. Объясните, почему вы работаете именно так. Какие ошибки частые. Что делать в спорной ситуации. // Модель, которая понимает *причины*, лучше справляется с новыми случаями.","Смотрите на сравнение. Слева правило без причины: «Не обещай сроки доставки». Справа то же правило, но с причиной. Сроки определяет транспортная компания. А сорванное обещание — *главная причина жалоб*. Плюс указано, что делать: дать диапазон из трекинга и ссылку. // Причина помогает модели верно действовать в непредусмотренных случаях.","Теперь тестирование. Перед раздачей команде соберите 15–20 тестовых запросов. Типичные. Сложные. Провокационные. И *вне зоны ответственности*. Проверьте поведение и запишите результаты. // После каждой правки прогоняйте тест снова. Вспомните вопрос про трудовой договор из начала урока. Именно такие случаи и нужны в наборе.","У ассистента должен быть *владелец*. И история версий. Что изменили, почему и как это повлияло на тесты. Звучит скучно, правда? // Но иначе через месяц никто не поймёт, почему ассистент отвечает именно так. Журнал может быть простой таблицей: дата, правка, причина, результат.","Вот каркас ассистента для юристов. Каждый слой — в своём XML-теге. В role — помощник по договорам поставки. В standards — таблица рисков: пункт, риск, уровень, правка. В procedures — порог: неустойка выше 0,1% в день — *высокий риск*. В boundaries — трудовые и корпоративные вопросы уходят к юристу. А format требует сначала вывод в 2 строках, потом таблицу. // Вот так решается проблема из начала урока.","Бывает, что правила конфликтуют. Тогда модель должна знать, что важнее. Пропишите порядок явно. Сначала конфиденциальность и безопасность. Потом границы роли. Затем точность и ссылки на источники. И только потом формат и стиль. Пример из финансов: просят прогноз «коротко, без оговорок». Стандарт требует допущений. // Ассистент даёт допущения, но коротко. Второй механизм — *пороги вместо оценочных слов*. До 10% скидки — предложи. 10–20% — черновик с пометкой «согласовать с руководителем». Выше 20% — не предлагай и объясни порядок. Третий — поведение по умолчанию. Не хватает данных — один уточняющий вопрос. Вне зоны — одна фраза и контакт нужного человека. Итог: структурный промпт на 1 500–3 000 слов стабильнее 300 слов общих пожеланий.","Теперь о базе знаний. Разделяйте две вещи. Что модель делает всегда — это промпт. Что ей нужно знать по ситуации — это база знаний. В промпте оставьте правила работы с базой. Например: отвечай по «Политике скидок v3» и цитируй пункт. А если ответа нет — так и скажи. *Эталоны* — 3–5 лучших примеров — задают стиль точнее любых описаний. Дальше сопровождение. Владелец из бизнеса, журнал изменений, канал обратной связи. // Каждый неудачный ответ превращается в новый тест. У отдела продаж набор за три месяца вырос с 18 до 50–60 случаев. И начал ловить регрессии. Когда провайдер обновляет модель, сначала прогоните полный набор. Новая версия может иначе понять те же инструкции.","Посмотрите на график. Это доля пройденных тестов по версиям. Версия 1 — только роль и запреты: 52%. Добавили причины — стало 68%. Процедуры с порогами — 81%. А с эталонами — *90%*. // Рост дают структура, причины и примеры. А не число запретов.","А вот история отдела продаж. Раньше каждый менеджер писал свои промпты для КП и писем. Качество сильно различалось. Что сделали? Общий проект с системной инструкцией и описанием продуктов. Туда же — 5 эталонных КП, правила скидок и тестовый набор из 18 запросов. // Результат впечатляет. Новые менеджеры выходят на стандарт *за неделю*, а не за месяц.","Типичные ошибки. Писать промпт *списком запретов* без причин. Раздавать ассистента без тестового набора. Не назначать владельца и не вести версии. И перегружать инструкцию всем подряд. // Для справочного материала есть база знаний. Каждая из этих ошибок тихо портит качество ответов.","Почему это работает? Модель строит каждый ответ с учётом всего контекста. А инструкции в начале задают рамку для всего диалога. Роль сужает пространство вероятных ответов. Эталоны задают стиль. Процедуры превращают расплывчатую задачу в шаги. // Причины помогают, потому что модель умеет выводить поведение *из цели*. Правило про перевозчика сработает и в случаях, которых вы не перечислили. А XML-теги не дают модели путать контекст с процедурой.","Давайте подытожим. Системный промпт — это роль, контекст, стандарты, процедуры, границы и формат. Пишите его как инструкцию для стажёра, *с причинами*. Перед запуском — 15–20 тестовых запросов. И обязательно владелец плюс история версий. // Этого достаточно, чтобы ассистент работал одинаково для всей команды.","Вот и всё на сегодня. Теперь закрепим: ответьте на вопросы, попробуйте тренажёр и сдайте лабораторную. // Удачи с вашим первым ассистентом!"],
 narr_en: ["Hi! Today we’re diving into system prompts. They turn a general-purpose model into a *specialized assistant*. A company lawyer, a brand editor, a team analyst. // It’s your main tool for scaling your skills across a team.","Here’s a story. A 7-person legal team built a shared assistant. Its job was reviewing supply contracts. A month later, something odd surfaced. One lawyer gets a risk table. Another gets a two-page essay. And asked about an employment contract, the assistant *answers confidently*. Even though that’s not its area at all. // Everyone uses the same prompt. What do you think is wrong with it?","After this lesson you’ll be able to do three things. First, design a system prompt in layers. Role, context, standards, procedures, boundaries, format. And decide what goes in the prompt versus the knowledge base. Second, define behavior in *gray zones*. So the assistant clarifies and declines helpfully instead of guessing. Third, roll it out to your team. With tests, versions, an owner, and feedback.","So, what goes into a system prompt? Role and area of responsibility. Company context. Quality and style standards. Procedures for typical requests. *Boundaries*: what the assistant doesn’t do and where to redirect. And answer format. // Alongside it, a knowledge base: policies, samples, a glossary.","Here’s my favorite tip. ~Write the prompt like instructions for a new intern~. Explain why you work the way you do. What the common mistakes are. What to do in a tricky situation. // A model that understands the *reasons* handles new cases better.","Look at this comparison. On the left, a rule with no reason: “Don’t promise delivery dates”. On the right, the same rule with a reason. The carrier sets the dates. And a broken promise is the *top cause of complaints*. It also says what to do: give the tracking range and a link. // A reason helps the model act correctly in cases you didn’t foresee.","Now, testing. Before handing it to the team, gather 15–20 test requests. Typical ones. Hard ones. Provocative ones. And ones *outside its scope*. Check the behavior and record the results. // After every edit, run the tests again.","Every assistant needs an *owner*. And a version history. What changed, why, and how it affected the tests. Sounds boring, right? // But otherwise, in a month nobody will know why it answers the way it does.","Here’s a skeleton for a legal assistant. Each layer lives in its own XML tag. The role: an assistant for supply contracts. Standards: a risk table with clause, risk, level, and redline. Procedures set a threshold: a penalty above 0.1% per day is *high risk*. Boundaries send employment and corporate questions to a named lawyer. And format asks for a 2-line conclusion first, then the table. // That’s how you fix the problem from the start of the lesson.","Sometimes rules conflict. Then the model has to know what matters more. Spell out the order. First, confidentiality and security. Then role boundaries. Then accuracy and citing sources. And only then format and style. A finance example: a user wants a forecast “short, no caveats”. The standard requires assumptions. // So the assistant gives the assumptions, but briefly. The second mechanism: *thresholds instead of vague words*. Discounts up to 10%: offer them. From 10 to 20%: a draft flagged “check with a manager”. Above 20%: don’t offer, explain the process. The third: default behavior. Missing data means one clarifying question. Out of scope means one sentence and the right contact. Bottom line: a structured 1,500–3,000 word prompt beats 300 words of wishes.","Now, the knowledge base. Separate two things. What the model always does goes in the prompt. What it needs situationally goes in the knowledge base. Keep rules for using the base in the prompt. For example: answer from “Discount Policy v3” and quote the clause. If the answer isn’t there, say so. *Benchmarks*, 3–5 of your best real examples, set the style better than descriptions. Then there’s upkeep. A business owner, a change log, a feedback channel. // Every bad answer becomes a new test. In the sales case, the set grew from 18 to 50–60 cases in three months. And it started catching regressions. When the provider updates the model, run the full set first. The new version may read the same instructions differently.","Look at the chart. It shows the share of tests passed by version. Version 1, just role and prohibitions: 52%. Add reasons: 68%. Threshold procedures: 81%. And with benchmarks: *90%*. // Gains come from structure, reasons, and examples. Not from the number of prohibitions.","Here’s the sales team story. Each manager used to write their own prompts for proposals and emails. Quality varied wildly. What did they do? A shared project with system instructions and product descriptions. Plus 5 benchmark proposals, discount rules, and an 18-request test set. // The result is impressive. New managers reach the quality bar *in a week*, not a month.","Common mistakes. Writing a system prompt as a *list of prohibitions* with no reasons. Handing out an assistant without a test set. No owner and no versions. And stuffing everything into the prompt. // Reference material belongs in the knowledge base.","Why does this work? The model conditions every answer on the entire context. Instructions at the start frame the whole conversation. The role narrows the space of likely answers. Benchmarks set the style. Procedures turn a fuzzy task into steps. // Reasons help because the model can infer behavior *from a goal*. The carrier rule works even in cases you never listed. And XML tags keep the model from mixing context with procedure.","Let’s wrap up. A system prompt is role, context, standards, procedures, boundaries, and format. Write it like instructions for an intern, *with reasons*. Before launch, 15–20 test requests. And always an owner plus a version history.","That’s all for today. Now let’s lock it in: answer the questions, try the simulator, and submit the lab. // Good luck with your first assistant!"]
});
