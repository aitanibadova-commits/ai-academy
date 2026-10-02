/* Урок ai-foundations-2-3 · «Рассуждение и декомпозиция задач»
   Весь контент урока на двух языках в одном месте:
     ru / en          — основа: lead, разделы s, кейс cs, ошибки err, шаблон tpl, лабораторная lab, тест q, видео…
     x / x_en         — расширенный контент: углублённые разделы, микро-проверки, подкаст, медленный режим, визуалы слайдов
     narr / narr_en   — сценарии озвучки слайдов (*ударение*, // пауза, ~медленно~)
   Файл подгружается лениво (Content.ensure), когда урок открывают или когда нужен поиск/наставник по всем урокам. */
Content.lesson("Рассуждение и декомпозиция задач", {
 ru: {
  mins: 28,
  lead: "Сложные задачи модель решает лучше, если у неё есть место подумать. Современные модели умеют рассуждать сами (режимы расширенного мышления), но структура рассуждения, которую задаёте вы, по-прежнему сильно влияет на результат.",
  video: [
   ["EWvNQjAaOHw","How I use LLMs — раздел о thinking-моделях","Andrej Karpathy","2 ч 11 мин"]
  ],
  q: "chain of thought reasoning модели рассуждение",
  s: [
   ["Почему рассуждение помогает","Каждый токен — это «шаг вычисления». Если модель сразу выдаёт ответ на сложный вопрос, у неё нет места для промежуточных шагов. Когда она сначала расписывает анализ, итоговый ответ опирается на уже сгенерированные рассуждения и становится точнее — особенно в задачах с логикой, расчётами, сравнением вариантов."],
   ["Режимы расширенного мышления","Многие сервисы предлагают модели или режимы, которые рассуждают перед ответом автоматически. Их стоит включать для анализа, планирования, кода и математики. Для простых задач (переписать письмо) они медленнее и дороже без выигрыша в качестве."],
   ["Структурированная декомпозиция","Вместо «подумай шаг за шагом» задавайте шаги явно: «1) выпиши требования; 2) оцени каждый вариант по каждому требованию; 3) найди конфликты; 4) дай рекомендацию». Так вы управляете логикой анализа и легче проверяете её."],
   ["Отделяйте рассуждение от результата","Попросите писать анализ в блоке <анализ>, а итог — в блоке <ответ>. Для отчёта вы используете только ответ, а анализ помогает проверить, как модель пришла к выводу."]
  ],
  cs: {
   title: "Выбор CRM",
   before: "«Какую CRM выбрать для компании на 40 продавцов?» — модель выдала общий обзор пяти систем.",
   after: "Шаги: собрать требования из брифа → таблица соответствия трёх систем → стоимость владения за 3 года → риски внедрения → рекомендация с условиями, при которых выбор изменится.",
   result: "Решение принято за одну встречу; критерии и расчёт стали частью протокола."
  },
  err: ["Требовать мгновенный ответ на многошаговую задачу","Включать расширенное мышление для тривиальных задач","Писать «подумай» без структуры шагов, когда логика анализа важна","Смешивать рассуждение и итог в одном тексте для руководителя"],
  tpl: {
   title: "Декомпозиция аналитической задачи",
   text: "Выполни анализ по шагам. Пиши рассуждения в <анализ>, итог — в <ответ>.\n1. Выпиши требования и ограничения из контекста.\n2. Оцени каждый вариант по каждому требованию (таблица).\n3. Найди противоречия и недостающие данные.\n4. Дай рекомендацию и условия, при которых она изменится."
  },
  quiz: [
   ["Для какой задачи режим расширенного мышления даёт наибольший выигрыш?",["Исправить опечатки в письме","Выбрать поставщика по 6 критериям с расчётом стоимости владения","Перевести короткую фразу","Придумать заголовок"],1,"Многошаговый анализ с расчётами — основной сценарий для рассуждающих моделей."],
   ["Зачем задавать шаги рассуждения явно?",["Модель иначе не думает","Чтобы управлять логикой анализа и проверять промежуточные выводы","Это экономит токены","Так быстрее"],1,"Явная структура делает анализ прозрачным и воспроизводимым."],
   ["Зачем разделять <анализ> и <ответ>?",["Для красоты","Чтобы использовать чистый итог и при этом иметь возможность проверить ход рассуждения","Так требует модель","Чтобы ответ был длиннее"],1,"Это удобно и для проверки, и для автоматизации."]
  ],
  lab: {
   title: "Декомпозиция управленческого решения",
   brief: "Директор по операциям выбирает: открыть второй склад или перейти на фулфилмент-оператора. Составьте промпт, который проведёт модель через структурированный анализ.",
   input: "Данные: 8 000 заказов в месяц, рост 5% в месяц. Текущий склад загружен на 95%. Аренда второго склада — 600 000 ₽/мес + 3 сотрудника. Фулфилмент — 95 ₽ за заказ, подключение 2 месяца. Критично: доставка по Москве в течение 24 часов.",
   deliver: "Промпт с явными шагами анализа, расчётом на 12 месяцев, рисками, разделением анализа и ответа.",
   rubric: [["Явные шаги",30,"Последовательность шагов анализа",["1.","2.","шаг","этап"]],["Расчёт",25,"Стоимость вариантов на 12 месяцев с учётом роста",["12","рост","5%","расч"]],["Риски и ограничения",25,"Срок 24 часа, время подключения, загрузка",["24","риск","подключ","95%"]],["Структура вывода",20,"Разделение анализа и итога, условия пересмотра решения",["анализ","ответ","услови","рекоменд"]]],
   ref: "Ты — операционный консультант. Пиши анализ в <анализ>, итог — в <ответ>.\n1. Выпиши ограничения: загрузка 95%, рост 5%/мес, доставка ≤ 24 ч по Москве, подключение фулфилмента 2 мес.\n2. Посчитай объём заказов на 12 месяцев и стоимость каждого варианта помесячно (склад: 600 000 ₽ + ФОТ 3 сотрудников; фулфилмент: 95 ₽ × заказы).\n3. Найди точку, где варианты равны по стоимости.\n4. Оцени риски: что будет в 2 месяца подключения; SLA 24 ч у оператора.\n5. <ответ>: рекомендация, при каком объёме заказов решение меняется, что проверить до решения."
  }
 },
 en: {
  lead: "Models solve complex tasks better when they have room to think. Modern models can reason on their own (extended thinking modes), but the structure of reasoning you set still strongly shapes the result.",
  q: "chain of thought reasoning models explained",
  s: [
   ["Why reasoning helps","Every token is a “step of computation”. If the model jumps straight to an answer on a hard question, it has no room for intermediate steps. When it lays out the analysis first, the final answer rests on that reasoning and becomes more accurate — especially for logic, calculations and comparing options."],
   ["Extended thinking modes","Many services offer models or modes that reason before answering automatically. Turn them on for analysis, planning, code and math. For simple tasks (rewrite an email) they are slower and costlier with no quality gain."],
   ["Structured decomposition","Instead of “think step by step”, set the steps explicitly: “1) list the requirements; 2) score each option on each requirement; 3) find conflicts; 4) recommend.” You control the logic and can check it more easily."],
   ["Separate reasoning from the result","Ask for the analysis in an <analysis> block and the conclusion in an <answer> block. You use only the answer in the report, while the analysis lets you check how the model got there."]
  ],
  cs: {
   title: "Choosing a CRM",
   before: "“Which CRM should a 40-rep company choose?” — the model gave a generic overview of five systems.",
   after: "Steps: extract requirements from the brief → compliance table for three systems → 3-year cost of ownership → implementation risks → recommendation with conditions under which the choice changes.",
   result: "The decision was made in one meeting; the criteria and the calculation went into the minutes."
  },
  err: ["Demanding an instant answer to a multi-step task","Turning on extended thinking for trivial tasks","Writing “think” without a step structure when the logic matters","Mixing reasoning and conclusion in one text for a manager"],
  tpl: {
   title: "Decomposing an analytical task",
   text: "Do the analysis step by step. Put reasoning in <analysis>, the conclusion in <answer>.\n1. List the requirements and constraints from the context.\n2. Score each option against each requirement (table).\n3. Find contradictions and missing data.\n4. Recommend, and state the conditions under which the recommendation changes."
  },
  quiz: [
   ["For which task does extended thinking help the most?",["Fixing typos in an email","Choosing a vendor across 6 criteria with a cost-of-ownership calculation","Translating a short phrase","Coming up with a headline"],1,"Multi-step analysis with calculations is the core use case for reasoning models."],
   ["Why set the reasoning steps explicitly?",["Otherwise the model doesn’t think","To control the logic of the analysis and check intermediate conclusions","It saves tokens","It is faster"],1,"Explicit structure makes the analysis transparent and repeatable."],
   ["Why separate <analysis> and <answer>?",["For looks","To use a clean conclusion while still being able to check the reasoning","The model requires it","To make the answer longer"],1,"It helps both verification and automation."]
  ],
  lab: {
   title: "Decomposing a management decision",
   brief: "An operations director is choosing between opening a second warehouse and moving to a fulfillment provider. Write a prompt that walks the model through a structured analysis.",
   input: "Data: 8,000 orders a month, growing 5% a month. The current warehouse is 95% full. A second warehouse costs $7,500/month plus 3 staff. Fulfillment costs $1.20 per order, onboarding takes 2 months. Critical: same-city delivery within 24 hours.",
   deliver: "A prompt with explicit analysis steps, a 12-month calculation, risks, and separate analysis and answer.",
   rubric: [["Explicit steps",30,"A sequence of analysis steps",["1.","2.","step","stage"]],["Calculation",25,"Cost of options over 12 months including growth",["12","growth","5%","calculat"]],["Risks and constraints",25,"24-hour delivery, onboarding time, capacity",["24","risk","onboard","95%"]],["Output structure",20,"Separate analysis and conclusion, conditions to revisit",["analysis","answer","condition","recommend"]]],
   ref: "You are an operations consultant. Put analysis in <analysis>, conclusion in <answer>.\n1. List constraints: 95% capacity, 5%/month growth, ≤24h same-city delivery, 2-month fulfillment onboarding.\n2. Project orders for 12 months and the monthly cost of each option (warehouse: $7,500 + 3 salaries; fulfillment: $1.20 × orders).\n3. Find the break-even point.\n4. Assess risks: what happens during the 2 onboarding months; the provider’s 24h SLA.\n5. <answer>: recommendation, the order volume at which the decision flips, what to verify first."
  }
 },
 x: {
  mins: 36,
  hook: "Финансовый аналитик попросил модель сравнить два лизинговых предложения на 18 млн ₽ и получил уверенную рекомендацию. На совещании выяснилось: НДС учтён дважды, разница между вариантами не 1,4 млн, а 200 тысяч, и выбор другой. Модель не «глупая» — она посчитала всё в одной фразе и сразу написала вывод. Как построить запрос, чтобы такая ошибка была видна до совещания, а не после?",
  learn: ["Разбивать аналитическую задачу на явные шаги с проверяемыми промежуточными результатами","Встраивать самопроверку: допущения, пересчёт ключевых чисел, условия, при которых вывод меняется","Решать, когда хватит одного запроса с шагами, когда нужна цепочка, а когда расчёт надо вынести в таблицу или код"],
  sx: [
   ["Самопроверка и второй проход","Рассуждение снижает число ошибок, но не устраняет их: модель может аккуратно расписать шаги и ошибиться в одном числе, после чего все следующие шаги честно унаследуют ошибку. Поэтому в серьёзных задачах добавляйте шаг проверки: «перечисли допущения; пересчитай каждое итоговое число другим способом; если результаты расходятся — укажи». В финансах это пересчёт итога через сумму строк, в юридическом анализе — сверка каждого вывода с номером пункта договора, в аналитике — проверка, что доли в сумме дают 100%. Ещё сильнее работает второй проход отдельным запросом: модель получает только результат и задание «найди ошибки как придирчивый ревьюер», без собственного хода мыслей, который её убеждает. Для решений с высокой ценой полезна проверка согласованности: 3 независимых прогона и сравнение выводов — если они расходятся, задача недоопределена или данных не хватает. Такой контроль стоит в 2–3 раза больше токенов, но дешевле одной ошибки в договоре на 18 млн."],
   ["Один запрос с шагами или цепочка подзадач","Шаги внутри одного промпта подходят, когда задача укладывается в 3–6 шагов одного типа и контекст общий: сравнить три тарифа, разобрать одно письмо клиента. Разносить на отдельные запросы стоит, если шаги разнородные (извлечь данные из 40 страниц → посчитать → написать письмо), если между ними нужен контроль человека или код, или если инструкции разрослись до нескольких тысяч слов. Каждый отдельный шаг проще проверить и отладить: при ошибке видно, на каком этапе она возникла. Расчёты с десятками чисел выгоднее вообще вынести из текста: пусть модель составит формулы для таблицы или код, а считает таблица — там арифметика не ошибается. Правило для рассуждающих моделей: не диктуйте им, как думать, дайте цель, критерии и формат результата; жёсткую пошаговость оставьте для случаев, где важна именно проверяемая логика. И помните о бюджете: расширенное мышление на 10 000 запросах в месяц может увеличить счёт в 3–5 раз — включайте его там, где оно меняет результат."]
  ],
  micro: [
   ["HR просит модель выбрать одного из трёх кандидатов по 7 критериям. Что даст наибольший выигрыш?",["Попросить ответ одним предложением","Сначала оценка каждого кандидата по каждому критерию, потом вывод","Повысить температуру для креативности"],1,"Промежуточная оценка даёт модели место для вычислений, а вам — материал для проверки."],
   ["Нужно переписать 200 писем в более вежливом тоне. Включать расширенное мышление?",["Да, всегда лучше","Нет: задача простая, будет медленнее и дороже без выигрыша","Только для каждого десятого письма"],1,"Расширенное мышление окупается на анализе, расчётах и планировании, а не на рерайте."],
   ["Вы пишете «подумай шаг за шагом» при выборе подрядчика, и модель каждый раз сравнивает по разным параметрам. Что поменять?",["Задать шаги явно: требования → оценка по каждому → конфликты → рекомендация","Написать «думай тщательнее»","Убрать просьбу рассуждать"],0,"Явные шаги фиксируют логику и делают прогоны сравнимыми."],
   ["Руководитель читает только итог. Как устроить ответ?",["Убрать анализ совсем","Анализ — в <анализ>, вывод — в <ответ>, руководителю отдаётся только <ответ>","Писать анализ после вывода"],1,"Анализ сохраняется для проверки, итог остаётся чистым."],
   ["Модель аккуратно расписала шаги, но в шаге 2 ошиблась в сумме. Что надёжнее поймает такую ошибку?",["Попросить писать шаги подробнее","Отдельный проход-ревью: пересчитать итоги другим способом и сверить","Попросить модель отвечать увереннее"],1,"Ошибку наследуют все следующие шаги; поймать её помогает независимый пересчёт."],
   ["Задача: извлечь условия из 40 страниц договора, посчитать платежи на 5 лет и написать письмо клиенту. Как лучше?",["Один большой промпт со всем сразу","Цепочка: извлечение → расчёт в таблице → письмо, с проверкой между шагами","Попросить модель самой решить, как удобнее"],1,"Разнородные шаги лучше разносить: каждый проще проверить, а расчёт — доверить таблице."]
  ],
  why: ["Модель генерирует ответ токен за токеном, и на каждый токен у неё примерно одинаковый объём вычислений. Если ответ на задачу из пяти логических шагов должен появиться в первых словах, модели приходится уложить все пять шагов в один проход — и она угадывает. Когда промежуточные результаты записаны в текст, каждый следующий шаг опирается на них: рассуждение работает как черновик и внешняя память. Явная декомпозиция добавляет второе: не модель, а вы решаете, какие критерии учитываются и в каком порядке, поэтому результаты сравнимы между прогонами и проверяемы по частям.","Рассуждение не создаёт данных: если в брифе нет стоимости внедрения, самая длинная цепочка её не узнает — зато честный шаг «найди недостающие данные» это покажет. Текст рассуждения не всегда точно отражает, как модель пришла к ответу: правдоподобная цепочка может сопровождать неверный вывод, поэтому проверяйте числа и ссылки, а не гладкость изложения. Для простых задач (перевод, рерайт, извлечение одного поля) рассуждение добавляет задержку и стоимость без выигрыша. А рассуждающим моделям слишком жёсткий сценарий «как думать» иногда мешает сильнее, чем помогает, — ясная цель и критерии работают лучше."],
  edge: [
   ["А что если рассуждение выглядит верным, а итог ему противоречит?","Частый сбой: в анализе «вариант Б дешевле», а в ответе рекомендован А. Добавьте последний шаг: «проверь, что вывод следует из анализа, и процитируй строку расчёта, на которую он опирается». В автоматизации такие расхождения ловятся простым правилом: числа из <ответ> должны встречаться в <анализ>."],
   ["А что если модель уже в режиме расширенного мышления — мне всё равно писать шаги?","Давайте цель, критерии оценки и формат результата, но не диктуйте микрошаги «сначала подумай про X». Если вам важно проверять логику, попросите показать в ответе таблицу оценки по критериям. Сравните оба варианта на 10 задачах — разница бывает в обе стороны."],
   ["А что если шагов не 5, а 30 — например, аудит договора по чек-листу?","Не впихивайте 30 шагов в один запрос: к концу списка качество падает. Разбейте на группы по 5–7 пунктов (финансовые условия, ответственность, расторжение), прогоните отдельно и соберите итог. Заодно увидите, какая группа даёт больше всего замечаний."],
   ["А что если данных для анализа явно не хватает?","Сделайте это отдельным шагом: «перечисли, каких данных не хватает и как это влияет на вывод». Попросите вывод в форме условия: «если стоимость внедрения ниже 2 млн ₽ — вариант А, иначе Б». Это честнее уверенного ответа на неполных данных и сразу даёт список вопросов заказчику."]
  ],
  err2: ["Доверять гладкому тексту рассуждения и не пересчитывать ключевые числа","Заставлять модель считать десятки чисел в тексте вместо того, чтобы вынести расчёт в таблицу или код","Сливать разнородные этапы (извлечение, расчёт, письмо) в один огромный промпт, где ошибку невозможно локализовать"],
  tpl2: [
   {title:"Анализ с самопроверкой",text:"Задача: {{вопрос для решения}}\n<данные>{{данные}}</данные>\n\nВ <анализ>:\n1. Перечисли допущения и недостающие данные.\n2. Посчитай {{ключевые показатели}} для каждого варианта, показывая формулы.\n3. Пересчитай итоговые числа другим способом; расхождения отметь.\n4. Проверь, что вывод следует из расчёта, и укажи строку, на которую он опирается.\n\nВ <ответ>: рекомендация в 3–5 предложениях, ключевые числа и условие, при котором вывод меняется."},
   {title:"Ревью чужого анализа",text:"Ты — придирчивый ревьюер в области {{отрасль}}. Ниже анализ другого сотрудника.\n<анализ>{{текст анализа}}</анализ>\n<исходные_данные>{{данные}}</исходные_данные>\n\nНайди:\n1. Арифметические ошибки (пересчитай каждое число).\n2. Выводы, не подкреплённые данными.\n3. Пропущенные риски и альтернативы.\nФормат: таблица «проблема | где | почему важно | как исправить».\nЕсли ошибок нет — так и скажи, не выдумывай."}
  ],
  quiz2: [
   ["Юрист просит модель одним запросом проверить договор поставки по чек-листу из 42 рисков. Первые 15 пунктов разобраны тщательно, последние — одной строкой. Как исправить?",["Написать «будь одинаково внимателен ко всем пунктам»","Попросить ответ подлиннее","Разбить чек-лист на группы по 5–7 пунктов, прогнать отдельно и собрать итог","Перейти на модель подешевле"],2,"Длинный список в одном запросе деградирует к концу; группы проще контролировать."],
   ["В <анализ> получилось, что вариант Б дешевле на 1,1 млн ₽, а <ответ> без объяснений рекомендует А. Лучшее действие?",["Добавить финальный шаг: проверить, что вывод следует из анализа, со ссылкой на строку расчёта","Убрать блок анализа, чтобы не путал","Поверить ответу — модели виднее","Повысить температуру"],0,"Явная сверка вывода с анализом ловит рассогласование."],
   ["Маркетолог сравнивает 5 каналов по CAC и LTV за 12 месяцев — 60 чисел. Модель каждый раз даёт немного разные итоги. Что надёжнее?",["Включить максимальный бюджет мышления","Прогнать 5 раз и взять среднее","Попросить выделять цифры жирным","Попросить модель построить формулы для таблицы, посчитать там, а модели оставить интерпретацию"],3,"Арифметику с десятками чисел надёжнее отдавать таблице или коду."]
  ],
  quizWhy: [
   {why:["Исправление опечаток не требует многошагового анализа.","","Короткая фраза переводится за один проход.","Заголовок — творческая, а не аналитическая задача."],sec:1},
   {why:["Модель рассуждает и без инструкций; вопрос в управлении логикой.","","Явные шаги обычно добавляют токены, а не экономят.","Скорость не цель — шаги делают ответ длиннее."],sec:2},
   {why:["Дело не во внешнем виде, а в проверяемости.","","Модель не требует разделения — это ваш инструмент.","Цель — чистый итог, а не длинный ответ."],sec:3},
   {why:["Призыв к внимательности не отменяет деградацию длинного списка.","Длина ответа не решает проблему последних пунктов.","","Более слабая модель деградирует ещё сильнее."],sec:5},
   {why:["","Без анализа вы потеряете возможность увидеть противоречие.","Расхождение анализа и вывода — признак ошибки, а не мудрости модели.","Температура увеличит разброс, а не согласованность."],sec:4},
   {why:["Больше мышления снижает, но не исключает ошибки в 60 числах.","Среднее пяти неверных итогов остаётся неверным.","Оформление не влияет на точность расчёта.",""],sec:5}
  ],
  slow: {
   analogy: "Представьте, что вас просят в уме перемножить 47 на 36 и сразу назвать ответ. Скорее всего, ошибётесь. А если дать листок, вы распишете по шагам и получите верный результат. Модели тоже нужен «листок» — место, где записать промежуточные шаги. А если ещё и сказать, в каком порядке считать, проверить её работу станет гораздо проще.",
   steps: ["Поймите, сложная ли задача: есть ли в ней расчёты, сравнение, несколько критериев","Разбейте её на 3–6 понятных шагов и впишите их в промпт","Попросите писать рассуждение отдельно от итога","Проверьте ключевые числа сами или отдельным запросом-ревью"],
   faq: [["Надо ли всегда писать «подумай шаг за шагом»?","Нет. Для простых задач это лишнее. Для сложных лучше написать сами шаги."],["Что такое режим расширенного мышления?","Настройка, при которой модель сама рассуждает перед ответом. Полезна для анализа и расчётов, для рерайта не нужна."],["Если модель всё подробно расписала, ответ верный?","Не обязательно. Аккуратный текст может содержать ошибку в числе — числа надо проверять."]]
  },
  viz: [
   {kind:"split",title:"Вопрос vs декомпозиция",bad:"Какой лизинг выбрать — А или Б?\nОтветь коротко.",good:"<анализ>\n1. Условия А и Б: ставка, аванс, срок, НДС\n2. Полная стоимость за срок по каждому\n3. Пересчёт итога через сумму платежей\n4. Риски досрочного выкупа\n</анализ>\n<ответ> вывод + при каком авансе он меняется </ответ>",note:"Шаги делают ошибку видимой до совещания."},
   {kind:"table",title:"Какой подход под какую задачу",head:["Задача","Подход","Почему"],rows:[["Рерайт, перевод, одно поле","Прямой ответ","Рассуждение не даёт выигрыша"],["Сравнение 3–5 вариантов по критериям","Шаги в одном промпте + <анализ>/<ответ>","Логика проверяема, контекст общий"],["Извлечение → расчёт → письмо","Цепочка запросов","Разнородные шаги, контроль между ними"],["60+ чисел, прогнозы, модели","Формулы в таблице или код","Арифметика без ошибок"]]},
   {kind:"flow",title:"Анализ с самопроверкой",steps:["Допущения и недостающие данные","Расчёт по вариантам с формулами","Пересчёт другим способом","Сверка вывода с анализом","Ответ + условие пересмотра"]}
  ],
  pod: [
   [0,"Артём, история с лизингом: модель ошиблась на 1,2 миллиона. Может, ей просто не надо доверять расчёты?"],
   [1,"Вслепую — не надо. Но там ошибка была не столько в модели, сколько в запросе: «какой вариант выгоднее, ответь коротко»."],
   [0,"А что не так с «коротко»? Руководители любят коротко."],
   [1,"Руководители — да. Модели — нет. Если ответ должен появиться в первой фразе, ей негде посчитать. Она угадывает."],
   [0,"Звучит как метафора. Модель же не пишет на листочке."],
   [1,"Почти буквально пишет. Каждый токен — шаг вычисления. Записанные промежуточные числа — её черновик, на который опирается следующий шаг."],
   [0,"Ладно. Тогда «подумай шаг за шагом» — и готово?"],
   [1,"Не совсем. Без структуры она каждый раз думает по-своему. В одном прогоне сравнит по цене, в другом — по срокам."],
   [0,"И что делать?"],
   [1,"Задать шаги самому. Требования, оценка каждого варианта по каждому, конфликты, рекомендация. Тогда прогоны сравнимы."],
   [0,"Подожди, но современные модели рассуждают сами. Зачем им мои шаги?"],
   [1,"Верно, есть нюанс. Рассуждающим моделям лучше давать цель и критерии, а не диктовать «сначала подумай про X». Шаги нужны, когда вам важно проверять логику."],
   [0,"Хорошо. Но рассуждение ведь тоже может врать?"],
   [1,"Может. Гладкая цепочка с ошибкой в одном числе — самое коварное. Все следующие шаги её честно наследуют."],
   [0,"Вот. И как тогда быть?"],
   [1,"Шаг самопроверки: пересчитай итог другим способом. А для дорогих решений — отдельный запрос-ревью, где модель видит только результат и ищет ошибки."],
   [0,"Это же в два раза дороже."],
   [1,"В два-три раза по токенам. Сравни с ошибкой в договоре на 18 миллионов. Для рерайта писем я такое, конечно, не делаю."],
   [0,"Угу. Другой сценарий: юристы гоняют чек-лист на 42 риска одним запросом."],
   [1,"И последние пункты разобраны одной строкой. Видел. Разбиваем на группы по 5–7 и собираем итог."],
   [0,"А если там 60 чисел — модель всё равно наврёт?"],
   [1,"Не спорю. Поэтому расчёт — в таблицу или код. Модель пишет формулы и интерпретирует, считает таблица."],
   [0,"Самая частая ошибка, по-твоему?"],
   [1,"Итог противоречит анализу. В анализе «Б дешевле», в ответе «берите А». Лечится финальным шагом: покажи, из какой строки расчёта следует вывод."],
   [0,"И разделением анализа и ответа, чтобы это было видно."],
   [1,"Да. Руководитель читает ответ, а вы при сомнении открываете анализ."],
   [0,"Что делать завтра?"],
   [1,"Возьмите одну аналитическую задачу из своей недели. Разбейте на 4–5 шагов, добавьте шаг пересчёта и условие, при котором вывод меняется."],
   [0,"И сравнить с тем, что было без шагов."],
   [1,"На трёх-пяти задачах. Разница обычно видна сразу."]
  ],
  read: [
   ["Chain of thought: пошаговое рассуждение","https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/chain-of-thought","Anthropic, документация"],
   ["Цепочки промптов","https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/chain-prompts","Anthropic, документация"],
   ["Введение в большие языковые модели","https://www.youtube.com/watch?v=zjkBMFhNj_g","Андрей Карпатый, YouTube"]
  ],
  before: [
   ["Где модели ошибаются","Объясняет, почему модели ошибаются в расчётах и почему рассуждение нужно проверять."],
   ["Few-shot и эталоны качества","Пример с ходом решения — мост между эталонами и явным рассуждением."]
  ],
  after: [
   ["Цепочки промптов и итерации","Развивает декомпозицию до цепочки отдельных запросов с контролем между шагами."],
   ["Таблицы и расчёты","Покажет, как выносить арифметику из текста модели в таблицы."]
  ],
  see: [
   ["prompt-engineering","Пошаговое рассуждение","Больше техник и упражнений на пошаговое рассуждение."],
   ["ai-business","Оценка ROI автоматизации","Реальный пример многошагового анализа с расчётом эффекта."]
  ]
 },
 x_en: {
  mins: 36,
  hook: "A financial analyst asked a model to compare two $2.4M equipment leases and got a confident recommendation. In the meeting it turned out sales tax had been counted twice: the gap between the options was not $180,000 but $25,000, and the choice flipped. The model isn’t “dumb” — it computed everything in one sentence and wrote the conclusion straight away. How do you structure the request so such an error is visible before the meeting, not after?",
  learn: ["Break an analytical task into explicit steps with verifiable intermediate results","Build in self-checks: assumptions, recalculation of key numbers, conditions under which the conclusion changes","Decide when one request with steps is enough, when you need a chain, and when the math belongs in a spreadsheet or code"],
  sx: [
   ["Self-checks and a second pass","Reasoning reduces errors but doesn’t eliminate them: the model can lay out neat steps, get one number wrong, and every following step faithfully inherits the error. So in serious tasks add a verification step: “list your assumptions; recompute every final number a different way; flag any mismatch”. In finance that means recomputing the total from line items; in legal analysis, matching every conclusion to a clause number; in analytics, checking that shares add up to 100%. A second pass as a separate request works even better: the model sees only the result and the instruction “find errors like a picky reviewer”, without its own chain of thought persuading it. For high-stakes decisions, a consistency check helps: 3 independent runs and a comparison of conclusions — if they diverge, the task is underspecified or data is missing. Such control costs 2–3× the tokens, but less than one error in a $2.4M contract."],
   ["One request with steps or a chain of subtasks","Steps inside one prompt work when the task fits in 3–6 steps of the same kind with shared context: compare three pricing plans, analyze one customer email. Split into separate requests when steps differ in kind (extract data from 40 pages → calculate → write an email), when a human or code check is needed between them, or when the instructions have grown to thousands of words. Each separate step is easier to verify and debug: when something breaks, you see which stage it broke at. Calculations with dozens of numbers are better moved out of text entirely: have the model write spreadsheet formulas or code and let the spreadsheet compute — its arithmetic doesn’t slip. The rule for reasoning models: don’t dictate how to think, give the goal, criteria and output format; keep rigid step-by-step scripts for cases where verifiable logic is what you need. And watch the budget: extended thinking on 10,000 requests a month can raise the bill 3–5× — turn it on where it changes the result."]
  ],
  micro: [
   ["HR asks the model to pick one of three candidates across 7 criteria. What gives the biggest gain?",["Ask for a one-sentence answer","First score each candidate on each criterion, then conclude","Raise the temperature for creativity"],1,"Intermediate scoring gives the model room to compute and gives you material to check."],
   ["You need to rewrite 200 emails in a more polite tone. Turn on extended thinking?",["Yes, it’s always better","No: the task is simple, it’ll be slower and pricier with no gain","Only for every tenth email"],1,"Extended thinking pays off in analysis, calculation and planning, not rewriting."],
   ["You write “think step by step” when choosing a contractor, and each run compares different parameters. What do you change?",["Set the steps explicitly: requirements → score each → conflicts → recommendation","Write “think harder”","Remove the request to reason"],0,"Explicit steps lock the logic and make runs comparable."],
   ["The executive reads only the conclusion. How do you structure the response?",["Remove the analysis entirely","Analysis in <analysis>, conclusion in <answer>, the executive gets only <answer>","Put the analysis after the conclusion"],1,"The analysis stays available for checking; the conclusion stays clean."],
   ["The model laid out neat steps but got a sum wrong in step 2. What catches this more reliably?",["Ask for more detailed steps","A separate review pass: recompute totals a different way and compare","Ask the model to sound more confident"],1,"All later steps inherit the error; an independent recalculation catches it."],
   ["Task: extract terms from a 40-page contract, calculate 5 years of payments and write a client email. Best approach?",["One big prompt doing it all","A chain: extraction → calculation in a spreadsheet → email, with checks between steps","Let the model decide how it prefers"],1,"Heterogeneous steps are better separated: each is easier to verify, and the math goes to a spreadsheet."]
  ],
  why: ["The model generates its answer token by token, with roughly the same amount of computation per token. If the answer to a five-step problem must appear in the first words, the model has to squeeze all five steps into a single pass — so it guesses. When intermediate results are written into the text, each next step can build on them: reasoning acts as scratch paper and external memory. Explicit decomposition adds a second benefit: you, not the model, decide which criteria count and in what order, so results are comparable across runs and verifiable piece by piece.","Reasoning doesn’t create data: if the brief lacks implementation cost, the longest chain won’t discover it — but an honest “find missing data” step will expose it. The reasoning text doesn’t always faithfully reflect how the model reached its answer: a plausible chain can accompany a wrong conclusion, so check the numbers and references, not the smoothness of the prose. For simple tasks (translation, rewriting, extracting one field) reasoning adds latency and cost with no gain. And for reasoning models an overly rigid “how to think” script sometimes hurts more than it helps — a clear goal and criteria work better."],
  edge: [
   ["What if the reasoning looks right but the conclusion contradicts it?","A common failure: the analysis says “option B is cheaper”, the answer recommends A. Add a final step: “check that the conclusion follows from the analysis and quote the calculation line it rests on”. In automation, a simple rule catches such mismatches: numbers in <answer> must appear in <analysis>."],
   ["What if the model already runs in extended thinking mode — do I still write steps?","Give the goal, scoring criteria and output format, but don’t dictate micro-steps like “first think about X”. If you need to verify the logic, ask for a criteria scoring table in the answer. Compare both approaches on 10 tasks — the difference goes both ways."],
   ["What if there are 30 steps, not 5 — say, a contract audit against a checklist?","Don’t cram 30 steps into one request: quality drops toward the end of the list. Split into groups of 5–7 items (financial terms, liability, termination), run them separately and assemble the result. You’ll also see which group generates the most findings."],
   ["What if the data is clearly insufficient?","Make it a separate step: “list what data is missing and how its absence affects the conclusion”. Ask for a conditional conclusion: “if implementation costs under $25,000, option A; otherwise B”. That’s more honest than a confident answer on incomplete data and immediately gives you a list of questions for the client."]
  ],
  err2: ["Trusting smooth reasoning text and not recomputing key numbers","Making the model crunch dozens of numbers in text instead of moving the math into a spreadsheet or code","Merging heterogeneous stages (extraction, calculation, email) into one giant prompt where errors can’t be localized"],
  tpl2: [
   {title:"Analysis with self-check",text:"Task: {{decision question}}\n<data>{{data}}</data>\n\nIn <analysis>:\n1. List assumptions and missing data.\n2. Calculate {{key metrics}} for each option, showing formulas.\n3. Recompute the final numbers a different way; flag any mismatch.\n4. Check that the conclusion follows from the calculation and cite the line it rests on.\n\nIn <answer>: a 3–5 sentence recommendation, the key numbers and the condition under which the conclusion changes."},
   {title:"Reviewing someone else’s analysis",text:"You are a picky reviewer in {{industry}}. Below is an analysis by a colleague.\n<analysis>{{analysis text}}</analysis>\n<source_data>{{data}}</source_data>\n\nFind:\n1. Arithmetic errors (recompute every number).\n2. Conclusions not supported by the data.\n3. Missed risks and alternatives.\nFormat: table “issue | where | why it matters | how to fix”.\nIf there are no errors, say so — don’t invent any."}
  ],
  quiz2: [
   ["A lawyer asks the model to review a supply contract against a 42-risk checklist in one request. The first 15 items are thorough, the last ones get one line each. How do you fix it?",["Write “pay equal attention to all items”","Ask for a longer answer","Split the checklist into groups of 5–7, run them separately and combine","Switch to a cheaper model"],2,"A long list in one request degrades toward the end; groups are easier to control."],
   ["<analysis> shows option B is $140,000 cheaper, yet <answer> recommends A with no explanation. Best action?",["Add a final step: verify the conclusion follows from the analysis, citing the calculation line","Remove the analysis block so it doesn’t confuse","Trust the answer — the model knows better","Raise the temperature"],0,"An explicit check of conclusion against analysis catches the mismatch."],
   ["A marketer compares 5 channels by CAC and LTV over 12 months — 60 numbers. Each run gives slightly different totals. What’s more reliable?",["Turn on the maximum thinking budget","Run it 5 times and average","Ask for numbers in bold","Have the model build spreadsheet formulas, compute there, and leave interpretation to the model"],3,"Arithmetic with dozens of numbers is more reliably done by a spreadsheet or code."]
  ],
  quizWhy: [
   {why:["Fixing typos needs no multi-step analysis.","","A short phrase translates in a single pass.","A headline is a creative task, not an analytical one."],sec:1},
   {why:["The model reasons without instructions too; the point is controlling the logic.","","Explicit steps usually add tokens rather than save them.","Speed isn’t the goal — steps make the answer longer."],sec:2},
   {why:["It’s not about looks but about verifiability.","","The model doesn’t require separation — it’s your tool.","The goal is a clean conclusion, not a longer answer."],sec:3},
   {why:["A call for attention doesn’t stop a long list from degrading.","Answer length doesn’t fix the last items.","","A weaker model degrades even more."],sec:5},
   {why:["","Without the analysis you lose the ability to spot the contradiction.","A mismatch between analysis and conclusion signals an error, not wisdom.","Temperature increases variance, not consistency."],sec:4},
   {why:["More thinking reduces but doesn’t eliminate errors across 60 numbers.","The average of five wrong totals is still wrong.","Formatting has no effect on calculation accuracy.",""],sec:5}
  ],
  slow: {
   analogy: "Imagine being asked to multiply 47 by 36 in your head and answer instantly. You’ll probably get it wrong. Hand you a sheet of paper and you’ll work it out step by step and get it right. A model needs that “sheet of paper” too — a place to write intermediate steps. And if you also tell it the order to work in, checking its work becomes much easier.",
   steps: ["Decide whether the task is complex: does it involve calculations, comparisons, several criteria","Break it into 3–6 clear steps and write them into the prompt","Ask for the reasoning separately from the conclusion","Check key numbers yourself or with a separate review request"],
   faq: [["Should I always write “think step by step”?","No. For simple tasks it’s unnecessary. For complex ones, write the actual steps."],["What is extended thinking mode?","A setting where the model reasons on its own before answering. Useful for analysis and math, unnecessary for rewriting."],["If the model spelled everything out in detail, is the answer correct?","Not necessarily. Neat text can hide a wrong number — check the numbers."]]
  },
  viz: [
   {kind:"split",title:"A question vs decomposition",bad:"Which lease should we choose — A or B?\nKeep it short.",good:"<analysis>\n1. Terms of A and B: rate, down payment, term, tax\n2. Total cost over the term for each\n3. Recompute the total from the payment schedule\n4. Early buyout risks\n</analysis>\n<answer> conclusion + the down payment at which it flips </answer>",note:"Steps make the error visible before the meeting."},
   {kind:"table",title:"Which approach for which task",head:["Task","Approach","Why"],rows:[["Rewrite, translation, one field","Direct answer","Reasoning adds nothing"],["Comparing 3–5 options on criteria","Steps in one prompt + <analysis>/<answer>","Verifiable logic, shared context"],["Extraction → calculation → email","Prompt chain","Heterogeneous steps, checks between them"],["60+ numbers, forecasts, models","Spreadsheet formulas or code","Error-free arithmetic"]]},
   {kind:"flow",title:"Analysis with self-check",steps:["Assumptions and missing data","Calculation per option with formulas","Recompute a different way","Check conclusion against analysis","Answer + condition for revisiting"]}
  ],
  pod: [
   [0,"Sam, that lease story: the model was off by over $150,000. Maybe we just shouldn’t trust it with numbers?"],
   [1,"Not blindly. But the error was less in the model than in the request: “which option is cheaper, keep it short”."],
   [0,"What’s wrong with “short”? Executives love short."],
   [1,"Executives do. Models don’t. If the answer must appear in the first sentence, there’s nowhere to compute. It guesses."],
   [0,"Sounds like a metaphor. The model doesn’t write on scratch paper."],
   [1,"Almost literally it does. Every token is a step of computation. Written-down intermediate numbers are its scratch pad for the next step."],
   [0,"Fine. So “think step by step” and done?"],
   [1,"Not quite. Without structure it thinks differently every time. One run compares on price, another on timelines."],
   [0,"So what do you do?"],
   [1,"Set the steps yourself. Requirements, score each option on each, conflicts, recommendation. Then runs are comparable."],
   [0,"Wait, modern models reason on their own. Why do they need my steps?"],
   [1,"True, there’s a nuance. Reasoning models do better with a goal and criteria than with “first think about X”. Steps matter when you need to verify the logic."],
   [0,"OK. But reasoning can lie too, right?"],
   [1,"It can. A smooth chain with one wrong number is the nastiest case. Every later step faithfully inherits it."],
   [0,"Exactly. So then what?"],
   [1,"A self-check step: recompute the total another way. For expensive decisions, a separate review request where the model sees only the result and hunts for errors."],
   [0,"That doubles the cost."],
   [1,"Two to three times the tokens. Compare that with an error in a $2.4 million contract. For rewriting emails I obviously don’t bother."],
   [0,"Right. Another scenario: lawyers run a 42-risk checklist in one request."],
   [1,"And the last items get one line each. Seen it. Split into groups of 5–7 and combine."],
   [0,"And if there are 60 numbers — the model will still get them wrong?"],
   [1,"No argument. That’s why the math goes to a spreadsheet or code. The model writes formulas and interprets; the spreadsheet computes."],
   [0,"The most common mistake, in your view?"],
   [1,"The conclusion contradicts the analysis. Analysis says “B is cheaper”, answer says “go with A”. Fix: a final step — show which calculation line the conclusion follows from."],
   [0,"And separating analysis from answer so it’s visible."],
   [1,"Yes. The executive reads the answer; you open the analysis when in doubt."],
   [0,"What to do tomorrow?"],
   [1,"Take one analytical task from your week. Break it into 4–5 steps, add a recalculation step and the condition under which the conclusion changes."],
   [0,"And compare with what you got without steps."],
   [1,"On three to five tasks. The difference usually shows right away."]
  ],
  read: [
   ["Chain of thought prompting","https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/chain-of-thought","Anthropic docs"],
   ["Chain complex prompts","https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/chain-prompts","Anthropic docs"],
   ["Intro to Large Language Models","https://www.youtube.com/watch?v=zjkBMFhNj_g","Andrej Karpathy, YouTube"]
  ],
  before: [
   ["Где модели ошибаются","Explains why models slip on calculations and why reasoning must be checked."],
   ["Few-shot и эталоны качества","An example that shows its working bridges benchmarks and explicit reasoning."]
  ],
  after: [
   ["Цепочки промптов и итерации","Extends decomposition into a chain of separate requests with checks between steps."],
   ["Таблицы и расчёты","Shows how to move arithmetic out of model text and into spreadsheets."]
  ],
  see: [
   ["prompt-engineering","Пошаговое рассуждение","More techniques and exercises on step-by-step reasoning."],
   ["ai-business","Оценка ROI автоматизации","A real example of multi-step analysis with an impact calculation."]
  ]
 },
 narr: ["Привет! Сегодня тема — рассуждение и декомпозиция задач. Сложные задачи модель решает лучше, когда у неё есть *место подумать*. И структура рассуждения, которую задаёте вы, сильно влияет на результат. Давайте разберёмся, как её строить.","Представьте финансового аналитика. Он просит модель сравнить 2 лизинговых предложения на 18 млн ₽. И получает уверенную рекомендацию. А на совещании выясняется: НДС учтён *дважды*. Разница между вариантами не 1,4 млн, а 200 тысяч. // И выбор совсем другой. Модель не глупая — она просто посчитала всё в одной фразе.","Вот что вы сможете после урока. Разбивать аналитическую задачу на шаги с *проверяемыми* промежуточными результатами. Встраивать самопроверку: допущения, пересчёт ключевых чисел, условия смены вывода. И выбирать подходящий вариант. // Один запрос с шагами, цепочку запросов или расчёт в таблице и коде. Всё это пригодится в любой аналитической работе.","Начнём с механики. ~Каждый токен — это шаг вычисления~. Если модель сразу выдаёт ответ, у неё нет места для промежуточных шагов. Как думаете, что из этого следует? Если она сначала распишет анализ, итог опирается на эти рассуждения. // И становится *точнее*. Особенно в логике, расчётах и сравнении вариантов.","Многие сервисы умеют рассуждать сами — это режимы расширенного мышления. Включайте их для анализа, планирования, кода и математики. А для простых задач — *не надо*. Переписать письмо с ними выйдет медленнее и дороже. // И качество при этом не вырастет. Так что включайте их там, где они меняют результат.","Смотрите на сравнение. Слева — «Какой лизинг выбрать, А или Б? Ответь коротко». Справа — тот же вопрос, разбитый на шаги. Сначала условия: ставка, аванс, срок, НДС. Потом полная стоимость, пересчёт через сумму платежей и риски досрочного выкупа. А в ответе — вывод и аванс, при котором он *меняется*. // Шаги делают ошибку видимой до совещания.","«Подумай шаг за шагом» — это хорошо, но мало. Гораздо лучше задавать шаги *явно*, по номерам. Первый: выпиши требования. Второй: оцени каждый вариант по каждому требованию. Третий: найди конфликты. Четвёртый: дай рекомендацию. // Так вы управляете логикой анализа и легко её проверяете.","Ещё один простой приём. Пусть модель пишет анализ в блоке «анализ», а итог — в блоке «ответ». В отчёт идёт только *ответ*, а анализ остаётся у вас. Руководителю не нужен весь ход мыслей. А вам он нужен, чтобы найти ошибку. // По анализу видно, как модель пришла к выводу. Такой формат удобен и для отчёта, и для проверки.","Эта таблица — шпаргалка по выбору подхода. Рерайт, перевод, одно поле — прямой ответ, рассуждение ничего не даёт. Сравнение 3–5 вариантов — шаги в одном промпте плюс анализ и ответ. Извлечение, расчёт, письмо — *цепочка* запросов с контролем между шагами. А если чисел 60 и больше — формулы в таблице или код. Выбирайте подход по задаче, а не по привычке. // Там арифметика не ошибается.","Важно: рассуждение снижает число ошибок, но не *устраняет* их. Поэтому добавляйте проверку: перечисли допущения, пересчитай итоги другим способом, укажи расхождения. В финансах это пересчёт через сумму строк, в аналитике — доли, дающие 100%. Ещё сильнее — второй проход отдельным запросом: «найди ошибки как придирчивый ревьюер». Для дорогих решений — 3 независимых прогона: расходятся выводы, значит, данных не хватает. Такой контроль стоит в 2–3 раза больше токенов. // Но это дешевле одной ошибки в договоре на 18 млн.","Теперь выбор: один запрос с шагами или цепочка. Один запрос подходит для 3–6 однотипных шагов с общим контекстом — например, сравнить 3 тарифа. Цепочка — когда шаги разные: извлечь данные из 40 страниц, посчитать, написать письмо. Каждый шаг отдельно проще проверить: сразу видно, где *сломалось*. Рассуждающим моделям не диктуйте, как думать: дайте цель, критерии и формат. // И следите за бюджетом. Расширенное мышление на 10 000 запросах в месяц может увеличить счёт в 3–5 раз.","На схеме — анализ с самопроверкой. Здесь проверка встроена прямо в процесс. Сначала допущения и недостающие данные. Потом расчёт по вариантам, с формулами. Дальше пересчёт *другим способом* и сверка вывода с анализом. // И в конце ответ плюс условие, при котором его стоит пересмотреть. С такой схемой двойной НДС всплыл бы до совещания.","Разберём кейс про выбор CRM для отдела продаж. Компания на 40 продавцов спросила модель, какую CRM выбрать. Модель выдала общий обзор 5 систем. Тогда задали шаги: требования из брифа, таблица соответствия 3 систем. Потом стоимость владения за 3 года, риски и рекомендация с условиями. // Решение приняли за *одну встречу*. А критерии и расчёт вошли в протокол.","Теперь коротко о типичных ошибках. Требовать мгновенный ответ на многошаговую задачу. Включать расширенное мышление ради *тривиальных* задач. Писать «подумай» без шагов, когда логика важна. // И смешивать рассуждение с итогом в тексте для руководителя. Каждая из этих ошибок либо тратит деньги, либо прячет промах. Проверьте, нет ли их в ваших промптах.","А вы задумывались, почему шаги так помогают? Модель пишет ответ токен за токеном. На каждый токен — примерно *одинаковый* объём вычислений. Если вывод нужен в первых словах, все 5 шагов приходится уложить в один проход. // И модель угадывает. А записанные шаги работают как черновик и ~внешняя память~. Плюс при явной декомпозиции критерии и порядок выбираете вы — результаты сравнимы и проверяемы.","Итак, главное. Каждый токен — шаг вычисления, так что дайте модели место подумать. Режимы мышления включайте для сложных задач, а не для всех. Шаги задавайте *явно*, а не просто «подумай». // И отделяйте анализ от ответа. А для серьёзных решений добавляйте шаг проверки. Большие расчёты отдавайте таблице или коду.","На этом всё. Теперь практика: вопросы, тренажёр и лабораторная. Попробуйте разбить на шаги свою *реальную* задачу. // До встречи!"],
 narr_en: ["Hi! Today’s topic is reasoning and task decomposition. A model solves hard problems better when it has *room to think*. And the reasoning structure you set still shapes the result a lot. Let’s see how to build it.","Picture a financial analyst. He asks a model to compare 2 equipment leases worth $2.4M. He gets a confident recommendation. Then, in the meeting, it turns out sales tax was counted *twice*. The gap wasn’t $180,000, but $25,000. // And the choice flipped. The model isn’t dumb — it just did everything in one sentence.","Here’s what you’ll be able to do after this lesson. Break an analytical task into steps with *verifiable* intermediate results. Build in self-checks: assumptions, recomputed key numbers, conditions that flip the conclusion. And choose the right setup. // One prompt with steps, a chain of prompts, or a spreadsheet and code.","Let’s start with the mechanics. ~Every token is a step of computation~. If the model answers right away, it has no room for intermediate steps. What do you think follows from that? When it writes out the analysis first, the answer builds on it. // And it gets *more accurate*. Especially with logic, calculations and comparing options.","Many services have extended thinking modes, where the model reasons on its own. Turn them on for analysis, planning, code and math. For simple tasks, *don’t*. Rewriting an email just gets slower and pricier. // And quality doesn’t improve. So turn them on where they change the outcome.","Look at this comparison. On the left: “Which lease should we choose, A or B? Keep it short.” On the right, the same question split into steps. Terms first: rate, down payment, term, tax. Then total cost, a recompute from the payment schedule, and buyout risks. The answer names the down payment at which the conclusion *flips*. // Steps make the error visible before the meeting.","“Think step by step” is good, but not enough. Set the steps *explicitly*. One: list the requirements. Two: rate each option against each requirement. Three: find the conflicts. Four: give a recommendation. // That way you control the logic and can easily check it.","Another simple trick. Ask the model to put its analysis in an “analysis” block. The result goes in an “answer” block. Only the *answer* goes into your report, and the analysis stays with you. Your boss doesn’t need the whole train of thought. But you need it to catch errors. // The analysis shows how the model reached its conclusion.","This table is your cheat sheet. Rewrite, translation, one field: answer directly, reasoning adds nothing. Comparing 3–5 options: steps in one prompt, plus analysis and answer. Extraction, calculation, email: a *chain* of prompts, with checks in between. 60+ numbers: spreadsheet formulas or code. Pick the approach by the task, not by habit. // Their arithmetic doesn’t slip.","Important: reasoning reduces errors but doesn’t *eliminate* them. So add a check: list assumptions, recompute totals another way, flag any mismatch. In finance, recompute from line items; in analytics, check that shares add up to 100%. Better still, a second pass as a separate request: “find errors like a picky reviewer”. For high-stakes calls, run it 3 times: diverging conclusions mean missing data. It costs 2–3× the tokens. // But less than one mistake in a $2.4M contract.","Now the choice: one prompt with steps, or a chain. One prompt works for 3–6 similar steps with shared context, like comparing 3 plans. A chain fits when steps differ: extract from 40 pages, calculate, write an email. Each separate step is easier to check: you see where it *broke*. Don’t tell reasoning models how to think: give the goal, criteria and format. // And watch the budget. Extended thinking on 10,000 requests a month can raise the bill 3–5×.","The slide shows analysis with a self-check. Here the check is built right into the process. First, assumptions and missing data. Then a calculation per option, with formulas. Next, a recompute *another way*, and a check of the conclusion against the analysis. // Finally, the answer plus a condition for revisiting it. With this flow, the double-counted tax would surface before the meeting.","Case study: choosing a CRM. A company with 40 sales reps asked a model which CRM to pick. It got a generic overview of 5 systems. So they set steps: requirements from the brief, then a fit table for 3 systems. Then 3-year cost of ownership, risks, and a recommendation with conditions. // The decision was made in a *single meeting*. And the criteria and math went into the minutes.","Common mistakes, quickly. Demanding an instant answer to a multi-step task. Turning on extended thinking for *trivial* tasks. Writing “think” with no steps when the logic matters. // And mixing reasoning with the conclusion in a text for your boss. Each of these either wastes money or hides a mistake.","Ever wondered why steps help so much? The model writes token by token, with roughly the *same* compute per token. If the conclusion must come first, all 5 steps get squeezed into one pass. // So the model guesses. Written-out steps act as a scratchpad and ~external memory~. With explicit decomposition, you choose the criteria and their order. So runs stay comparable and checkable.","So, the key points. Every token is a step of computation, so give the model room to think. Use thinking modes for hard tasks, not for everything. Set steps *explicitly*, don’t just say “think”. // And keep the analysis apart from the answer. For serious decisions, add a verification step.","That’s it for today. Now practice: the questions, the practice task and the lab. Try breaking one of your *real* tasks into steps. // See you next time!"]
});
