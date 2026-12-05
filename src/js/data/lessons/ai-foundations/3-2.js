/* Урок ai-foundations-3-2 · «Извлечение данных в схему»
   Весь контент урока на двух языках в одном месте:
     ru / en          — основа: lead, разделы s, кейс cs, ошибки err, шаблон tpl, лабораторная lab, тест q, видео…
     x / x_en         — расширенный контент: углублённые разделы, микро-проверки, подкаст, медленный режим, визуалы слайдов
     narr / narr_en   — сценарии озвучки слайдов (*ударение*, // пауза, ~медленно~)
   Файл подгружается лениво (Content.ensure), когда урок открывают или когда нужен поиск/наставник по всем урокам. */
Content.lesson("Извлечение данных в схему", {
 ru: {
  mins: 24,
  lead: "Счета, заявки, резюме, отчёты партнёров — неструктурированные документы, из которых нужны конкретные поля. Извлечение данных — одна из самых окупаемых задач для AI, если выстроить контроль качества.",
  video: [],
  q: "извлечение данных из документов нейросеть таблица",
  s: [
   ["Сначала схема, потом извлечение","Определите поля, типы и форматы до начала работы. Даты — в одном формате, суммы — числом, названия компаний — как в документе. Схема должна быть одинаковой для всей партии."],
   ["Пакетная обработка","Обрабатывайте документы партиями по 5–20 штук с одинаковым промптом. Для больших объёмов — через API и автоматический пайплайн. Каждой записи присваивайте идентификатор исходного файла."],
   ["Уверенность и спорные случаи","Добавьте поле confidence и попросите модель отмечать низкую уверенность: нечитаемый скан, противоречивые значения. Проверяйте вручную только такие записи плюс случайную выборку."],
   ["Контроль качества","Сравните извлечение с ручной разметкой на 20–30 документах. Посчитайте точность по каждому полю. Поля с ошибками — улучшайте инструкции и примеры именно для них."]
  ],
  cs: {
   title: "Первичные документы бухгалтерии",
   before: "Бухгалтер вручную переносил реквизиты из 600 счетов в месяц.",
   after: "Схема из 11 полей, партии по 10 счетов, поле confidence, ручная проверка low-записей и 5% случайных.",
   result: "Точность на контрольной выборке — 97% по суммам, 99% по ИНН; ручная работа сократилась примерно в 5 раз."
  },
  err: ["Менять схему посередине партии","Не связывать запись с исходным файлом","Проверять всё вручную или ничего не проверять","Не измерять точность по полям"],
  tpl: {
   title: "Контроль качества извлечения",
   text: "1. Разметить вручную 30 документов.\n2. Прогнать извлечение.\n3. Для каждого поля посчитать долю совпадений.\n4. Поля с точностью < 95% — добавить правила и пример.\n5. В продакшене: проверять все confidence=low + 5% случайных."
  },
  quiz: [
   ["Как выбрать документы для ручной проверки при обработке 1 000 счетов?",["Проверить все до единого","Проверять только записи, где модель отметила сомнение словами","Записи с низкой уверенностью плюс случайная выборка","Первые 10 обработанных и последние 10, по которым видно, не устала ли модель"],2,"Сочетание целевой и случайной проверки эффективно выявляет ошибки."],
   ["Как измерить качество извлечения?",["Спросить модель, насколько она уверена в каждом поле","Сравнить с ручной разметкой на выборке и посчитать точность по полям","По тому, как быстро модель обработала файлы","По тому, все ли поля заполнены"],1,"Только сравнение с эталоном даёт реальную метрику."],
   ["Точность по полю «дата оплаты» — 80%, остальные — 98%. Что делать?",["Сменить модель на более крупную и дорогую","Уточнить правила и добавить примеры именно для этого поля","Убрать это поле из извлечения","Повысить порог уверенности для всех полей"],1,"Улучшайте точечно — там, где ошибки."]
  ],
  lab: {
   title: "Извлечение из счетов",
   brief: "Извлеките данные из трёх счетов в единую таблицу и опишите, какие записи требуют проверки.",
   input: "Счёт 1: ООО «Вектор», ИНН 7701234567, счёт № 145 от 03.09.2026, сумма 84 000,00 руб., в т.ч. НДС 20% 14 000,00, оплатить до 13.09.2026.\nСчёт 2: ИП Смирнов А.А., ИНН 502912345678, № 17 от 5 сентября, итого 12 500 р., без НДС.\nСчёт 3: «ТехноСнаб» (скан плохого качества), № 9?8, сумма 1 2?0 000, НДС включён.",
   deliver: "Таблица с полями: поставщик, ИНН, номер, дата (ГГГГ-ММ-ДД), сумма числом, НДС числом или null, срок оплаты, confidence, notes.",
   rubric: [["Корректность данных",35,"Суммы числом, даты в формате, ИНН",["84000","12500","2026-09-03","7701234567"]],["Пустые значения",20,"null там, где данных нет",["null","нет"]],["Confidence",25,"Счёт 3 отмечен как low с пояснением",["low","низк","скан","провер"]],["Единый формат",20,"Одинаковая структура для всех записей",["|","таблиц","json"]]],
   ref: "Вектор | 7701234567 | 145 | 2026-09-03 | 84000 | 14000 | 2026-09-13 | high | —\nИП Смирнов А.А. | 502912345678 | 17 | 2026-09-05 (год предположен) | 12500 | null | null | medium | год даты не указан\nТехноСнаб | null | 9?8 | null | null | включён, сумма неизвестна | null | low | нечитаемый скан: номер и сумма требуют проверки по оригиналу"
  }
 },
 en: {
  lead: "Invoices, applications, résumés, partner reports — unstructured documents from which you need specific fields. Data extraction is one of the highest-ROI AI tasks, provided you build quality control.",
  q: "extract data from documents with AI into a table",
  s: [
   ["Schema first, then extraction","Define fields, types and formats before you start. Dates in one format, amounts as numbers, company names as written in the document. The schema must be the same for the whole batch."],
   ["Batch processing","Process documents in batches of 5–20 with the same prompt. For large volumes — via API and an automated pipeline. Give every record the identifier of its source file."],
   ["Confidence and edge cases","Add a confidence field and ask the model to flag low confidence: unreadable scans, conflicting values. Manually check only those records plus a random sample."],
   ["Quality control","Compare extraction with manual labels on 20–30 documents. Compute accuracy per field. For fields with errors, improve the instructions and examples specifically for them."]
  ],
  cs: {
   title: "Accounts payable documents",
   before: "An accountant manually copied details from 600 invoices a month.",
   after: "An 11-field schema, batches of 10 invoices, a confidence field, manual review of low-confidence records and 5% random.",
   result: "Accuracy on the control set: 97% on amounts, 99% on tax IDs; manual work cut about fivefold."
  },
  err: ["Changing the schema mid-batch","Not linking a record to its source file","Checking everything by hand or nothing at all","Not measuring accuracy per field"],
  tpl: {
   title: "Extraction quality control",
   text: "1. Label 30 documents by hand.\n2. Run the extraction.\n3. Compute the match rate for each field.\n4. Fields below 95% — add rules and an example.\n5. In production: review all confidence=low + 5% random."
  },
  quiz: [
   ["How do you choose documents for manual review when processing 1,000 invoices?",["Check every one","Check only records where the model voiced doubt in words","Low-confidence records plus a random sample","The first 10 and the last 10, to see whether the model got tired"],2,"Combining targeted and random checks catches errors efficiently."],
   ["How do you measure extraction quality?",["Ask the model how confident it is in each field","Compare with manual labels on a sample and compute per-field accuracy","By how quickly the model processed the files","By whether every field is filled in"],1,"Only comparison with ground truth gives a real metric."],
   ["“Payment date” accuracy is 80%, other fields 98%. What do you do?",["Switch to a larger, more expensive model","Refine rules and add examples specifically for that field","Drop that field from extraction","Raise the confidence threshold for all fields"],1,"Improve precisely where the errors are."]
  ],
  lab: {
   title: "Extracting from invoices",
   brief: "Extract data from three invoices into one table and state which records need review.",
   input: "Invoice 1: Vector Ltd, Tax ID 7701234567, invoice No. 145 dated 03.09.2026, amount 8,400.00, incl. VAT 20% 1,400.00, due by 13.09.2026.\nInvoice 2: J. Smith (sole trader), Tax ID 502912345678, No. 17 dated 5 September, total 1,250, no VAT.\nInvoice 3: “TechnoSupply” (poor-quality scan), No. 9?8, amount 12?00, VAT included.",
   deliver: "A table with fields: vendor, tax ID, number, date (YYYY-MM-DD), amount as number, VAT as number or null, due date, confidence, notes.",
   rubric: [["Data correctness",35,"Amounts as numbers, dates formatted, tax IDs",["8400","1250","2026-09-03","7701234567"]],["Empty values",20,"null where there is no data",["null","none"]],["Confidence",25,"Invoice 3 flagged low with a reason",["low","scan","review","unread"]],["Consistent format",20,"Same structure for every record",["|","table","json"]]],
   ref: "Vector Ltd | 7701234567 | 145 | 2026-09-03 | 8400 | 1400 | 2026-09-13 | high | —\nJ. Smith | 502912345678 | 17 | 2026-09-05 (year assumed) | 1250 | null | null | medium | year not stated\nTechnoSupply | null | 9?8 | null | null | included, amount unknown | null | low | unreadable scan: number and amount must be checked against the original"
  }
 },
 x: {
  mins: 28,
  hook: "Отдел закупок получает 900 счетов в месяц от 140 поставщиков: PDF, сканы, фото с телефона. Пилот с AI показал 96% правильных полей, но через месяц бухгалтерия нашла 23 платежа, где перепутаны суммы с НДС и без. Как построить извлечение, в котором «96%» означает то, что действительно нужно бизнесу?",
  learn: ["Проектировать схему извлечения с типами, источниками, правилами нормализации, null и перечислениями так, чтобы каждое поле трактовалось однозначно","Встраивать валидацию кодом — форматы, контрольные суммы, бизнес-правила — и маршрутизировать сомнительные записи человеку","Измерять качество по полям с учётом цены ошибки и решать, что автоматизировать, а что оставить на проверке"],
  sx: [
   ["Схема как договор: типы, источники, перечисления","Большая часть ошибок извлечения — не галлюцинации, а неоднозначность схемы. Поле «сумма» — с НДС или без? В рублях или в валюте счёта? Поле «дата» — дата счёта, отгрузки или оплаты? Для каждого поля запишите: тип (строка, число, дата ISO, перечисление), источник («из строки “Итого к оплате”»), правило нормализации («числом, без пробелов, точка как разделитель») и что писать при отсутствии (null, а не пустую строку и не 0). Где возможно, используйте перечисления: валюта из RUB/USD/EUR, статус из «новый/в работе/закрыт» — так модель не изобретёт «частично оплачено вроде бы». В API используйте структурированный вывод или tool use со схемой JSON: это гарантирует форму ответа, но не правильность значений. В рекрутинге та же логика: «опыт_лет» числом с правилом округления и «последняя_должность» дословно, иначе 3 000 резюме невозможно сравнить."],
   ["Валидация и цена ошибки","Общая точность 96% ничего не говорит, пока неясно, какие ошибки стоят денег. Разделите поля по цене ошибки: критичные (сумма, реквизиты, ИНН, срок оплаты), важные (номер договора, назначение платежа) и справочные (адрес, контактное лицо). Для критичных полей добавьте проверки кодом: ИНН — 10 или 12 цифр с верной контрольной суммой, сумма без НДС + НДС = итог с точностью до копейки, дата оплаты не раньше даты счёта, ИНН есть в справочнике контрагентов. Записи, не прошедшие проверку, автоматически уходят на ручную проверку вместе с confidence=low. Такой слой ловит заметную часть ошибок ещё до человека; какую именно, покажет ваша выборка. Цель процесса — не 100% точности модели, а ноль критичных ошибок на выходе."]
  ],
  micro: [
   ["В партии из 300 договоров поле «сумма» в одних записях с НДС, в других без. Корень проблемы?",["Модель плохо читает","В схеме не задано, какую сумму брать и из какой строки","Слишком большая партия"],1,"Неоднозначное определение поля даёт неоднородные данные."],
   ["Вы обработали 400 резюме, и по одному у нанимающего менеджера возникли вопросы. Что позволит быстро разобраться?",["Идентификатор исходного файла в каждой записи","Порядковый номер строки в таблице","Имя кандидата"],0,"Связь с файлом сразу открывает оригинал; имена повторяются, а порядок строк меняется при сортировке."],
   ["В счёте сумма цифрами и прописью не совпадает. Как должна поступить модель?",["Взять сумму цифрами","Указать значение, поставить confidence=low и описать расхождение в notes","Взять среднее двух значений"],1,"Противоречие — повод для ручной проверки, а не для молчаливого выбора."],
   ["Точность по полю «ИНН» — 99%, по «дате оплаты» — 81%. Куда вложить время на улучшение?",["Равномерно во все поля","В дату оплаты: правило источника, формат и пример","В ИНН — это поле важнее"],1,"Улучшения делают адресно — там, где ошибок больше всего."],
   ["Поле «статус заявки» модель заполняет вариантами «в процессе», «в работе», «обрабатывается». Как исправить?",["Попросить писать короче","Сделать поле перечислением с фиксированным списком значений и правилом выбора","Удалить поле при постобработке"],1,"Перечисление задаёт закрытый список и убирает разнобой."],
   ["Какая проверка ловит перепутанные суммы с НДС и без НДС без участия человека?",["Проверка длины строки","Сверка кодом: сумма без НДС + НДС = итог","Вопрос модели, уверена ли она"],1,"Арифметическое бизнес-правило детерминированно ловит перестановку полей."]
  ],
  why: ["Извлечение хорошо получается у моделей, потому что это узкая задача: ответ уже есть в документе, его нужно найти и привести к формату, а не сочинить. Качество определяется однозначностью инструкции: чем точнее описаны тип, источник и правило нормализации поля, тем меньше у модели пространства для догадок. Структурированный вывод и tool use со схемой снимают проблему формата — битый JSON, лишние поля — и освобождают внимание для содержания. Валидация кодом дополняет модель там, где она слаба: арифметика, контрольные суммы, сверка со справочниками.","Границы: схема гарантирует форму, а не истинность — корректный JSON с перепутанными полями остаётся ошибкой. Плохие сканы, рукописные значения и нестандартные шаблоны заметно снижают точность, для них нужна маршрутизация на человека. Если документов немного (10–20 в месяц), настройка схемы, валидации и контроля может не окупиться. А точность, измеренная на 30 документах одних поставщиков, не переносится на новых: при смене источников повторяйте контрольную разметку."],
  edge: [
   ["А что если у одного поставщика три разных шаблона счетов?","Не заводите отдельную схему под шаблон — схема одна. Добавьте в инструкцию подсказки по источнику («итог может называться “Всего к оплате” или “Итого с НДС”») и по одному примеру из каждого шаблона. Считайте точность в разрезе поставщиков, чтобы провал одного шаблона был виден сразу."],
   ["А что если в документе несколько кандидатов на одно поле, например три даты?","Запишите в схеме правило выбора: «дата счёта — рядом с номером в заголовке, не дата отгрузки». Если правило не срабатывает, модель ставит confidence=low и перечисляет кандидатов в notes. Если ситуация частая — возможно, нужны два отдельных поля."],
   ["А что если один документ — это много записей, например счёт на 40 позиций?","Сделайте вложенную схему: шапка счёта + массив позиций. Добавьте проверку, что сумма по позициям равна итогу. Очень длинные спецификации извлекайте частями и сверяйте число строк с оригиналом."],
   ["А что если данные персональные — паспорта, медицинские справки?","Сначала проверьте, разрешает ли политика компании отправку таких данных в выбранный сервис; для чувствительных данных нужен корпоративный тариф или локальная модель. Извлекайте только поля, реально нужные процессу. Логи с исходными документами храните по тем же правилам, что и оригиналы."]
  ],
  err2: ["Оставлять поля неоднозначными («сумма», «дата») без правила источника и нормализации","Считать, что структурированный вывод гарантирует правильные значения, и не добавлять проверок кодом","Оценивать качество одной общей цифрой без разбивки по полям и по цене ошибки"],
  tpl2: [
   {title:"Спецификация поля схемы",text:"Поле: {{имя_поля}}\nТип: {{строка / число / дата ГГГГ-ММ-ДД / перечисление: [значения]}}\nИсточник в документе: {{где искать и как может называться}}\nНормализация: {{формат, единицы, округление}}\nЕсли кандидатов несколько: {{правило выбора}}\nЕсли значения нет: null\nЦена ошибки: {{критичное / важное / справочное}}\nПроверка кодом: {{формат, контрольная сумма, сверка с другим полем}}\nПример: {{фрагмент документа}} → {{значение}}"},
   {title:"Промпт извлечения с флагами",text:"Извлеки данные из <документ> строго по схеме в <схема>.\nПравила:\n- Значение бери только из документа; не вычисляй и не додумывай.\n- Нет значения — null. Неразборчиво — null и пометка в notes.\n- Имена полей с сомнениями перечисли в uncertain_fields.\n- confidence: high — всё найдено однозначно; medium — есть предположения; low — противоречия или нечитаемые места.\n- source_file: {{имя_файла}}.\nВерни только JSON без пояснений."}
  ],
  quiz2: [
   ["После запуска извлечения из 900 счетов общая точность 96%, но в 23 платежах перепутаны суммы с НДС и без. Какое изменение даст наибольший эффект?",["Перейти на более дорогую модель","Разделить и однозначно определить поля сумм и добавить проверку кодом «без НДС + НДС = итог» с отправкой несовпадений на ручную проверку","Увеличить случайную выборку для ручной проверки до 50% счетов и вручную исправлять каждую найденную ошибку в суммах НДС и итога","Убрать поле НДС из схемы"],1,"Причина — неоднозначность схемы, а арифметическое правило ловит ошибку автоматически."],
   ["HR извлекает из 2 000 резюме «опыт в годах». Встречаются «2019 — н.в.», «3,5 года», «с 2021». Что нужно в схеме?",["Тип «строка» — пусть модель копирует как есть, а аналитики сами разберутся в форматах при построении отчёта","Тип «число», правило расчёта от даты начала до текущей даты с округлением до 0,5 и пример для каждого формата","Убрать поле","Попросить модель выбрать самый частый формат и приводить к нему остальные"],1,"Нормализация с правилом и примерами делает поле сравнимым."],
   ["Структурированный вывод через API всегда даёт валидный JSON. Что это значит для контроля качества?",["Контроль качества больше не нужен","Формат можно не проверять, но значения всё равно нужно сверять с эталоном и валидировать правилами","Можно не хранить ссылку на исходный файл, раз все значения уже лежат в проверенной структуре","Точность автоматически выше 99%"],1,"Схема гарантирует форму, а не правильность значений."]
  ],
  quizWhy: [
   {why:["Сплошная проверка съедает всю экономию от автоматизации.","Модель часто ошибается уверенно, без слов сомнения, — такой фильтр пропустит ошибки.","","Первые 10 — нерепрезентативная выборка, она не покрывает сомнительные записи."],sec:2},
   {why:["У модели нет эталона, объективно оценить себя она не может.","","Скорость не связана с правильностью значений.","Заполненное поле ещё не значит верное: значение может быть взято не оттуда."],sec:3},
   {why:["Смена модели без адресной работы над полем может не решить проблему.","","Удаление поля ломает процесс, которому оно нужно.","Проблема в одном поле: общий порог отправит на проверку лишнее, а правила для даты оплаты не улучшит."],sec:3},
   {why:["Дорогая модель не исправит неоднозначное определение поля.","","Большая выборка дорога и ловит ошибки лишь случайно.","Поле НДС нужно бухгалтерии, удаление ломает учёт."],sec:5},
   {why:["Строки в разных форматах нельзя сравнивать и сортировать.","","Поле нужно для отбора кандидатов.","«Самый частый формат» не определяет правило расчёта для «2019 — н.в.» и «с 2021» — значения останутся несравнимыми."],sec:4},
   {why:["Валидный JSON может содержать неверные значения.","","Ссылка на исходник нужна для разбора ошибок независимо от формата.","Формат не влияет на правильность извлечённых значений."],sec:4}
  ],
  slow: {
   analogy: "Представьте, что вы раздали анкету 100 людям без инструкций: один пишет дату «5 мая», другой «05.05», третий «весной». Собрать это в таблицу — мука. Если в анкете есть клеточки «ДД.ММ.ГГГГ» и варианты для галочки, всё сходится сразу. Схема для модели — такая анкета с клеточками, а проверки — человек, который смотрит, сходится ли сумма.",
   steps: ["Решите, какие поля нужны и в каком виде: даты, суммы, варианты из списка.","Для каждого поля напишите, где его искать и что делать, если его нет.","Прогоните 20–30 документов и сверьте с тем, что заполнили вручную.","Настройте, чтобы сомнительные записи и несходящиеся суммы попадали к человеку."],
   faq: [["Нужно ли программировать?","Для 10–50 документов — нет, хватит чата и таблицы. Для сотен в месяц удобнее API или no-code сервис."],["Что такое confidence?","Отметка модели «насколько я уверена». Помогает выбрать, что проверять вручную, но не заменяет проверку."],["Почему null, а не пустая клетка?","null явно говорит «данных нет». Пустая строка или 0 легко путаются с настоящим значением."]]
  },
  viz: [
   {kind:"code",title:"Фрагмент схемы счёта",text:"{\n  \"source_file\": \"string\",\n  \"vendor_inn\": \"string, 10 или 12 цифр\",\n  \"invoice_date\": \"YYYY-MM-DD\",\n  \"amount_net\": \"number | null\",\n  \"vat\": \"number | null\",\n  \"amount_total\": \"number\",\n  \"currency\": \"RUB | USD | EUR\",\n  \"confidence\": \"high | medium | low\"\n}"},
   {kind:"table",title:"Поля по цене ошибки",head:["Класс","Поля","Контроль"],rows:[["Критичные","сумма, ИНН, срок оплаты","проверка кодом + все low + выборка"],["Важные","номер договора, назначение","все low + 5% выборка"],["Справочные","адрес, контакт","выборочно раз в месяц"]]},
   {kind:"chart",title:"Доля ошибок, пойманных до ручной проверки",labels:["Без проверок","Формат","+ контрольные суммы","+ бизнес-правила"],values:[0,22,51,74],unit:"%",note:"Слой валидации кодом отсекает большую часть критичных ошибок."}
  ],
  pod: [
   [1,"Смотри: у закупок 900 счетов в месяц. Запустили AI-извлечение, точность 96%. Все довольны."],
   [0,"Звучит хорошо. В чём подвох?"],
   [1,"Через месяц бухгалтерия нашла 23 платежа, где перепутаны суммы с НДС и без."],
   [0,"То есть 96% — неправда?"],
   [1,"Правда, но не про то. Большинство полей простые — номер, дата. А ошибки сидели в самом дорогом поле."],
   [0,"Так ошиблась модель или кто?"],
   [1,"Схема. Поле называлось «сумма» — без уточнения, брать строку «Итого» или «Всего без НДС»."],
   [0,"Подожди, но это же очевидно — сумма к оплате."],
   [1,"Тебе очевидно. У 140 поставщиков разные шаблоны, и в половине строка без НДС стоит ниже итоговой."],
   [0,"Ладно. Как чинить?"],
   [1,"Три поля вместо одного: без НДС, НДС, итог. Для каждого — откуда брать и как нормализовать. И проверка кодом: первое плюс второе равно третьему."],
   [0,"Кодом? Я думала, модель сама проверит."],
   [1,"Арифметику надёжнее считать формулой. Модель хороша в поиске значения, а сложение — работа таблицы."],
   [0,"Угу. А structured outputs? Говорят, там всё гарантировано."],
   [1,"Гарантирован формат. Валидный JSON с перепутанными суммами — всё ещё ошибка, просто аккуратно оформленная."],
   [0,"Сильно. А плохие сканы?"],
   [1,"Правило: неразборчиво — null и пометка. Плюс confidence. Всё low уходит человеку."],
   [0,"Не согласна. Модель часто уверена как раз тогда, когда ошибается."],
   [1,"Верно, поэтому confidence не единственный фильтр. Есть случайная выборка и проверки кодом: ИНН с контрольной суммой, дата оплаты не раньше даты счёта."],
   [0,"И сколько ошибок доходит до человека?"],
   [1,"У нас валидация отсекала около трёх четвертей ошибок до ручной проверки. Цель — ноль критичных на выходе, а не сто процентов у модели."],
   [0,"А если у поставщика три разных шаблона?"],
   [1,"Схема всё равно одна. Добавляем подсказки, как поле может называться, и по примеру на шаблон. И считаем точность по поставщикам."],
   [0,"Какая типичная ошибка, кроме неоднозначных полей?"],
   [1,"Одна общая цифра точности. Считать надо по каждому полю и с учётом цены ошибки. Ошибка в адресе и ошибка в сумме — разные вещи."],
   [0,"А в HR то же самое?"],
   [1,"Да. «Опыт в годах» — число с правилом, как считать «2019 — н.в.». Иначе три тысячи резюме не сравнить."],
   [0,"Итог?"],
   [1,"Пропишите каждое поле: тип, источник, нормализация, null. Разделите поля по цене ошибки и добавьте хотя бы одну проверку кодом на критичное."],
   [0,"Завтра разберу наш шаблон заявок. Подозреваю, «дата» там означает три разные вещи."]
  ],
  read: [
   ["Structured outputs — структурированный вывод","https://platform.openai.com/docs/guides/structured-outputs","OpenAI, документация"],
   ["Tool use — вызов инструментов со схемой","https://docs.anthropic.com/en/docs/build-with-claude/tool-use/overview","Anthropic, документация"],
   ["Define success and build evaluations","https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests","Anthropic, документация"]
  ],
  before: [
   ["Структурированный вывод","Даёт базу по JSON и таблицам, на которой строится схема извлечения."],
   ["Длинные документы","Учит проверять чтение и находить данные в больших документах до их извлечения."]
  ],
  after: [
   ["Таблицы и расчёты","Покажет, как считать и анализировать извлечённые данные без арифметических ошибок."],
   ["Оценка качества: evals","Превратит контрольную разметку в систематическую оценку пайплайна."]
  ],
  see: [
   ["prompt-engineering","Формат вывода и JSON","Глубже о форматах вывода и приёмах стабильного JSON."],
   ["ai-agents","Tool use","Как запускать извлечение со схемой через API в автоматическом пайплайне."]
  ]
 },
 x_en: {
  mins: 28,
  hook: "Procurement receives 900 invoices a month from 140 vendors: PDFs, scans, phone photos. An AI pilot showed 96% of fields correct, but a month later accounting found 23 payments where amounts with and without VAT were swapped. How do you build extraction where “96%” means what the business actually needs?",
  learn: ["Design an extraction schema with types, sources, normalization rules, null and enums so every field has exactly one interpretation","Add validation in code — formats, checksums, business rules — and route doubtful records to a human","Measure quality per field weighted by the cost of error and decide what to automate and what to keep under review"],
  sx: [
   ["The schema as a contract: types, sources, enums","Most extraction errors aren’t hallucinations but schema ambiguity. Is “amount” with or without VAT? In local currency or the invoice currency? Is “date” the invoice date, shipping date or due date? For every field write down: type (string, number, ISO date, enum), source (“from the ‘Total due’ line”), normalization rule (“as a number, no spaces, dot as decimal separator”) and what to write when absent (null — not an empty string and not 0). Use enums wherever possible: currency from USD/EUR/GBP, status from “new/in progress/closed” — so the model can’t invent “sort of partially paid”. Via API, use structured outputs or tool use with a JSON schema: it guarantees the shape of the answer, not the correctness of values. Recruiting follows the same logic: “years_experience” as a number with a rounding rule and “last_title” verbatim, or 3,000 résumés can’t be compared."],
   ["Validation and the cost of error","Overall accuracy of 96% says nothing until you know which errors cost money. Split fields by cost of error: critical (amount, bank details, tax ID, due date), important (contract number, payment purpose) and reference (address, contact person). For critical fields add checks in code: tax ID has the right length and a valid checksum, net + VAT = total to the cent, due date not earlier than invoice date, tax ID exists in the vendor master. Records that fail go to manual review automatically, along with confidence=low. This layer catches a noticeable share of extraction errors before a human sees them; your sample will show how much. The goal isn’t 100% model accuracy — it’s zero critical errors at the output of the process."]
  ],
  micro: [
   ["In a batch of 300 contracts, “amount” includes VAT in some records and not in others. Root cause?",["The model reads poorly","The schema doesn’t specify which amount to take and from which line","The batch is too large"],1,"An ambiguous field definition yields inconsistent data."],
   ["You processed 400 résumés and a hiring manager has questions about one. What lets you sort it out fast?",["A source-file identifier in every record","The row number in the table","The candidate’s name"],0,"A file link opens the original immediately; names repeat and row order changes when sorted."],
   ["On an invoice the amount in figures and in words don’t match. What should the model do?",["Take the amount in figures","Give a value, set confidence=low and describe the mismatch in notes","Take the average of both"],1,"A contradiction is a reason for manual review, not a silent choice."],
   ["Accuracy on “tax ID” is 99%, on “due date” 81%. Where do you invest time improving instructions?",["Evenly across all fields","In due date: source rule, format and an example","In tax ID — it matters more"],1,"Improvements are targeted — where the errors are."],
   ["The model fills “request status” with “in progress”, “being handled”, “processing”. How do you fix it?",["Ask it to be shorter","Make the field an enum with a fixed list of values and a selection rule","Drop the field in post-processing"],1,"An enum sets a closed list and removes the variation."],
   ["Which check catches swapped net and gross amounts without a human?",["A string length check","A code check: net + VAT = total","Asking the model whether it’s sure"],1,"An arithmetic business rule deterministically catches swapped fields."]
  ],
  why: ["Models are good at extraction because it’s a narrow task: the answer is already in the document; it needs to be found and formatted, not invented. Quality is set by how unambiguous the instruction is: the more precisely a field’s type, source and normalization are defined, the less room the model has to guess. Structured outputs and tool use with a schema remove format problems — broken JSON, extra fields — and free attention for content. Validation in code complements the model where it’s weak: arithmetic, checksums, lookups against master data.","Limits: a schema guarantees shape, not truth — valid JSON with swapped fields is still an error. Poor scans, handwritten values and non-standard templates noticeably reduce accuracy and need routing to a human. With few documents (10–20 a month), setting up a schema, validation and QA may not pay off. And accuracy measured on 30 documents from some vendors doesn’t transfer to new ones: when sources change, redo the control labeling."],
  edge: [
   ["What if one vendor uses three different invoice templates?","Don’t create a schema per template — keep one schema. Add source hints to the instruction (“the total may be labeled ‘Amount due’ or ‘Total incl. VAT’”) and one example from each template. Track accuracy per vendor so a failing template shows up at once."],
   ["What if a document has several candidates for one field, say three dates?","Write a selection rule into the schema: “invoice date — next to the invoice number in the header, not the shipping date”. If the rule doesn’t resolve it, the model sets confidence=low and lists the candidates in notes. If it happens often, you probably need two separate fields."],
   ["What if one document is many records, like an invoice with 40 line items?","Use a nested schema: invoice header + an array of line items. Add a check that the sum of lines equals the total. For very long specs, extract lines in parts and reconcile the row count with the original."],
   ["What if the data is personal — passports, medical certificates?","First check whether company policy allows sending such data to the chosen service; sensitive data needs an enterprise plan or a local model. Extract only the fields the process actually needs. Store logs with source documents under the same rules as the originals."]
  ],
  err2: ["Leaving fields ambiguous (“amount”, “date”) without a source and normalization rule","Assuming structured outputs guarantee correct values and adding no code checks","Judging quality by one overall number without breaking it down by field and cost of error"],
  tpl2: [
   {title:"Schema field spec",text:"Field: {{field_name}}\nType: {{string / number / date YYYY-MM-DD / enum: [values]}}\nSource in document: {{where to look and how it may be labeled}}\nNormalization: {{format, units, rounding}}\nIf several candidates: {{selection rule}}\nIf absent: null\nCost of error: {{critical / important / reference}}\nCode check: {{format, checksum, cross-field reconciliation}}\nExample: {{document snippet}} → {{value}}"},
   {title:"Extraction prompt with flags",text:"Extract data from <document> strictly per the schema in <schema>.\nRules:\n- Take values only from the document; don’t compute or infer.\n- No value — null. Illegible — null plus a note in notes.\n- List names of doubtful fields in uncertain_fields.\n- confidence: high — everything found unambiguously; medium — some assumptions; low — contradictions or illegible spots.\n- source_file: {{file_name}}.\nReturn JSON only, no commentary."}
  ],
  quiz2: [
   ["After launching extraction on 900 invoices, overall accuracy is 96%, but 23 payments have net and gross amounts swapped. Which change has the biggest effect?",["Move to a more expensive model","Split and unambiguously define the amount fields and add a code check “net + VAT = total” that routes mismatches to manual review","Raise the random review sample to 50% of invoices and manually fix every error found in the VAT and total amounts","Remove the VAT field from the schema"],1,"The cause is schema ambiguity, and an arithmetic rule catches the error automatically."],
   ["HR extracts “years of experience” from 2,000 résumés. Entries include “2019 — present”, “3.5 years”, “since 2021”. What does the schema need?",["Type “string” — let the model copy as is, and analysts will sort out the formats when building the report","Type “number”, a rule computing from the start date to today rounded to 0.5, and an example for each format","Drop the field","Ask the model to pick the most common format and convert the rest to it"],1,"Normalization with a rule and examples makes the field comparable."],
   ["Structured outputs via API always return valid JSON. What does that mean for quality control?",["QA is no longer needed","You can skip format checks, but values still need comparison with ground truth and rule validation","You no longer need a link to the source file, since all values sit in a validated structure","Accuracy is automatically above 99%"],1,"A schema guarantees shape, not correct values."]
  ],
  quizWhy: [
   {why:["Checking everything eats all the savings from automation.","The model is often confidently wrong, without words of doubt — this filter will miss errors.","","The first 10 aren’t a representative sample and don’t cover doubtful records."],sec:2},
   {why:["The model has no ground truth and can’t judge itself objectively.","","Speed has nothing to do with correct values.","A filled field isn’t necessarily correct: the value may come from the wrong place."],sec:3},
   {why:["Switching models without targeted work on the field may not fix it.","","Deleting the field breaks the process that needs it.","The problem is in one field: a global threshold sends extra records to review and doesn’t improve the payment-date rules."],sec:3},
   {why:["A pricier model won’t fix an ambiguous field definition.","","A bigger sample is costly and catches errors only by chance.","Accounting needs the VAT field; removing it breaks bookkeeping."],sec:5},
   {why:["Strings in different formats can’t be compared or sorted.","","The field is needed to screen candidates.","“The most common format” doesn’t define how to compute “2019 – present” or “since 2021” — values stay incomparable."],sec:4},
   {why:["Valid JSON can still contain wrong values.","","A source link is needed to investigate errors regardless of format.","Format doesn’t affect the correctness of extracted values."],sec:4}
  ],
  slow: {
   analogy: "Imagine handing a form to 100 people with no instructions: one writes the date as “May 5”, another “05/05”, a third “spring”. Turning that into a table is misery. If the form has boxes for “DD.MM.YYYY” and tick-box options, everything lines up at once. A schema is that form with boxes for the model, and checks are the person who sees whether the totals add up.",
   steps: ["Decide which fields you need and in what form: dates, amounts, options from a list.","For each field, write where to find it and what to do if it’s missing.","Run 20–30 documents and compare with what you filled in by hand.","Set it up so doubtful records and totals that don’t add up go to a person."],
   faq: [["Do I need to code?","For 10–50 documents, no — a chat and a spreadsheet are enough. For hundreds a month, an API or a no-code tool is easier."],["What is confidence?","The model’s own mark of “how sure I am”. It helps pick what to review by hand but doesn’t replace review."],["Why null and not an empty cell?","null says “no data” explicitly. An empty string or 0 is easily confused with a real value."]]
  },
  viz: [
   {kind:"code",title:"Invoice schema excerpt",text:"{\n  \"source_file\": \"string\",\n  \"vendor_tax_id\": \"string, valid checksum\",\n  \"invoice_date\": \"YYYY-MM-DD\",\n  \"amount_net\": \"number | null\",\n  \"vat\": \"number | null\",\n  \"amount_total\": \"number\",\n  \"currency\": \"USD | EUR | GBP\",\n  \"confidence\": \"high | medium | low\"\n}"},
   {kind:"table",title:"Fields by cost of error",head:["Class","Fields","Control"],rows:[["Critical","amount, tax ID, due date","code checks + all low + sample"],["Important","contract no., payment purpose","all low + 5% sample"],["Reference","address, contact","spot checks monthly"]]},
   {kind:"chart",title:"Share of errors caught before manual review",labels:["No checks","Format","+ checksums","+ business rules"],values:[0,22,51,74],unit:"%",note:"A code validation layer filters out most critical errors."}
  ],
  pod: [
   [1,"Look: procurement gets 900 invoices a month. They launched AI extraction, 96% accuracy. Everyone’s happy."],
   [0,"Sounds good. What’s the catch?"],
   [1,"A month later accounting found 23 payments with net and gross amounts swapped."],
   [0,"So the 96% was a lie?"],
   [1,"It was true, just not about the right thing. Most fields are easy — number, date. The errors sat in the most expensive field."],
   [0,"So who got it wrong, the model?"],
   [1,"The schema. The field was called “amount” — no word on whether to take the “Total” line or the “Net” line."],
   [0,"Hold on, that’s obvious — the amount due."],
   [1,"Obvious to you. 140 vendors have different templates, and in half of them the net line sits below the total."],
   [0,"Fine. How do you fix it?"],
   [1,"Three fields instead of one: net, VAT, total. For each — where to take it and how to normalize. And a code check: the first plus the second equals the third."],
   [0,"In code? I thought the model would check itself."],
   [1,"Arithmetic is safer in a formula. The model is good at finding values; adding them up is a spreadsheet’s job."],
   [0,"Mm-hm. What about structured outputs? I hear everything’s guaranteed there."],
   [1,"The format is guaranteed. Valid JSON with swapped amounts is still an error, just neatly formatted."],
   [0,"Good point. What about bad scans?"],
   [1,"Rule: illegible — null plus a note. Plus confidence. Everything low goes to a person."],
   [0,"I disagree. Models are often confident exactly when they’re wrong."],
   [1,"True, so confidence isn’t the only filter. There’s a random sample and code checks: tax ID checksum, due date not before the invoice date."],
   [0,"So how many errors reach a human?"],
   [1,"For us, validation caught about three quarters of errors before manual review. The goal is zero critical errors at the output, not a perfect model."],
   [0,"What if a vendor has three different templates?"],
   [1,"Still one schema. Add hints on how the field may be labeled and one example per template. And track accuracy per vendor."],
   [0,"What’s a typical mistake besides ambiguous fields?"],
   [1,"One overall accuracy number. You need it per field and weighted by cost of error. A wrong address and a wrong amount are different things."],
   [0,"Is it the same in HR?"],
   [1,"Yes. “Years of experience” is a number with a rule for “2019 — present”. Otherwise three thousand résumés can’t be compared."],
   [0,"Bottom line?"],
   [1,"Spec every field: type, source, normalization, null. Split fields by cost of error and add at least one code check on the critical ones."],
   [0,"Tomorrow I’ll go through our request template. I suspect “date” means three different things there."]
  ],
  read: [
   ["Structured outputs","https://platform.openai.com/docs/guides/structured-outputs","OpenAI docs"],
   ["Tool use overview","https://docs.anthropic.com/en/docs/build-with-claude/tool-use/overview","Anthropic docs"],
   ["Define success and build evaluations","https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests","Anthropic docs"]
  ],
  before: [
   ["Структурированный вывод","Covers the JSON and table basics an extraction schema is built on."],
   ["Длинные документы","Teaches you to verify the read and locate data in large documents before extracting it."]
  ],
  after: [
   ["Таблицы и расчёты","Shows how to compute and analyze extracted data without arithmetic errors."],
   ["Оценка качества: evals","Turns control labeling into a systematic evaluation of the pipeline."]
  ],
  see: [
   ["prompt-engineering","Формат вывода и JSON","Deeper on output formats and techniques for stable JSON."],
   ["ai-agents","Tool use","How to run schema-based extraction through an API in an automated pipeline."]
  ]
 },
 narr: ["Привет! Сегодня учимся извлекать данные в схему. Счета, заявки, резюме, отчёты партнёров — из них нужны конкретные поля. // Это одна из самых *окупаемых* задач для AI. Если выстроить контроль качества.","Представьте отдел закупок. 900 счетов в месяц от 140 поставщиков. PDF, сканы, фото с телефона. Пилот с AI показал 96% правильных полей. Звучит отлично, правда? А через месяц бухгалтерия нашла 23 платежа с ошибкой. Там перепутаны суммы с НДС и без. И это именно те поля, которые стоят денег. // Как сделать, чтобы «96%» значило то, что *реально* нужно бизнесу?","Вот что вы сможете после урока. Первое — проектировать схему извлечения. С типами, источниками, правилами нормализации, null и перечислениями. Так, чтобы каждое поле трактовалось *однозначно*. Второе — встраивать валидацию кодом: форматы, контрольные суммы, бизнес-правила. И отправлять сомнительные записи человеку. Третье — измерять качество по полям с учётом цены ошибки. И решать, что автоматизировать, а что оставить на проверке.","Главное правило: сначала схема, потом извлечение. Определите поля, типы и форматы *до* начала работы. Даты — в одном формате. Суммы — числом. Названия компаний — как в документе. // И схема должна быть одинаковой для всей партии. Иначе записи из разных документов не сложатся в одну таблицу.","Дальше — пакетная обработка. Берите партии по 5–20 документов с одним и тем же промптом. Одинаковый промпт на всю партию даёт одинаковый формат ответа. Для больших объёмов нужен API и автоматический пайплайн. И ещё одна важная деталь. // Каждой записи присваивайте ~идентификатор исходного файла~. Тогда любую запись легко *сверить* с оригиналом.","Вот фрагмент схемы счёта. Смотрите, у каждого поля свой тип. Дата — строго в формате YYYY-MM-DD. ИНН — строка из 10 или 12 цифр. Сумма без НДС и сам НДС могут быть null. А итоговая сумма обязательна. Валюта — только RUB, USD или EUR. // И отдельное поле *confidence*: high, medium или low.","Про поле confidence поговорим подробнее. Попросите модель честно отмечать низкую уверенность. Например, скан нечитаемый. Или значения в документе противоречат друг другу. // Вручную проверяйте только такие записи. Плюс *случайную* выборку. Так вы не тратите время на уверенные записи. А внимание человека уходит туда, где риск выше.","Как понять, что извлечение работает? Сравните его с ручной разметкой на 20–30 документах. Посчитайте точность по *каждому* полю отдельно. Одна общая цифра тут мало что скажет. Ошибки обычно прячутся в двух-трёх конкретных полях. // Нашли слабые поля? Улучшайте инструкции и примеры именно для них.","Теперь таблица: поля по цене ошибки. Критичные — сумма, ИНН, срок оплаты. Их проверяем кодом, плюс все low-записи и выборка. Важные — номер договора и назначение платежа. Для них все low и 5% выборки. Справочные — адрес и контакт. // Их достаточно проверять *выборочно* раз в месяц.","Большая часть ошибок извлечения — не галлюцинации. // Это *неоднозначность* схемы. Поле «сумма» — с НДС или без? В рублях или в валюте счёта? Поле «дата» — это дата счёта, отгрузки или оплаты? Для каждого поля запишите тип, источник и правило нормализации. И что писать при отсутствии: null, а не пустую строку и не 0. Где можно, используйте перечисления: валюта из RUB, USD, EUR. Тогда модель не изобретёт «частично оплачено вроде бы». В API берите структурированный вывод или tool use со схемой JSON. ~Это гарантирует форму ответа, но не правильность значений~.","Общая точность 96% ничего не говорит. Пока неясно, какие ошибки стоят *денег*. Для критичных полей добавьте проверки кодом. ИНН — 10 или 12 цифр с верной контрольной суммой. Сумма без НДС плюс НДС равна итогу до копейки. Дата оплаты не раньше даты счёта. ИНН есть в справочнике контрагентов. Не прошла запись проверку — она уходит человеку вместе с low. Такой слой ловит заметную часть ошибок ещё до человека. Какую именно, покажет ваша выборка. // Цель — не 100% точности модели, а ноль критичных ошибок на выходе.","Посмотрите, сколько ошибок ловится ещё до ручной проверки. Цифры условные, для иллюстрации. Каждый столбик добавляет новый слой проверок кодом. Без проверок — 0%. Проверка формата ловит 22%. Это даты, длина ИНН, числа вместо текста. Добавляем контрольные суммы — уже 51%. А с бизнес-правилами — *74%*. // Слой валидации кодом отсекает большую часть критичных ошибок.","История из бухгалтерии. Бухгалтер вручную переносил реквизиты из 600 счетов в месяц. Что сделали? Схема из 11 полей и партии по 10 счетов. Партии по 10 — как раз в рекомендованном диапазоне. Добавили поле confidence. Вручную проверяли low-записи и 5% случайных. // Результат на контрольной выборке: 97% по суммам, 99% по ИНН. А ручной работы стало примерно в *5 раз* меньше.","Теперь типичные ошибки. Менять схему посередине партии. Не связывать запись с исходным файлом. Проверять всё вручную — или не проверять ничего. И не измерять точность *по полям*. Каждая из них тихо портит качество данных. А узнаёте вы об этом слишком поздно. // А вы уже считаете точность по каждому полю?","Почему это работает? Извлечение — узкая задача. Ответ уже есть в документе. Его нужно найти и привести к формату, а не *сочинить*. Качество зависит от однозначности инструкции. Чем точнее описаны тип, источник и нормализация, тем меньше места для догадок. Структурированный вывод снимает проблемы формата: битый JSON, лишние поля. // А код страхует модель там, где она слаба: арифметика, контрольные суммы, справочники. Модель ищет и нормализует, код считает и сверяет.","Соберём главное. Сначала схема, потом извлечение. Партии по 5–20 документов с одинаковым промптом. Поле confidence для спорных случаев. Контроль качества на 20–30 документах с ручной *разметкой*. // И помните про цену ошибки. Критичные поля всегда проверяйте кодом.","Это основа урока. Теперь закрепим: ответьте на вопросы, попробуйте тренажёр и сдайте лабораторную. Начните со *схемы* для своих документов: поля, типы, форматы. До встречи!"],
 narr_en: ["Hi there! Today we’re extracting data into a schema. Invoices, applications, résumés, partner reports — you need specific fields from them. // It’s one of the highest-ROI tasks for AI. As long as you build *quality control*.","Picture a procurement team. 900 invoices a month from 140 vendors. PDFs, scans, phone photos. An AI pilot showed 96% of fields correct. Sounds great, right? But a month later, accounting found 23 payments with errors. Amounts with and without VAT were swapped. // So how do you make “96%” mean what the business *actually* needs?","Here’s what you’ll be able to do after this lesson. First, design an extraction schema. With types, sources, normalization rules, null and enums. So that every field has exactly *one* interpretation. Second, add validation in code: formats, checksums, business rules. And route doubtful records to a human. Third, measure quality per field, weighted by the cost of error. And decide what to automate and what to keep under review.","The main rule: schema first, then extraction. Define fields, types and formats *before* you start. Dates in one format. Amounts as numbers. Company names as written in the document. // And the schema stays the same for the whole batch.","Next: batch processing. Work in batches of 5–20 documents with the same prompt. For large volumes, you need the API and an automated pipeline. And one more important detail. // Give every record ~the identifier of its source file~. Then any record is easy to *trace* back to the original.","Here’s an excerpt of an invoice schema. Notice that every field has its own type. The date is strictly YYYY-MM-DD. The tax ID is a string with a valid checksum. Net amount and VAT can be null. But the total amount is required. Currency is only USD, EUR or GBP. // And there’s a separate *confidence* field: high, medium or low.","Let’s dig into that confidence field. Ask the model to honestly flag low confidence. Say, the scan is unreadable. Or values in the document contradict each other. // Manually check only those records. Plus a *random* sample.","How do you know extraction is working? Compare it with manual labels on 20–30 documents. Compute accuracy for *each* field separately. One overall number won’t tell you much. // Found weak fields? Improve the instructions and examples for exactly those.","Now a table: fields by cost of error. Critical: amount, tax ID, due date. These get code checks, plus all low records and a sample. Important: contract number and payment purpose. For these, all low records and a 5% sample. Reference: address and contact. // Spot checks *once a month* are enough there.","Most extraction errors aren’t hallucinations. // They come from *ambiguity* in the schema. Is “amount” with or without VAT? In local currency or the invoice currency? Is “date” the invoice date, shipping date or due date? For every field, write down the type, the source and the normalization rule. And what to write when it’s missing: null, not an empty string and not 0. Use enums wherever you can: currency from USD, EUR, GBP. Then the model can’t invent “sort of partially paid”. Via the API, use structured outputs or tool use with a JSON schema. ~It guarantees the shape of the answer, not the values~.","Overall accuracy of 96% says nothing. Not until you know which errors cost *money*. For critical fields, add checks in code. The tax ID has the right length and a valid checksum. Net plus VAT equals the total, to the cent. The due date isn’t earlier than the invoice date. The tax ID exists in the vendor master. Records that fail go to manual review, along with the low ones. This layer catches a noticeable share of errors before a human sees them. Your sample will show how much. // The goal isn’t 100% model accuracy, it’s zero critical errors at the output.","Look how many errors get caught before manual review. The figures are illustrative. With no checks: 0%. Format checks catch 22%. Add checksums, and it’s 51%. With business rules on top: *74%*. // A code validation layer filters out most critical errors.","A story from accounts payable. An accountant manually copied details from 600 invoices a month. So what changed? An 11-field schema and batches of 10 invoices. A confidence field was added. Low-confidence records and 5% at random were reviewed by hand. // Result on the control set: 97% on amounts, 99% on tax IDs. And manual work dropped about *fivefold*.","Now the common mistakes. Changing the schema mid-batch. Not linking a record to its source file. Checking everything by hand, or nothing at all. And not measuring accuracy *per field*. // Are you already tracking accuracy for each field?","Why does this work? Extraction is a narrow task. The answer is already in the document. It needs to be found and formatted, not *invented*. Quality depends on how unambiguous the instruction is. The more precise the type, source and normalization, the less room to guess. Structured outputs remove format problems: broken JSON, extra fields. // And code backs up the model where it’s weak: arithmetic, checksums, master-data lookups.","Let’s recap. Schema first, then extraction. Batches of 5–20 documents with the same prompt. A confidence field for edge cases. // And quality control on 20–30 documents against manual *labels*.","That’s the core of the lesson. Now let’s lock it in: answer the questions, try the practice task, submit the lab. Start with a *schema* for your own documents. See you soon!"]
});
