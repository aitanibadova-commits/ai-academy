/* Урок ai-foundations-4-2 · «Экономика: подписки и API»
   Весь контент урока на двух языках в одном месте:
     ru / en          — основа: lead, разделы s, кейс cs, ошибки err, шаблон tpl, лабораторная lab, тест q, видео…
     x / x_en         — расширенный контент: углублённые разделы, микро-проверки, подкаст, медленный режим, визуалы слайдов
     narr / narr_en   — сценарии озвучки слайдов (*ударение*, // пауза, ~медленно~)
   Файл подгружается лениво (Content.ensure), когда урок открывают или когда нужен поиск/наставник по всем урокам. */
Content.lesson("Экономика: подписки и API", {
 ru: {
  mins: 22,
  lead: "AI — это расходы, которые должны окупаться. Разберёмся, когда достаточно подписки, когда нужен API и как посчитать эффект, чтобы защитить бюджет перед руководством.",
  video: [],
  q: "стоимость API нейросетей сколько стоит подписка окупаемость AI",
  widget: "roi",
  s: [
   ["Подписка","Фиксированная цена за пользователя, интерфейс, проекты, файлы, лимиты сообщений. Подходит для работы людей с AI в чате. Командные тарифы добавляют администрирование, общие проекты и условия по данным."],
   ["API","Оплата за токены, интеграция в собственные системы и автоматизации. Подходит для массовых повторяющихся задач без участия человека в каждом запросе. Требует разработки и мониторинга."],
   ["Как считать эффект","Экономия времени × стоимость часа + рост выручки или качества − стоимость инструментов − время на внедрение и обучение. Считайте консервативно: реальная экономия обычно ниже, чем в первые недели энтузиазма."],
   ["Пилот с метриками","Запускайте на 4–6 недель в одной команде: базовая метрика до, та же метрика после, контрольная группа, если возможно. Цены меняются часто — используйте актуальные тарифы провайдеров."]
  ],
  cs: {
   title: "Обоснование бюджета для отдела",
   before: "Руководитель запросил подписки для 30 человек «потому что все используют». Финансовый директор отказал.",
   after: "Пилот на 8 человек, 6 недель, метрики: время на отчёт, число КП в неделю, оценка качества руководителем.",
   result: "Экономия 3,5 часа в неделю на человека подтверждена; бюджет на весь отдел одобрен."
  },
  err: ["Просить бюджет без пилота и метрик","Считать экономию по впечатлениям первой недели","Не учитывать время на обучение и внедрение","Покупать API там, где хватило бы подписки, и наоборот"],
  tpl: {
   title: "Бизнес-кейс AI-пилота",
   text: "Задача: ___\nБазовая метрика до: ___\nУчастники: ___ человек, срок ___ недель\nСтоимость: инструменты ___ + время на обучение ___\nМетрика после: ___\nЭффект в месяц: ___ ч × ___ ₽ = ___\nОкупаемость: ___ месяцев"
  },
  quiz: [
   ["Когда уместнее API, а не подписка?",["Сотрудник пишет письма клиентам каждый день и хочет, чтобы черновики появлялись сами в почте","Нужно автоматически обрабатывать 10 000 заявок в месяц без участия человека","Для мозгового штурма","Для чтения длинной статьи и обсуждения её выводов с моделью в течение рабочего дня"],1,"API — для автоматизации в масштабе."],
   ["Что усилит обоснование бюджета перед финансовым директором?",["Ссылка на тренды","Результаты пилота с базовой метрикой до и после","Большое число желающих пользователей во всех отделах","Демонстрация красивого ответа"],1,"Измеренный эффект — лучший аргумент."],
   ["Какую статью затрат чаще всего забывают?",["Подписку","Время на обучение и изменение процессов","Налоги","Электричество и оборудование"],1,"Внедрение требует времени людей."]
  ],
  lab: {
   title: "Бизнес-кейс для руководства",
   brief: "Подготовьте обоснование внедрения AI-ассистента для отдела закупок.",
   input: "Отдел: 10 закупщиков, ставка 1 200 ₽/ч. Рутина: анализ КП (5 ч/нед на человека), письма поставщикам (3 ч/нед). Командная подписка — условно 3 000 ₽ на человека в месяц. Обучение: 2 дня на человека.",
   deliver: "Расчёт затрат и экономии, план пилота с метриками, риски, рекомендация.",
   rubric: [["Затраты",25,"Подписки + обучение",["30 000","3 000","обучен","16"]],["Экономия",25,"Консервативная оценка часов и денег",["ч","₽","консерв","%"]],["Пилот",30,"Участники, срок, метрики до/после",["пилот","метрик","до","после"]],["Риски",20,"Качество, данные, адаптация",["риск","данн","качеств"]]],
   ref: "Затраты: подписки 10 × 3 000 = 30 000 ₽/мес; обучение 10 × 16 ч × 1 200 = 192 000 ₽ единоразово.\nЭкономия (консервативно 30% от 8 ч/нед): 2,4 ч × 4,3 нед × 10 чел × 1 200 ≈ 124 000 ₽/мес.\nОкупаемость обучения ≈ 2 месяца.\nПилот: 3 закупщика, 6 недель; метрики — время на анализ КП и число обработанных КП, качество по оценке руководителя.\nРиски: конфиденциальность КП (обезличивание), ошибки в сравнении (проверка по чек-листу)."
  }
 },
 en: {
  lead: "AI is a cost that must pay for itself. Let’s see when a subscription is enough, when you need an API, and how to calculate the effect so you can defend the budget to leadership.",
  q: "AI API cost vs subscription ROI",
  s: [
   ["Subscriptions","A fixed price per user, an interface, projects, files, message limits. Suited for people working with AI in chat. Team plans add administration, shared projects and data terms."],
   ["APIs","Pay per token, integration into your own systems and automations. Suited for high-volume repetitive tasks with no human in every request. Requires development and monitoring."],
   ["Calculating the effect","Time saved × hourly cost + revenue or quality gains − tool cost − time spent on rollout and training. Be conservative: real savings are usually lower than in the first enthusiastic weeks."],
   ["A pilot with metrics","Run 4–6 weeks in one team: a baseline metric before, the same metric after, a control group if possible. Prices change often — use providers’ current rates."]
  ],
  cs: {
   title: "Justifying a team budget",
   before: "A manager requested subscriptions for 30 people “because everyone uses it”. The CFO said no.",
   after: "A pilot with 8 people for 6 weeks, metrics: time per report, proposals per week, quality rated by the manager.",
   result: "3.5 hours saved per person per week was confirmed; the budget for the whole team was approved."
  },
  err: ["Asking for budget without a pilot and metrics","Estimating savings from first-week impressions","Ignoring time for training and rollout","Buying API where a subscription would do, and vice versa"],
  tpl: {
   title: "AI pilot business case",
   text: "Task: ___\nBaseline metric: ___\nParticipants: ___ people, duration ___ weeks\nCost: tools ___ + training time ___\nMetric after: ___\nMonthly effect: ___ h × $___ = ___\nPayback: ___ months"
  },
  quiz: [
   ["When is an API more appropriate than a subscription?",["An employee writes emails to customers every day and wants drafts to appear in the mailbox automatically","You need to process 10,000 requests a month automatically with no human involved","For brainstorming","For reading a long article and discussing its conclusions with the model during the working day"],1,"APIs are for automation at scale."],
   ["What strengthens a budget request to the CFO?",["A reference to trends","Pilot results with a baseline metric before and after","A large number of eager users across all departments","A demo of a nice answer"],1,"A measured effect is the strongest argument."],
   ["Which cost is most often forgotten?",["The subscription","Time for training and changing processes","Taxes","Electricity and hardware"],1,"Rollout takes people’s time."]
  ],
  lab: {
   title: "A business case for leadership",
   brief: "Prepare the case for rolling out an AI assistant to the procurement team.",
   input: "Team: 10 buyers, $40/hour. Routine: analyzing proposals (5 h/week per person), vendor emails (3 h/week). Team subscription — about $30 per person per month. Training: 2 days per person.",
   deliver: "Cost and savings calculation, a pilot plan with metrics, risks, a recommendation.",
   rubric: [["Costs",25,"Subscriptions + training",["300","30","train","16"]],["Savings",25,"Conservative hours and money",["hour","$","conserv","%"]],["Pilot",30,"Participants, duration, before/after metrics",["pilot","metric","before","after"]],["Risks",20,"Quality, data, adoption",["risk","data","quality"]]],
   ref: "Costs: subscriptions 10 × $30 = $300/month; training 10 × 16 h × $40 = $6,400 one-off.\nSavings (conservatively 30% of 8 h/week): 2.4 h × 4.3 weeks × 10 people × $40 ≈ $4,130/month.\nTraining pays back in ≈ 1.5 months.\nPilot: 3 buyers, 6 weeks; metrics — time per proposal analysis and proposals processed, quality rated by the manager.\nRisks: confidentiality of proposals (anonymization), comparison errors (checklist review)."
  }
 },
 x: {
  mins: 32,
  hook: "Отдел поддержки платит за 25 командных подписок — условно 75 000 ₽ в месяц, — а регулярно AI пользуются 9 человек. Параллельно разработчики запустили бота на API, и за первый месяц счёт вырос с прогнозных 20 000 до 140 000 ₽: каждый запрос тащил с собой полбазы знаний. Где здесь переплата и как увидеть её до того, как придёт счёт?",
  learn: ["Рассчитать стоимость API-сценария по токенам — вход, выход, объём, кэширование — и сравнить её с подписками","Выбрать модель оплаты (подписка, API или смешанная) для конкретного процесса по профилю нагрузки","Собрать бизнес-кейс AI-пилота с консервативной оценкой эффекта, который выдержит вопросы финансового директора"],
  sx: [
   ["Юнит-экономика API-запроса","Стоимость запроса = входные токены × цена входа + выходные токены × цена выхода. Выходные токены обычно в 3–5 раз дороже входных, но в бизнес-сценариях деньги съедает именно вход: системный промпт, фрагменты базы знаний и история диалога повторяются в каждом вызове. Пример из поддержки: промпт 2 000 токенов + база 6 000 + история 2 000 + ответ 400. На 50 000 обращений в месяц это 500 млн входных токенов против 20 млн выходных — даже с учётом разницы в цене вход составит большую часть счёта. Три рычага: кэширование повторяющегося префикса (у крупных провайдеров чтение из кэша стоит порядка 10% обычной цены входа), пакетная обработка задач, которым не нужен ответ сразу (скидка около 50%), и маршрутизация — простые вопросы на дешёвую модель, сложные на сильную. Вместе они часто снижают счёт в 3–5 раз без потери качества. Считайте на реальных логах 100–200 запросов, а не на «среднем письме из головы»: русский текст к тому же занимает больше токенов, чем английский того же смысла."],
   ["Полная стоимость владения и скрытые статьи","Цена токенов — редко больше 30–50% полной стоимости AI-процесса на API. Остальное: разработка интеграции (типичный внутренний бот — 2–6 недель работы разработчика), мониторинг и логи, прогоны тестов после каждой правки промпта, повторные вызовы при ошибках формата (5% ретраев — плюс 5% к счёту, а в агентных циклах — кратно), время людей на проверку выходов. У подписок свои скрытые статьи: «мёртвые» места — по опыту внедрений 30–50% лицензий через три месяца используются реже раза в неделю — и теневые личные аккаунты, которых не видит ИТ. Финансовая модель должна разделять разовые затраты (интеграция, обучение), постоянные (подписки, поддержка) и переменные (токены, растущие с объёмом). Ежемесячный обзор: активные пользователи на лицензию, доля ретраев и главное — стоимость на единицу результата: одну обработанную заявку, проверенный договор, готовый отчёт. Это единственная метрика, которую финансовый директор понимает без пояснений."]
  ],
  micro: [
   ["В юридическом отделе 12 юристов, каждый 2–3 раза в день разбирает договоры в диалоге с моделью. Что выгоднее?",["API с собственной интеграцией","Командная подписка с корпоративными условиями по данным","Бесплатные личные аккаунты"],1,"Интерактивная работа людей в чате — сценарий подписки; корпоративный тариф закрывает вопрос данных."],
   ["Маркетплейс хочет сгенерировать описания для 40 000 карточек товаров. Что выбрать?",["API в пакетном режиме","10 подписок и копирование вручную","Одна подписка на всех"],0,"Массовая однотипная задача без человека в каждом запросе — классический API, а пакетный режим ещё и дешевле."],
   ["Менеджеры говорят, что экономят 10 часов в неделю. Какую цифру ставить в бизнес-кейс?",["10 часов — это их слова","Измеренную на пилоте экономию с дисконтом на энтузиазм","Ноль, экономию нельзя доказать"],1,"Самоотчёты завышены; кейс строится на замере и консервативной поправке."],
   ["Пилот показал рост числа КП на 25%, но в тот же месяц начался сезон спроса. Что сделать?",["Записать 25% как эффект AI","Сравнить с контрольной группой, работавшей без AI в тот же период","Отменить пилот"],1,"Контрольная группа отделяет эффект инструмента от сезонности."],
   ["Бот поддержки дорог; 80% входа — одинаковые инструкции и база знаний. Первый шаг?",["Сократить ответы бота вдвое","Включить кэширование повторяющегося префикса","Перевести бота на подписку"],1,"Повторяющийся вход — главный кандидат на кэш; выход тут не основная статья."],
   ["Куплено 50 подписок, через 3 месяца 22 человека заходят реже раза в неделю. Что разумнее?",["Докупить ещё, раз AI полезен","Перераспределить лицензии на активных и обучить остальных на их задачах","Отменить все подписки"],1,"Мёртвые места — скрытые затраты; лечатся перераспределением и обучением на конкретных сценариях."]
  ],
  why: ["Расчёт работает, потому что превращает «AI полезен» в ту же логику, что любая инвестиция: затраты на единицу против ценности на единицу. У API затраты линейны по токенам и потому предсказуемы, если известен профиль запроса — длина входа, выхода и число вызовов. У подписки затраты фиксированы, а ценность зависит от частоты использования: при интенсивной работе человека подписка почти всегда дешевле эквивалентного объёма через API, при редкой — дорогая. Консервативный дисконт нужен потому, что эффект новизны и самоотчёты систематически завышают экономию, а финансовый директор уже видел десятки «революционных» внедрений.","Границы: расчёт по токенам бессмыслен без измеренного качества — дешёвый процесс, где каждый второй ответ переделывают, дороже ручного. Цены провайдеров меняются несколько раз в год, обычно вниз, поэтому модель стоит пересчитывать раз в квартал. Сэкономленные часы превращаются в деньги, только если освободившееся время во что-то конвертируется: больше обработанных заявок, меньше найма, быстрее закрытие сделок. Если часы просто растворяются, честнее говорить о скорости и качестве, а не о рублях."],
  edge: [
   ["А что если в компании запрещены внешние облачные сервисы?","Смотрите на корпоративные развёртывания в облаке, с которым у компании уже есть договор, или на открытые модели на своих серверах. Во втором случае токены «бесплатны», но появляются GPU, администрирование и более слабое качество на сложных задачах — считайте полную стоимость, а не только лицензии."],
   ["А что если сотрудникам хватает бесплатных тарифов?","Для обезличенных задач — возможно, но бесплатные тарифы обычно не дают гарантий по данным, а лимиты обрывают работу в самый нужный момент. Сравните: час простоя сотрудника часто стоит больше месячной подписки."],
   ["А что если объём API-запросов резко вырастет, например после запуска бота на сайте?","Заранее поставьте лимиты расходов и алерты у провайдера, ограничение запросов на пользователя и защиту от спама. Посчитайте сценарий ×10 от прогноза: если он неприемлем по бюджету, архитектура не готова к публичному запуску."],
   ["А что если финансовый директор требует окупаемость за 3 месяца, а эффект — в качестве, а не в часах?","Переведите качество в деньги через бизнес-метрику: меньше ошибок в договорах × средняя стоимость ошибки, рост конверсии КП × средний чек. Если перевести нельзя, предложите пилот с метрикой качества и заранее оговорённым порогом «стоп», чтобы риск был ограничен."]
  ],
  err2: ["Оценивать стоимость API по одному «среднему» запросу, без логов и без учёта истории диалога","Покупать подписки всем сразу и не смотреть на активность пользователей через 1–3 месяца","Запускать API-сценарий в прод без лимитов расходов и алертов на ключ"],
  tpl2: [
   {title:"Калькулятор стоимости API-сценария",text:"Сценарий: {{описание}}\nОбъём: {{N}} запросов в месяц\nВход на запрос: промпт {{a}} + контекст {{b}} + история {{c}} = {{вход}} токенов\nВыход на запрос: {{выход}} токенов\nЦены модели: вход {{цена_вх}} / выход {{цена_вых}} за 1 млн токенов\nБаза: N × (вход × цена_вх + выход × цена_вых) / 1 000 000\nКэшируемая доля входа: {{%}}; пакетный режим: {{да/нет}}\nРетраи и ошибки формата: +{{%}}\nИтого в месяц: {{сумма}}; на единицу результата: {{сумма / N}}\nСценарий ×10: {{сумма × 10}} — приемлемо? {{да/нет}}"},
   {title:"Промпт: бизнес-кейс глазами финансового директора",text:"Ты — финансовый директор, скептически настроенный к AI-проектам.\nНиже бизнес-кейс внедрения:\n<case>{{текст кейса}}</case>\n1. Найди допущения, которые завышают эффект, и оцени, насколько.\n2. Перечисли забытые статьи затрат (разовые, постоянные, переменные).\n3. Пересчитай эффект в консервативном сценарии: 50% от заявленного.\n4. Задай 5 вопросов, которые ты задал бы на защите.\n5. Вердикт: одобрить / пилот / отказать — и одна фраза обоснования.\nФормат: таблица «допущение — риск — поправка», затем пункты 2–5."}
  ],
  quiz2: [
   ["Бот отвечает на 30 000 вопросов в месяц; вход — 9 000 токенов (из них 7 000 — одинаковые инструкции и база), выход — 300. Что даст наибольшую экономию?",["Сократить ответы до 150 токенов и попросить модель отвечать максимально кратко на любые вопросы","Перевести бота на подписку","Кэшировать повторяющийся префикс и отправлять простые вопросы на дешёвую модель","Полностью отключить историю диалога и отвечать на каждый вопрос как на первый, без контекста"],2,"Основные деньги — во входе, а он на 78% повторяется; кэш и маршрутизация бьют именно туда."],
   ["Отдел аналитики из 6 человек: каждый вечер приходит 2 000 отзывов, утром нужна сводка, днём — разбор с руководителями. Что оптимально?",["Пакетный API по расписанию для ночной обработки + подписки аналитикам для разбора","Шесть подписок, отзывы копируются вручную в чат каждым аналитиком по очереди, а сводку собирают в общем документе","Только API в реальном времени","Читать отзывы вручную"],0,"Смешанная модель: массовая ночная обработка — пакетный API со скидкой, интерактивный анализ — подписка."],
   ["В бизнес-кейсе: «экономия 8 ч/нед × 20 человек × 2 000 ₽/ч ≈ 1,4 млн ₽ в месяц». Что финансовый директор спросит первым?",["Какую модель вы выбрали и почему именно её, а не более дешёвую","Сколько стоит подписка на 20 человек в год с учётом скидки за объём и обучения","Почему не 10 часов","Как измерены 8 часов и во что превратится высвобожденное время"],3,"Главные уязвимости кейса — источник цифры и конверсия времени в деньги."]
  ],
  quizWhy: [
   {why:["Письма — интерактивная работа человека, её закрывает подписка.","","Мозговой штурм — диалоговый сценарий, интеграция через API тут избыточна.","Чтение статьи — разовая задача в чате."],sec:1},
   {why:["Тренды ничего не говорят о вашем процессе и его экономике.","","Число пользователей — это затраты, а не эффект.","Демо показывает возможность, но не измеряет результат."],sec:3},
   {why:["Подписку видят все — это первая строка любой сметы.","","Налоги заложены в цену тарифа и не являются специфической статьёй AI-кейса.","Электричество не относится к затратам на облачный AI для клиента."],sec:5},
   {why:["Выход — малая доля счёта: 300 токенов против 9 000 на входе.","Подписка рассчитана на людей в интерфейсе, для бота она неприменима.","","Без истории бот потеряет нить диалога, а экономия будет меньше, чем от кэша."],sec:4},
   {why:["","Ручное копирование 2 000 отзывов съест больше времени, чем сэкономит.","Режим реального времени не нужен, если сводка нужна утром, — вы теряете скидку пакетной обработки.","Ручное чтение 2 000 отзывов в день — это несколько ставок."],sec:1},
   {why:["Выбор модели вторичен, пока не доказан эффект.","Стоимость подписки мала на фоне заявленной экономии и легко проверяется.","Скептик ищет завышение, а не повод увеличить цифру.",""],sec:2}
  ],
  slow: {
   analogy: "Подписка — это абонемент в спортзал: платишь фиксированно, выгодно, если ходишь часто, и деньги на ветер, если заглядываешь раз в месяц. API — это такси: платишь за каждый километр, идеально, когда поездок много и они разные, но счёт растёт, если возить с собой лишний груз. Лишний груз — длинные инструкции и документы, которые отправляются с каждым запросом. А бизнес-кейс — это объяснение семье, почему абонемент окупится: сколько раз ты реально сходил на пробной неделе, а не сколько собираешься.",
   steps: ["Определи, кто работает с AI: люди в чате или программа в фоне","Для людей посчитай, сколько из них будут пользоваться хотя бы несколько раз в неделю — им подписка","Для фоновых задач посчитай, сколько текста уходит в каждый запрос и сколько запросов в месяц","Проверь эффект на небольшой группе и бери в расчёт осторожную цифру, а не восторженную"],
   faq: [["Что такое токен и почему платят за них?","Токен — кусочек слова, в английском примерно 3–4 символа, в русском обычно меньше. Модель читает и пишет токенами, поэтому провайдер берёт деньги за их количество."],["Почему русский текст дороже?","Многие токенизаторы режут кириллицу на более мелкие куски, поэтому тот же смысл занимает больше токенов — иногда в 1,5–2 раза."],["Можно ли совмещать подписку и API?","Да, это самый частый вариант: люди работают в подписке, а массовые фоновые задачи идут через API."]]
  },
  viz: [
   {kind:"table",title:"Подписка или API",head:["Критерий","Подписка","API"],rows:[["Кто работает","Человек в чате","Программа, без человека в каждом запросе"],["Модель цены","Фикс за место","За токены: вход + выход"],["Старт","День","2–6 недель разработки"],["Риск перерасхода","Мёртвые лицензии","Раздутый контекст, ретраи, спам"],["Лучше всего для","Анализа, писем, черновиков","Массовой обработки и интеграций"]]},
   {kind:"chart",title:"Из чего складывается счёт бота поддержки",labels:["Системный промпт","База знаний","История диалога","Ответ модели"],values:[18,47,20,15],unit:"%",note:"Больше 80% счёта — повторяющийся вход: кэшируйте его первым."},
   {kind:"flow",title:"Путь к одобренному бюджету",steps:["Процесс и базовая метрика","Расчёт затрат по логам","Пилот 4–6 недель с контрольной группой","Консервативный эффект на единицу результата","Решение и ежемесячный обзор"]}
  ],
  pod: [
   [0,"Артём, начну с цифры: команда купила 40 подписок, через квартал регулярно пользуются 17. Это нормально?"],
   [1,"К сожалению, типично. Я видел внедрения, где мёртвых мест было под половину. Людям дали доступ, но не дали задач."],
   [0,"Так, может, проще сразу всё на API и платить только за использование?"],
   [1,"Подожди. API — это не «подписка по счётчику». Это когда программа делает работу без человека в каждом запросе. Юрист, который думает вместе с моделью над договором, в API не переедет."],
   [0,"Почему? Токены же дешёвые."],
   [1,"Дешёвые по одному. Но юристу нужен интерфейс, файлы, история, права доступа — это разработка. Подписка даёт всё это за фиксированную цену."],
   [0,"Угу. Тогда где API вообще выгоден?"],
   [1,"В массовых однотипных задачах. Был маркетплейс: 40 тысяч описаний карточек. Руками в чате — месяцы, через API в пакетном режиме — одна ночь и счёт уровня пары подписок."],
   [0,"Слишком красиво. Где подвох?"],
   [1,"В контексте. Второй проект — бот поддержки. Прогнозировали двадцать тысяч в месяц, пришло сто сорок."],
   [0,"Модель подорожала?"],
   [1,"Нет. Каждый запрос тащил системный промпт и полбазы знаний — девять тысяч токенов на вход ради ответа в триста."],
   [0,"То есть платили за то, что модель каждый раз перечитывает одно и то же."],
   [1,"Именно. Включили кэширование повторяющейся части, простые вопросы увели на дешёвую модель — счёт упал примерно вчетверо."],
   [0,"Ладно, с токенами ясно. Но финансовый директор спросит не про токены, а «сколько мы на этом заработаем»."],
   [1,"И тут главная ловушка — самоотчёты. В первую неделю менеджеры говорят «экономлю десять часов». Замеряешь на пилоте — выходит три с половиной."],
   [0,"Не согласна. Может, они правда экономят десять, а замер кривой?"],
   [1,"Бывает. Поэтому меряем на задаче: время на отчёт до и после, число КП в неделю. И контрольная группа, если есть сезонность."],
   [0,"А если эффект не в часах? Юристы говорят: «мы просто меньше пропускаем рисков»."],
   [1,"Переводим в деньги через ошибку: сколько стоил последний пропущенный пункт о неустойке. Одна такая история иногда окупает год подписок."],
   [0,"Это анекдот, а не статистика."],
   [1,"Верно, поэтому это аргумент для пилота, а не для бюджета на всех. Пилот с порогом: не видим эффекта за шесть недель — стоп."],
   [0,"Что чаще всего забывают в смете?"],
   [1,"Время людей. Обучение, перестройку процесса, проверку выходов. В одном кейсе обучение стоило больше, чем год подписок."],
   [0,"И вывод — считать консервативно?"],
   [1,"Считать на единицу результата. Не «сколько стоит AI», а «сколько стоит одна обработанная заявка до и после». Это понимает любой финансист."],
   [0,"Что сделать завтра?"],
   [1,"Выгрузить список лицензий и активность за месяц. А для одного API-сценария посчитать реальный вход на запрос по логам — обычно там первый сюрприз."],
   [0,"А если логов нет?"],
   [1,"Значит, первый пункт плана — начать их писать. Без логов не посчитаешь ни деньги, ни качество."]
  ],
  read: [
   ["Токенизатор: сколько токенов в вашем тексте","https://platform.openai.com/tokenizer","OpenAI"],
   ["Building effective agents — когда сложность оправдана","https://www.anthropic.com/engineering/building-effective-agents","Anthropic"],
   ["Большая языковая модель — обзор","https://en.wikipedia.org/wiki/Large_language_model","Википедия (англ.)"]
  ],
  before: [
   ["Токены, стоимость и скорость","даёт механику токенов, без которой расчёт стоимости API не имеет смысла"],
   ["Выбор модели под задачу","объясняет, когда хватает дешёвой модели, — основа маршрутизации запросов"]
  ],
  after: [
   ["Оценка качества: evals","научит измерять качество, без которого экономия на токенах может обернуться переделками"],
   ["От промпта к workflow и агентам","покажет, как устроены автоматизации, стоимость которых вы теперь умеете считать"]
  ],
  see: [
   ["ai-business","Оценка ROI автоматизации","подробный разбор расчёта окупаемости по процессам компании"],
   ["claude-mastery","Промпт-кэширование","практическая настройка кэша, который снижает стоимость повторяющегося входа"]
  ]
 },
 x_en: {
  mins: 32,
  hook: "The support team pays for 25 team subscriptions — roughly $750 a month — yet only 9 people use AI regularly. Meanwhile, developers launched a bot on the API, and in the first month the bill jumped from a forecast $250 to $1,750: every request dragged half the knowledge base along with it. Where is the overspend here, and how do you spot it before the invoice arrives?",
  learn: ["Calculate the cost of an API scenario in tokens — input, output, volume, caching — and compare it with subscriptions","Choose a pricing model (subscription, API or mixed) for a specific process based on its workload profile","Build an AI pilot business case with a conservative estimate of impact that survives the CFO’s questions"],
  sx: [
   ["Unit economics of an API request","Request cost = input tokens × input price + output tokens × output price. Output tokens are usually 3–5× more expensive than input, but in business scenarios it’s the input that eats the budget: the system prompt, knowledge-base snippets and conversation history repeat in every call. A support example: prompt 2,000 tokens + knowledge base 6,000 + history 2,000 + answer 400. At 50,000 tickets a month that is 500M input tokens versus 20M output — even with the price difference, input makes up most of the bill. Three levers: caching the repeated prefix (at major providers, cache reads cost around 10% of the normal input price), batch processing for tasks that don’t need an immediate answer (about a 50% discount), and routing — simple questions to a cheap model, hard ones to a strong one. Together they often cut the bill 3–5× without losing quality. Calculate from real logs of 100–200 requests, not from an “average email” you imagined; non-English text also tends to take more tokens for the same meaning."],
   ["Total cost of ownership and hidden line items","Token spend is rarely more than 30–50% of the full cost of an API-based AI process. The rest: building the integration (a typical internal bot is 2–6 weeks of developer time), monitoring and logging, rerunning tests after every prompt change, retries on format errors (5% retries add 5% to the bill, and far more in agent loops), and people’s time reviewing outputs. Subscriptions have their own hidden costs: “dead” seats — in real rollouts 30–50% of licenses are used less than once a week after three months — and shadow personal accounts IT never sees. The financial model should separate one-off costs (integration, training), fixed costs (subscriptions, support) and variable costs (tokens that grow with volume). Review monthly: active users per license, retry rate and, above all, cost per unit of output — one processed ticket, one reviewed contract, one finished report. It’s the only metric a CFO understands without explanation."]
  ],
  micro: [
   ["A legal team of 12 lawyers each works through contracts in a dialogue with the model 2–3 times a day. What is more cost-effective?",["An API with a custom integration","A team subscription with enterprise data terms","Free personal accounts"],1,"People working interactively in chat is the subscription scenario; the enterprise plan covers data concerns."],
   ["A marketplace wants to generate descriptions for 40,000 product listings. What should it use?",["The API in batch mode","10 subscriptions and manual copy-paste","One subscription shared by everyone"],0,"A high-volume, uniform task with no human in each request is classic API work, and batch mode is cheaper too."],
   ["Managers say they save 10 hours a week. Which number goes into the business case?",["10 hours — it’s what they said","The savings measured in the pilot, discounted for enthusiasm","Zero, savings can’t be proven"],1,"Self-reports are inflated; a business case rests on measurement and a conservative adjustment."],
   ["A pilot showed 25% more proposals per week, but peak season started the same month. What should you do?",["Record 25% as the AI effect","Compare with a control group working without AI in the same period","Cancel the pilot"],1,"A control group separates the tool’s effect from seasonality."],
   ["A support bot is expensive; 80% of the input is identical instructions and knowledge base. First step?",["Halve the length of the bot’s answers","Turn on caching for the repeated prefix","Move the bot to a subscription"],1,"Repeated input is the prime caching candidate; output isn’t the main cost here."],
   ["You bought 50 subscriptions; after 3 months 22 people log in less than once a week. What’s sensible?",["Buy more, since AI is useful","Reassign licenses to active users and train the rest on their own tasks","Cancel all subscriptions"],1,"Dead seats are a hidden cost, fixed by reallocation and task-specific training."]
  ],
  why: ["The calculation works because it turns “AI is useful” into the same logic as any investment: cost per unit versus value per unit. API costs are linear in tokens, so they’re predictable once you know the request profile — input length, output length and number of calls. Subscription costs are fixed while value depends on frequency of use: for intensive human work a subscription is almost always cheaper than the same volume via API, for occasional use it’s expensive. The conservative discount is needed because novelty and self-reporting systematically inflate savings, and the CFO has already seen dozens of “revolutionary” rollouts.","Limits: a token-based calculation is meaningless without measured quality — a cheap process where every second answer is redone costs more than doing it by hand. Provider prices change several times a year, usually downward, so revisit the model quarterly. Saved hours become money only if the freed time converts into something: more tickets handled, fewer hires, faster deal closure. If the hours simply dissolve, it’s more honest to talk about speed and quality rather than dollars."],
  edge: [
   ["What if the company bans external cloud services?","Look at enterprise deployments in a cloud the company already has a contract with, or open models on your own servers. In the second case tokens are “free”, but you take on GPUs, administration and weaker quality on hard tasks — count the full cost, not just licenses."],
   ["What if employees are fine on free tiers?","For anonymized tasks, maybe — but free tiers usually carry no data guarantees, and limits cut work off at the worst moment. Compare: an hour of an employee’s downtime often costs more than a monthly subscription."],
   ["What if API volume spikes, say after launching a bot on the website?","Set spending limits and provider alerts in advance, per-user rate limits and spam protection. Model a 10× scenario: if that is unacceptable for the budget, the architecture isn’t ready for a public launch."],
   ["What if the CFO demands a 3-month payback, but the effect is quality, not hours?","Translate quality into money via a business metric: fewer contract errors × average cost of an error, higher proposal conversion × average deal size. If it can’t be translated, propose a pilot with a quality metric and a pre-agreed “stop” threshold so the risk is capped."]
  ],
  err2: ["Estimating API cost from a single “average” request, without logs and without conversation history","Buying subscriptions for everyone at once and never checking user activity after 1–3 months","Launching an API scenario in production without spending limits and alerts on the key"],
  tpl2: [
   {title:"API scenario cost calculator",text:"Scenario: {{description}}\nVolume: {{N}} requests per month\nInput per request: prompt {{a}} + context {{b}} + history {{c}} = {{input}} tokens\nOutput per request: {{output}} tokens\nModel prices: input {{price_in}} / output {{price_out}} per 1M tokens\nBase: N × (input × price_in + output × price_out) / 1,000,000\nCacheable share of input: {{%}}; batch mode: {{yes/no}}\nRetries and format errors: +{{%}}\nMonthly total: {{amount}}; per unit of output: {{amount / N}}\n10× scenario: {{amount × 10}} — acceptable? {{yes/no}}"},
   {title:"Prompt: the business case through the CFO’s eyes",text:"You are a CFO who is skeptical of AI projects.\nBelow is a business case for a rollout:\n<case>{{case text}}</case>\n1. Find the assumptions that inflate the effect and estimate by how much.\n2. List forgotten costs (one-off, fixed, variable).\n3. Recalculate the effect in a conservative scenario: 50% of the claim.\n4. Ask the 5 questions you would ask at the review.\n5. Verdict: approve / pilot / reject — with a one-sentence rationale.\nFormat: a table “assumption — risk — adjustment”, then items 2–5."}
  ],
  quiz2: [
   ["A bot answers 30,000 questions a month; input is 9,000 tokens (7,000 of them identical instructions and knowledge base), output is 300. What saves the most?",["Cut answers to 150 tokens","Move the bot to a subscription plan, which has no per-token cost","Cache the repeated prefix and route simple questions to a cheaper model","Turn off conversation history entirely and answer each question as the first, with no context"],2,"The money is in the input, and 78% of it repeats; caching and routing target exactly that."],
   ["A 6-person analytics team: 2,000 reviews arrive every evening, a summary is needed in the morning, and a discussion with managers during the day. What’s optimal?",["A scheduled batch API for overnight processing + subscriptions for the analysts’ discussion work","Six subscriptions, with each analyst pasting reviews into chat by hand in turn and the summary assembled in a shared document","Real-time API only","Read the reviews manually"],0,"A mixed model: bulk overnight processing on the discounted batch API, interactive analysis on subscriptions."],
   ["The business case says: “savings of 8 h/week × 20 people × $40/h ≈ $27,500 a month.” What will the CFO ask first?",["Which model you chose and why that one rather than a cheaper alternative","How much a subscription for 20 people costs per year, with volume discounts and training","Why not 10 hours","How the 8 hours were measured and what the freed time turns into"],3,"The case’s main weaknesses are the source of the number and converting time into money."]
  ],
  quizWhy: [
   {why:["Emails are interactive human work — a subscription covers it.","","Brainstorming is a dialogue scenario; an API integration is overkill.","Reading an article is a one-off chat task."],sec:1},
   {why:["Trends say nothing about your process and its economics.","","The number of users is a cost, not an effect.","A demo shows possibility but measures no outcome."],sec:3},
   {why:["Everyone sees the subscription — it’s the first line of any budget.","","Taxes are built into the plan price and aren’t specific to an AI case.","Electricity isn’t a cost of cloud AI for the customer."],sec:5},
   {why:["Output is a small share of the bill: 300 tokens versus 9,000 of input.","Subscriptions are for people in an interface; they don’t apply to a bot.","","Without history the bot loses the thread, and the savings are smaller than from caching."],sec:4},
   {why:["","Pasting 2,000 reviews by hand eats more time than it saves.","Real time isn’t needed if the summary is due in the morning — you lose the batch discount.","Reading 2,000 reviews a day by hand takes several full-time people."],sec:1},
   {why:["The choice of model is secondary until the effect is proven.","The subscription cost is small next to the claimed savings and easy to check.","A skeptic looks for inflation, not a reason to raise the number.",""],sec:2}
  ],
  slow: {
   analogy: "A subscription is a gym membership: you pay a flat fee, it’s a great deal if you go often and money down the drain if you drop by once a month. The API is a taxi: you pay per mile, perfect when trips are many and varied, but the fare climbs if you haul extra luggage. The extra luggage is the long instructions and documents sent with every request. And a business case is explaining to your family why the membership will pay off: how many times you actually went during the trial week, not how often you plan to go.",
   steps: ["Figure out who works with AI: people in a chat or a program in the background","For people, count how many will use it at least a few times a week — they get subscriptions","For background tasks, count how much text goes into each request and how many requests a month","Test the effect on a small group and use the cautious number, not the excited one"],
   faq: [["What is a token and why do we pay for them?","A token is a piece of a word — about 3–4 characters in English, often less in other languages. The model reads and writes in tokens, so providers charge by the count."],["Why can non-English text cost more?","Many tokenizers split non-Latin scripts into smaller pieces, so the same meaning takes more tokens — sometimes 1.5–2×."],["Can I combine a subscription and the API?","Yes, it’s the most common setup: people work in subscriptions, while bulk background tasks run through the API."]]
  },
  viz: [
   {kind:"table",title:"Subscription or API",head:["Criterion","Subscription","API"],rows:[["Who does the work","A person in chat","A program, no human in each request"],["Pricing","Flat per seat","Per token: input + output"],["Time to start","A day","2–6 weeks of development"],["Overspend risk","Dead licenses","Bloated context, retries, spam"],["Best for","Analysis, emails, drafts","Bulk processing and integrations"]]},
   {kind:"chart",title:"What a support bot’s bill is made of",labels:["System prompt","Knowledge base","Conversation history","Model answer"],values:[18,47,20,15],unit:"%",note:"Over 80% of the bill is repeated input — cache it first."},
   {kind:"flow",title:"The path to an approved budget",steps:["Process and baseline metric","Cost estimate from logs","4–6 week pilot with a control group","Conservative effect per unit of output","Decision and monthly review"]}
  ],
  pod: [
   [0,"Sam, let me open with a number: a team bought 40 subscriptions, and a quarter later 17 people use them regularly. Is that normal?"],
   [1,"Sadly, it’s typical. I’ve seen rollouts where nearly half the seats were dead. People got access but no tasks."],
   [0,"So why not put everything on the API and pay only for usage?"],
   [1,"Hold on. The API isn’t a “metered subscription.” It’s for when a program does the work without a human in each request. A lawyer thinking through a contract with the model isn’t moving to the API."],
   [0,"Why not? Tokens are cheap."],
   [1,"Cheap one at a time. But the lawyer needs an interface, files, history, access rights — that’s development. A subscription gives you all that for a flat price."],
   [0,"Okay. So where does the API actually pay off?"],
   [1,"Bulk, uniform tasks. We had a marketplace with 40,000 product descriptions. By hand in chat — months. Through the batch API — one night, for about the cost of a couple of subscriptions."],
   [0,"Too good to be true. What’s the catch?"],
   [1,"Context. Second project, a support bot. The forecast was $250 a month; the bill was $1,750."],
   [0,"Did the model get pricier?"],
   [1,"No. Every request dragged the system prompt and half the knowledge base — nine thousand input tokens for a three-hundred-token answer."],
   [0,"So they paid for the model to reread the same thing every time."],
   [1,"Exactly. They cached the repeated part, routed simple questions to a cheap model, and the bill dropped about fourfold."],
   [0,"Fine, tokens are clear. But the CFO won’t ask about tokens. They’ll ask “how much will we make?”"],
   [1,"And here’s the main trap — self-reports. In week one managers say “I save ten hours.” Measure in a pilot and it’s three and a half."],
   [0,"I disagree. Maybe they really save ten and the measurement is off?"],
   [1,"It happens. That’s why we measure on the task: time per report before and after, proposals per week. Plus a control group if there’s seasonality."],
   [0,"What if the effect isn’t hours? Lawyers say, “we just miss fewer risks.”"],
   [1,"Then convert through the error: what did the last missed penalty clause cost? One story like that can pay for a year of subscriptions."],
   [0,"That’s an anecdote, not statistics."],
   [1,"Right, so it’s an argument for a pilot, not a budget for everyone. A pilot with a threshold: no effect in six weeks — stop."],
   [0,"What gets forgotten most in the budget?"],
   [1,"People’s time. Training, reworking the process, reviewing outputs. In one case training cost more than a year of subscriptions."],
   [0,"So the takeaway is to be conservative?"],
   [1,"To count per unit of output. Not “what does AI cost” but “what does one processed ticket cost, before and after.” Any finance person gets that."],
   [0,"What should people do tomorrow?"],
   [1,"Pull the license list and last month’s activity. And for one API scenario, calculate the real input per request from logs — that’s usually the first surprise."],
   [0,"And if there are no logs?"],
   [1,"Then step one of the plan is to start logging. Without logs you can’t count either money or quality."]
  ],
  read: [
   ["Tokenizer: how many tokens your text takes","https://platform.openai.com/tokenizer","OpenAI"],
   ["Building effective agents — when complexity is worth it","https://www.anthropic.com/engineering/building-effective-agents","Anthropic"],
   ["Large language model — overview","https://en.wikipedia.org/wiki/Large_language_model","Wikipedia"]
  ],
  before: [
   ["Токены, стоимость и скорость","covers token mechanics, without which API cost calculations make no sense"],
   ["Выбор модели под задачу","explains when a cheaper model is enough — the basis for request routing"]
  ],
  after: [
   ["Оценка качества: evals","teaches you to measure quality, without which token savings can turn into rework"],
   ["От промпта к workflow и агентам","shows how the automations whose cost you can now calculate are built"]
  ],
  see: [
   ["ai-business","Оценка ROI автоматизации","a detailed walkthrough of payback calculations across company processes"],
   ["claude-mastery","Промпт-кэширование","hands-on setup of caching that cuts the cost of repeated input"]
  ]
 },
 narr: ["Привет! Сегодня говорим о деньгах. // AI — это расходы, и они должны *окупаться*. Разберёмся, когда хватит подписки, а когда нужен API. И как защитить бюджет перед руководством.","Представьте отдел поддержки. Он платит за 25 командных подписок. Это примерно 75 000 рублей в месяц. А регулярно AI пользуются всего 9 человек. // Тем временем разработчики запустили бота на API. Прогноз был 20 000 рублей в месяц. А пришёл счёт на *140 000*. Почему? Каждый запрос тащил с собой полбазы знаний. Где здесь переплата? И как увидеть её до того, как придёт счёт?","Вот что вы сможете после урока. Первое — посчитать стоимость API-сценария по токенам. Вход, выход, объём, кэширование. И сравнить это с подписками. Второе — выбрать модель оплаты под конкретный процесс. Подписка, API или смесь. Третье — собрать бизнес-кейс пилота. Такой, что выдержит вопросы *финансового директора*.","Начнём с подписки. ~Это фиксированная цена за одного пользователя~. За неё вы получаете интерфейс, проекты, файлы и лимиты сообщений. Подписка создана для людей, которые работают с AI в чате. Командные тарифы добавляют администрирование и общие проекты. И ещё — *условия по данным*. Для компании это важно.","Теперь API. Здесь вы платите *за токены*. Модель встраивается в ваши системы и автоматизации. API хорош для массовых повторяющихся задач. Там, где человек не участвует в каждом запросе. Но есть цена входа. // Нужна разработка и постоянный мониторинг. Зато такой процесс масштабируется на тысячи запросов.","Смотрите на таблицу. В подписке работает человек в чате. В API — программа, без человека в каждом запросе. Подписка — это фикс за место. API — оплата за токены, вход плюс выход. Подписку можно запустить за день. API требует 2–6 недель разработки. Риски тоже разные. У подписки — мёртвые лицензии. У API — раздутый контекст, ретраи и спам. // Итог простой: подписка для писем и анализа, API для массовой обработки.","Как же посчитать эффект? Вот формула. Экономия времени умножить на стоимость часа. Плюс рост выручки или качества. Минус стоимость инструментов. Минус время на внедрение и обучение. И главное правило — считайте *консервативно*. // Первые недели энтузиазма всегда выглядят лучше реальности.","Не просите бюджет вслепую. Запустите пилот на 4–6 недель в одной команде. Замерьте базовую метрику до старта. Потом ту же метрику после. Если можно — добавьте *контрольную группу*. И ещё момент. Цены провайдеров меняются часто. Берите только актуальные тарифы.","Посмотрите, из чего складывается счёт бота поддержки. Системный промпт — 18%. База знаний — целых 47%. История диалога — 20%. А сам ответ модели — всего 15%. // Получается, больше 80% счёта — это *повторяющийся вход*. Его и кэшируйте первым.","~Стоимость запроса — это входные токены на цену входа плюс выходные на цену выхода~. Выходные токены обычно в 3–5 раз дороже. Но деньги съедает именно *вход*. Почему? Промпт, база знаний и история повторяются в каждом вызове. Пример из поддержки. Промпт 2 000 токенов, база 6 000, история 2 000. Ответ — 400 токенов. На 50 000 обращений в месяц это 500 млн входных токенов. А выходных — всего 20 млн. Есть три рычага. Первый — кэширование: чтение из кэша стоит около 10% цены входа. Второй — пакетная обработка, скидка около 50%. Третий — маршрутизация: простое на дешёвую модель, сложное на сильную. // Вместе они часто снижают счёт в 3–5 раз. И считайте на реальных логах, 100–200 запросов. Русский текст, кстати, занимает больше токенов, чем английский.","Вот неприятная правда. Цена токенов — редко больше 30–50% полной стоимости. Остальное — скрытые статьи. Разработка интеграции: 2–6 недель работы разработчика. Мониторинг, логи, тесты после каждой правки промпта. Ретраи при ошибках формата: 5% ретраев — это плюс 5% к счёту. А в агентных циклах — кратно больше. У подписок свои ловушки. Через три месяца 30–50% лицензий используются реже раза в неделю. Плюс теневые личные аккаунты, которых не видит ИТ. // Поэтому разделяйте затраты: разовые, постоянные и переменные. И следите за одной метрикой — *стоимостью на единицу результата*. Её финансовый директор понимает без пояснений.","Вот путь к одобренному бюджету. Пять шагов. Сначала — процесс и базовая метрика. Потом — расчёт затрат по реальным логам. Дальше пилот на 4–6 недель с контрольной группой. Затем — консервативный эффект на единицу результата. И наконец *решение* плюс ежемесячный обзор.","А теперь история. Руководитель попросил подписки для 30 человек. Аргумент — «потому что все используют». Финансовый директор отказал. // Тогда сделали пилот: 8 человек, 6 недель. Мерили время на отчёт, число КП в неделю и оценку качества руководителем. Результат — экономия *3,5 часа* в неделю на человека. И бюджет на весь отдел одобрили.","Теперь о типичных ошибках. Первая — просить бюджет без пилота и метрик. Вторая — считать экономию по впечатлениям первой недели. Третья — забыть про время на обучение и внедрение. И четвёртая — путать инструменты. Покупать API, где хватило бы подписки. // Или наоборот. А вы узнали здесь свою команду?","Почему такой расчёт работает? Он превращает «AI полезен» в обычную логику инвестиций. ~Затраты на единицу против ценности на единицу~. У API затраты линейны по токенам. Значит, они предсказуемы, если знаешь профиль запроса. У подписки цена фиксирована, а ценность зависит от частоты. При интенсивной работе подписка почти всегда дешевле API. При редкой — дорогая. // А консервативный дисконт нужен потому, что новизна завышает экономию. И финансовый директор уже видел десятки *«революционных»* внедрений.","Давайте соберём главное. Подписка — фиксированная цена за человека в чате. API — оплата за токены и интеграции. Эффект — это экономия времени и рост качества минус все затраты. И обязательно пилот: 4–6 недель, метрика до и после. // Считайте *честно*, и бюджет защитится сам.","Это была основа урока. Теперь закрепим. Ответьте на вопросы, попробуйте тренажёр и сдайте лабораторную. До встречи на следующем уроке!"],
 narr_en: ["Hi there! Today we’re talking about money. // AI is a cost, and it has to *pay off*. We’ll see when a subscription is enough and when you need the API. And how to defend your budget to leadership.","Picture a support team. They pay for 25 team subscriptions. That’s roughly $750 a month. But only 9 people use AI regularly. // Meanwhile, developers launched a bot on the API. The forecast was $250 a month. The actual bill? *$1,750*. Why? Every request dragged half the knowledge base along. So where’s the overspend? And how do you spot it before the invoice arrives?","Here’s what you’ll be able to do after this lesson. First, price an API scenario in tokens. Input, output, volume, caching. Then compare it with subscriptions. Second, pick a payment model for a specific process. Subscription, API, or a mix. Third, build a pilot business case. One that survives questions from the *CFO*.","Let’s start with subscriptions. ~It’s a flat price per user~. You get the interface, projects, files, and message limits. Subscriptions are made for people working with AI in chat. Team plans add admin controls and shared projects. And one more thing: *data terms*. For a company, that matters.","Now the API. Here you pay *per token*. The model plugs into your own systems and automations. The API shines on bulk, repetitive tasks. Where no human touches each request. But there’s an entry cost. // You need development and ongoing monitoring.","Look at the table. With a subscription, a person works in chat. With the API, a program runs with no human in each request. A subscription is a flat fee per seat. The API charges per token, input plus output. A subscription starts in a day. The API takes 2–6 weeks of development. The risks differ too. Subscriptions suffer from dead licenses. The API suffers from bloated context, retries, and spam. // Bottom line: subscriptions for emails and analysis, the API for bulk processing.","So how do you measure the effect? Here’s the formula. Time saved times the hourly cost. Plus growth in revenue or quality. Minus tool costs. Minus time spent on rollout and training. And the key rule: be *conservative*. // The first weeks of enthusiasm always look better than reality.","Don’t ask for a budget blind. Run a 4–6 week pilot in one team. Measure a baseline metric before you start. Then measure the same metric after. If you can, add a *control group*. One more thing. Provider prices change often. Always use current rates.","Let’s see what a support bot’s bill is made of. System prompt: 18%. Knowledge base: a whopping 47%. Conversation history: 20%. And the model’s actual answer? Just 15%. // So over 80% of the bill is *repeated input*. Cache that first.","~Request cost is input tokens times input price, plus output tokens times output price~. Output tokens usually cost 3–5 times more. But it’s the *input* that eats your money. Why? The prompt, knowledge base, and history repeat in every call. Here’s a support example. A 2,000-token prompt, 6,000 from the knowledge base, 2,000 of history. The answer is 400 tokens. At 50,000 requests a month, that’s 500 million input tokens. And only 20 million output tokens. You have three levers. One: caching, where cache reads cost around 10% of the input price. Two: batch processing, with roughly a 50% discount. Three: routing, easy questions to a cheap model, hard ones to a strong one. // Together they often cut the bill 3–5 times. And calculate on real logs of 100–200 requests. Not on an imaginary average email.","Here’s an uncomfortable truth. Tokens are rarely more than 30–50% of the full cost. The rest is hidden. Integration work: 2–6 weeks of a developer’s time. Monitoring, logs, and test runs after every prompt edit. Retries on format errors: 5% retries means 5% more on the bill. In agent loops, it multiplies. Subscriptions have their own traps. After three months, 30–50% of licenses get used less than weekly. Plus shadow personal accounts that IT can’t see. // So split your costs: one-time, fixed, and variable. And track one metric: *cost per unit of output*. That’s the one number a CFO gets without explanation.","Here’s the path to an approved budget. Five steps. First, the process and a baseline metric. Next, a cost estimate from real logs. Then a 4–6 week pilot with a control group. After that, a conservative effect per unit of output. And finally, the *decision*, plus a monthly review.","Now a story. A manager asked for subscriptions for 30 people. The argument? “Because everyone uses it”. The CFO said no. // So they ran a pilot: 8 people, 6 weeks. They tracked time per report, proposals per week, and quality scores from the manager. The result: *3.5 hours* saved per person per week. And the budget for the whole team got approved.","Now the common mistakes. One: asking for budget with no pilot and no metrics. Two: estimating savings from first-week impressions. Three: forgetting the time for training and rollout. And four: mixing up the tools. Buying the API where a subscription would do. // Or the other way around. Do you recognize your team here?","Why does this math work? It turns “AI is useful” into standard investment logic. ~Cost per unit versus value per unit~. API costs are linear in tokens. So they’re predictable if you know the request profile. A subscription’s cost is fixed, but its value depends on usage. With heavy use, a subscription almost always beats the API. With light use, it’s expensive. // The conservative discount matters because novelty inflates savings. And your CFO has already seen dozens of *“revolutionary”* rollouts.","Let’s wrap up. A subscription is a flat price for a person in chat. The API is pay-per-token for integrations. The effect is time saved and quality gained, minus all costs. And always pilot: 4–6 weeks, metric before and after. // Count *honestly*, and the budget defends itself.","That’s the core of the lesson. Now let’s lock it in. Answer the questions, try the simulator, and submit the lab. See you next time!"]
});
