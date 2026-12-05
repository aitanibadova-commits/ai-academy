/* Урок ai-foundations-6-1 · «Capstone: AI-система для вашей работы»
   Весь контент урока на двух языках в одном месте:
     ru / en          — основа: lead, разделы s, кейс cs, ошибки err, шаблон tpl, лабораторная lab, тест q, видео…
     x / x_en         — расширенный контент: углублённые разделы, микро-проверки, подкаст, медленный режим, визуалы слайдов
     narr / narr_en   — сценарии озвучки слайдов (*ударение*, // пауза, ~медленно~)
   Файл подгружается лениво (Content.ensure), когда урок открывают или когда нужен поиск/наставник по всем урокам. */
Content.lesson("Capstone: AI-система для вашей работы", {
 ru: {
  mins: 120,
  lead: "Итоговый проект объединяет всё: вы проектируете и документируете AI-систему для реальной части своей работы — с промптами, данными, контролем качества, безопасностью и измеримым эффектом. Этот документ можно показать руководителю или работодателю.",
  video: [
   ["EWvNQjAaOHw","How I use LLMs","Andrej Karpathy","2 ч 11 мин"]
  ],
  q: "внедрение AI в работу кейс",
  s: [
   ["Выбор задачи","Возьмите процесс, который занимает у вас не менее 2 часов в неделю, повторяется и имеет понятный результат. Опишите текущее состояние: шаги, время, проблемы."],
   ["Проектирование","Какие шаги берёт AI, какие остаются за вами. Промпты или системная инструкция, база знаний, формат вывода, цепочка шагов. Какие инструменты и модели и почему."],
   ["Качество и безопасность","Тестовый набор, рубрика оценки, результаты прогона. Какие данные используются и как защищены. Где контроль человека."],
   ["Эффект","Время до и после, качество, стоимость. План развития: что автоматизировать следующим."]
  ],
  cs: {
   title: "Пример: аналитик маркетинга",
   before: "Еженедельный отчёт — 4 часа, комментарии поверхностные.",
   after: "Цепочка из 4 промптов, данные сводятся кодом, критик проверяет по 5 критериям, тестовый набор из 8 прошлых отчётов.",
   result: "1 час на отчёт, руководитель отметил рост качества выводов."
  },
  err: ["Выбирать абстрактную задачу вместо реальной","Не измерять состояние «до»","Пропускать раздел безопасности","Описывать без тестирования на реальных данных"],
  tpl: {
   title: "Структура документа проекта",
   text: "1. Задача и текущий процесс (шаги, время, проблемы)\n2. Архитектура решения (шаги, где AI, где человек)\n3. Промпты / системная инструкция (приложение)\n4. Данные и безопасность\n5. Контроль качества: тестовый набор, рубрика, результаты\n6. Эффект: до / после\n7. План развития"
  },
  quiz: [
   ["Какой процесс лучше подходит для итогового проекта?",["Разовая задача, которую давно откладывали","Повторяющийся процесс от 2 часов в неделю с понятным результатом","Самый сложный процесс компании, где эффект от автоматизации будет заметнее всего","Любой процесс, где используется текст"],1,"Повторяемость и измеримость — основа для эффекта."],
   ["Без чего проект нельзя считать завершённым?",["Без красивого оформления и единого стиля всех материалов","Без проверки на реальных данных и измерения эффекта","Без видео с демонстрацией работы","Без презентации со слайдами для руководства и коллег"],1,"Проверка и метрика отличают проект от идеи."],
   ["Что показать работодателю в первую очередь?",["Длину и сложность своих промптов и число использованных инструментов","Задачу, решение, контроль качества и измеренный эффект","Список прочитанных статей, пройденных курсов и полученных сертификатов","Скриншоты лучших ответов модели"],1,"Бизнес-результат и методика — сильнейший аргумент."]
  ],
  lab: {
   title: "Итоговый проект",
   capstone: true,
   brief: "Опишите вашу AI-систему по структуре документа проекта. Минимум — все 7 разделов, конкретные данные о вашем процессе, хотя бы один рабочий промпт и тестовый набор.",
   input: "Используйте свой реальный процесс. Если работаете с конфиденциальными данными — обезличьте их.",
   deliver: "Документ проекта по 7 разделам.",
   rubric: [["Задача и процесс «до»",15,"Конкретный процесс, время, проблемы",["час","процесс","сейчас","до"]],["Архитектура",20,"Шаги, роли AI и человека",["шаг","ai","человек","цепоч"]],["Промпты",20,"Рабочий промпт или системная инструкция",["ты —","задача","формат"]],["Качество",20,"Тестовый набор и рубрика",["тест","рубрик","критери"]],["Безопасность",10,"Данные и контроль",["данн","обезлич","безопас"]],["Эффект",15,"Метрики до/после",["после","эффект","метрик","экономи"]]],
   ref: "Сильный проект: конкретный процесс с цифрами «до»; схема из 3–6 шагов с явными точками контроля; промпты в приложении; тестовый набор 10+ реальных случаев с рубрикой и результатом прогона; раздел о данных; измеренный эффект хотя бы на 2 неделях работы; план следующего шага."
  }
 },
 en: {
  lead: "The capstone brings everything together: you design and document an AI system for a real part of your work — with prompts, data, quality control, security and a measured effect. It is a document you can show your manager or an employer.",
  q: "implementing AI at work case study",
  s: [
   ["Choosing the task","Take a process that takes you at least 2 hours a week, repeats and has a clear result. Describe the current state: steps, time, problems."],
   ["Design","Which steps AI takes over and which stay with you. Prompts or a system instruction, a knowledge base, output format, the chain of steps. Which tools and models, and why."],
   ["Quality and security","A test set, a grading rubric, run results. What data is used and how it is protected. Where the human checkpoints are."],
   ["Effect","Time before and after, quality, cost. A roadmap: what to automate next."]
  ],
  cs: {
   title: "Example: a marketing analyst",
   before: "The weekly report took 4 hours, comments were shallow.",
   after: "A chain of 4 prompts, data consolidated in code, a critic checks 5 criteria, a test set of 8 past reports.",
   result: "1 hour per report; the manager noted better-quality conclusions."
  },
  err: ["Choosing an abstract task instead of a real one","Not measuring the “before” state","Skipping the security section","Describing without testing on real data"],
  tpl: {
   title: "Project document structure",
   text: "1. Task and current process (steps, time, problems)\n2. Solution architecture (steps, where AI, where the human)\n3. Prompts / system instruction (appendix)\n4. Data and security\n5. Quality control: test set, rubric, results\n6. Effect: before / after\n7. Roadmap"
  },
  quiz: [
   ["Which process fits the capstone best?",["A one-off task that’s long been put off","A repeating process of 2+ hours a week with a clear result","The company’s most complex process, where the effect of automation will be most visible","Any process that involves text"],1,"Repeatability and measurability are the basis for an effect."],
   ["Without what can the project not be considered finished?",["Nice formatting and a consistent style across all materials","Testing on real data and measuring the effect","Without a demo video","A slide presentation for management and colleagues"],1,"Testing and a metric separate a project from an idea."],
   ["What should you show an employer first?",["The length and complexity of your prompts and how many tools you used","The task, the solution, quality control and the measured effect","A list of articles read, courses completed and certificates earned","Screenshots of the model’s best answers"],1,"Business results and method are the strongest argument."]
  ],
  lab: {
   title: "Capstone project",
   capstone: true,
   brief: "Describe your AI system following the project document structure. Minimum: all 7 sections, concrete data about your process, at least one working prompt and a test set.",
   input: "Use your real process. If you work with confidential data, anonymize it.",
   deliver: "A project document covering all 7 sections.",
   rubric: [["Task and “before” process",15,"A concrete process, time, problems",["hour","process","currently","before"]],["Architecture",20,"Steps, roles of AI and human",["step","ai","human","chain"]],["Prompts",20,"A working prompt or system instruction",["you are","task","format"]],["Quality",20,"Test set and rubric",["test","rubric","criteri"]],["Security",10,"Data and control",["data","anonym","secur"]],["Effect",15,"Before/after metrics",["after","effect","metric","sav"]]],
   ref: "A strong project: a concrete process with “before” numbers; a 3–6 step design with explicit checkpoints; prompts in an appendix; a test set of 10+ real cases with a rubric and a run result; a data section; an effect measured over at least 2 weeks; a next step."
  }
 },
 x: {
  mins: 110,
  hook: "Два аналитика защищали AI-проекты перед финансовым директором. Первый показал 40 слайдов о промптах и услышал «интересно, вернёмся к этому». Второй показал одну цифру — «отчёт: 4 часа → 1 час 10 минут, шесть недель подряд, ноль ошибок в итогах» — и получил бюджет на тиражирование в отделе. Чем отличались их проекты, кроме слайдов?",
  learn: ["Выбрать процесс и зафиксировать состояние «до» так, чтобы эффект можно было доказать","Собрать документ проекта: архитектура, промпты, тестовый набор с результатами прогона, безопасность","Защитить проект за 10 минут: задача, решение, качество, риски и измеренный эффект с честными ограничениями"],
  sx: [
   ["Структура защиты проекта","Защита — не пересказ документа, а ответ на вопрос слушателя «стоит ли это тиражировать». Рабочая схема на 10 минут и 7 слайдов: 1) процесс и цена проблемы в часах и деньгах в месяц; 2) схема решения — 4–6 блоков: где AI, где код, где человек; 3) один живой пример «вход → выход» на обезличенных реальных данных; 4) качество — размер набора, рубрика, результат прогона и 1–2 найденные и исправленные ошибки; 5) данные и безопасность — что обрабатывается, где, что проверяет человек; 6) эффект до/после с периодом измерения; 7) ограничения и следующий шаг — что нужно от слушателя: доступ, бюджет, пилот на команду. Заранее подготовьте ответы на три вопроса, которые задают почти всегда: «а если модель ошибётся?», «где наши данные?», «сколько это стоит в месяц?». Слайд «что не сработало» повышает доверие: «на счетах иностранных поставщиков точность 70%, их оставили вручную» показывает, что вы знаете границы системы. Для HR или юристов добавьте, кто несёт ответственность за итоговое решение — это снимает главный страх аудитории."],
   ["Как измерить эффект честно","Эффект — это разница с базовой линией, поэтому «до» нужно замерить до внедрения, а не восстановить по памяти: время рутины по памяти люди заметно недооценивают или переоценивают. Замер: 2 недели или 5–10 повторений процесса, время по таймеру, число ошибок и правок. После запуска меряйте тем же способом и учитывайте всё время — генерацию, проверку, правки ответов модели и разбор ручной очереди; честная экономия обычно скромнее, чем «в 10 раз». Обязательна метрика качества, иначе ускорение может идти за её счёт: доля отчётов без правок руководителя, ошибки в цифрах, оценка клиентов, конверсия писем. Затраты: подписка или API плюс ваше время на поддержку — например, час в месяц на обновление промпта и набора. Деньги считайте просто: сэкономленные часы × стоимость часа − затраты; при экономии 2,5 часа в неделю и стоимости часа 2 000 ₽ это около 21 000 ₽ в месяц на человека. Трудноизмеримое — скорость реакции, меньше просрочек — показывайте отдельно и не складывайте с часами в одну «экономию»."]
  ],
  micro: [
   ["У маркетолога три кандидата для проекта: годовая стратегия, еженедельные отчёты по кампаниям (3 часа), разовая презентация для инвесторов. Что выбрать?",["Годовую стратегию — самое важное","Еженедельные отчёты — повторяются, занимают время, результат понятен","Презентацию — самое срочное"],1,"Повторяемость и измеримость дают эффект и возможность его доказать."],
   ["Процесс: юрист проверяет входящие NDA на соответствие шаблону. Как разумно распределить роли?",["AI сам согласует NDA, соответствующие шаблону","AI сравнивает с шаблоном и отмечает отклонения со ссылкой на пункт; решение и правки — за юристом","Юрист делает всё, AI только форматирует"],1,"AI берёт сравнение и разметку, решение с юридическими последствиями остаётся за человеком."],
   ["В вашем тестовом наборе 12 случаев, все прошли. Что сделать до защиты?",["Ничего — 100% успеха","Добавить трудные, пограничные случаи и прошлые ошибки и прогнать заново","Добавить ещё 12 похожих случаев"],1,"12 из 12 на лёгких примерах ничего не доказывает; нужны трудные случаи."],
   ["После запуска ответ готовится за 10 минут вместо 25, но ещё 8 минут вы правите каждый. Какую экономию указать?",["15 минут","7 минут с учётом правок","25 минут"],1,"Эффект считают по полному времени процесса, включая проверку и правки."],
   ["Финансовый директор на защите спрашивает: «А если модель ошибётся в сумме?» Лучший ответ?",["«Модели сейчас почти не ошибаются»","«Суммы сверяются кодом с исходной таблицей; при расхождении отчёт не уходит; в тестах было 2 таких случая — оба пойманы»","«Будем проверять внимательнее»"],1,"Конкретный механизм контроля и данные прогона убеждают сильнее обещаний."],
   ["Вы оценили «до» по памяти: «около 5 часов в неделю». Чем это опасно?",["Ничем, порядок цифр верный","Оценка по памяти может сильно ошибаться, и эффект нельзя будет доказать","Это всегда завышает эффект ровно вдвое"],1,"Память ненадёжна в любую сторону; нужен замер по таймеру до внедрения."]
  ],
  why: ["Такой проект работает как аргумент, потому что соединяет три вещи, которые руководитель обычно видит по отдельности: реальный процесс с ценой, работающее решение и доказательство качества. Базовая линия, измеренная до внедрения, превращает «мне кажется, быстрее» в разницу, которую можно проверить; тестовый набор с результатом прогона отвечает на главный страх «а если ошибётся»; раздел о данных снимает возражение службы безопасности до того, как оно прозвучит. Ограничение одним процессом позволяет довести проект до измерения за 2–4 недели — большинство AI-инициатив умирает не от плохих промптов, а от того, что их не довели до цифры.","Границы: проект одного человека за две недели — это пилот, а не доказательство для всей компании. У других сотрудников другие входы и привычки, при тиражировании эффект часто оказывается ниже, чем у автора, и нужен повторный замер на команде. Если процесс связан с юридически значимыми решениями, персональными данными или деньгами клиентов, проект согласуют с юристами и ИБ до работы на реальных данных, а не после. И не всякая экономия времени — ценность: если освободившиеся часы ни во что не превращаются, сильнее аргумент качества или скорости реакции."],
  edge: [
   ["А что если по политике компании у меня нет доступа к реальным данным для проекта?","Сделайте синтетический набор, повторяющий структуру: те же поля, типичные формулировки, ошибки и исключения, но выдуманные компании и суммы. На защите честно скажите, что проверка шла на синтетике, и предложите пилот на реальных данных в одобренном контуре как следующий шаг."],
   ["А что если эффект по времени небольшой — 20%?","Посмотрите на качество и риск: меньше ошибок в цифрах, стабильность, скорость реакции, освобождение эксперта от рутины. 20% в процессе, который делают 15 человек, — это три ставки. Если эффекта нет ни по одной оси, честный вывод «не стоит автоматизировать» — тоже ценный результат."],
   ["А что если руководитель никакого проекта не просил?","Проект начинается с вашей рутины, а не с разрешения. Замерьте «до», соберите систему в разрешённых инструментах, поработайте 2–4 недели и принесите одну страницу с цифрами. Короткий документ с результатом получает внимание легче, чем идея."],
   ["А что если за время замера изменился сам процесс — например, выросла нагрузка?","Меряйте в удельных единицах: минуты на отчёт, счёт, тикет, а не часы в неделю. Отметьте изменение в документе. Если сравнение всё равно некорректно, продлите замер или сравните на одинаковых задачах: 5 случаев вручную и 5 с системой."]
  ],
  err2: ["Путать демо и работу: показывать один удачный пример вместо результатов прогона на наборе и 2+ недель в реальном потоке","Считать экономию без времени на проверку, правки и поддержку системы — цифры завышаются в 2–3 раза и рушатся на первом вопросе","Скрывать ограничения: слушатель сам найдёт слабое место и перестанет верить остальным цифрам"],
  tpl2: [
   {title:"Лист замера «до / после»",text:"Процесс: {{название}} | Единица: {{отчёт / счёт / тикет}}\nПериод «до»: {{даты}}, повторений: {{N}}\nВремя на единицу «до»: {{мин}} (по таймеру) | ошибки и правки: {{кол-во}}\nПериод «после»: {{даты}}, повторений: {{N}}\nВремя «после»: генерация {{мин}} + проверка {{мин}} + правки {{мин}} = {{итого}}\nКачество «после»: {{метрика}} = {{значение}} (было {{…}})\nДоля ручной очереди: {{%}}\nЗатраты: {{подписка / API}} + поддержка {{ч/мес}}\nЭффект в месяц: ({{до}} − {{после}}) × {{объём}} × {{стоимость часа}} − затраты = {{итог}}\nОговорки: {{что могло повлиять на замер}}"},
   {title:"Сценарий защиты на 10 минут",text:"1 мин — Проблема: {{процесс}}, {{часов в месяц}}, {{цена ошибки}}\n2 мин — Решение: схема из {{N}} шагов — где AI, где код, где человек\n2 мин — Живой пример: вход → выход на обезличенных данных\n2 мин — Качество: набор {{N}} тестов, рубрика, результат {{…}}, пойманные ошибки\n1 мин — Данные и безопасность: {{где обрабатываются}}, {{какие права}}, {{кто проверяет}}\n1 мин — Эффект: до {{…}} → после {{…}}, период {{…}}\n1 мин — Ограничения и следующий шаг: {{что не работает}}, прошу {{доступ / бюджет / пилот}}\nГотовые ответы: если модель ошибётся | где наши данные | сколько стоит в месяц"}
  ],
  quiz2: [
   ["Специалист поддержки защищает проект: время ответа на тикет 12 → 5 минут. Какой вопрос комиссии самый обоснованный?",["«Какой моделью пользовались?»","«Сколько токенов в промпте?»","«Почему не сделали полноценного агента, который отвечал бы на тикеты сам без участия специалиста поддержки?»","«Не упали ли оценка клиентов и доля решённых с первого раза?» — нужна метрика качества за тот же период"],3,"Ускорение без метрики качества не доказывает пользу."],
   ["Рекрутер две недели мерил «после» в период, когда вакансий было втрое меньше обычного. Как корректно показать эффект?",["Считать время на одного кандидата и явно указать изменение нагрузки","Показать общие часы в неделю — они сильно снизились, и это главный аргумент в пользу проекта","Не показывать эффект вообще","Удвоить цифры «после» для компенсации и сделать об этом сноску мелким шрифтом"],0,"Удельные метрики и прозрачная оговорка делают сравнение честным."],
   ["Проект финансового контролёра: сверка актов с учётной системой. На 40 тестах точность 95%, обе ошибки — в актах с НДС 0%. Что сделать до защиты?",["Убрать эти 2 теста из набора","Не упоминать их","Разобрать ошибки: исправить промпт или проверку кодом и перепрогнать, либо вывести акты с НДС 0% в ручной поток и показать это как ограничение","Сказать, что 95% — отличный результат для учётных задач, и закончить на этом, не отвлекая комиссию на частные случаи с НДС 0%"],2,"Найденная и обработанная ошибка — сильный аргумент на защите, скрытая — риск."]
  ],
  quizWhy: [
   {why:["Разовая задача не даёт повторяемого эффекта и базы для измерения.","","Самый сложный процесс не удастся довести до измерения в рамках проекта.","Без критериев выбора легко взять задачу, эффект которой нельзя измерить."],sec:0},
   {why:["Оформление не заменяет доказательства того, что система работает.","","Видео — формат подачи, а не проверка результата.","Презентация без проверки и метрики остаётся описанием идеи."],sec:2},
   {why:["Длина промптов ничего не говорит о пользе для бизнеса.","","Список прочитанного не доказывает умения применять.","Скриншоты показывают отдельные ответы, а не систему и эффект."],sec:4},
   {why:["Выбор модели вторичен по сравнению с вопросом, не пострадало ли качество.","Размер промпта не влияет на решение о тиражировании.","Агент не цель сам по себе; этот вопрос не проверяет пользу проекта.",""],sec:5},
   {why:["","Общие часы упали из-за меньшей нагрузки — это не эффект системы.","Эффект можно показать корректно, отказываться от него не нужно.","Подгонка цифр разрушит доверие ко всему проекту."],sec:5},
   {why:["Удаление неудобных тестов скрывает реальный риск.","Умолчание всплывёт при первой ошибке в работе.","","Цифра без разбора ошибок не отвечает на вопрос, где система ошибается."],sec:2}
  ],
  slow: {
   analogy: "Представьте, что вы придумали новый способ собирать детей в школу — с чек-листом и сборами с вечера. Чтобы убедить семью, мало сказать «стало лучше». Вы засекаете: неделю до — 50 минут и два забытых дневника, неделю после — 30 минут и ни одного. Показываете чек-лист, признаёте, что в дни бассейна он пока не работает, и предлагаете попробовать месяц. Итоговый проект — то же самое для рабочего процесса.",
   steps: ["Выберите одну рутинную задачу, которую делаете каждую неделю.","Две недели засекайте, сколько она занимает, и записывайте ошибки.","Соберите решение с AI — промпты, проверки, место, где вы подтверждаете результат, — и проверьте его на 10+ прошлых примерах.","Поработайте с ним 2–4 недели, замерьте тем же способом и оформите документ и короткую защиту."],
   faq: [["Можно ли взять задачу не из работы?","Лучше рабочую: так эффект реальный и его можно показать. Если нельзя — возьмите регулярную задачу с понятным результатом, например учёт заказов в своём небольшом деле."],["Нужно ли писать код?","Нет. Достаточно промптов, проектов в чат-ассистенте или no-code сервиса. Код нужен только там, где он надёжнее, — например, для расчётов."],["Что если эффект получится маленьким?","Это нормальный результат. Честный документ с небольшим, но доказанным эффектом ценнее красивого без цифр."]]
  },
  viz: [
   {kind:"flow",title:"Путь итогового проекта",steps:["Выбор процесса","Замер «до» — 2 недели","Решение и тестовый набор","Работа 2–4 недели","Замер «после»","Документ и защита"]},
   {kind:"table",title:"Эффект: как считать честно",head:["Статья","Было","Стало"],rows:[["Подготовка отчёта","240 мин","25 мин (генерация)"],["Проверка и правки","—","45 мин"],["Итого на отчёт","240 мин","70 мин"],["Отчёты с правками руководителя","3 из 4","1 из 6"]]},
   {kind:"quote",text:"Меня убедил не сам ассистент, а слайд «где он ошибается и что мы с этим делаем». После него я поверил остальным цифрам.",by:"Финансовый директор, дистрибуция"}
  ],
  pod: [
   [0,"Артём, я видела много защит AI-проектов. Половина — это «смотрите, какой классный промпт». Руководителю это вообще интересно?"],
   [1,"Нет. Ему интересен один вопрос: стоит ли это тиражировать. Всё на защите должно отвечать на него."],
   [0,"Хорошо, с чего тогда начинается проект? С выбора модели?"],
   [1,"С выбора процесса. Повторяется, занимает от двух часов в неделю, результат понятен. Еженедельный отчёт — да. Годовая стратегия — нет."],
   [0,"Почему? Стратегия важнее."],
   [1,"Важнее, но раз в год. Ты не успеешь ни проверить систему, ни измерить эффект. Итоговый проект — это про доказательство, а не про масштаб задачи."],
   [0,"Угу. Дальше?"],
   [1,"Дальше то, что все пропускают: замер «до». Две недели, по таймеру, минуты на единицу и число ошибок."],
   [0,"Подожди, зачем таймер? Я и так знаю, что отчёт занимает часа четыре."],
   [1,"Все так говорят, а потом таймер показывает два с половиной или шесть. По памяти люди ошибаются на треть-половину. И на защите это первое, что спросят."],
   [0,"Ладно. Собрала систему. Показываю: было 4 часа, стало 20 минут. Красиво же."],
   [1,"А сколько ты потом правишь то, что написала модель?"],
   [0,"Ну… минут сорок. Плюс проверка цифр."],
   [1,"Вот. Честно — было 240 минут, стало 70. Это всё ещё больше чем втрое быстрее, но цифра переживёт вопрос финдиректора."],
   [0,"Не согласна, что это надо так подробно расписывать. Руководитель хочет одну цифру."],
   [1,"Одну цифру на слайде, да. Но за ней должна быть таблица, иначе первый же вопрос «а правки учли?» обнулит доверие."],
   [0,"Окей. А если стало быстрее, но хуже?"],
   [1,"Поэтому нужна метрика качества. Доля отчётов без правок руководителя, ошибки в цифрах, оценки клиентов. Время без качества — половина доказательства."],
   [0,"Теперь сама защита. Сколько слайдов?"],
   [1,"Семь на десять минут. Проблема в деньгах, схема решения, живой пример, качество, данные и безопасность, эффект, ограничения и что нужно от слушателя."],
   [0,"Ограничения? Зачем самой показывать слабые места?"],
   [1,"Потому что их всё равно найдут. Слайд «на иностранных счетах точность 70%, их оставили вручную» показывает, что ты знаешь границы. После него верят остальным цифрам."],
   [0,"А что если данных нет? У юристов, например, договоры нельзя выносить никуда."],
   [1,"Синтетический набор с той же структурой: те же поля, типичные формулировки, исключения — но выдуманные стороны и суммы. И честно пишешь: проверено на синтетике, следующий шаг — пилот в одобренном контуре."],
   [0,"Хорошо. А если эффект вышел 20%? Стыдно выходить."],
   [1,"20% на процессе, который делают 15 человек, — это три ставки. А если эффекта нет вообще — вывод «не стоит автоматизировать» тоже результат. Хуже — красивые цифры без замера."],
   [0,"Типичная ошибка на защите?"],
   [1,"Демо вместо работы. Один удачный пример в живую, и ни слова о том, как система вела себя три недели на реальном потоке."],
   [0,"И три вопроса, которые спросят обязательно."],
   [1,"Что если модель ошибётся, где наши данные и сколько это стоит в месяц. На каждый — конкретный механизм и цифра, а не «будем внимательнее»."],
   [0,"Итак, что сделать завтра?"],
   [1,"Выбери процесс, заведи лист замера и две недели засекай время на каждую единицу. Систему построишь потом — без «до» её эффект никто не увидит."]
  ],
  read: [
   ["Building effective agents: от простого к сложному","https://www.anthropic.com/engineering/building-effective-agents","Инженерный блог Anthropic"],
   ["Создание тестов и критериев успеха","https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests","Документация Anthropic"],
   ["OWASP Top 10 для LLM-приложений (для раздела безопасности)","https://owasp.org/www-project-top-10-for-large-language-model-applications/","OWASP"]
  ],
  before: [
   ["Оценка качества: evals","раздел качества проекта — это тестовый набор, рубрика и результат прогона из того урока"],
   ["От промпта к workflow и агентам","архитектура проекта строится на паттернах, правах и точках контроля из того урока"]
  ],
  after: [
   ["Экономика: подписки и API","когда систему захотят тиражировать на команду, понадобится пересчитать стоимость на API и объём"],
   ["Безопасность и prompt injection","перед переходом на реальные данные и внешние входы стоит заново пройтись по рискам"]
  ],
  see: [
   ["prompt-engineering","Документация и защита проекта","ещё один разбор того, как представлять AI-решение и отвечать на вопросы"],
   ["ai-business","Выбор проекта и ROI","подробнее о расчёте экономического эффекта и окупаемости"]
  ]
 },
 x_en: {
  mins: 110,
  hook: "Two analysts presented AI projects to their CFO. The first showed 40 slides about prompts and heard “interesting, let’s revisit this”. The second showed one number — “the report: 4 hours → 1 hour 10 minutes, six weeks running, zero errors in totals” — and got a budget to roll it out across the department. Apart from the slides, what was different about their projects?",
  learn: ["Choose a process and capture the “before” state so the effect can be proven","Assemble the project document: architecture, prompts, a test set with run results, security","Defend the project in 10 minutes: task, solution, quality, risks and a measured effect with honest limits"],
  sx: [
   ["How to structure the project defense","A defense isn’t a retelling of the document; it answers the listener’s question “is this worth rolling out?”. A working outline for 10 minutes and 7 slides: 1) the process and the cost of the problem in hours and money per month; 2) the solution diagram — 4–6 blocks: where AI, where code, where a person; 3) one live example, input → output, on anonymized real data; 4) quality — set size, rubric, run result and 1–2 errors you found and fixed; 5) data and security — what’s processed, where, and what a person checks; 6) before/after effect with the measurement period; 7) limits and next step — what you need from the listener: access, budget, a team pilot. Prepare answers to the three questions that come up almost every time: “what if the model is wrong?”, “where does our data go?”, “what does it cost per month?”. A “what didn’t work” slide raises trust: “on foreign suppliers’ invoices accuracy was 70%, so they stay manual” shows you know the system’s boundaries. For HR or legal audiences, add who owns the final decision — that removes their biggest fear."],
   ["How to measure the effect honestly","The effect is the difference from a baseline, so the “before” must be measured before rollout, not reconstructed from memory: people noticeably misjudge, from memory, the time spent on routine work. Measurement: 2 weeks or 5–10 repetitions of the process, time by stopwatch, count of errors and edits. After launch, measure the same way and count all the time — generation, review, fixing the model’s output and working the manual queue; honest savings are usually more modest than “10x”. A quality metric is mandatory, or the speed-up may come at its expense: share of reports with no manager edits, errors in figures, customer ratings, email conversion. Costs: subscription or API plus your maintenance time — say an hour a month updating the prompt and the set. Keep the money simple: hours saved × hourly cost − costs; saving 2.5 hours a week at a $40 hourly cost is about $430 a month per person. Show hard-to-measure gains — faster response, fewer overdue items — separately, and don’t add them to hours as one “saving”."]
  ],
  micro: [
   ["A marketer has three capstone candidates: the annual strategy, weekly campaign reports (3 hours), a one-off investor deck. Which one?",["The annual strategy — it matters most","Weekly reports — repeatable, time-consuming, with a clear result","The investor deck — it’s most urgent"],1,"Repeatability and measurability create an effect and a way to prove it."],
   ["Process: a lawyer checks incoming NDAs against a template. What’s a sensible split of roles?",["AI approves NDAs that match the template on its own","AI compares with the template and flags deviations with clause references; decisions and edits stay with the lawyer","The lawyer does everything, AI only formats"],1,"AI takes comparison and markup; the decision with legal consequences stays with a person."],
   ["Your test set has 12 cases, all passing. What should you do before the defense?",["Nothing — 100% success","Add hard and edge cases and past failures, then rerun","Add 12 more similar cases"],1,"12 of 12 on easy examples proves nothing; you need hard cases."],
   ["After launch a reply takes 10 minutes to generate instead of 25, but you spend another 8 minutes editing each. What saving do you report?",["15 minutes","7 minutes, including edits","25 minutes"],1,"The effect is measured on total process time, including review and edits."],
   ["At the defense the CFO asks: “What if the model gets an amount wrong?” Best answer?",["“Models barely make mistakes these days”","“Amounts are reconciled by code against the source table; on a mismatch the report doesn’t go out; the tests had 2 such cases — both caught”","“We’ll be more careful”"],1,"A concrete control mechanism and run data persuade more than promises."],
   ["You estimated “before” from memory: “about 5 hours a week”. Why is that risky?",["It isn’t, the ballpark is right","Memory-based estimates can be far off, so the effect can’t be proven","It always overstates the effect exactly twofold"],1,"Memory is unreliable in either direction; you need a stopwatch baseline before rollout."]
  ],
  why: ["A project like this works as an argument because it joins three things a manager usually sees separately: a real process with a price tag, a working solution and proof of quality. A baseline measured before rollout turns “it feels faster” into a difference anyone can verify; a test set with run results answers the main fear — “what if it’s wrong?”; a data section removes the security team’s objection before it’s raised. Limiting yourself to one process lets you reach a measurement in 2–4 weeks — most AI initiatives die not from bad prompts but from never getting to a number.","Limits: one person’s project over two weeks is a pilot, not proof for the whole company. Other people have different inputs and habits, the effect often turns out lower than for the author, and you need a repeat measurement on the team. If the process involves legally significant decisions, personal data or customers’ money, get legal and security sign-off before working on real data, not after. And not every time saving is value: if the freed hours don’t turn into anything, quality or response speed is the stronger argument."],
  edge: [
   ["What if company policy doesn’t let me use real data for the project?","Build a synthetic set that mirrors the structure: same fields, typical wording, errors and exceptions, but invented companies and amounts. At the defense, say plainly that testing was on synthetic data, and propose a pilot on real data in an approved environment as the next step."],
   ["What if the time saving is small — 20%?","Look at quality and risk: fewer errors in figures, consistency, response speed, freeing an expert from routine. 20% on a process that 15 people do is three full-time roles. If there’s no effect on any axis, the honest conclusion “not worth automating” is a valuable result too."],
   ["What if my manager never asked for a project?","The project starts with your own routine, not with permission. Measure the “before”, build the system in approved tools, run it for 2–4 weeks and bring a one-page summary with numbers. A short document with results gets attention more easily than an idea."],
   ["What if the process itself changed during measurement — say, volume went up?","Measure per unit: minutes per report, invoice or ticket, not hours per week. Note the change in the document. If the comparison is still unfair, extend the measurement or compare on identical tasks: 5 cases by hand and 5 with the system."]
  ],
  err2: ["Confusing a demo with real work: one lucky example instead of test-set results and 2+ weeks on live traffic","Counting savings without review, edit and maintenance time — the numbers inflate 2–3x and collapse at the first question","Hiding limitations: the listener finds the weak spot themselves and stops trusting every other number"],
  tpl2: [
   {title:"“Before / after” measurement sheet",text:"Process: {{name}} | Unit: {{report / invoice / ticket}}\n“Before” period: {{dates}}, repetitions: {{N}}\nTime per unit “before”: {{min}} (stopwatch) | errors and edits: {{count}}\n“After” period: {{dates}}, repetitions: {{N}}\nTime “after”: generation {{min}} + review {{min}} + edits {{min}} = {{total}}\nQuality “after”: {{metric}} = {{value}} (was {{…}})\nManual queue share: {{%}}\nCosts: {{subscription / API}} + maintenance {{h/month}}\nMonthly effect: ({{before}} − {{after}}) × {{volume}} × {{hourly cost}} − costs = {{total}}\nCaveats: {{what may have affected the measurement}}"},
   {title:"10-minute defense script",text:"1 min — Problem: {{process}}, {{hours per month}}, {{cost of an error}}\n2 min — Solution: a {{N}}-step diagram — where AI, where code, where a person\n2 min — Live example: input → output on anonymized data\n2 min — Quality: {{N}}-test set, rubric, result {{…}}, errors caught\n1 min — Data and security: {{where it is processed}}, {{which rights}}, {{who reviews}}\n1 min — Effect: before {{…}} → after {{…}}, period {{…}}\n1 min — Limits and next step: {{what doesn’t work}}, I’m asking for {{access / budget / pilot}}\nPrepared answers: if the model is wrong | where our data goes | monthly cost"}
  ],
  quiz2: [
   ["A support specialist presents a project: ticket reply time went from 12 to 5 minutes. Which panel question is most justified?",["“Which model did you use?”","“How many tokens are in the prompt?”","“Why didn’t you build a full agent that answers tickets on its own without a support specialist involved?”","“Did customer ratings and first-contact resolution drop?” — you need a quality metric for the same period"],3,"A speed-up without a quality metric doesn’t prove value."],
   ["A recruiter measured “after” for two weeks when there were a third as many openings as usual. How do you show the effect correctly?",["Use time per candidate and state the change in volume explicitly","Show total hours per week — they dropped a lot, and that’s the main argument for the project","Don’t show the effect at all","Double the “after” numbers to compensate and add a footnote in small print"],0,"Per-unit metrics and a transparent caveat make the comparison fair."],
   ["A financial controller’s project reconciles statements against the accounting system. On 40 tests accuracy is 95%, and both errors are on zero-rated VAT documents. What should happen before the defense?",["Remove those 2 tests from the set","Don’t mention them","Analyze the errors: fix the prompt or add a code check and rerun, or route zero-rated documents to a manual flow and present that as a limitation","Say 95% is an excellent result for accounting tasks and stop there, without distracting the panel with zero-rated VAT edge cases"],2,"A found and handled error is a strong argument at a defense; a hidden one is a risk."]
  ],
  quizWhy: [
   {why:["A one-off task gives no repeatable effect and no basis for measurement.","","The hardest process can’t be brought to a measurement within the project.","Without selection criteria it’s easy to pick a task whose effect can’t be measured."],sec:0},
   {why:["Formatting doesn’t replace proof that the system works.","","Video is a presentation format, not a test of results.","A presentation without testing and a metric remains a description of an idea."],sec:2},
   {why:["Prompt length says nothing about business value.","","A reading list doesn’t prove you can apply anything.","Screenshots show individual answers, not a system and its effect."],sec:4},
   {why:["Model choice matters less than whether quality suffered.","Prompt size doesn’t affect a rollout decision.","An agent isn’t a goal in itself; this question doesn’t test the project’s value.",""],sec:5},
   {why:["","Total hours fell because of lower volume — that’s not the system’s effect.","The effect can be shown correctly; there’s no need to drop it.","Fudging numbers destroys trust in the whole project."],sec:5},
   {why:["Deleting inconvenient tests hides a real risk.","Silence surfaces with the first error in production.","","A number without error analysis doesn’t answer where the system fails."],sec:2}
  ],
  slow: {
   analogy: "Imagine you came up with a new way to get the kids ready for school — a checklist and packing the night before. To convince your family, “it’s better” isn’t enough. You time it: the week before, 50 minutes and two forgotten homework books; the week after, 30 minutes and none. You show the checklist, admit it doesn’t work yet on swimming days, and suggest trying it for a month. The capstone is the same thing for a work process.",
   steps: ["Pick one routine task you do every week.","For two weeks, time how long it takes and note the errors.","Build an AI solution — prompts, checks, the point where you confirm the result — and test it on 10+ past examples.","Use it for 2–4 weeks, measure the same way, and write up the document and a short defense."],
   faq: [["Can I pick a task outside work?","A work task is better: the effect is real and you can show it. If that’s not possible, pick a regular task with a clear result, like order tracking for a small side business."],["Do I need to write code?","No. Prompts, projects in a chat assistant or a no-code tool are enough. Code is only needed where it’s more reliable — for calculations, say."],["What if the effect turns out small?","That’s a normal result. An honest document with a small but proven effect is worth more than a polished one without numbers."]]
  },
  viz: [
   {kind:"flow",title:"The capstone path",steps:["Choose a process","Measure “before” — 2 weeks","Solution and test set","Run it for 2–4 weeks","Measure “after”","Document and defense"]},
   {kind:"table",title:"Effect: counting honestly",head:["Item","Before","After"],rows:[["Report preparation","240 min","25 min (generation)"],["Review and edits","—","45 min"],["Total per report","240 min","70 min"],["Reports with manager edits","3 of 4","1 of 6"]]},
   {kind:"quote",text:"What convinced me wasn’t the assistant itself but the slide “where it fails and what we do about it”. After that I believed the rest of the numbers.",by:"CFO, distribution company"}
  ],
  pod: [
   [0,"Sam, I’ve sat through a lot of AI project defenses. Half of them are “look what a cool prompt”. Does a manager even care?"],
   [1,"No. A manager cares about one question: is this worth rolling out. Everything in the defense should answer that."],
   [0,"Fine, so where does a project start? Choosing a model?"],
   [1,"Choosing a process. It repeats, takes two-plus hours a week, has a clear result. A weekly report — yes. An annual strategy — no."],
   [0,"Why? Strategy matters more."],
   [1,"It matters more, but it happens once a year. You won’t get to test the system or measure anything. The capstone is about proof, not about the size of the task."],
   [0,"Mm-hm. Then what?"],
   [1,"Then the part everyone skips: measuring “before”. Two weeks, stopwatch, minutes per unit and number of errors."],
   [0,"Wait, why a stopwatch? I already know the report takes about four hours."],
   [1,"Everyone says that, and then the stopwatch shows two and a half — or six. From memory people are off by a third to a half. And it’s the first thing you’ll be asked."],
   [0,"Okay. I built the system. I show: it was 4 hours, now 20 minutes. Looks great."],
   [1,"And how long do you spend editing what the model wrote?"],
   [0,"Well… forty minutes. Plus checking the numbers."],
   [1,"There you go. Honestly, 240 minutes went to 70. Still more than three times faster, but that number survives the CFO’s question."],
   [0,"I don’t agree it needs that much detail. A manager wants one number."],
   [1,"One number on the slide, yes. But there has to be a table behind it, or the first “did you count the edits?” wipes out your credibility."],
   [0,"Okay. What if it got faster but worse?"],
   [1,"That’s why you need a quality metric. Share of reports with no manager edits, errors in figures, customer ratings. Time without quality is half the proof."],
   [0,"Now the defense itself. How many slides?"],
   [1,"Seven for ten minutes. The problem in money, the solution diagram, a live example, quality, data and security, the effect, limits and what you need from the listener."],
   [0,"Limits? Why show your own weak spots?"],
   [1,"Because they’ll be found anyway. A slide saying “accuracy on foreign invoices is 70%, so they stay manual” shows you know the boundaries. After that people believe the other numbers."],
   [0,"What if there’s no data? Lawyers, for instance, can’t take contracts anywhere."],
   [1,"A synthetic set with the same structure: same fields, typical wording, exceptions — but invented parties and amounts. And you say it plainly: tested on synthetic data, next step is a pilot in an approved environment."],
   [0,"Fine. What if the effect came out at 20%? Embarrassing to present."],
   [1,"20% on a process fifteen people do is three full-time roles. And if there’s no effect at all, “not worth automating” is a result too. What’s worse is pretty numbers without a baseline."],
   [0,"Most common mistake at a defense?"],
   [1,"A demo instead of real work. One lucky example live, and not a word about how the system behaved over three weeks of real traffic."],
   [0,"And the three questions you’ll definitely get."],
   [1,"What if the model is wrong, where does our data go, and what does it cost per month. For each — a concrete mechanism and a number, not “we’ll be careful”."],
   [0,"So, what do I do tomorrow?"],
   [1,"Pick the process, start a measurement sheet and time every unit for two weeks. Build the system after — without a “before”, nobody will ever see its effect."]
  ],
  read: [
   ["Building effective agents: start simple","https://www.anthropic.com/engineering/building-effective-agents","Anthropic Engineering"],
   ["Define success criteria and build evaluations","https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests","Anthropic Docs"],
   ["OWASP Top 10 for LLM Applications (for the security section)","https://owasp.org/www-project-top-10-for-large-language-model-applications/","OWASP"]
  ],
  before: [
   ["Оценка качества: evals","the project’s quality section is the test set, rubric and run result from that lesson"],
   ["От промпта к workflow и агентам","the project architecture relies on the patterns, permissions and checkpoints from that lesson"]
  ],
  after: [
   ["Экономика: подписки и API","when the system is rolled out to a team you’ll need to recalculate cost at API volume"],
   ["Безопасность и prompt injection","before moving to real data and external inputs, revisit the risks once more"]
  ],
  see: [
   ["prompt-engineering","Документация и защита проекта","another take on presenting an AI solution and handling questions"],
   ["ai-business","Выбор проекта и ROI","more on calculating the economic effect and payback"]
  ]
 },
 narr: ["Привет, это итоговый проект — здесь сходится всё, что мы прошли. Вы спроектируете AI-систему для *реальной* части своей работы. С промптами, данными, контролем качества, безопасностью и измеримым эффектом. // Такой документ не стыдно показать руководителю.","Два аналитика защищали AI-проекты перед финансовым директором. Первый показал 40 слайдов о промптах. И услышал: «Интересно, вернёмся к этому». Второй показал одну цифру. Отчёт: было 4 часа, стало 1 час 10 минут. Шесть недель подряд, ноль ошибок в итогах. Спойлер: дело было не в промптах. // Он получил бюджет на весь отдел. Чем же отличались их проекты, *кроме* слайдов?","После урока вы сможете три вещи. Выбрать процесс и замерить состояние «до», чтобы эффект можно было *доказать*. Собрать документ проекта: архитектура, промпты, тестовый набор с результатами прогона, безопасность. И защитить проект за 10 минут. // Задача, решение, качество, риски и честно измеренный эффект.","Всё начинается с выбора задачи. Возьмите процесс, который занимает у вас *хотя бы* 2 часа в неделю. Он должен повторяться и давать понятный результат. Опишите, как всё устроено сейчас. Какие шаги, сколько времени, где проблемы. // Это ваша отправная точка. Лучше маленький реальный процесс, чем большой абстрактный.","Дальше — проектирование. Решите, какие шаги берёт AI, а какие остаются за вами. Опишите промпты или системную инструкцию, базу знаний и формат вывода. Соберите цепочку шагов. И объясните, какие инструменты и модели выбрали — и *почему*. Где работает AI, где код, а где человек? Это станет схемой для защиты.","Вот путь проекта целиком. Сначала выбор процесса. Потом замер «до» — две недели. Дальше решение и тестовый набор. Система работает 2–4 недели. Затем замер «после» — тем же способом, что и «до». И финал — документ и защита. // Обратите внимание: замер «до» идёт *раньше* решения.","Раздел про качество и безопасность обязателен. Тестовый набор, рубрика оценки и результаты прогона. Какие данные используются и как они *защищены*. И где стоит контроль человека. Без этого раздела проект выглядит сырым. Вспомните урок про evals: здесь он пригодится целиком.","Теперь эффект. Время до и после, качество и стоимость. Это три цифры, которые ждёт руководитель. Без любой из них картина неполная. И добавьте план развития. Покажите, куда система растёт дальше. // Что вы автоматизируете *следующим*?","Смотрите, как считать честно. Раньше отчёт готовился 240 минут. Теперь генерация занимает 25 минут. Но добавились проверка и правки — ещё 45 минут. Итого 70 минут, а не 25. Честно? Да. И всё равно экономия больше чем втрое. // И качество: правки руководителя были в 3 отчётах из 4. Теперь — в *1 из 6*.","Защита — это не пересказ документа. Это ответ на главный вопрос слушателя: стоит ли это *тиражировать*? Рабочая схема — 10 минут и 7 слайдов. Процесс и цена проблемы, схема решения и один живой пример. Качество, данные и безопасность. Эффект до и после, ограничения и что нужно от слушателя. Ещё добавьте 1–2 ошибки, которые нашли и исправили. Подготовьте ответы на три вопроса. Что если модель ошибётся? Где наши данные? Сколько это стоит в месяц? // А слайд «что не сработало» *повышает* доверие. Например: на счетах иностранных поставщиков точность 70%, их оставили вручную. Для HR и юристов скажите, кто отвечает за итоговое решение.","Эффект — это разница с базовой линией. Поэтому «до» замеряйте заранее, а не по памяти. По памяти люди заметно ошибаются в оценке своего времени, в обе стороны. Замер: 2 недели или 5–10 повторений, время по таймеру, ошибки и правки. После запуска считайте *всё* время: генерацию, проверку, правки. Честная экономия обычно скромнее, чем «в 10 раз». И обязательно метрика качества, иначе ускорение идёт за её счёт. Затраты — это подписка или API плюс ваше время на поддержку. Деньги считаем просто: часы × стоимость часа минус затраты. // Экономия 2,5 часа в неделю при часе за 2 000 ₽? Это около 21 000 ₽ в месяц на человека. Трудноизмеримое — скорость реакции, меньше просрочек — покажите отдельно.","Послушайте, что сказал финансовый директор из дистрибуции. Его убедил не сам ассистент. А слайд «где он ошибается и что мы с этим делаем». После него он поверил *остальным* цифрам. // Честность про ограничения — это сильный аргумент. Руководитель видит, что вы знаете границы системы.","Пример из практики — аналитик маркетинга. Еженедельный отчёт занимал 4 часа, а комментарии были поверхностные. Он собрал цепочку из 4 промптов. Данные сводит код, а критик проверяет по 5 критериям. Тестовый набор — 8 прошлых отчётов, на них и проверяли каждую правку. Результат: *1 час* на отчёт. // И руководитель отметил, что выводы стали лучше. Не только быстрее, но и качественнее.","Теперь типичные ошибки. Выбирать абстрактную задачу вместо реальной. Не измерять состояние «до». Пропускать раздел безопасности, хотя именно о нём спросят первым делом. И описывать систему без теста на *реальных* данных. А вы уже знаете, какой процесс возьмёте?","Почему такой проект убеждает? Он соединяет три вещи: реальный процесс с ценой, рабочее решение и доказательство *качества*. Замер «до» превращает «кажется, быстрее» в проверяемую разницу. Тестовый набор отвечает на страх «а если ошибётся». Раздел о данных заранее снимает вопросы службы безопасности. Один процесс можно довести до цифры за 2–4 недели. // Большинство AI-инициатив умирает не от плохих промптов. А от того, что их не довели до цифры.","Итак, главное. Берите реальный процесс от 2 часов в неделю с понятным результатом. Решите, какие шаги берёт AI, а какие остаются за вами. Покажите тестовый набор, рубрику и результаты прогона. И посчитайте *честный* эффект: время, качество, стоимость.","Это итоговый урок — спасибо, что прошли путь с нами! Теперь закрепим: ответьте на вопросы и попробуйте тренажёр. А потом сдайте лабораторную и начните свой проект. Удачи на защите — у вас всё получится!"],
 narr_en: ["Hi, this is the capstone — where everything we’ve covered comes together. You’ll design an AI system for a *real* part of your work. With prompts, data, quality control, security and a measurable effect. // It’s a document you can proudly show your manager.","Two analysts presented AI projects to their CFO. The first showed 40 slides about prompts. And heard: “Interesting, let’s revisit this.” The second showed one number. The report went from 4 hours to 1 hour 10 minutes. Six weeks running, zero errors in totals. // He got a budget for the whole department. So what was different about their projects, *besides* the slides?","By the end, you’ll be able to do three things. Pick a process and measure the “before”, so you can *prove* the effect. Put together a project document: architecture, prompts, test set, security. And defend it in 10 minutes. // The task, the solution, quality, risks and an honestly measured effect.","It all starts with choosing the task. Take a process that eats *at least* 2 hours of your week. It should repeat and have a clear result. Describe how it works today. The steps, the time, the pain points. // That’s your starting point.","Next, design. Decide which steps AI takes and which stay with you. Describe the prompts or system instruction, the knowledge base and the output format. Put the chain of steps together. And explain which tools and models you chose — and *why*.","Here’s the whole project path. First, pick the process. Then measure the “before” — two weeks. Next, the solution and the test set. The system runs for 2–4 weeks. Then measure the “after”. And finally, the document and the defense. // Notice: the “before” comes *ahead* of the solution.","The quality and security section is a must. Test set, grading rubric and run results. What data is used and how it’s *protected*. And where a person stays in control. Without this section, the project looks unfinished.","Now, the effect. Time before and after, quality and cost. Those are the three numbers your manager wants. And add a roadmap. // What will you automate *next*?","Here’s how to count honestly. A report used to take 240 minutes. Now generation takes 25 minutes. But review and edits add another 45. That’s 70 minutes total, not 25. // And quality: manager edits used to hit 3 reports out of 4. Now it’s *1 in 6*.","A defense isn’t a retelling of your document. It answers one question: is this worth *rolling out*? A working outline: 10 minutes, 7 slides. The process and cost of the problem, the solution diagram and one live example. Quality, data and security. The before-and-after effect, the limits and what you need from the listener. Prepare for three questions. What if the model is wrong? Where does our data go? What does it cost per month? // And a “what didn’t work” slide actually *builds* trust.","The effect is the difference from a baseline. So measure the “before” up front, not from memory. From memory, people noticeably misjudge their own time. Measure for 2 weeks or 5–10 runs, with a stopwatch, counting errors and edits. After launch, count *all* the time: generation, review, fixes. Honest savings are usually more modest than “10x”. And you need a quality metric, or the speed-up comes at its expense. The money is simple: hours saved times hourly cost, minus costs. // 2.5 hours a week at $40 an hour is about $430 a month. Show hard-to-measure gains, like faster response, separately.","Listen to what a CFO at a distribution company said. It wasn’t the assistant itself that convinced him. It was the slide “where it fails and what we do about it”. After that, he believed the *rest* of the numbers. // Being honest about limits is a strong argument.","Here’s a real-world example — a marketing analyst. The weekly report took 4 hours, and the comments were shallow. He built a chain of 4 prompts. Code consolidates the data, and a critic checks 5 criteria. The test set is 8 past reports. The result: *1 hour* per report. // And the manager noticed better conclusions.","Now the common mistakes. Picking an abstract task instead of a real one. Not measuring the “before”. Skipping the security section. And describing the system without testing it on *real* data. Do you already know which process you’ll pick?","Why does a project like this convince people? It joins three things. A real process with a cost, a working solution and proof of *quality*. The “before” baseline turns “it feels faster” into a difference you can check. The test set answers the fear of “what if it’s wrong”. The data section heads off security objections early. One process can reach real numbers in 2–4 weeks. // Most AI initiatives don’t die from bad prompts. They die because nobody took them to a number.","So, the key points. Take a real process of 2+ hours a week with a clear result. Decide which steps AI takes and which stay with you. Show the test set, the rubric and the run results. And count an *honest* effect: time, quality, cost.","This is the capstone — thanks for making the journey with us! Now let’s lock it in: answer the questions and try the practice task. Then submit the lab and start your project. Good luck with your defense!"]
});
