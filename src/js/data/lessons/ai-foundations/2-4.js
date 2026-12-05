/* Урок ai-foundations-2-4 · «Структурированный вывод»
   Весь контент урока на двух языках в одном месте:
     ru / en          — основа: lead, разделы s, кейс cs, ошибки err, шаблон tpl, лабораторная lab, тест q, видео…
     x / x_en         — расширенный контент: углублённые разделы, микро-проверки, подкаст, медленный режим, визуалы слайдов
     narr / narr_en   — сценарии озвучки слайдов (*ударение*, // пауза, ~медленно~)
   Файл подгружается лениво (Content.ensure), когда урок открывают или когда нужен поиск/наставник по всем урокам. */
Content.lesson("Структурированный вывод", {
 ru: {
  mins: 24,
  lead: "Когда результат модели идёт в таблицу, CRM или код, свободный текст не подходит. Структурированный вывод — JSON, CSV, таблицы по схеме — превращает модель в надёжный компонент рабочего процесса.",
  video: [],
  q: "LLM structured output JSON схема промпт",
  s: [
   ["Опишите схему явно","Перечислите поля, их типы и допустимые значения: «status: одно из NEW, IN_PROGRESS, DONE»; «amount: число без пробелов и валюты». Без схемы модель будет варьировать названия полей и форматы."],
   ["Правила для пустых и спорных значений","Что делать, если значения нет, если их несколько, если оно противоречиво. Лучшая практика — null для отсутствующих данных и отдельное поле notes для комментариев модели."],
   ["Только данные, без обрамления","Требуйте вывод без пояснений до и после. В API многие провайдеры поддерживают режимы строгого JSON или вызова инструментов со схемой — это самый надёжный вариант для автоматизации."],
   ["Валидация","Даже при хорошем промпте проверяйте результат автоматически: парсится ли JSON, все ли поля есть, в допустимых ли значениях. При ошибке — повторный запрос с текстом ошибки."]
  ],
  cs: {
   title: "Резюме кандидатов в ATS",
   before: "Рекрутер просил «выпиши основное из резюме». Каждый раз разная структура — перенос в систему вручную.",
   after: "JSON-схема из 9 полей с типами, стаж в месяцах числом, навыки массивом из словаря компании, null для отсутствующего.",
   result: "Резюме загружаются в систему автоматически, ручная проверка только для записей с notes."
  },
  err: ["Не указывать типы и допустимые значения","Позволять модели придумывать значения для пустых полей","Принимать JSON с пояснительным текстом вокруг","Не валидировать результат перед записью в систему"],
  tpl: {
   title: "Шаблон схемы вывода",
   text: "Верни ТОЛЬКО JSON без пояснений:\n{\n  \"field_1\": string,            // описание\n  \"field_2\": number | null,     // null если нет данных\n  \"status\": \"A\" | \"B\" | \"C\",\n  \"items\": string[],\n  \"notes\": string | null        // сомнения и допущения\n}"
  },
  quiz: [
   ["Модель возвращает то «Москва», то «г. Москва», то «Moscow». Что добавить?",["Попросить быть аккуратнее с названиями городов во всех ответах","Список допустимых значений или правило нормализации","Снизить температуру до нуля","Ничего: разные написания модель потом сама объединит"],1,"Нормализация задаётся явно."],
   ["Как надёжнее всего получать JSON в автоматизации через API?",["Попросить «ответь в JSON»","Использовать режим строгого вывода или вызов инструмента со схемой плюс валидацию","Парсить свободный текст ответа регулярными выражениями и исправлять найденные ошибки формата вручную","Просить прислать ответ дважды и сравнивать два JSON между собой, оставляя совпадающие поля"],1,"Встроенные механизмы структурированного вывода + валидация — промышленный стандарт."],
   ["Что делать с полем, для которого в документе нет данных?",["Модель должна угадать значение по похожим документам","Возвращать null и при необходимости пояснение в notes","Пропускать документ целиком и отправлять его вручную","Писать «неизвестно» в каждом пустом поле"],1,"Явный null отличает «нет данных» от ошибки."]
  ],
  lab: {
   title: "Схема для обработки заявок",
   brief: "Компания получает заявки на обучение сотрудников в свободной форме. Спроектируйте промпт со строгой схемой вывода для загрузки в систему.",
   input: "Пример заявки: «Здравствуйте! Мы из ГК Север, нам нужно обучить 25 менеджеров работе с AI, желательно в ноябре, формат — онлайн, бюджет примерно до 400 тысяч. Контакт — Ирина, +7 900 000-00-00, HR-директор.»",
   deliver: "Промпт со схемой полей (типы, допустимые значения), правилами для пустых полей и требованием вывода только JSON.",
   rubric: [["Полнота схемы",30,"Компания, количество, тема, сроки, формат, бюджет, контакт",["компан","количеств","формат","бюджет","контакт"]],["Типы и значения",30,"Числа, перечисления, даты",["number","число","online","одно из","тип"]],["Пустые значения",20,"null и notes",["null","notes","нет данных"]],["Только JSON",20,"Запрет текста вокруг",["только","без поясн","json"]]],
   ref: "Верни ТОЛЬКО JSON:\n{\"company\": string,\n \"headcount\": number|null,\n \"topic\": string,\n \"month\": \"2026-01\"..\"2026-12\"|null,\n \"format\": \"online\"|\"offline\"|\"hybrid\"|null,\n \"budget_rub_max\": number|null,   // «до 400 тысяч» → 400000\n \"contact_name\": string|null, \"contact_role\": string|null, \"phone\": string|null,\n \"notes\": string|null}\nЕсли значение не указано — null. Не додумывай. Суммы переводи в рубли числом."
  }
 },
 en: {
  lead: "When a model’s output goes into a spreadsheet, a CRM or code, free text won’t do. Structured output — JSON, CSV, schema-bound tables — turns the model into a reliable component of a workflow.",
  q: "LLM structured output JSON schema",
  s: [
   ["Describe the schema explicitly","List the fields, their types and allowed values: “status: one of NEW, IN_PROGRESS, DONE”; “amount: a number without spaces or currency.” Without a schema the model will vary field names and formats."],
   ["Rules for empty and ambiguous values","What to do if a value is missing, multiple or contradictory. Best practice: null for missing data and a separate notes field for the model’s comments."],
   ["Data only, no wrapping","Require output with no explanations before or after. In APIs, many providers support strict JSON modes or tool calls with a schema — the most reliable option for automation."],
   ["Validation","Even with a good prompt, validate automatically: does the JSON parse, are all fields present, are values allowed. On failure, retry with the error message."]
  ],
  cs: {
   title: "Résumés into an ATS",
   before: "A recruiter asked to “pull out the key points from the résumé”. The structure differed every time — manual entry into the system.",
   after: "A 9-field JSON schema with types, experience in months as a number, skills as an array from the company’s dictionary, null for missing values.",
   result: "Résumés load into the system automatically; manual review only for records with notes."
  },
  err: ["Not specifying types and allowed values","Letting the model invent values for empty fields","Accepting JSON wrapped in explanatory text","Not validating before writing to a system"],
  tpl: {
   title: "Output schema template",
   text: "Return ONLY JSON with no explanations:\n{\n  \"field_1\": string,            // description\n  \"field_2\": number | null,     // null if no data\n  \"status\": \"A\" | \"B\" | \"C\",\n  \"items\": string[],\n  \"notes\": string | null        // doubts and assumptions\n}"
  },
  quiz: [
   ["The model returns “NYC”, “New York” and “New York City” interchangeably. What do you add?",["Ask it to be careful with city names in all answers","A list of allowed values or a normalization rule","Lower the temperature to zero","Nothing: the model will merge spellings later itself"],1,"Normalization has to be specified."],
   ["What is the most reliable way to get JSON in API automation?",["Ask it to “answer in JSON” and include a sample of the desired object","Use a strict output mode or a tool call with a schema, plus validation","Parse the free-text answer with regular expressions and fix any format errors found by hand","Ask for the answer twice"],1,"Built-in structured output plus validation is the industry standard."],
   ["What should happen for a field the document has no data for?",["The model should guess from similar documents","Return null and, if needed, explain in notes","Skip the whole document and send it for manual work","Write “unknown” in every empty field"],1,"An explicit null distinguishes “no data” from an error."]
  ],
  lab: {
   title: "A schema for processing requests",
   brief: "A company receives free-form requests for staff training. Design a prompt with a strict output schema for loading into their system.",
   input: "Sample request: “Hi! We’re from North Group, we need to train 25 managers to work with AI, ideally in November, online, budget up to about $5,000. Contact — Irene, +1 555 000 0000, HR Director.”",
   deliver: "A prompt with a field schema (types, allowed values), rules for empty fields and a JSON-only requirement.",
   rubric: [["Schema completeness",30,"Company, headcount, topic, timing, format, budget, contact",["company","headcount","format","budget","contact"]],["Types and values",30,"Numbers, enums, dates",["number","online","one of","type"]],["Empty values",20,"null and notes",["null","notes","no data"]],["JSON only",20,"No surrounding text",["only","no explanation","json"]]],
   ref: "Return ONLY JSON:\n{\"company\": string,\n \"headcount\": number|null,\n \"topic\": string,\n \"month\": \"2026-01\"..\"2026-12\"|null,\n \"format\": \"online\"|\"offline\"|\"hybrid\"|null,\n \"budget_usd_max\": number|null,   // “up to about $5,000” → 5000\n \"contact_name\": string|null, \"contact_role\": string|null, \"phone\": string|null,\n \"notes\": string|null}\nIf a value isn’t stated — null. Don’t guess. Convert amounts to numbers."
  }
 },
 x: {
  mins: 34,
  hook: "Отдел продаж прогоняет через модель 300 записей звонков в день и грузит результат в CRM. Парсер падает на 7% записей — это видят все. Хуже другое: ещё 4% проходят молча, но «1,5 млн» превратилось в 1.5, а «перезвонить в пятницу» — в дату прошлого года. Что опаснее для бизнеса — сломанный JSON или корректный JSON с неверными значениями?",
  learn: ["Проектировать схему вывода: типы, перечисления, единицы в названиях полей, порядок полей и поле-доказательство","Строить двухуровневую валидацию — синтаксис и схема, затем бизнес-правила — с циклом автоматического исправления","Выбирать механизм (промпт со схемой, строгий режим, вызов инструмента) и измерять точность извлечения по полям"],
  sx: [
   ["Проектирование схемы: единицы, коды и порядок полей","Хорошая схема снимает неоднозначность ещё до того, как модель начала писать. Единицы кладите в название поля: amount_rub, duration_months, discount_pct — тогда «1,5 млн» однозначно превращается в 1500000, а не в 1.5. Даты — только ISO 8601 (2026-11-14) и с правилом для относительных дат: «пятница» считается от даты звонка, которую вы передаёте во входе. Для категорий используйте короткие коды из фиксированного списка (PRICE, TIMING, COMPETITOR) вместо свободных фраз — их легко агрегировать. Порядок полей важен: модель генерирует по порядку, поэтому поле evidence с цитатой из текста ставьте перед вердиктом (risk_level) — тогда вердикт опирается на найденную цитату, а не цитата подбирается под вердикт. Держите схему плоской и в пределах 15–20 полей: глубокая вложенность и 60 полей в одном запросе заметно повышают долю пропусков — большой документ лучше извлекать в 2–3 схемы. И различайте «не указано» (null) и «не применимо» (отдельное значение NONE): в HR «испытательный срок: null» и «испытательного срока нет» — разные факты."],
   ["Двухуровневая валидация и цикл исправления","Первый уровень — техника: JSON парсится, обязательные поля на месте, типы и перечисления верны. Это проверяется JSON Schema или Pydantic за миллисекунды, а строгие режимы вывода у провайдеров закрывают этот уровень почти полностью. Второй уровень — бизнес-правила, которые никакой строгий режим не проверит: сумма позиций равна итогу, дата следующего контакта не раньше даты звонка, скидка не больше 30%, численность группы не больше численности компании. Именно здесь ловятся тихие ошибки, которые опаснее упавшего парсера. При ошибке делайте повторный запрос с исходными данными, прошлым ответом и конкретным текстом ошибки («total_rub = 1 200 000, сумма items = 1 150 000»), максимум 2 повтора; после этого запись уходит в очередь на ручную проверку, а не в CRM. Метрики на каждую неделю: доля успешного парсинга, доля прохождения бизнес-правил и точность по полям на выборке из 50 записей, сверенных человеком. Частая картина после внедрения: парсинг почти без сбоев, а точность отдельных полей (даты, суммы) заметно ниже — и работать надо именно над ними. Свои цифры получите только из выборки, сверенной человеком."]
  ],
  micro: [
   ["Поле status приходит то как «В работе», то как «in progress», то как «работаем». Что добавить в схему?",["Перечисление допустимых значений: NEW | IN_PROGRESS | DONE","Просьбу «пиши статус аккуратно»","Ограничение длины строки в 20 символов"],0,"Перечисление убирает вариативность на уровне схемы."],
   ["В резюме нет зарплатных ожиданий. Что правильно вернуть в поле salary_expect_rub?",["0","null и, если важно, пояснение в notes","«Не указано»"],1,"0 — это значение, а null — отсутствие данных; их нельзя путать."],
   ["Ответ модели начинается с «Вот JSON по вашему запросу:». Как надёжнее всего избавиться от этого в API-автоматизации?",["Отрезать первую строку регулярным выражением","Использовать строгий режим вывода или вызов инструмента со схемой","Добавить в промпт «пожалуйста»"],1,"Встроенные механизмы гарантируют чистый JSON, а регулярки ломаются на первом отклонении."],
   ["JSON парсится, все поля на месте, но в 3% записей дата следующего звонка — прошлый год. Какая проверка это поймает?",["Проверка синтаксиса JSON","Бизнес-правило «дата не раньше даты звонка»","Проверка длины ответа"],1,"Синтаксически верное значение может быть неверным по смыслу — это ловят бизнес-правила."],
   ["Модель ставит risk_level: HIGH, а затем в поле quote приводит безобидную цитату. Как поправить схему?",["Поставить поле quote перед risk_level","Убрать quote","Сделать risk_level числом"],0,"Модель пишет по порядку: вердикт должен опираться на уже найденное доказательство."],
   ["После повторного запроса с текстом ошибки запись снова не прошла проверку. Что дальше?",["Повторять, пока не пройдёт","Ещё максимум один повтор, затем — в очередь на ручную проверку","Записать в CRM как есть"],1,"Бесконечные повторы стоят денег и маскируют проблему; грязные данные в CRM хуже задержки."]
  ],
  why: ["Модель хорошо воспроизводит структуры, которые видит в инструкции: явная схема с типами и перечислениями сужает пространство допустимых продолжений до узкого коридора, и вариативность названий и форматов исчезает. Строгие режимы у провайдеров идут дальше — они ограничивают генерацию на уровне токенов: модель физически не может выдать токен, нарушающий схему, поэтому синтаксические ошибки уходят почти в ноль. Но это ограничение формы, а не смысла: модель выберет допустимое значение из перечисления, даже если в тексте для него нет оснований. Отсюда важность null, поля-доказательства и бизнес-правил.","Структура не повышает точность понимания текста: если договор двусмыслен, модель уверенно заполнит поле одной из трактовок. Жёсткая схема плохо подходит для задач, где важны нюансы и аргументация: юридическое заключение, разложенное на 15 полей, теряет смысл — лучше JSON с ключевыми полями плюс текстовое поле с обоснованием. Слишком узкие перечисления заставляют модель впихивать редкие случаи в неподходящую категорию — оставляйте OTHER с пояснением. И строгие режимы поддерживают не все конструкции схем: проверьте ограничения провайдера до проектирования."],
  edge: [
   ["А что если в одном документе несколько сущностей — например, три договора в одном PDF?","Сделайте корнем массив {\"items\":[...]} и добавьте в каждый элемент поле source (страница или номер раздела). Попросите сначала перечислить найденные сущности с их границами, затем заполнить схему для каждой — так модель не склеит условия двух договоров в один."],
   ["А что если нужен CSV для Excel, а не JSON?","CSV хрупок: запятые и кавычки внутри значений, десятичная запятая в русской локали, разные разделители. Надёжнее получить JSON и сконвертировать кодом. Если CSV обязателен — задайте разделитель «;», обязательные кавычки для текстовых полей, точку в десятичных числах и проверяйте, что во всех строках одинаковое число столбцов."],
   ["А что если поле требует развёрнутого текста — например, обоснование отказа кандидату?","Оставьте его строкой с ограничением длины (например, до 400 символов) и правилами содержания. Структура не мешает тексту: решения — в полях-кодах, объяснение — в текстовом поле. Не заставляйте модель впихивать аргументацию в перечисления."],
   ["А что если модель заполняет всё подряд, даже когда данных нет?","Прямо напишите: «null — корректный и ожидаемый ответ, не додумывай». Добавьте поле evidence с цитатой для каждого ключевого значения: нет цитаты — значение null. На выборке посчитайте, сколько полей заполнено без опоры на текст, — это ваша доля выдуманных значений."]
  ],
  err2: ["Описывать единицы в инструкции, а не в названии поля: amount без валюты и масштаба превращает «1,5 млн» в 1.5","Проверять только синтаксис JSON без бизнес-правил — тихие ошибки уходят в CRM","Не различать «не указано» и «не применимо»: оба случая превращаются в один null и искажают отчёты"],
  tpl2: [
   {title:"Схема с доказательствами",text:"Извлеки данные из <документ>. Верни ТОЛЬКО JSON по схеме:\n{\n  \"evidence\": {\"{{поле}}\": \"дословная цитата\" | null},\n  \"{{сумма}}_rub\": number | null,       // «1,5 млн» → 1500000\n  \"{{дата}}\": \"YYYY-MM-DD\" | null,       // относительные даты — от {{дата_документа}}\n  \"{{категория}}\": \"{{КОД_1}}\" | \"{{КОД_2}}\" | \"OTHER\" | null,\n  \"notes\": string | null\n}\nПравило: нет цитаты — значение null. null — нормальный ответ, не додумывай."},
   {title:"Промпт исправления после валидации",text:"Твой прошлый ответ не прошёл проверку.\n<исходные_данные>{{данные}}</исходные_данные>\n<прошлый_ответ>{{json}}</прошлый_ответ>\n<ошибки>\n{{список ошибок, например: total_rub=1200000, сумма items=1150000}}\n</ошибки>\nИсправь только поля с ошибками, опираясь на исходные данные.\nЕсли данные действительно противоречивы — оставь значение и поясни в notes.\nВерни ТОЛЬКО JSON по той же схеме."}
  ],
  quiz2: [
   ["Финотдел извлекает из счетов поле amount (number). Счёт на «2,4 млн руб.» записан как 2.4, и проверка схемы пройдена. Что исправит проблему системно?",["Попросить модель внимательнее относиться к суммам и перепроверять разряды в каждом счёте перед ответом","Переименовать поле в amount_rub с правилом «целое число рублей» и добавить бизнес-правило на минимальную сумму","Перейти на CSV","Хранить сумму строкой"],1,"Единицы в названии поля плюс бизнес-правило устраняют и причину, и тихие ошибки."],
   ["HR-бот извлекает из анкет поле probation. Где-то срок не указан, где-то написано «без испытательного срока». Оба случая дают null, и отчёт показывает 40% «нет данных». Как исправить?",["Сделать поле обязательной строкой, чтобы модель всегда писала хоть что-то вместо пустого значения","По умолчанию ставить 3 месяца, как чаще всего бывает в трудовых договорах, и помечать такие записи","Убрать поле из схемы","Разделить значения: число месяцев, NONE — «не предусмотрен», null — «не указано»"],3,"«Не указано» и «не применимо» — разные факты, и схема должна их различать."],
   ["Команда включила строгий режим JSON и убрала валидацию: «ошибок парсинга больше нет». Через месяц в CRM нашли сделки с датой закрытия раньше даты создания. Что упустили?",["Строгий режим гарантирует форму, но не смысл — нужны бизнес-правила","Строгий режим был включён неправильно и пропускал часть ответов без проверки схемы","Нужно было выгружать CSV","Модель стала хуже после обновления провайдера"],0,"Синтаксическая корректность не означает смысловой."]
  ],
  quizWhy: [
   {why:["Просьба не задаёт, какое написание правильное.","","Нулевая температура делает ответы стабильнее, но не задаёт единый формат названия — нужен список значений.","Для CRM и отчётов это не нормально: записи не сгруппируются."],sec:0},
   {why:["Простая просьба не защищает от пояснений и сломанного синтаксиса.","","Регулярки ломаются на первом нестандартном ответе.","Два ответа не делают ни один из них корректным."],sec:2},
   {why:["Угаданное значение хуже отсутствующего — оно выглядит как факт.","","Пропуск документа теряет остальные корректные поля.","Разные формулировки «неизвестно» ломают фильтры и агрегации."],sec:1},
   {why:["Внимательность не задаёт ни единиц, ни масштаба — ошибка повторится.","","CSV не решает проблему единиц.","Строка только спрячет ошибку и сломает расчёты."],sec:4},
   {why:["Обязательная строка заставит модель придумывать текст там, где данных нет.","Значение по умолчанию выдаёт вымысел за факт.","Удаление поля теряет важную для HR информацию.",""],sec:4},
   {why:["","Режим работал верно: он и не проверяет смысл.","CSV не добавляет проверки бизнес-правил.","Провайдер ни при чём: строгий режим и не проверял смысл, ошибку не поймала система."],sec:5}
  ],
  slow: {
   analogy: "Представьте бланк в банке: у каждого поля своё место и подсказка — «дата: ДД.ММ.ГГГГ», «сумма цифрами». Если дать человеку чистый лист, каждый заполнит по-своему, и операционист будет разбираться час. Структурированный вывод — это бланк для модели. А валидация — операционист, который сверяет, что сумма цифрами совпадает с суммой прописью.",
   steps: ["Перечислите поля, которые нужны на выходе, и для каждого — тип и допустимые значения","Решите, что писать, если данных нет (null), и добавьте поле для комментариев","Потребуйте только данные без пояснений; в API включите строгий режим","Проверяйте результат автоматически и отправляйте сомнительное человеку"],
   faq: [["Что такое JSON?","Формат записи данных «поле: значение», который понимают программы и таблицы."],["Зачем null, если можно написать «нет»?","null однозначно означает «данных нет», а «нет» можно прочитать как ответ «нет»."],["Если включён строгий режим, проверка не нужна?","Нужна. Строгий режим гарантирует правильную форму, но не правильные значения."]]
  },
  viz: [
   {kind:"split",title:"Свободный текст vs схема",bad:"Клиент хочет КП до пятницы, бюджет\nпримерно полтора миллиона, решает\nфиндиректор, смотрят ещё конкурента.",good:"{\"evidence\":{\"budget_rub\":\"примерно полтора миллиона\"},\n \"budget_rub\":1500000,\n \"next_step_date\":\"2026-10-02\",\n \"decision_maker_role\":\"CFO\",\n \"competitor_mentioned\":true,\n \"notes\":null}",note:"Схема превращает звонок в запись, которую CRM примет без ручного ввода."},
   {kind:"chart",title:"Доля верных записей в CRM (300 звонков в день)",labels:["«Ответь в JSON»","Схема с типами","Строгий режим","Строгий режим + бизнес-правила"],values:[83,90,93,99],unit:"%",note:"Строгий режим закрывает форму, бизнес-правила — смысл."},
   {kind:"code",title:"Схема карточки звонка",text:"{\n  \"evidence\": {\"budget_rub\": string|null},\n  \"budget_rub\": number|null,\n  \"next_step_date\": \"YYYY-MM-DD\"|null,\n  \"objection\": \"PRICE\"|\"TIMING\"|\"COMPETITOR\"|\"OTHER\"|null,\n  \"decision_maker_role\": string|null,\n  \"notes\": string|null\n}"}
  ],
  pod: [
   [0,"Артём, вопрос в лоб: зачем целый урок про JSON? Пишешь «ответь в JSON» — и всё."],
   [1,"Пока это пара записей — да. У продажников было 300 звонков в день в CRM, и на 7% парсер падал."],
   [0,"Ну 7% — неприятно, но это хотя бы видно."],
   [1,"Видно. Хуже 4% тихих: «1,5 млн» стало 1.5, а «в пятницу» — датой прошлого года. JSON валидный, данные неверные."],
   [0,"Подожди, почему 1.5? Модель же понимает, что такое миллион."],
   [1,"Понимает. Но в схеме было просто amount: number. Миллионы? Тысячи? Рубли? Модель выбрала одну трактовку."],
   [0,"И как лечили?"],
   [1,"Единицы — в название поля. amount_rub, целое число рублей. После этого вопрос масштаба просто исчез."],
   [0,"С суммами ясно. А если данных вообще нет?"],
   [1,"null. И это надо прямо разрешить: «null — нормальный ответ, не додумывай». Иначе модель стесняется оставить пусто."],
   [0,"«Стесняется» — сильно сказано."],
   [1,"Согласен, метафора. Но эффект реальный: без явного разрешения доля придуманных значений заметно выше."],
   [0,"Хорошо. Сейчас у всех провайдеров есть строгий режим. Он же всё решает?"],
   [1,"Форму — почти идеально. Смысл — нет. Модель выберет допустимое значение из списка, даже если в тексте нет оснований."],
   [0,"То есть строгий режим — это ещё не валидация."],
   [1,"Это первый уровень. Второй — бизнес-правила: дата не в прошлом, сумма позиций равна итогу, скидка не больше 30%."],
   [0,"Звучит как работа для программиста, а не для промпта."],
   [1,"Для простых правил хватает десятка строк кода или проверок в no-code сценарии. И именно это реально защищает CRM."],
   [0,"А при ошибке? Кидать запрос снова, пока не пройдёт?"],
   [1,"Максимум два повтора с конкретным текстом ошибки. Потом — в очередь человеку. Бесконечные повторы стоят денег."],
   [0,"Угу. Я ещё слышала трюк про порядок полей."],
   [1,"Недооценённая вещь. Модель пишет по порядку. Поставь цитату-доказательство перед вердиктом — и вердикт будет опираться на цитату."],
   [0,"А если наоборот?"],
   [1,"Сначала решит «высокий риск», потом подберёт цитату под решение. Мы такое видели в разборе договоров."],
   [0,"Ошибка, которую ты бы запретил?"],
   [1,"Смешивать «не указано» и «не применимо». В HR «испытательного срока нет» и «срок не указан» слились в один null, и отчёт показывал 40% пустых."],
   [0,"Что сделать завтра?"],
   [1,"Взять одну задачу, где вы руками переносите данные из текста. Написать схему с единицами в названиях, null и полем evidence."],
   [0,"И проверить на 20 реальных документах."],
   [1,"И считать точность по полям, а не только «JSON распарсился». Разница вас удивит."]
  ],
  read: [
   ["Structured outputs: строгий вывод по схеме","https://platform.openai.com/docs/guides/structured-outputs","OpenAI, документация"],
   ["Tool use: вызов инструментов со схемой","https://docs.anthropic.com/en/docs/build-with-claude/tool-use/overview","Anthropic, документация"],
   ["XML-теги в промптах","https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/use-xml-tags","Anthropic, документация"]
  ],
  before: [
   ["Рассуждение и декомпозиция задач","Разделение анализа и ответа — первый шаг к строгому формату вывода."],
   ["Few-shot и эталоны качества","Пример с заполненной схемой — самый быстрый способ закрепить формат."]
  ],
  after: [
   ["Извлечение данных в схему","Применяет схемы к длинным документам и массовой обработке."],
   ["Цепочки промптов и итерации","Структурированный вывод — стык между шагами цепочки."]
  ],
  see: [
   ["prompt-engineering","Формат вывода и JSON","Больше форматов и упражнений на таблицы и JSON."],
   ["ai-agents","Tool use","Как схемы вывода становятся вызовами инструментов в агентах."]
  ]
 },
 x_en: {
  mins: 34,
  hook: "A sales team runs 300 call notes a day through a model and loads the result into the CRM. The parser fails on 7% of records — everyone sees that. Worse: another 4% pass silently, but “$1.5M” became 1.5 and “call back Friday” became a date last year. What is more dangerous for the business — broken JSON or valid JSON with wrong values?",
  learn: ["Design an output schema: types, enums, units in field names, field order and an evidence field","Build two-level validation — syntax and schema, then business rules — with an automatic repair loop","Choose the mechanism (prompted schema, strict mode, tool call) and measure extraction accuracy per field"],
  sx: [
   ["Schema design: units, codes and field order","A good schema removes ambiguity before the model writes a single token. Put units in the field name: amount_usd, duration_months, discount_pct — then “$1.5M” unambiguously becomes 1500000, not 1.5. Dates only in ISO 8601 (2026-11-14), with a rule for relative dates: “Friday” is counted from the call date you pass in the input. For categories use short codes from a fixed list (PRICE, TIMING, COMPETITOR) instead of free phrases — they aggregate easily. Field order matters: the model generates in sequence, so put the evidence field with a quote from the text before the verdict (risk_level) — then the verdict rests on the quote found, rather than a quote being picked to fit the verdict. Keep the schema flat and within 15–20 fields: deep nesting and 60 fields in one request noticeably raise the miss rate — extract a large document into 2–3 schemas instead. And distinguish “not stated” (null) from “not applicable” (a separate NONE value): in HR, “probation: null” and “no probation period” are different facts."],
   ["Two-level validation and the repair loop","Level one is technical: the JSON parses, required fields are present, types and enums are valid. JSON Schema or Pydantic check this in milliseconds, and providers’ strict output modes cover this level almost completely. Level two is business rules that no strict mode can check: line items sum to the total, the next contact date isn’t before the call date, the discount is at most 30%, the training group isn’t larger than the company. This is where silent errors get caught — the ones more dangerous than a crashed parser. On failure, re-request with the source data, the previous answer and the specific error text (“total_usd = 120000, sum of items = 115000”), at most 2 retries; after that the record goes to a manual review queue, not the CRM. Metrics to watch weekly: parse success rate, business-rule pass rate and per-field accuracy on a 50-record sample checked by a human. A common picture after rollout: parsing almost never fails, while accuracy on specific fields (dates, amounts) is noticeably lower — and that’s exactly where to work. Your own numbers come only from a human-checked sample."]
  ],
  micro: [
   ["The status field arrives as “In progress”, “in-progress” and “working on it”. What do you add to the schema?",["An enum of allowed values: NEW | IN_PROGRESS | DONE","A request to “write the status carefully”","A 20-character string length limit"],0,"An enum removes variation at the schema level."],
   ["A résumé has no salary expectations. What should salary_expect_usd contain?",["0","null and, if relevant, a note in notes","“Not stated”"],1,"0 is a value, null is absence of data; they must not be confused."],
   ["The model’s response starts with “Here is the JSON you asked for:”. What’s the most reliable fix in API automation?",["Strip the first line with a regex","Use a strict output mode or a tool call with a schema","Add “please” to the prompt"],1,"Built-in mechanisms guarantee clean JSON; regexes break on the first deviation."],
   ["The JSON parses and all fields are present, but in 3% of records the next call date is last year. Which check catches it?",["JSON syntax check","A business rule “date not earlier than the call date”","A response length check"],1,"A syntactically valid value can be semantically wrong — business rules catch that."],
   ["The model sets risk_level: HIGH, then quotes something harmless in the quote field. How do you fix the schema?",["Put the quote field before risk_level","Remove quote","Make risk_level a number"],0,"The model writes in order: the verdict should rest on evidence already found."],
   ["After a retry with the error text, the record still fails validation. What next?",["Keep retrying until it passes","At most one more retry, then the manual review queue","Write it to the CRM as is"],1,"Endless retries cost money and mask the problem; dirty CRM data is worse than a delay."]
  ],
  why: ["The model reproduces structures it sees in the instructions well: an explicit schema with types and enums narrows the space of acceptable continuations to a tight corridor, and variation in names and formats disappears. Providers’ strict modes go further — they constrain generation at the token level: the model physically cannot emit a token that violates the schema, so syntax errors drop to nearly zero. But that constrains form, not meaning: the model will pick an allowed enum value even when the text gives no grounds for it. Hence the importance of null, an evidence field and business rules.","Structure doesn’t improve comprehension: if a contract is ambiguous, the model will confidently fill the field with one interpretation. A rigid schema fits poorly where nuance and argument matter: a legal opinion broken into 15 fields loses its meaning — better a JSON with key fields plus a text field for the reasoning. Overly narrow enums force the model to squeeze rare cases into the wrong category — keep an OTHER value with an explanation. And strict modes don’t support every schema construct: check your provider’s limits before designing."],
  edge: [
   ["What if one document contains several entities — say, three contracts in one PDF?","Make the root an array {\"items\":[...]} and add a source field (page or section number) to each element. Ask the model first to list the entities found with their boundaries, then fill the schema for each — so it doesn’t merge the terms of two contracts into one."],
   ["What if you need CSV for Excel, not JSON?","CSV is fragile: commas and quotes inside values, decimal commas in some locales, differing delimiters. It’s more reliable to get JSON and convert with code. If CSV is mandatory, specify the delimiter, mandatory quotes for text fields, a dot for decimals, and check that every row has the same number of columns."],
   ["What if a field needs extended text — say, the reason for rejecting a candidate?","Keep it a string with a length limit (e.g., up to 400 characters) and content rules. Structure doesn’t prevent text: decisions go in code fields, explanations in a text field. Don’t force the model to cram argument into enums."],
   ["What if the model fills in everything, even when there’s no data?","Say it outright: “null is a correct and expected answer — don’t guess”. Add an evidence field with a quote for every key value: no quote means the value must be null. On a sample, count how many fields were filled without support in the text — that’s your fabrication rate."]
  ],
  err2: ["Describing units in the instructions instead of the field name: amount without currency and scale turns “$1.5M” into 1.5","Checking only JSON syntax without business rules — silent errors flow into the CRM","Not distinguishing “not stated” from “not applicable”: both collapse into one null and distort reports"],
  tpl2: [
   {title:"Schema with evidence",text:"Extract data from <document>. Return ONLY JSON matching this schema:\n{\n  \"evidence\": {\"{{field}}\": \"verbatim quote\" | null},\n  \"{{amount}}_usd\": number | null,      // “$1.5M” → 1500000\n  \"{{date}}\": \"YYYY-MM-DD\" | null,       // relative dates — from {{document_date}}\n  \"{{category}}\": \"{{CODE_1}}\" | \"{{CODE_2}}\" | \"OTHER\" | null,\n  \"notes\": string | null\n}\nRule: no quote — the value is null. null is a normal answer; don’t guess."},
   {title:"Repair prompt after validation",text:"Your previous answer failed validation.\n<source_data>{{data}}</source_data>\n<previous_answer>{{json}}</previous_answer>\n<errors>\n{{error list, e.g.: total_usd=120000, sum of items=115000}}\n</errors>\nFix only the fields with errors, based on the source data.\nIf the data is genuinely contradictory, keep the value and explain in notes.\nReturn ONLY JSON in the same schema."}
  ],
  quiz2: [
   ["Finance extracts an amount field (number) from invoices. An invoice for “$2.4M” is recorded as 2.4, and schema validation passes. What fixes this systematically?",["Ask the model to be more careful with amounts and double-check the digits on every invoice before answering","Rename the field to amount_usd with a “whole dollars” rule and add a minimum-amount business rule","Switch to CSV","Store the amount as a string"],1,"Units in the field name plus a business rule remove both the cause and the silent errors."],
   ["An HR bot extracts a probation field from forms. Some forms don’t mention it, others say “no probation period”. Both yield null, and the report shows 40% “no data”. How do you fix it?",["Make the field a required string so the model always writes something instead of leaving an empty value","Default to 3 months, as is most common in employment contracts, and flag those records for review","Remove the field from the schema","Split the values: number of months, NONE for “not applicable”, null for “not stated”"],3,"“Not stated” and “not applicable” are different facts, and the schema must distinguish them."],
   ["A team turned on strict JSON mode and removed validation: “no more parse errors”. A month later the CRM has deals closed before they were created. What was missed?",["Strict mode guarantees form, not meaning — business rules are needed","Strict mode was misconfigured and let some answers through without schema checks","They should have exported CSV","The model got worse after a provider update"],0,"Syntactic correctness doesn’t imply semantic correctness."]
  ],
  quizWhy: [
   {why:["A request doesn’t specify which spelling is correct.","","Zero temperature makes answers more stable but doesn’t set one name format — you need a list of values.","For CRMs and reports it’s not fine: records won’t group."],sec:0},
   {why:["A plain request doesn’t prevent preambles or broken syntax.","","Regexes break on the first non-standard response.","Two answers don’t make either of them valid."],sec:2},
   {why:["A guessed value is worse than a missing one — it looks like a fact.","","Skipping the document loses the other valid fields.","Different wordings of “unknown” break filters and aggregations."],sec:1},
   {why:["Care doesn’t define units or scale — the error will recur.","","CSV doesn’t solve the units problem.","A string only hides the error and breaks calculations."],sec:4},
   {why:["A required string forces the model to invent text where there is no data.","A default passes fiction off as fact.","Removing the field loses information HR needs.",""],sec:4},
   {why:["","The mode worked correctly: it simply doesn’t check meaning.","CSV adds no business-rule checks.","The provider isn’t to blame: strict mode never checked meaning, and the system didn’t catch the error."],sec:5}
  ],
  slow: {
   analogy: "Think of a bank form: every field has its place and a hint — “date: MM/DD/YYYY”, “amount in figures”. Hand someone a blank sheet instead and everyone fills it differently, and the clerk spends an hour sorting it out. Structured output is a form for the model. Validation is the clerk who checks that the amount in figures matches the amount in words.",
   steps: ["List the fields you need in the output and, for each, the type and allowed values","Decide what to return when data is missing (null) and add a field for comments","Require data only, no explanations; in the API, turn on strict mode","Validate the result automatically and send doubtful records to a human"],
   faq: [["What is JSON?","A “field: value” data format that programs and spreadsheets understand."],["Why null if I can write “no”?","null unambiguously means “no data”, while “no” can be read as an actual answer “no”."],["If strict mode is on, do I still need validation?","Yes. Strict mode guarantees correct form, not correct values."]]
  },
  viz: [
   {kind:"split",title:"Free text vs schema",bad:"Client wants a proposal by Friday, budget\nabout one and a half million, the CFO\ndecides, they’re also looking at a competitor.",good:"{\"evidence\":{\"budget_usd\":\"about one and a half million\"},\n \"budget_usd\":1500000,\n \"next_step_date\":\"2026-10-02\",\n \"decision_maker_role\":\"CFO\",\n \"competitor_mentioned\":true,\n \"notes\":null}",note:"A schema turns a call into a record the CRM accepts without manual entry."},
   {kind:"chart",title:"Correct CRM records (300 calls a day)",labels:["“Answer in JSON”","Schema with types","Strict mode","Strict mode + business rules"],values:[83,90,93,99],unit:"%",note:"Strict mode covers form; business rules cover meaning."},
   {kind:"code",title:"Call record schema",text:"{\n  \"evidence\": {\"budget_usd\": string|null},\n  \"budget_usd\": number|null,\n  \"next_step_date\": \"YYYY-MM-DD\"|null,\n  \"objection\": \"PRICE\"|\"TIMING\"|\"COMPETITOR\"|\"OTHER\"|null,\n  \"decision_maker_role\": string|null,\n  \"notes\": string|null\n}"}
  ],
  pod: [
   [0,"Sam, straight question: why a whole lesson on JSON? You write “answer in JSON” and that’s it."],
   [1,"For a couple of records, sure. A sales team had 300 calls a day going into the CRM, and the parser failed on 7%."],
   [0,"Well, 7% is annoying, but at least it’s visible."],
   [1,"Visible. Worse were the 4% silent ones: “$1.5M” became 1.5, and “Friday” became a date last year. Valid JSON, wrong data."],
   [0,"Wait, why 1.5? The model knows what a million is."],
   [1,"It does. But the schema just said amount: number. Millions? Thousands? Dollars? The model picked one interpretation."],
   [0,"And the fix?"],
   [1,"Units in the field name. amount_usd, whole dollars. After that the scale question simply vanished."],
   [0,"Amounts, clear. What if there’s no data at all?"],
   [1,"null. And you have to explicitly allow it: “null is a normal answer, don’t guess”. Otherwise the model is shy about leaving a blank."],
   [0,"“Shy” is a stretch."],
   [1,"Agreed, it’s a metaphor. But the effect is real: without explicit permission the share of invented values is noticeably higher."],
   [0,"OK. Every provider has a strict mode now. Doesn’t that solve everything?"],
   [1,"Form — almost perfectly. Meaning — no. The model will pick an allowed value from the list even when the text gives no grounds."],
   [0,"So strict mode isn’t validation yet."],
   [1,"It’s level one. Level two is business rules: date not in the past, line items sum to the total, discount no more than 30%."],
   [0,"Sounds like a job for a developer, not a prompt."],
   [1,"For simple rules, a dozen lines of code or checks in a no-code flow are enough. And that’s what actually protects the CRM."],
   [0,"And on failure? Resend until it passes?"],
   [1,"Two retries max, with the specific error text. Then into a human queue. Endless retries cost money."],
   [0,"Right. I also heard a trick about field order."],
   [1,"Underrated. The model writes in order. Put the evidence quote before the verdict — and the verdict rests on the quote."],
   [0,"And the other way round?"],
   [1,"It decides “high risk” first, then finds a quote to fit. We saw exactly that in contract reviews."],
   [0,"One mistake you’d ban?"],
   [1,"Mixing “not stated” and “not applicable”. In HR, “no probation” and “probation not mentioned” merged into one null, and the report showed 40% blanks."],
   [0,"What to do tomorrow?"],
   [1,"Take one task where you copy data out of text by hand. Write a schema with units in field names, null and an evidence field."],
   [0,"And test it on 20 real documents."],
   [1,"And measure per-field accuracy, not just “the JSON parsed”. The difference will surprise you."]
  ],
  read: [
   ["Structured outputs","https://platform.openai.com/docs/guides/structured-outputs","OpenAI docs"],
   ["Tool use overview","https://docs.anthropic.com/en/docs/build-with-claude/tool-use/overview","Anthropic docs"],
   ["Use XML tags to structure prompts","https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/use-xml-tags","Anthropic docs"]
  ],
  before: [
   ["Рассуждение и декомпозиция задач","Separating analysis from answer is the first step toward a strict output format."],
   ["Few-shot и эталоны качества","An example with a filled-in schema is the fastest way to lock in the format."]
  ],
  after: [
   ["Извлечение данных в схему","Applies schemas to long documents and bulk processing."],
   ["Цепочки промптов и итерации","Structured output is the joint between steps in a chain."]
  ],
  see: [
   ["prompt-engineering","Формат вывода и JSON","More formats and exercises on tables and JSON."],
   ["ai-agents","Tool use","How output schemas become tool calls in agents."]
  ]
 },
 narr: ["Привет! Сегодня — структурированный вывод. Когда ответ модели идёт в таблицу, CRM или код, свободный текст не годится. JSON, CSV и таблицы по схеме делают модель *надёжной* частью процесса. Давайте разберёмся, как этого добиться.","Отдел продаж прогоняет через модель 300 записей звонков в день. Результат уходит прямо в CRM. Парсер падает на 7% записей — это видят все. Но хуже другое. // Ещё 4% проходят *молча*. «1,5 млн» стало 1.5, а «перезвонить в пятницу» — датой прошлого года. Как думаете, что опаснее: сломанный JSON или корректный JSON с неверными значениями?","Вот что вы сможете после урока. Проектировать схему: типы, перечисления, единицы в названиях полей, порядок полей. И поле-доказательство. Строить двухуровневую валидацию: сначала синтаксис и схема, потом *бизнес-правила*. С циклом автоматического исправления. // А ещё выбирать механизм и мерить точность по каждому полю. Всё — на примере звонков и CRM.","Первое правило — опишите схему *явно*. Перечислите поля, их типы и допустимые значения. Например, status — одно из NEW, IN_PROGRESS, DONE. А amount — число без пробелов и валюты. Сегодня «amount», завтра «sum», послезавтра «сумма». А парсер такого разнообразия не простит. // Без схемы модель будет варьировать названия полей и форматы.","Дальше заранее решите, что делать с пустыми и спорными значениями. Значения нет, их несколько, они противоречат друг другу. Лучшая практика здесь очень простая. // Для отсутствующих данных — ~null~. А комментарии модель пишет в отдельное поле *notes*. Так модель не заполняет пустоту догадкой. А по notes видно, какие записи проверить руками.","Смотрите на слайд. Слева — заметка менеджера: КП до пятницы, бюджет примерно полтора миллиона, решает финдиректор. Справа — та же информация, разложенная по схеме. Бюджет — число 1500000, а рядом цитата-доказательство. Дата — 2026-10-02, роль — CFO, конкурент упомянут — true. Каждое значение — в своём поле и своём формате. // Такую запись CRM примет *без ручного ввода*.","Следующее правило — только данные. Требуйте вывод без пояснений до и после. Только чистый JSON, ничего лишнего. Одна фраза «вот ваш JSON» — и парсер падает. А в API есть вариант ещё лучше: строгий JSON или вызов инструмента со схемой. // Для автоматизации это *самый надёжный* путь.","Даже с хорошим промптом проверяйте результат *автоматически*. Проверьте 3 вещи: JSON парсится, все поля на месте, значения допустимые. Модель ошибается нечасто, но на 300 записях в день это заметно. А автоматическая проверка занимает миллисекунды. // Если что-то не так — повторный запрос с текстом ошибки. Это страховка, а не недоверие к модели.","Смотрите, как растёт доля верных записей в CRM при 300 звонках в день. Цифры условные, для иллюстрации. Просто «ответь в JSON» — 83%. Схема с типами — 90%. Строгий режим — 93%. А строгий режим плюс бизнес-правила — *99%*. Разница между 83% и 99% — это десятки записей каждый день. // Строгий режим закрывает форму, а бизнес-правила — смысл.","Единицы кладите в название поля: amount_rub, duration_months, discount_pct. Тогда «1,5 млн» однозначно станет 1500000, а не 1.5. Даты — только ISO 8601, а «пятницу» считайте от даты звонка во входе. Категории — короткими кодами из списка: PRICE, TIMING, COMPETITOR. И *порядок* полей важен: цитату evidence ставьте перед вердиктом, чтобы вердикт опирался на неё. // Держите схему плоской, в пределах 15–20 полей. И различайте: «не указано» — это null, а «не применимо» — отдельное значение NONE.","Валидация бывает двух уровней. ~Первый уровень — техника~: JSON парсится, поля на месте, типы верны. Его проверяют JSON Schema или Pydantic за миллисекунды. Второй — *бизнес-правила*: сумма позиций равна итогу, скидка не больше 30%. Именно здесь ловятся тихие ошибки. // При сбое — повторный запрос с текстом ошибки, максимум 2 раза, потом ручная проверка. Часто парсинг почти не сбоит, а точность дат и сумм заметно ниже. Свои цифры получите только из выборки, сверенной человеком.","Вот так выглядит схема карточки звонка целиком. Первым идёт evidence — цитата для бюджета. Потом budget_rub — число или null. Дата следующего шага — в формате год-месяц-день. Возражение — один из кодов: PRICE, TIMING, COMPETITOR или OTHER. Заметьте: у каждого поля есть вариант null. // И в конце *notes* — для комментариев модели.","Теперь кейс из HR, про резюме кандидатов. Рекрутер просил модель: «выпиши основное из резюме». Каждый раз структура была разной, и данные переносили вручную. Тогда сделали JSON-схему из 9 полей с типами. Стаж — числом в месяцах, навыки — массивом из словаря компании, пустое — null. // Теперь резюме загружаются в ATS *автоматически*. Вручную проверяют только записи с notes.","И наконец, типичные ошибки, которые встречаются чаще всего. Не указывать типы и допустимые значения. Разрешать модели *придумывать* значения для пустых полей. Принимать JSON с пояснительным текстом вокруг. // И записывать результат в систему без валидации. Последняя ошибка — самая дорогая. Именно она пускает тихие ошибки прямо в CRM.","А вы замечали, что схема меняет само поведение модели? Явная схема с типами сужает допустимые продолжения до узкого коридора. Строгие режимы идут дальше: они ограничивают генерацию на уровне токенов. Модель физически не может выдать токен, нарушающий схему. // Но это ограничение ~формы, а не смысла~. Модель выберет допустимое значение, даже если в тексте для него нет оснований. Поэтому и нужны null, поле-доказательство и *бизнес-правила*.","Давайте подведём итог. Опишите схему явно: поля, типы, допустимые значения. Заранее решите, что делать с пустыми и спорными значениями. Требуйте только данные, без обрамления. Держите схему плоской и понятной. // Поле-доказательство ставьте перед вердиктом. И *всегда* валидируйте результат перед записью.","Вот и всё. Теперь закрепим: вопросы, тренажёр и лабораторная. Возьмите свой реальный процесс и набросайте для него *схему*. // До встречи!"],
 narr_en: ["Hi! Today it’s structured output. When the output goes into a spreadsheet, a CRM or code, free text won’t do. JSON, CSV and schema-based tables turn the model into a *reliable* part of your workflow. Let’s see how to get there.","A sales team runs 300 call notes a day through a model. The result goes straight into the CRM. The parser fails on 7% of records, and everyone sees it. But here’s the worse part. // Another 4% pass *silently*. “$1.5M” became 1.5, and “call back Friday” became a date last year. What do you think is more dangerous: broken JSON, or valid JSON with wrong values?","Here’s what you’ll be able to do. Design an output schema: types, enums, units in field names, field order. Plus an evidence field. Build two-level validation: syntax and schema first, then *business rules*. With an automatic fix loop. // And pick the right mechanism, then measure accuracy per field.","Rule one: describe the schema *explicitly*. List the fields, their types and allowed values. For example, status is one of NEW, IN_PROGRESS, DONE. And amount is a number with no spaces or currency. Today it’s “amount”, tomorrow “sum”, the day after “total”. Your parser won’t forgive that. // Without a schema, field names and formats will drift.","Next, decide upfront how to handle empty and disputed values. No value, several values, contradictory values. The best practice is simple. // Missing data gets ~null~. And the model’s comments go into a separate *notes* field. That way the model doesn’t fill gaps with guesses. And notes show which records need a human look.","Look at the slide. On the left, a manager’s free-text note. Proposal by Friday, budget “about one and a half million”, the CFO decides. On the right, the same thing as a schema. Budget becomes the number 1500000, with a quote as evidence. Date: 2026-10-02, role: CFO, competitor mentioned: true. Every value sits in its own field and format. // The CRM accepts that record *without manual entry*.","Next rule: data only. No explanations before or after. One line like “here’s your JSON”, and the parser crashes. The API offers even better: strict JSON mode, or a tool call with a schema. // For automation, it’s the *most reliable* choice.","Even with a good prompt, validate the result *automatically*. Check 3 things: the JSON parses, all fields exist, values are allowed. The model rarely slips, but at 300 records a day you’ll notice. And an automatic check takes milliseconds. // If something fails, re-request with the error text.","Watch how the share of correct CRM records grows, at 300 calls a day. The figures are illustrative. Plain “answer in JSON” gives 83%. A schema with types: 90%. Strict mode: 93%. And strict mode plus business rules: *99%*. // Strict mode covers form; business rules cover meaning.","Put units in the field name: amount_usd, duration_months, discount_pct. Then “$1.5M” clearly becomes 1500000, not 1.5. Dates go in ISO 8601; “Friday” counts from the call date you pass in. Categories use short codes from a fixed list: PRICE, TIMING, COMPETITOR. Field *order* matters: put the evidence quote before the verdict it supports. // Keep the schema flat, within 15–20 fields. And “not stated” is null, while “not applicable” is a separate value, NONE.","Validation has two levels. ~Level one is technical~: the JSON parses, fields exist, types are valid. JSON Schema or Pydantic checks that in milliseconds. Level two is *business rules*: items sum to the total, discounts stay within 30%. That’s where silent errors get caught. // On failure, re-request with the error text, at most 2 retries, then manual review. Often parsing almost never fails, while dates and amounts are noticeably less accurate. Your own numbers come only from a human-checked sample.","Here’s the call record schema. First comes evidence, the quote for the budget. Then budget_usd, a number or null. The next step date is in year-month-day format. Objection is one of the codes: PRICE, TIMING, COMPETITOR or OTHER. Notice: every field allows null. // And last, *notes*, for the model’s comments.","A recruiter kept asking the model to “pull out the key points from the résumé”. The structure changed every time, so data was entered by hand. So they built a 9-field JSON schema with types. Experience is a number in months, skills an array from the company dictionary. Missing values are null. // Now résumés load into the ATS *automatically*. Only records with notes get a manual check.","And the common mistakes. Not specifying types and allowed values. Letting the model *invent* values for empty fields. Accepting JSON wrapped in explanatory text. // And writing results into the system without validation. That last one is the most expensive. It lets silent errors straight into the CRM.","Ever noticed how a schema changes the model’s behavior? An explicit schema with types narrows valid continuations to a tight corridor. Strict modes go further and constrain generation at the token level. The model physically can’t emit a token that breaks the schema. // But that constrains ~form, not meaning~. The model will pick an allowed value even with no basis in the text. That’s why you need null, an evidence field and *business rules*.","Let’s sum up. Describe the schema explicitly: fields, types, allowed values. Decide upfront how to handle empty and disputed values. Demand data only, no wrapping. // Put the evidence field before the verdict. And *always* validate before writing to the system.","That’s it for today. Now let’s lock it in: the questions, the practice task and the lab. Take one of your real processes and sketch a *schema* for it. // See you next time!"]
});
