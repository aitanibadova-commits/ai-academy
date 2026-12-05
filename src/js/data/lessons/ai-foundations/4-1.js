/* Урок ai-foundations-4-1 · «Выбор модели под задачу»
   Весь контент урока на двух языках в одном месте:
     ru / en          — основа: lead, разделы s, кейс cs, ошибки err, шаблон tpl, лабораторная lab, тест q, видео…
     x / x_en         — расширенный контент: углублённые разделы, микро-проверки, подкаст, медленный режим, визуалы слайдов
     narr / narr_en   — сценарии озвучки слайдов (*ударение*, // пауза, ~медленно~)
   Файл подгружается лениво (Content.ensure), когда урок открывают или когда нужен поиск/наставник по всем урокам. */
Content.lesson("Выбор модели под задачу", {
 ru: {
  mins: 22,
  lead: "Рынок моделей меняется каждые несколько месяцев. Навык не в том, чтобы знать «лучшую модель», а в том, чтобы быстро и объективно проверить, какая модель лучше решает вашу задачу.",
  video: [
   ["EWvNQjAaOHw","How I use LLMs — обзор экосистемы","Andrej Karpathy","2 ч 11 мин"]
  ],
  q: "сравнение ChatGPT Claude Gemini какую нейросеть выбрать",
  s: [
   ["Классы моделей","Флагманские модели — максимальное качество для сложных задач, дороже и медленнее. Быстрые модели — для массовых простых задач. Рассуждающие режимы — для анализа, математики, кода. Специализированные — изображения, голос, видео, поиск. Открытые модели — когда данные нельзя отправлять внешнему провайдеру."],
   ["Экосистема важнее рейтингов","Интеграция с вашими инструментами (почта, документы, репозиторий), функции (проекты, память, агенты), корпоративные условия и политика данных часто важнее небольшой разницы в качестве."],
   ["Собственный бенчмарк","Соберите 10–20 реальных задач с эталонными ответами или критериями. Прогоните их через 2–3 модели с одинаковыми промптами. Оцените вслепую (не зная, какая модель ответила). Повторяйте при выходе новых версий."],
   ["Маршрутизация","В зрелых процессах используют несколько моделей: быстрая модель классифицирует и обрабатывает простое, сложное уходит в сильную модель. Это снижает стоимость без потери качества там, где оно важно."]
  ],
  cs: {
   title: "Выбор модели для отдела поддержки",
   before: "Решение принималось по обзорам в интернете; через месяц выяснилось, что модель плохо держит тон компании.",
   after: "Бенчмарк из 20 реальных обращений, 3 модели, слепая оценка двумя руководителями по 4 критериям.",
   result: "Выбрана модель, занимавшая в общих рейтингах не первое место, но лучшая на задачах компании."
  },
  err: ["Выбирать по рейтингам и отзывам вместо собственного теста","Оценивать модели не вслепую","Использовать одну модель для всех задач без учёта стоимости","Не пересматривать выбор при выходе новых версий"],
  tpl: {
   title: "Мини-бенчмарк",
   text: "1. 15 реальных задач + критерии оценки (1–5).\n2. Одинаковый промпт для всех моделей.\n3. Ответы перемешать и обезличить.\n4. Оценить 2 экспертам независимо.\n5. Итог: средний балл, стоимость, скорость, удобство интеграции."
  },
  quiz: [
   ["Самый надёжный способ выбрать модель для задач отдела?",["Рейтинг популярности моделей за месяц","Слепое сравнение на ваших реальных задачах","Самая дорогая модель из доступных","Рекомендация коллеги, который уже пользуется"],1,"Только ваши задачи и слепая оценка дают объективный результат."],
   ["Когда уместна маршрутизация между моделями?",["Никогда: одна модель для всего проще в поддержке","При большом потоке задач разной сложности","Только для изображений и видео, где модели сильно различаются","Только когда основная модель недоступна"],1,"Простое — быстрой модели, сложное — сильной."],
   ["Данные нельзя передавать внешнему провайдеру по политике компании. Какой вариант рассмотреть?",["Любую облачную модель с хорошим рейтингом, если не загружать в неё больше одного документа за раз и чистить историю","Открытую модель, развёрнутую в инфраструктуре компании, или корпоративный договор с гарантиями","Не использовать AI для таких документов вообще","Обезличить данные вручную, заменив имена, и отправить в любой удобный сервис без согласования с юристами"],1,"Варианты: локальное развёртывание или корпоративные условия с нужными гарантиями."]
  ],
  lab: {
   title: "Дизайн бенчмарка",
   brief: "Маркетинговое агентство выбирает основную модель для написания текстов клиентам. Спроектируйте процедуру сравнения.",
   input: "Задачи агентства: посты для соцсетей, email-рассылки, тексты лендингов, адаптация под tone of voice клиента. 6 копирайтеров. Бюджет — до 50 000 ₽ в месяц на всех.",
   deliver: "Набор тестовых задач, критерии оценки, процедура слепой оценки, как учесть стоимость и интеграцию, как принять решение.",
   rubric: [["Реальные задачи",25,"Набор отражает 4 типа работ",["пост","рассыл","лендинг","tone"]],["Критерии",25,"Конкретные критерии и шкала",["критери","шкал","1–5","балл"]],["Слепая оценка",25,"Обезличивание ответов, несколько оценщиков",["слеп","обезлич","независим"]],["Решение",25,"Учёт стоимости, скорости и удобства",["стоимост","бюджет","интеграц","решени"]]],
   ref: "Задачи: по 5 на каждый тип (20), с брифами реальных клиентов. Критерии (1–5): соответствие брифу, tone of voice, фактическая точность, готовность к публикации. Процедура: одинаковый промпт → ответы перемешиваются → 3 копирайтера оценивают независимо. Итог: средний балл × вес + стоимость на 6 человек в пределах 50 000 ₽ + удобство (проекты, общие инструкции). Решение — пилот лидера на месяц с повторной оценкой."
  }
 },
 en: {
  lead: "The model market changes every few months. The skill isn’t knowing “the best model” — it is testing, quickly and objectively, which model best solves your task.",
  q: "ChatGPT vs Claude vs Gemini which AI to choose",
  s: [
   ["Model classes","Flagship models — top quality for hard tasks, pricier and slower. Fast models — for high-volume simple tasks. Reasoning modes — for analysis, math, code. Specialized models — images, voice, video, search. Open models — when data can’t be sent to an external provider."],
   ["Ecosystem beats leaderboards","Integration with your tools (email, docs, repository), features (projects, memory, agents), enterprise terms and data policy often matter more than small quality gaps."],
   ["Your own benchmark","Collect 10–20 real tasks with reference answers or criteria. Run them through 2–3 models with identical prompts. Grade blind (without knowing which model answered). Repeat when new versions ship."],
   ["Routing","Mature processes use several models: a fast model classifies and handles the simple cases, the complex ones go to a strong model. This cuts cost without losing quality where it matters."]
  ],
  cs: {
   title: "Choosing a model for support",
   before: "The choice was based on online reviews; a month later the model turned out to struggle with the company’s tone.",
   after: "A benchmark of 20 real tickets, 3 models, blind grading by two team leads on 4 criteria.",
   result: "The winner wasn’t first on public leaderboards, but it was best on the company’s tasks."
  },
  err: ["Choosing from leaderboards and reviews instead of your own test","Grading models non-blind","Using one model for everything regardless of cost","Not revisiting the choice when new versions ship"],
  tpl: {
   title: "Mini benchmark",
   text: "1. 15 real tasks + grading criteria (1–5).\n2. The same prompt for every model.\n3. Shuffle and anonymize the answers.\n4. Two experts grade independently.\n5. Result: average score, cost, speed, ease of integration."
  },
  quiz: [
   ["The most reliable way to choose a model for your team’s tasks?",["A popularity ranking of models this month","A blind comparison on your real tasks","The most expensive model available","A recommendation from a colleague who already uses it"],1,"Only your tasks and blind grading give an objective result."],
   ["When is routing between models appropriate?",["Never: one model for everything is easier to maintain","With a large flow of tasks of varying difficulty","Only for images and video, where models differ a lot in quality","Only when the main model is unavailable"],1,"Simple cases to a fast model, hard ones to a strong model."],
   ["Company policy forbids sending data to an external provider. What do you consider?",["Any cloud model with a good rating, as long as you upload no more than one document at a time and clear the history","An open model deployed in-house, or an enterprise agreement with the required guarantees","Not use AI for such documents at all","Anonymize the data by hand, replacing names, and send it to any convenient service without asking legal"],1,"Options: self-hosting or enterprise terms with the needed guarantees."]
  ],
  lab: {
   title: "Designing a benchmark",
   brief: "A marketing agency is choosing its main model for client copywriting. Design the comparison procedure.",
   input: "Agency work: social posts, email campaigns, landing page copy, adapting to a client’s tone of voice. 6 copywriters. Budget — up to $600 a month for everyone.",
   deliver: "A test task set, grading criteria, a blind grading procedure, how to account for cost and integration, how to decide.",
   rubric: [["Real tasks",25,"The set covers all 4 kinds of work",["post","email","landing","tone"]],["Criteria",25,"Specific criteria and a scale",["criteri","scale","1–5","score"]],["Blind grading",25,"Anonymized answers, several graders",["blind","anonym","independ"]],["Decision",25,"Accounts for cost, speed and convenience",["cost","budget","integrat","decision"]]],
   ref: "Tasks: 5 per type (20), using real client briefs. Criteria (1–5): fit to brief, tone of voice, factual accuracy, publish-readiness. Procedure: same prompt → answers shuffled → 3 copywriters grade independently. Result: weighted average + cost for 6 people within $600 + convenience (projects, shared instructions). Decision: a one-month pilot of the leader with a re-evaluation."
  }
 },
 x: {
  mins: 30,
  hook: "Отдел поддержки перевёл 12 000 обращений в месяц на самую дешёвую модель и сэкономил 40 000 ₽ на API. Через месяц выяснилось, что операторы тратят на доработку черновиков на 90 часов больше — это около 135 000 ₽ фонда оплаты труда. Как считать, какая модель на самом деле дешевле?",
  learn: ["Собрать бенчмарк из реальных задач и провести слепое сравнение 2–3 моделей за один рабочий день","Посчитать стоимость успешной задачи с учётом времени людей и цены ошибки","Спроектировать маршрутизацию между моделями и правила пересмотра выбора"],
  sx: [
   ["Стоимость успешной задачи, а не цена токена","Цена за миллион токенов — лишь одна из трёх составляющих стоимости. Полная формула: стоимость задачи = цена вызова + (1 − доля принятых без правки) × стоимость доработки + доля критических ошибок × цена ошибки. Пример из поддержки: модель А стоит 1 ₽ за обращение и даёт 92% черновиков без правок; модель Б — 0,1 ₽ и 75%. Доработка неудачного черновика — 6 минут оператора по 1 500 ₽ в час, то есть 150 ₽. Тогда у А: 1 + 0,08 × 150 = 13 ₽, у Б: 0,1 + 0,25 × 150 = 37,6 ₽. На 12 000 обращений в месяц «дешёвая» модель обходится почти в 300 000 ₽ дороже. В юридических и финансовых задачах доминирует третье слагаемое: одна пропущенная оговорка в договоре может стоить больше годового бюджета на API."],
   ["Как читать публичные рейтинги и анонсы","Популярные тесты знаний насыщены: лидеры набирают 85–90% и выше, и разница в 1–2 пункта часто лежит в пределах шума. Часть тестовых вопросов со временем попадает в обучающие данные (contamination), и результат отражает запоминание, а не умение. Рейтинги на основе голосований пользователей измеряют предпочтения широкой аудитории на общих запросах и поощряют длинные, красиво оформленные ответы. Анонсы провайдеров показывают модель в выгодных условиях: максимальный бюджет рассуждения, несколько попыток, специальные промпты. При этом то, что важно вам, — качество на русском, соблюдение JSON-схемы, работа с длинными договорами, соблюдение тона бренда — в заголовки почти не попадает. Используйте рейтинги как фильтр для короткого списка из 2–3 кандидатов, а решение принимайте по собственному бенчмарку."]
  ],
  micro: [
   ["Нужно за ночь разметить 50 000 отзывов по 8 темам. Какой класс модели попробовать первым?",["Быструю недорогую модель, проверив качество на размеченной выборке из 200 отзывов","Флагманскую модель в режиме рассуждения","Модель генерации изображений"],0,"Массовая простая классификация — задача быстрых моделей; качество подтверждают выборкой."],
   ["На вашем тесте две модели набрали 4,3 и 4,4 балла. У первой есть интеграция с корпоративной почтой и договор с запретом обучения на ваших данных. Что выбрать?",["Вторую — у неё выше балл","Первую — разница 0,1 в пределах шума, а интеграция и условия по данным важнее","Обе сразу для всех сотрудников"],1,"При близком качестве решают экосистема и условия по данным."],
   ["Зачем обезличивать ответы моделей перед оценкой?",["Так оценка проходит быстрее","Так требуют провайдеры","Иначе оценщики завышают баллы модели, которую заранее считают лучшей"],2,"Слепая оценка убирает эффект ожиданий и бренда."],
   ["Юридическая фирма: 70% запросов — поиск реквизитов и шаблонов, 30% — анализ рисков договора. Разумная схема?",["Быстрая модель — реквизиты и шаблоны, сильная рассуждающая — анализ рисков, неуверенные случаи — наверх","Сильная модель на всё","Быстрая модель на всё ради экономии"],0,"Маршрутизация отдаёт дорогую модель только туда, где цена ошибки высока."],
   ["Модель А: 2 ₽ за вызов, 95% без правок. Модель Б: 0,2 ₽, 70% без правок. Правка стоит 100 ₽. Какая дешевле на задачу?",["Б — у неё в 10 раз дешевле вызов","А: 2 + 5 = 7 ₽ против Б: 0,2 + 30 = 30,2 ₽","Одинаково"],1,"Стоимость правок легко перевешивает разницу в цене токенов."],
   ["Новая модель опередила вашу на 2 пункта в популярном тесте знаний. Ваши действия?",["Сразу переходить на новую","Игнорировать новость","Прогнать свой бенчмарк: 2 пункта на насыщенном тесте могут быть шумом"],2,"Публичный тест — повод проверить, а не основание для миграции."]
  ],
  why: ["Собственный бенчмарк работает, потому что качество модели — не единое число, а профиль: одна лучше держит тон, другая точнее с цифрами, третья стабильнее соблюдает формат. Публичные тесты усредняют этот профиль по чужим задачам, а ваш набор из 15–20 реальных кейсов измеряет именно ту часть профиля, которая вам нужна. Слепая оценка убирает эффект бренда, а расчёт стоимости успешной задачи переводит качество в деньги, понятные руководителю. Маршрутизация использует то, что распределение задач почти всегда неравномерно: заметная часть потока — простые случаи, и платить за них ценой флагмана бессмысленно.","Границы: бенчмарк из 20 задач различает только заметные разницы — 0,1–0,2 балла на такой выборке почти всегда шум. Он устаревает: модели обновляются каждые несколько месяцев, меняются и ваши задачи. Промпт, отлаженный под одну модель, даёт ей фору, поэтому для финалистов стоит немного адаптировать промпт под каждую. Маршрутизация добавляет сложность и новую точку отказа: если классификатор ошибочно отправляет сложные случаи в быструю модель, экономия превращается в потери. И наконец, при жёстких требованиях к данным выбор сужается до того, что разрешено юристами и службой безопасности, — и сравнивать приходится в этих рамках."],
  edge: [
   ["А что если по политике компании доступна только одна модель?","Бенчмарк всё равно нужен: сравнивайте режимы (быстрый и рассуждающий), варианты промптов и настройки. Документируйте задачи, где модель системно проваливается, с оценкой потерь в часах и рублях. Это станет аргументом для закупки второй модели или корпоративного тарифа."],
   ["А что если ответ нужен за 1–2 секунды — чат на сайте или голосовой бот?","Рассуждающие режимы отпадают сразу: время до первого токена у них может достигать десятков секунд. Меряйте не среднее, а 95-й перцентиль времени ответа на ваших запросах в рабочие часы. Часто выигрывает быстрая модель с хорошим промптом и короткими примерами."],
   ["А что если для бенчмарка нет эталонных ответов?","Используйте рубрику критериев (точность, полнота, тон, формат по шкале 1–5) или парное сравнение «какой из двух ответов лучше». Двое оценщиков независимо, расхождения обсудить. Для 5–10 ключевых задач попросите эксперта написать эталон — это час работы, который окупается."],
   ["А что если модель на одном и том же промпте даёт то лучший, то слабый ответ?","Прогоняйте каждую задачу 3 раза и смотрите разброс: стабильность — отдельный критерий, особенно для автоматических процессов. Модель со средним 4,2 и минимумом 3,8 часто лучше модели со средним 4,4 и минимумом 2,5. Для продакшена снижайте температуру и фиксируйте версию модели."]
  ],
  err2: ["Сравнивать модели на промпте, отлаженном под одну из них","Считать стоимость по цене токена, игнорируя время на доработку и цену ошибки","Тестировать на 3–5 задачах и принимать разницу в пределах шума за победу"],
  tpl2: [
   {title:"Расчёт стоимости успешной задачи",text:"Задача: {{тип задачи}}, объём: {{N}} в месяц.\nДля каждой модели:\n— цена вызова: {{₽}} (вход {{токенов}} + выход {{токенов}})\n— доля принятых без правки по бенчмарку: {{%}}\n— время доработки неудачного ответа: {{мин}} × стоимость минуты {{₽}}\n— доля критических ошибок: {{%}} × цена ошибки {{₽}}\nСтоимость задачи = цена вызова + (1 − доля принятых) × стоимость доработки + доля критических × цена ошибки\nИтог в месяц = стоимость задачи × N.\nВыбор: минимальный итог при качестве не ниже {{порог}}."},
   {title:"Карточка решения о модели",text:"Задача и объём: {{описание, N в месяц}}\nКандидаты: {{2–3 модели или режима}}, дата теста: {{дата}}\nБенчмарк: {{N}} задач, критерии: {{список}}, оценщики: {{кто}}, слепая оценка: да\nРезультаты: средний балл / минимум / стоимость успешной задачи / p95 времени ответа\nУсловия по данным: {{хранение, обучение, регион}}\nРешение: {{модель}} для {{задачи}}; маршрутизация: {{правило}}\nПересмотр: при выходе новой версии или раз в {{3}} месяца\nВладелец решения: {{роль}}"}
  ],
  quiz2: [
   ["HR-отдел выбирает модель для первичного скрининга 3 000 резюме в месяц. Кандидаты — флагман и быстрая модель. Что сделать до решения?",["Выбрать флагман — ошибки в найме дорогие","Прогнать 50 размеченных резюме через обе модели, сравнить долю верных решений и стоимость успешной задачи, проверить ошибки на предвзятость","Выбрать быструю — объём большой","Спросить у каждой модели, какая из них лучше подходит для скрининга резюме, и сравнить их аргументы между собой по полноте"],1,"Решение дают данные на ваших задачах, пересчитанные в деньги и риски."],
   ["Через 4 месяца после выбора вышла новая версия модели конкурента. Как действовать?",["Мигрировать немедленно","Никогда не пересматривать выбор — это дорого","Подождать, пока новую версию попробуют коллеги из других отделов, и переходить, если они останутся довольны результатами","Прогнать тот же бенчмарк с теми же критериями; мигрировать, если выигрыш значим с учётом стоимости перехода"],3,"Повторяемый бенчмарк превращает новость в измеримое решение."],
   ["В маршрутизации быстрая модель передаёт сложные обращения сильной. Как понять, что маршрутизатор работает?",["Регулярно проверять выборку случаев, оставленных быстрой модели: долю сложных, ошибочно не переданных наверх, и их последствия","Смотреть только на общую экономию","Проверить, что сильная модель хоть иногда вызывается, и что доля её вызовов не превышает заложенную в бюджете на квартал","Раз в год спросить мнение операторов"],0,"Главный риск маршрутизации — пропущенные сложные случаи, их и нужно мерить."]
  ],
  quizWhy: [
   {why:["Популярность отражает чужие задачи и маркетинг, а не ваши требования.","","Цена не гарантирует лучшего результата именно на ваших задачах.","Совет коллеги основан на его задачах и его опыте."],sec:2},
   {why:["При разнородном потоке одна модель либо переплачивает, либо теряет качество.","","Маршрутизация применима к любым типам задач, не только к изображениям.","Резерв на случай сбоя — другая задача; маршрутизация нужна постоянно, когда задачи разные по сложности."],sec:3},
   {why:["Именно это и запрещает политика компании.","","Отказ от AI — избыточная мера, когда есть допустимые варианты.","Обезличивание не всегда достаточно и не отменяет требований политики."],sec:0},
   {why:["Флагман может быть избыточен по стоимости, а решение без теста — догадка.","","Объём не отменяет проверку качества: ошибки скрининга дорогие.","Модели не могут объективно оценить себя на ваших данных."],sec:4},
   {why:["Миграция без проверки может ухудшить качество и стоит усилий.","Отказ от пересмотра означает переплату или отставание через полгода.","Задачи других отделов не совпадают с вашими.",""],sec:2},
   {why:["","Общая экономия может скрывать дорогие ошибки на сложных случаях.","Сам факт вызовов не говорит о правильности распределения.","Раз в год — слишком редко, проблемы копятся месяцами."],sec:3}
  ],
  slow: {
   analogy: "Выбор модели похож на выбор подрядчика для ремонта. Отзывы в интернете помогут составить короткий список, но решаете вы, дав каждому одинаковое тестовое задание на вашем объекте. Считаете не только ставку, но и сколько придётся переделывать. А на простую покраску и сложную электрику разумно звать разных мастеров.",
   steps: ["Выберите 2–3 модели-кандидата по отзывам и рейтингам.","Соберите 15–20 реальных задач и одинаковый промпт для всех.","Перемешайте ответы, скройте названия моделей и оцените их по критериям.","Посчитайте, сколько стоит один хороший результат, учитывая время на правки, и примите решение с датой пересмотра."],
   faq: [["Какая модель сейчас лучшая?","Универсально лучшей нет, и рейтинг меняется каждые несколько месяцев. Лучшая — та, что выигрывает на ваших задачах при вашем бюджете."],["Сколько задач нужно для теста?","Для первого решения хватит 15–20. Если результаты близки, увеличьте до 40–50 или признайте, что разница несущественна."],["Нужно ли платить за все модели ради теста?","Обычно хватает бесплатного доступа или небольшого пополнения API — тест стоит сотни рублей, а не тысячи."]]
  },
  viz: [
   {kind:"table",title:"Какой класс модели для какой задачи",head:["Класс","Когда брать","Пример из работы"],rows:[["Быстрая","Массовые простые задачи, нужна скорость","Разметка 50 000 отзывов по темам"],["Флагман","Сложный текст, тон, длинный контекст","Письмо ключевому клиенту по итогам переговоров"],["Рассуждающий режим","Анализ, расчёты, многошаговая логика","Разбор рисков договора поставки"],["Открытая локальная","Данные нельзя выносить за периметр","Анализ медицинских карт в клинике"]]},
   {kind:"chart",title:"Стоимость одного успешного ответа в поддержке",labels:["Дешёвая модель","Флагман","Маршрутизация"],values:[37.6,13,9],unit:"₽",note:"Самая дешёвая по токенам модель оказалась самой дорогой по итогу."},
   {kind:"flow",title:"Бенчмарк за один день",steps:["15–20 реальных задач","Одинаковый промпт","Обезличить и перемешать","Два оценщика вслепую","Балл + стоимость задачи","Решение и дата пересмотра"]}
  ],
  pod: [
   [0,"Цифра для затравки: поддержка перешла на самую дешёвую модель и сэкономила сорок тысяч в месяц."],
   [1,"И потеряла сто тридцать пять тысяч на ручных правках. Я знаю эту историю — ну или десяток похожих."],
   [0,"Подожди, как так? Модель же дешевле в десять раз."],
   [1,"Дешевле вызов. А оператор, который шесть минут переписывает плохой черновик, стоит сто пятьдесят рублей. Это на порядки больше цены токенов."],
   [0,"Значит, всегда брать самую сильную?"],
   [1,"Нет. Считать надо стоимость успешной задачи: цена вызова плюс доля неудач, умноженная на цену доработки. Иногда выигрывает дешёвая, иногда дорогая."],
   [0,"Хорошо, но я могу просто открыть рейтинг и взять первую строчку."],
   [1,"Рейтинг меряет чужие задачи. Там общие вопросы и вкус широкой аудитории. А тебе нужен тон твоего бренда и русский юридический язык."],
   [0,"Не соглашусь. Модели из топа обычно хороши во всём."],
   [1,"Обычно хороши. Но разница в один-два пункта на насыщенном тесте — это шум. А в твоей задаче разница бывает огромной. Я видел, как модель с пятого места выиграла у лидера по тону с большим отрывом."],
   [0,"И как тогда выбирать, если времени нет?"],
   [1,"Один день. Пятнадцать-двадцать реальных задач, одинаковый промпт, две-три модели. Ответы перемешать и скрыть названия."],
   [0,"Зачем скрывать? Я же объективна."],
   [1,"Все так думают. Когда знаешь, что ответ от модной модели, ставишь на полбалла выше. Слепая оценка это убирает."],
   [0,"Угу. А промпт один для всех — это честно? Может, одной модели нужен другой стиль."],
   [1,"Верно, нюанс есть. Для первого круга — один промпт. Для двух финалистов можно немного подстроить под каждую, иначе даёшь фору той, под которую писал."],
   [0,"А если по политике у нас доступна только одна модель?"],
   [1,"Тогда сравниваешь режимы и промпты. И записываешь, где она проваливается, в часах и рублях. Это потом аргумент для закупки."],
   [0,"Ладно. Что такое маршрутизация на пальцах?"],
   [1,"Быстрая модель смотрит на запрос: «где мой заказ» — отвечает сама, «хочу вернуть партию с браком по договору» — отдаёт сильной."],
   [0,"А если быстрая модель ошиблась и оставила сложный случай себе?"],
   [1,"Вот это главный риск. Поэтому каждую неделю проверяешь выборку того, что осталось внизу. Если там много сложных — порог поправить."],
   [0,"Типичная ошибка, кроме рейтингов?"],
   [1,"Выбрали — и забыли. Через полгода вышли новые версии, а команда сидит на старой и переплачивает. Нужна дата пересмотра."],
   [0,"И каждый раз заново собирать тест?"],
   [1,"Нет, в этом и смысл. Тест уже есть: те же задачи, те же критерии. Прогон занимает час."],
   [0,"Итог: не рейтинг, а свой тест, не цена токена, а цена результата."],
   [1,"И маршрутизация, когда поток большой. Задание на завтра: выпиши пятнадцать реальных задач своего отдела с критериями хорошего ответа. Это уже половина бенчмарка."]
  ],
  read: [
   ["Создание тестов и критериев оценки","https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests","Документация Anthropic"],
   ["Large language model","https://en.wikipedia.org/wiki/Large_language_model","Википедия (англ.)"],
   ["Intro to Large Language Models (лекция)","https://www.youtube.com/watch?v=zjkBMFhNj_g","Андрей Карпати, YouTube"]
  ],
  before: [
   ["Токены, стоимость и скорость","Даёт базу для расчёта цены вызова и времени ответа."],
   ["Обучение моделей и что оно значит для вас","Объясняет, откуда берутся различия между моделями и режимами."]
  ],
  after: [
   ["Экономика: подписки и API","Переводит выбор модели в бюджет и расчёт окупаемости."],
   ["Оценка качества: evals","Превращает разовый бенчмарк в постоянную систему контроля качества."]
  ],
  see: [
   ["claude-mastery","Модели Claude и их различия","Подробно о линейке моделей одного провайдера и выборе между ними."],
   ["ai-agents","Стоимость и лимиты","Как считать и ограничивать расходы, когда модели вызываются в агентных цепочках."]
  ]
 },
 x_en: {
  mins: 30,
  hook: "A support team moved 12,000 tickets a month to the cheapest model and saved $500 on API costs. A month later it turned out agents were spending 90 more hours fixing drafts — about $2,700 in payroll. How do you work out which model is actually cheaper?",
  learn: ["Build a benchmark from real tasks and run a blind comparison of 2–3 models in one working day","Calculate the cost per successful task, including people’s time and the cost of errors","Design routing between models and rules for revisiting the choice"],
  sx: [
   ["Cost per successful task, not price per token","Price per million tokens is only one of three cost components. The full formula: cost per task = call price + (1 − share accepted without edits) × cost of rework + share of critical errors × cost of an error. A support example: model A costs $0.01 per ticket and 92% of its drafts need no edits; model B costs $0.001 and 75%. Reworking a bad draft takes an agent 6 minutes at $30 an hour — $3. So A: 0.01 + 0.08 × 3 = $0.25; B: 0.001 + 0.25 × 3 = $0.75. At 12,000 tickets a month, the “cheap” model costs about $6,000 more. In legal and financial work the third term dominates: one missed clause in a contract can cost more than a year of API spend."],
   ["How to read public leaderboards and launch posts","Popular knowledge benchmarks are saturated: leaders score 85–90% and above, and a 1–2 point gap is often within noise. Some test questions leak into training data over time (contamination), so scores reflect memorization rather than skill. Leaderboards based on user votes measure the preferences of a broad audience on general prompts and reward long, nicely formatted answers. Provider launch posts show models under favorable conditions: maximum reasoning budget, multiple attempts, tailored prompts. Meanwhile what matters to you — quality in your language, JSON schema adherence, handling long contracts, staying on brand tone — rarely makes the headlines. Use leaderboards to build a shortlist of 2–3 candidates, and decide with your own benchmark."]
  ],
  micro: [
   ["You need to tag 50,000 reviews into 8 topics overnight. Which model class do you try first?",["A fast, inexpensive model, validated on a labeled sample of 200 reviews","A flagship model in reasoning mode","An image generation model"],0,"High-volume simple classification is a job for fast models; a sample confirms quality."],
   ["On your test two models scored 4.3 and 4.4. The first integrates with corporate email and comes with a no-training-on-your-data agreement. Which do you pick?",["The second — higher score","The first — a 0.1 gap is noise, while integration and data terms matter more","Both, for everyone"],1,"When quality is close, the ecosystem and data terms decide."],
   ["Why anonymize model answers before grading?",["It makes grading faster","Providers require it","Otherwise graders inflate scores for the model they already expect to be better"],2,"Blind grading removes the effect of expectations and brand."],
   ["A law firm: 70% of requests are looking up entity details and templates, 30% are contract risk analysis. A sensible setup?",["Fast model for details and templates, strong reasoning model for risk analysis, uncertain cases escalated","The strong model for everything","The fast model for everything to save money"],0,"Routing sends the expensive model only where errors are costly."],
   ["Model A: $0.02 per call, 95% need no edits. Model B: $0.002, 70% need no edits. An edit costs $1. Which is cheaper per task?",["B — its calls are 10× cheaper","A: 0.02 + 0.05 = $0.07 vs B: 0.002 + 0.30 = $0.302","They’re the same"],1,"The cost of edits easily outweighs the difference in token prices."],
   ["A new model beat yours by 2 points on a popular knowledge benchmark. What do you do?",["Switch right away","Ignore the news","Run your own benchmark: 2 points on a saturated test may be noise"],2,"A public score is a reason to test, not grounds to migrate."]
  ],
  why: ["A private benchmark works because model quality isn’t a single number but a profile: one model holds tone better, another is more precise with figures, a third follows formats more consistently. Public benchmarks average that profile over other people’s tasks; your set of 15–20 real cases measures exactly the part of the profile you need. Blind grading removes brand effects, and cost per successful task turns quality into money a manager understands. Routing exploits the fact that task distributions are almost always skewed: a large part of the flow is simple, and paying flagship prices for it makes no sense.","Limits: a 20-task benchmark only detects noticeable differences — 0.1–0.2 points on such a sample is almost always noise. It goes stale: models update every few months, and your tasks change too. A prompt tuned for one model gives it a head start, so for the finalists it’s worth adapting the prompt slightly to each. Routing adds complexity and a new failure point: if the classifier sends hard cases to the fast model, savings turn into losses. And with strict data requirements, the choice narrows to what legal and security allow — and you compare within those bounds."],
  edge: [
   ["What if company policy allows only one model?","You still need a benchmark: compare modes (fast vs reasoning), prompt variants and settings. Document tasks where the model systematically fails, with the loss estimated in hours and dollars. That becomes the argument for buying a second model or an enterprise plan."],
   ["What if the answer is needed in 1–2 seconds — a website chat or a voice bot?","Reasoning modes are out immediately: their time to first token can reach tens of seconds. Measure not the average but the 95th percentile of response time on your requests during business hours. A fast model with a good prompt and short examples often wins."],
   ["What if there are no reference answers for the benchmark?","Use a rubric (accuracy, completeness, tone, format on a 1–5 scale) or pairwise comparison — “which of the two answers is better”. Two graders independently, then discuss disagreements. For 5–10 key tasks, ask an expert to write a reference answer — an hour of work that pays off."],
   ["What if the model gives a great answer one time and a weak one the next on the same prompt?","Run each task 3 times and look at the spread: stability is a separate criterion, especially for automated processes. A model averaging 4.2 with a minimum of 3.8 is often better than one averaging 4.4 with a minimum of 2.5. In production, lower the temperature and pin the model version."]
  ],
  err2: ["Comparing models on a prompt tuned for one of them","Estimating cost from token prices while ignoring rework time and the cost of errors","Testing on 3–5 tasks and treating a within-noise gap as a win"],
  tpl2: [
   {title:"Cost per successful task",text:"Task: {{task type}}, volume: {{N}} per month.\nFor each model:\n— call price: {{$}} (input {{tokens}} + output {{tokens}})\n— share accepted without edits on the benchmark: {{%}}\n— time to rework a bad answer: {{min}} × cost per minute {{$}}\n— share of critical errors: {{%}} × cost of an error {{$}}\nCost per task = call price + (1 − share accepted) × rework cost + share critical × error cost\nMonthly total = cost per task × N.\nChoice: lowest total with quality at or above {{threshold}}."},
   {title:"Model decision card",text:"Task and volume: {{description, N per month}}\nCandidates: {{2–3 models or modes}}, test date: {{date}}\nBenchmark: {{N}} tasks, criteria: {{list}}, graders: {{who}}, blind grading: yes\nResults: average score / minimum / cost per successful task / p95 response time\nData terms: {{storage, training, region}}\nDecision: {{model}} for {{tasks}}; routing: {{rule}}\nReview: when a new version ships or every {{3}} months\nDecision owner: {{role}}"}
  ],
  quiz2: [
   ["HR is choosing a model for first-pass screening of 3,000 résumés a month. Candidates: a flagship and a fast model. What do you do before deciding?",["Pick the flagship — hiring mistakes are expensive","Run 50 labeled résumés through both, compare the share of correct decisions and cost per successful task, and check errors for bias","Pick the fast one — the volume is high","Ask each model which of them is a better fit for résumé screening and compare their arguments for completeness"],1,"The decision comes from data on your tasks, translated into money and risk."],
   ["Four months after your choice, a competitor ships a new model version. What do you do?",["Migrate immediately","Never revisit the choice — it’s expensive","Wait for colleagues in other departments to try the new version, and switch if they end up satisfied with the results","Re-run the same benchmark with the same criteria; migrate if the gain is significant after the cost of switching"],3,"A repeatable benchmark turns news into a measurable decision."],
   ["In a routing setup the fast model hands complex tickets to the strong one. How do you know the router works?",["Regularly review a sample of cases kept by the fast model: the share of complex ones wrongly not escalated, and their consequences","Look only at overall savings","Check that the strong model gets called at least sometimes and that its share of calls stays within the quarterly budget","Ask the agents once a year"],0,"The main routing risk is missed complex cases — that’s what you measure."]
  ],
  quizWhy: [
   {why:["Popularity reflects other people’s tasks and marketing, not your requirements.","","Price doesn’t guarantee the best result on your specific tasks.","A colleague’s advice rests on their tasks and experience."],sec:2},
   {why:["With a mixed flow, one model either overpays or loses quality.","","Routing applies to any task type, not just images.","Failover is a different job; routing is needed all the time when tasks vary in difficulty."],sec:3},
   {why:["That’s exactly what company policy forbids.","","Giving up on AI is overkill when compliant options exist.","Anonymization isn’t always sufficient and doesn’t override policy."],sec:0},
   {why:["A flagship may be overkill on cost, and a decision without testing is a guess.","","Volume doesn’t cancel quality checks: screening errors are costly.","Models can’t objectively evaluate themselves on your data."],sec:4},
   {why:["Migrating without testing can reduce quality and takes effort.","Never revisiting means overpaying or falling behind within six months.","Other departments’ tasks don’t match yours.",""],sec:2},
   {why:["","Overall savings can hide costly errors on complex cases.","The mere fact of calls says nothing about correct allocation.","Once a year is far too rare; problems accumulate for months."],sec:3}
  ],
  slow: {
   analogy: "Choosing a model is like choosing a contractor for renovation. Online reviews help you draw up a shortlist, but you decide by giving each the same test job on your own site. You count not just the hourly rate but how much will need redoing. And for simple painting and complex wiring it makes sense to hire different people.",
   steps: ["Pick 2–3 candidate models from reviews and leaderboards.","Collect 15–20 real tasks and one prompt for all of them.","Shuffle the answers, hide the model names and grade against criteria.","Work out what one good result costs, including editing time, and decide with a review date."],
   faq: [["Which model is the best right now?","There’s no universal best, and the ranking changes every few months. The best is the one that wins on your tasks within your budget."],["How many tasks do I need for a test?","15–20 is enough for a first decision. If results are close, go to 40–50 or accept that the difference doesn’t matter."],["Do I have to pay for every model just to test?","Usually free access or a small API top-up is enough — a test costs a few dollars, not hundreds."]]
  },
  viz: [
   {kind:"table",title:"Which model class for which task",head:["Class","When to use","Work example"],rows:[["Fast","High-volume simple tasks, speed matters","Tagging 50,000 reviews by topic"],["Flagship","Complex writing, tone, long context","A follow-up to a key client after negotiations"],["Reasoning mode","Analysis, calculations, multi-step logic","Risk review of a supply contract"],["Open, self-hosted","Data can’t leave the perimeter","Analyzing patient records in a clinic"]]},
   {kind:"chart",title:"Cost of one successful support answer",labels:["Cheap model","Flagship","Routing"],values:[0.75,0.25,0.18],unit:"$",note:"The model with the cheapest tokens turned out to be the most expensive overall."},
   {kind:"flow",title:"A benchmark in one day",steps:["15–20 real tasks","Identical prompt","Anonymize and shuffle","Two blind graders","Score + cost per task","Decision and review date"]}
  ],
  pod: [
   [0,"A number to kick off: a support team switched to the cheapest model and saved five hundred dollars a month."],
   [1,"And lost twenty-seven hundred on manual fixes. I know that story — or a dozen like it."],
   [0,"Wait, how? The model is ten times cheaper."],
   [1,"The call is cheaper. But an agent spending six minutes rewriting a bad draft costs three dollars. That’s orders of magnitude more than the tokens."],
   [0,"So always take the strongest one?"],
   [1,"No. You calculate the cost per successful task: call price plus the failure rate times the rework cost. Sometimes the cheap one wins, sometimes the expensive one."],
   [0,"Fine, but I can just open a leaderboard and take the top row."],
   [1,"A leaderboard measures other people’s tasks. General questions, a broad audience’s taste. You need your brand’s tone and legal language."],
   [0,"I disagree. The top models are usually good at everything."],
   [1,"Usually good. But a one-or-two-point gap on a saturated test is noise. On your task the gap can be huge. I’ve seen the fifth-ranked model beat the leader on tone by a wide margin."],
   [0,"So how do you choose if there’s no time?"],
   [1,"One day. Fifteen to twenty real tasks, one prompt, two or three models. Shuffle the answers and hide the names."],
   [0,"Why hide them? I’m objective."],
   [1,"Everyone thinks so. When you know an answer came from the trendy model, you give it half a point more. Blind grading removes that."],
   [0,"Mm-hm. And is one prompt for all fair? Maybe one model needs a different style."],
   [1,"Fair point, there’s a nuance. First round — one prompt. For the two finalists you can tune slightly for each; otherwise you favor the one you wrote it for."],
   [0,"What if policy only allows us one model?"],
   [1,"Then you compare modes and prompts. And record where it fails, in hours and dollars. That becomes the argument for buying another."],
   [0,"OK. Routing, in plain terms?"],
   [1,"The fast model looks at a request: “where’s my order” — it answers itself; “I want to return a defective batch under the contract” — it hands off to the strong one."],
   [0,"And if the fast model gets it wrong and keeps a hard case?"],
   [1,"That’s the main risk. So every week you review a sample of what stayed at the bottom. If there are many complex cases there, adjust the threshold."],
   [0,"A typical mistake, besides leaderboards?"],
   [1,"Choose and forget. Six months later new versions are out and the team is still overpaying on the old one. You need a review date."],
   [0,"And rebuild the test every time?"],
   [1,"No, that’s the point. The test already exists: same tasks, same criteria. A re-run takes an hour."],
   [0,"Bottom line: your own test, not a leaderboard; the cost of a result, not a token."],
   [1,"And routing when volume is high. Tomorrow’s task: write down fifteen real tasks from your team with criteria for a good answer. That’s half a benchmark already."]
  ],
  read: [
   ["Develop tests and success criteria","https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests","Anthropic documentation"],
   ["Large language model","https://en.wikipedia.org/wiki/Large_language_model","Wikipedia"],
   ["Intro to Large Language Models (talk)","https://www.youtube.com/watch?v=zjkBMFhNj_g","Andrej Karpathy, YouTube"]
  ],
  before: [
   ["Токены, стоимость и скорость","Provides the basis for calculating call price and response time."],
   ["Обучение моделей и что оно значит для вас","Explains where differences between models and modes come from."]
  ],
  after: [
   ["Экономика: подписки и API","Turns the model choice into a budget and an ROI calculation."],
   ["Оценка качества: evals","Turns a one-off benchmark into an ongoing quality-control system."]
  ],
  see: [
   ["claude-mastery","Модели Claude и их различия","A detailed look at one provider’s model lineup and how to choose within it."],
   ["ai-agents","Стоимость и лимиты","How to calculate and cap costs when models are called in agent chains."]
  ]
 },
 narr: ["Привет! Сегодня выбираем модель под задачу. Рынок моделей меняется каждые несколько месяцев. // Поэтому навык не в том, чтобы знать «лучшую» модель. А в том, чтобы *быстро* проверить, какая лучше решает вашу задачу. Разберём классы моделей, свой бенчмарк и реальную стоимость.","Представьте отдел поддержки. 12 000 обращений в месяц. Их переводят на самую дешёвую модель. Экономия на API — 40 000 ₽. Звучит отлично. // Но через месяц сюрприз. Операторы тратят на доработку черновиков на 90 часов больше. Это около 135 000 ₽ фонда оплаты труда. Выходит, экономия обернулась убытком. Так какая модель на самом деле *дешевле*?","Вот что вы сможете после урока. Собрать бенчмарк из реальных задач. И за один день сравнить вслепую 2–3 модели. Посчитать стоимость *успешной* задачи — с учётом времени людей и цены ошибки. И спроектировать маршрутизацию между моделями. Плюс правила, когда пересматривать выбор. Всё это пригодится уже завтра.","Начнём с классов моделей. Каждый класс хорош в своей нише. Флагманы — максимальное качество для сложных задач. Но они дороже и медленнее. Быстрые модели — для массовых простых задач. ~Рассуждающие режимы~ — для анализа, математики и кода. Есть специализированные — изображения, голос, видео, поиск. // И *открытые* модели — когда данные нельзя отдавать внешнему провайдеру.","Вот что часто недооценивают. Экосистема бывает *важнее* рейтингов. Интеграция с почтой, документами, репозиторием. Функции вроде проектов, памяти и агентов. Корпоративные условия и политика данных. // Всё это часто весит больше небольшой разницы в качестве. Рейтинг — это ещё не всё. Выбирайте инструмент, с которым команде реально удобно работать.","Посмотрите на таблицу. Быстрая модель — для массовых задач, где нужна скорость. Например, разметить 50 000 отзывов по темам. Флагман — сложный текст, тон, длинный контекст. Скажем, письмо ключевому клиенту после переговоров. Рассуждающий режим — анализ, расчёты и многошаговая логика. Например, разбор рисков договора поставки. // А открытая *локальная* модель — когда данные нельзя выносить за периметр. Как медицинские карты в клинике.","Теперь главный инструмент — ~собственный бенчмарк~. Соберите 10–20 реальных задач. С эталонными ответами или критериями. Прогоните их через 2–3 модели с одинаковыми промптами. Оценивайте *вслепую* — не зная, какая модель ответила. // И повторяйте тест, когда выходят новые версии. Это займёт всего один рабочий день.","В зрелых процессах моделей несколько. Это называется маршрутизация. Представьте сортировку писем в офисе. Простое решает секретарь, сложное — руководитель. Быстрая модель сортирует запросы и решает простое. Сложное уходит в сильную модель. // Так вы *экономите* там, где можно. И сохраняете качество там, где оно важно.","Вот график стоимости одного успешного ответа в поддержке. Дешёвая модель — 37,6 ₽. Флагман — 13 ₽. А маршрутизация — всего 9 ₽. Это почти в полтора раза дешевле флагмана. // Видите парадокс? Самая дешёвая по токенам модель оказалась *самой дорогой* по итогу.","Разберём, откуда эти цифры. Цена за миллион токенов — лишь одна из трёх составляющих. Добавьте стоимость доработки неудачных ответов. И цену критических ошибок. Пример из поддержки. Модель А стоит 1 ₽ за обращение и даёт 92% черновиков без правок. Модель Б — 0,1 ₽ и 75%. Формула простая, а эффект огромный. Доработка черновика — 6 минут оператора, это 150 ₽. Итого у А — 13 ₽, у Б — 37,6 ₽. // На 12 000 обращений «дешёвая» модель обходится почти на 300 000 ₽ *дороже*. А в юридических задачах главное — цена ошибки. Одна пропущенная оговорка может стоить больше годового бюджета на API.","Теперь про публичные рейтинги. Популярные тесты знаний ~насыщены~. Лидеры набирают 85–90% и выше. Разница в 1–2 пункта часто — просто шум. Часть вопросов попадает в обучающие данные. Тогда тест меряет запоминание, а не умение. Заголовки не расскажут, как модель работает с русским языком и JSON. Голосования пользователей любят длинные и красивые ответы. Анонсы показывают модель в *выгодных* условиях. // Используйте рейтинги как фильтр для 2–3 кандидатов. А решение принимайте по своему бенчмарку.","Вот как провести бенчмарк за один день. Берём 15–20 реальных задач. Даём всем моделям одинаковый промпт. Обезличиваем ответы и перемешиваем. Два оценщика ставят баллы *вслепую*. Считаем балл и стоимость задачи. // И фиксируем решение вместе с датой пересмотра. Шесть шагов, и у вас честное сравнение.","А теперь история. Отдел поддержки выбирал модель по обзорам в интернете. Через месяц оказалось: модель плохо держит тон компании. Тогда сделали по-честному. Бенчмарк из 20 реальных обращений и 3 модели. Два руководителя оценили ответы вслепую по 4 критериям. // Победила модель, которая в общих рейтингах была *не первой*. Зато на задачах компании — лучшей. Вот что значит тест на своих задачах.","Коротко о типичных ошибках. Выбирать по рейтингам и отзывам вместо своего теста. Оценивать модели *не вслепую*. Гонять одну модель на всех задачах без учёта стоимости. // И не пересматривать выбор, когда выходят новые версии. Каждая из них стоит денег — иногда больших.","Теперь о том, почему это работает. Качество модели — не одно число, а ~профиль~. Одна лучше держит тон. Другая точнее с цифрами. Третья стабильнее соблюдает формат. Публичные тесты усредняют профиль по чужим задачам. А ваши 15–20 кейсов меряют *именно* то, что нужно вам. Слепая оценка убирает эффект бренда. // А стоимость успешной задачи переводит качество в деньги. И ещё: заметная часть потока — обычно простые случаи. Платить за них ценой флагмана бессмысленно. Вот и весь секрет честного выбора.","Подведём итог. Знайте классы моделей и их сильные стороны. Помните: экосистема часто важнее рейтингов. Выбирайте по *собственному* бенчмарку. Считайте стоимость успешной задачи, а не цену токена. // И используйте маршрутизацию: простое — быстрой модели, сложное — сильной.","Вот и всё! Теперь закрепим: ответьте на вопросы и попробуйте тренажёр. В нём посчитайте стоимость задачи для своего процесса. А потом сдайте *лабораторную*. До встречи в следующем уроке!"],
 narr_en: ["Hi! Today we’re choosing the right model for the task. The model market shifts every few months. // So the skill isn’t knowing “the best” model. It’s checking *quickly* which one handles your task best.","Picture a support team. 12,000 tickets a month. They switch to the cheapest model. API savings: $500. Sounds great. // But a month later, surprise. Agents spend 90 extra hours fixing drafts. That’s about $2,700 in payroll. So which model is actually *cheaper*?","Here’s what you’ll be able to do. Build a benchmark from real tasks. And blind-test 2–3 models in a single day. Price out a *successful* task, including people’s time and error costs. And design routing between models. Plus rules for when to revisit your choice.","Let’s start with model classes. Flagships give top quality for hard tasks. But they’re pricier and slower. Fast models handle high-volume simple work. ~Reasoning modes~ are for analysis, math and code. Specialized models cover images, voice, video and search. // And *open* models are for when data can’t go to an outside provider.","Here’s something people underestimate. The ecosystem often matters *more* than leaderboards. Integration with your email, docs and repository. Features like projects, memory and agents. Enterprise terms and data policy. // All of that often outweighs a small quality gap.","Take a look at the table. A fast model is for volume work where speed matters. Say, tagging 50,000 reviews by topic. A flagship handles complex writing, tone and long context. Like a follow-up to a key client after negotiations. Reasoning mode is for analysis, calculations and multi-step logic. For example, a risk review of a supply contract. // And an open, *self-hosted* model is for data that can’t leave the perimeter. Like patient records in a clinic.","Now your main tool: a ~private benchmark~. Collect 10–20 real tasks. With reference answers or clear criteria. Run them through 2–3 models with identical prompts. Grade *blind*, without knowing which model answered. // And rerun it whenever new versions come out.","Mature processes use several models. That’s called routing. A fast model sorts requests and handles the simple ones. The hard ones go to a strong model. // You *save* where you can. And keep quality where it counts.","Here’s the cost of one successful support answer. The cheap model: $0.75. The flagship: $0.25. Routing: just $0.18. // See the paradox? The model with the cheapest tokens ended up the *most expensive* overall.","Let’s see where those numbers come from. Price per million tokens is just one of three cost components. Add the cost of reworking bad drafts. And the cost of critical errors. Here’s a support example. Model A costs $0.01 per ticket, and 92% of its drafts need no edits. Model B costs $0.001, with 75%. Fixing a draft takes an agent 6 minutes, which is $3. So A comes to $0.25, and B to $0.75. // At 12,000 tickets a month, the “cheap” model costs about $6,000 *more*. In legal and finance, the cost of errors dominates. One missed clause can cost more than a year of API spend.","Now, public leaderboards. Popular knowledge benchmarks are ~saturated~. Leaders score 85–90% and up. A 1–2 point gap is often just noise. Some test questions leak into training data. Then the test measures memory, not skill. User-vote rankings reward long, pretty answers. Launch posts show models in the *best* conditions. // Use leaderboards to shortlist 2–3 candidates. Then decide with your own benchmark.","Here’s how to run a benchmark in one day. Take 15–20 real tasks. Give every model the same prompt. Anonymize the answers and shuffle them. Two graders score them *blind*. Calculate the score and cost per task. // Then record the decision, with a review date.","Now a story. A support team picked a model based on online reviews. A month later, the model couldn’t hold the company’s tone. So they did it properly. A benchmark of 20 real tickets and 3 models. Two managers graded the answers blind, on 4 criteria. // The winner was *not* the top model in public rankings. But it was the best on the company’s own tasks.","A quick look at common mistakes. Picking by leaderboards and reviews instead of your own test. Grading models *without* blinding. Running one model on every task, ignoring cost. // And not revisiting your choice when new versions ship.","Here’s why this works. Model quality isn’t a single number. It’s a ~profile~. One model holds tone better. Another is more precise with figures. A third follows formats more consistently. Public tests average that profile over other people’s tasks. Your 15–20 cases measure *exactly* what you need. Blind grading removes brand bias. // Cost per successful task turns quality into money. And a large part of traffic is usually simple. Paying flagship prices for it makes no sense.","Let’s wrap up. Know the model classes and their strengths. Remember, the ecosystem often beats leaderboards. Choose with your *own* benchmark. // And use routing: simple tasks to a fast model, hard ones to a strong one.","That’s a wrap! Now let’s lock it in: answer the questions and try the practice tool. Then hand in the *lab*. See you in the next lesson!"]
});
