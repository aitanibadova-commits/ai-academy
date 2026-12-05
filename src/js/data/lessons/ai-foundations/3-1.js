/* Урок ai-foundations-3-1 · «Длинные документы»
   Весь контент урока на двух языках в одном месте:
     ru / en          — основа: lead, разделы s, кейс cs, ошибки err, шаблон tpl, лабораторная lab, тест q, видео…
     x / x_en         — расширенный контент: углублённые разделы, микро-проверки, подкаст, медленный режим, визуалы слайдов
     narr / narr_en   — сценарии озвучки слайдов (*ударение*, // пауза, ~медленно~)
   Файл подгружается лениво (Content.ensure), когда урок открывают или когда нужен поиск/наставник по всем урокам. */
Content.lesson("Длинные документы", {
 ru: {
  mins: 28,
  lead: "Договоры, отчёты, регламенты на десятки страниц — зона, где AI экономит больше всего времени и где легче всего получить красивый, но неполный ответ. Нужна методика.",
  video: [
   ["EWvNQjAaOHw","How I use LLMs — работа с документами","Andrej Karpathy","2 ч 11 мин"]
  ],
  q: "анализ длинных документов нейросеть PDF",
  s: [
   ["Сначала проверьте чтение","Попросите оглавление документа и число страниц или разделов. Сканы, таблицы и колонтитулы часто распознаются с ошибками. Если структура не совпадает с оригиналом — дальше работать бессмысленно."],
   ["Цитаты перед выводами","Просите модель сначала выписать дословные фрагменты, относящиеся к вопросу, с указанием раздела, и только затем делать выводы. Это снижает галлюцинации и делает проверку быстрой."],
   ["Карта документа","Для многоразовой работы с документом попросите сделать карту: разделы, ключевые положения, цифры, определения. Карта — компактный контекст для последующих вопросов в новых чатах."],
   ["Сравнение версий","Для двух версий договора или регламента просите таблицу изменений: пункт, было, стало, значимость изменения. Критичные изменения проверяйте по оригиналу."]
  ],
  cs: {
   title: "Due diligence договоров аренды",
   before: "Юрист читал 30 договоров по 20 страниц, чтобы найти условия досрочного расторжения и индексации.",
   after: "Для каждого договора: проверка чтения → цитаты по 4 темам со ссылкой на пункт → таблица. Юрист проверял только цитаты по ссылкам.",
   result: "Работа заняла день вместо недели; все спорные условия подтверждены по оригиналам."
  },
  err: ["Не проверять, что документ прочитан целиком и корректно","Принимать выводы без цитат и номеров пунктов","Задавать 20 вопросов подряд в одном длинном чате","Сравнивать версии «на глаз» по пересказу модели"],
  tpl: {
   title: "Анализ документа с цитатами",
   text: "<документ>…</документ>\n\n1. Перечисли разделы документа (проверка чтения).\n2. По теме «{{тема}}» выпиши дословные цитаты с номером пункта.\n3. На основе только этих цитат ответь на вопрос: {{вопрос}}.\n4. Если цитат нет — так и скажи."
  },
  quiz: [
   ["Первое действие после загрузки 80-страничного PDF?",["Сразу задать главный вопрос, пока документ свеж в контексте модели","Проверить, что модель правильно видит структуру документа","Попросить краткое содержание документа","Загрузить сопутствующие документы для контекста"],1,"Без проверки чтения все дальнейшие выводы под вопросом."],
   ["Зачем требовать цитаты с номерами пунктов?",["Чтобы ответ был подробнее","Чтобы выводы опирались на текст и их можно было быстро проверить","Этого требует закон об электронном документообороте при анализе договоров","Чтобы модель работала медленнее и тщательнее читала каждый раздел документа"],1,"Цитаты — основа проверяемости."],
   ["Как эффективно работать с одним большим документом на протяжении недели?",["Каждый раз загружать документ заново и задавать все вопросы недели в одном и том же длинном чате подряд","Сделать карту документа и использовать её как компактный контекст, сверяясь с оригиналом","Попросить модель запомнить документ в первый день и дальше ссылаться на её память в новых чатах","Каждый день загружать документ в новый чат и задавать вопросы с нуля"],1,"Карта экономит контекст и время."]
  ],
  lab: {
   title: "Протокол анализа договора",
   brief: "Вам нужно проверить договор оказания услуг на риски для заказчика. Напишите промпт, который проведёт модель по надёжной методике.",
   input: "Договор: 24 страницы, разделы: предмет, сроки, стоимость и оплата, приёмка, ответственность, конфиденциальность, расторжение, прочее.\nЗаказчик беспокоится о: штрафах, одностороннем изменении цены, сроках приёмки, автопролонгации.",
   deliver: "Промпт: проверка чтения, цитаты по каждой теме с номерами пунктов, оценка риска, формат таблицы, правило «нет цитаты — нет вывода».",
   rubric: [["Проверка чтения",20,"Запрос структуры документа",["раздел","структур","оглавлен"]],["Цитаты",30,"Дословные цитаты с номерами пунктов",["цитат","пункт","дословн"]],["Четыре темы заказчика",25,"Штрафы, цена, приёмка, пролонгация",["штраф","цен","приёмк","пролонг"]],["Формат и правило",25,"Таблица рисков и запрет выводов без цитат",["таблиц","риск","нет цитат","не додум"]]],
   ref: "<договор>…</договор>\nТы — юрист на стороне заказчика.\n1. Перечисли разделы договора и число пунктов в каждом.\n2. По темам: штрафы; изменение цены; сроки и порядок приёмки; пролонгация — выпиши дословные цитаты с номерами пунктов.\n3. Таблица: тема | пункт | цитата | риск для заказчика (высокий/средний/низкий) | что предложить в протоколе разногласий.\n4. Правило: если по теме нет цитаты — пиши «не найдено», не делай выводов."
  }
 },
 en: {
  lead: "Contracts, reports, policies dozens of pages long are where AI saves the most time — and where it is easiest to get a polished but incomplete answer. You need a method.",
  q: "analyze long PDF documents with AI",
  s: [
   ["Check the read first","Ask for the document’s table of contents and the number of pages or sections. Scans, tables and headers are often misread. If the structure doesn’t match the original, there is no point continuing."],
   ["Quotes before conclusions","Ask the model to first extract verbatim passages relevant to the question, with section references, and only then draw conclusions. This reduces hallucinations and makes checking fast."],
   ["A document map","For repeated work with a document, ask for a map: sections, key provisions, numbers, definitions. The map is a compact context for later questions in new chats."],
   ["Comparing versions","For two versions of a contract or policy, ask for a change table: clause, before, after, significance. Check critical changes against the original."]
  ],
  cs: {
   title: "Lease due diligence",
   before: "A lawyer read 30 twenty-page leases to find early-termination and indexation terms.",
   after: "For each lease: read check → quotes on 4 topics with clause references → table. The lawyer only verified quotes via the references.",
   result: "The work took a day instead of a week; every disputed term was confirmed against the originals."
  },
  err: ["Not checking that the document was read fully and correctly","Accepting conclusions without quotes and clause numbers","Asking 20 questions in a row in one long chat","Comparing versions “by eye” from the model’s retelling"],
  tpl: {
   title: "Document analysis with quotes",
   text: "<document>…</document>\n\n1. List the document’s sections (read check).\n2. On the topic “{{topic}}”, extract verbatim quotes with clause numbers.\n3. Based only on those quotes, answer: {{question}}.\n4. If there are no quotes, say so."
  },
  quiz: [
   ["First move after uploading an 80-page PDF?",["Ask the main question right away while the document is fresh in context","Check that the model sees the document’s structure correctly","Ask for a short summary of the document","Upload related documents for context"],1,"Without a read check, every later conclusion is questionable."],
   ["Why require quotes with clause numbers?",["So the answer is more detailed","So conclusions rest on the text and can be checked quickly","The law requires it whenever contracts are analyzed with automated tools","To slow the model down so it reads each section more carefully"],1,"Quotes are the basis of verifiability."],
   ["How do you work efficiently with one large document over a week?",["Re-upload it each time and ask all the week’s questions in one and the same long chat, one after another","Build a document map and use it as compact context, checking against the original","Ask the model to memorize it on day one and rely on its memory in new chats afterwards","Upload the document to a new chat each day and start from scratch"],1,"A map saves context and time."]
  ],
  lab: {
   title: "A contract review protocol",
   brief: "You need to review a services agreement for risks to the client. Write a prompt that walks the model through a reliable method.",
   input: "Agreement: 24 pages; sections: scope, timelines, fees and payment, acceptance, liability, confidentiality, termination, miscellaneous.\nThe client is concerned about: penalties, unilateral price changes, acceptance deadlines, auto-renewal.",
   deliver: "A prompt: read check, quotes on each topic with clause numbers, risk rating, table format, a “no quote — no conclusion” rule.",
   rubric: [["Read check",20,"Asks for the document structure",["section","structure","contents"]],["Quotes",30,"Verbatim quotes with clause numbers",["quote","clause","verbatim"]],["The client’s four topics",25,"Penalties, price, acceptance, renewal",["penalt","price","accept","renew"]],["Format and rule",25,"Risk table and no conclusions without quotes",["table","risk","no quote","not guess"]]],
   ref: "<agreement>…</agreement>\nYou are counsel for the client.\n1. List the agreement’s sections and the number of clauses in each.\n2. For: penalties; price changes; acceptance timelines and procedure; renewal — extract verbatim quotes with clause numbers.\n3. Table: topic | clause | quote | risk to client (high/medium/low) | what to propose in the markup.\n4. Rule: if there is no quote for a topic, write “not found” and draw no conclusions."
  }
 },
 x: {
  mins: 32,
  hook: "Юрист загрузил в чат 140-страничный кредитный договор и спросил, есть ли ковенанты по уровню долговой нагрузки. Модель уверенно ответила «нет» — а ковенант был в приложении 4 на странице 118, в таблице, которую распознавание превратило в кашу. Как построить работу так, чтобы «не найдено» действительно означало «нет в документе»?",
  learn: ["Проверять качество чтения документа и узнавать зоны потерь: сканы, таблицы, приложения, середина длинного текста","Разбивать документы свыше 100–150 страниц на смысловые части с перекрытием и искать в них через цитаты с адресом пункта","Сводить результаты по частям и документам с учётом определений и перекрёстных ссылок, не теряя привязку к источнику"],
  sx: [
   ["Эффект середины и разбиение на части","Даже когда документ целиком помещается в контекстное окно, внимание модели распределено неравномерно: факты в начале и в конце находятся надёжнее, чем в середине, особенно в текстах на сотни страниц. Поэтому «влезает в окно» и «надёжно прочитан» — разные пороги. Практика: документ до 30–50 страниц анализируйте целиком; для 100+ страниц в задачах «найти всё» (все штрафы, все сроки, все ковенанты) делите текст на смысловые части по 20–40 страниц — по разделам, а не по случайным границам. Между частями оставляйте перекрытие в 1–2 страницы, чтобы пункт на стыке не потерялся. Для всех частей — один и тот же промпт и один формат выхода, затем отдельный шаг сведения. В аудите это классическая схема: 12 частей годового отчёта по одному чек-листу, затем сводная таблица с номерами страниц."],
   ["Определения, перекрёстные ссылки и сведение","Длинные документы держатся на перекрёстных ссылках: «с учётом п. 7.3», «в порядке, установленном Приложением 2», а определения в разделе 1 меняют смысл пунктов в разделе 9. Если читать части изолированно, модель не увидит, что «Существенное нарушение» по п. 1.14 включает просрочку свыше 5 рабочих дней. Решение: сначала соберите глоссарий определений и перечень приложений и передавайте их в каждый шаг вместе с частью. На шаге сведения попросите модель отдельно перечислить пункты, которые ссылаются на другие места документа, и проверить, что эти места тоже попали в анализ. В HR-политиках и регламентах закупок так находятся исключения, меняющие общее правило: например, лимит «300 тыс. руб. без тендера», отменённый приложением для ИТ-закупок."]
  ],
  micro: [
   ["Модель перечислила 9 разделов договора, а в оглавлении оригинала 11 разделов и 4 приложения. Ваши действия?",["Продолжить — 9 из 11 достаточно","Выяснить, что не прочиталось: загрузить недостающие части отдельно или текстом и повторить проверку","Попросить модель «прочитать внимательнее»"],1,"Несовпадение структуры означает потерю текста; выводы на неполном документе ненадёжны."],
   ["Модель пишет: «Неустойка за просрочку — 0,1% в день». Цитаты нет. Что делаете?",["Принимаете — звучит правдоподобно","Просите дословную цитату с номером пункта и проверяете её по оригиналу","Спрашиваете, уверена ли модель"],1,"Правдоподобная цифра без цитаты может прийти из типовых договоров, а не из этого."],
   ["Неделю вы задаёте вопросы по 200-страничному регламенту в разных чатах. Что должно быть в карте документа?",["Пересказ в 3 абзаца","Разделы с номерами страниц, ключевые правила, цифры, определения и перечень приложений","Только список определений"],1,"Карта должна давать адреса, чтобы любой ответ можно было быстро проверить по оригиналу."],
   ["Контрагент прислал «новую редакцию» договора на 40 страниц. Как надёжнее найти изменения?",["Спросить «что изменилось?» и принять пересказ","Запросить таблицу пункт — было — стало — значимость и проверить критичные строки по оригиналу","Прочитать только новую редакцию"],1,"Пересказ пропускает мелкие, но важные правки; таблица с проверкой критичного — стандарт."],
   ["Нужно найти все сроки уведомлений в 180-страничном договоре поставки. Какая схема надёжнее?",["Загрузить целиком и спросить один раз","Разбить по разделам на части по 30–40 страниц с перекрытием, задать всем частям один промпт и свести таблицу","Попросить краткое содержание и искать сроки в нём"],1,"Для задач «найти всё» части с перекрытием снижают пропуски из середины текста."],
   ["В п. 9.2: «при Существенном нарушении — право на расторжение». Раздел 9 проанализирован. Чего не хватает?",["Ничего","Определения «Существенного нарушения» из раздела определений, которое задаёт смысл п. 9.2","Перевода пункта на английский"],1,"Определения и перекрёстные ссылки меняют смысл пунктов, их нужно подтягивать в анализ."]
  ],
  why: ["Работа с длинным документом упирается в две вещи: качество входа и распределение внимания. Если парсер PDF потерял таблицу или приложение, модель честно ответит по тому, что видит, — поэтому проверка структуры стоит первой. Внутри длинного контекста модель лучше находит нужное, когда вопрос стоит после документа, а сама она сначала выписывает релевантные фрагменты: так «поиск» и «вывод» разделяются, и каждый вывод привязан к месту в тексте. Цитата с адресом превращает непроверяемый ответ в ответ, который проверяется за минуту.","Границы: цитаты снижают, но не исключают ошибки — модель может процитировать не тот пункт или обрезать оговорку «за исключением случаев…». Сканы низкого качества, рукописные правки и таблицы с объединёнными ячейками остаются зоной риска; их лучше заранее конвертировать или проверить вручную. Для базы из сотен документов ручная загрузка не масштабируется — там нужен поиск по фрагментам (RAG) или пайплайн через API. И юридически значимые выводы всё равно подписывает человек: AI сокращает чтение, но не снимает ответственность."],
  edge: [
   ["А что если документ — скан плохого качества?","Сначала прогоните OCR и сверьте 2–3 страницы: совпадают ли цифры и номера пунктов с оригиналом. Попросите модель помечать неразборчивые места вместо догадок. Таблицы из сканов переносите отдельно и сверяйте итоги вручную."],
   ["А что если нужно сравнить не две, а десять версий регламента?","Не сравнивайте всё со всем. Сделайте попарные сравнения соседних версий (v1→v2, v2→v3…) в одном формате таблицы и сведите их в журнал изменений по пунктам. Так видно, когда появилось каждое правило."],
   ["А что если документ на английском, а отчёт нужен на русском?","Цитаты оставляйте на языке оригинала — перевод цитаты уже интерпретация. Выводы и таблицу пишите по-русски, рядом с каждой цитатой — номер пункта. Для ключевых терминов (indemnity, warranty, material breach) закрепите перевод в глоссарии."],
   ["А что если модель пишет «не найдено», а вы уверены, что условие есть?","Попросите искать по синонимам и типичным формулировкам (для пролонгации: «продлевается», «если ни одна из сторон не заявит»). Проверьте, прочитаны ли приложения. Для длинного текста повторите поиск только по нужному разделу."]
  ],
  err2: ["Искать «все случаи» в 150-страничном документе одним запросом и принимать «не найдено» за доказательство отсутствия","Анализировать разделы изолированно, не учитывая определения и ссылки на приложения","Переводить цитаты вместе с выводами и терять точную формулировку оригинала"],
  tpl2: [
   {title:"Анализ длинного документа по частям",text:"Это часть {{номер}} из {{всего}} документа «{{название}}», страницы {{с–по}}.\n<глоссарий>{{определения из раздела 1}}</глоссарий>\n<часть>…</часть>\n\nЗадача: найти ВСЕ положения по теме «{{тема}}».\nДля каждого: пункт | страница | дословная цитата | ссылки на другие пункты/приложения.\nЕсли пункт обрывается на границе части — отметь «продолжение в следующей части».\nЕсли ничего не найдено — напиши «в этой части не найдено».\nНе делай выводов — только находки."},
   {title:"Сведение результатов по частям",text:"Ниже результаты анализа {{всего}} частей документа в <результаты>.\n1. Объедини в одну таблицу: пункт | страница | цитата | тема.\n2. Удали дубли из зон перекрытия (одинаковый номер пункта).\n3. Выпиши все перекрёстные ссылки и отметь, найден ли пункт, на который ссылаются.\n4. Отдельным списком — ссылки без найденного пункта: их проверить вручную.\n5. Выводы по теме «{{тема}}» делай только по строкам таблицы."}
  ],
  quiz2: [
   ["Финансовый аналитик ищет все ковенанты в 160-страничном кредитном соглашении. Модель нашла 3. Как повысить полноту?",["Спросить ещё раз тем же промптом в том же чате","Разбить документ по разделам на части с перекрытием, искать одним промптом в каждой, свести и отдельно проверить приложения","Попросить модель «подумать внимательнее»","Попросить краткое содержание каждого раздела и искать ковенанты уже в нём, а не в исходном тексте соглашения целиком"],1,"Полнота в длинном документе достигается частями, единым промптом и проверкой приложений."],
   ["HR сравнивает политику отпусков с новой редакцией. Модель пишет: «изменения несущественные». Правильный следующий шаг?",["Принять вывод и согласовать новую редакцию","Запросить таблицу «пункт — было — стало — значимость» и проверить все строки со значимостью выше низкой","Попросить модель ещё раз подтвердить вывод и перечислить все разделы, которые она сравнила между собой построчно","Сравнить объём документов"],1,"Оценка «несущественно» без таблицы изменений непроверяема."],
   ["В разделе 12 договора: «штрафы согласно Приложению 3». Приложение 3 — скан таблицы. Что сделать?",["Считать, что штрафов нет, раз в тексте их не видно","Проверить чтение приложения: попросить воспроизвести таблицу, сверить с оригиналом и при необходимости перенести вручную","Попросить модель предположить типичные штрафы для договоров такого типа и подставить их в анализ вместо таблицы из скана","Исключить раздел 12 из анализа"],1,"Отсылка к приложению требует проверки чтения именно приложения, особенно если это скан."]
  ],
  quizWhy: [
   {why:["Вопрос без проверки чтения даёт ответ по тексту, который мог прочитаться с потерями.","","Краткое содержание по ошибочно прочитанному тексту наследует ошибки.","Второй документ только увеличит объём непроверенного контекста."],sec:0},
   {why:["Объём не повышает надёжность выводов.","","Дело не в законе, а в проверяемости выводов.","Цитаты нужны не для замедления и заметно его не дают."],sec:1},
   {why:["Длинный чат накапливает шум, и детали теряются.","","Модель не «запоминает» документ между чатами.","Новый чат каждый день не исправляет ошибки чтения документа и не добавляет проверки."],sec:2},
   {why:["Тот же запрос в том же контексте, скорее всего, даст те же 3 ковенанта.","","Просьба «внимательнее» не меняет распределение внимания по документу.","Краткое содержание теряет детали, а ковенанты — как раз детали."],sec:4},
   {why:["Согласование без таблицы изменений — риск пропустить важную правку.","","Повторное подтверждение ничего не проверяет.","Объём ничего не говорит о смысле изменений."],sec:3},
   {why:["Отсутствие в распознанном тексте не означает отсутствия в документе.","","Типичные штрафы — догадка, а не условия этого договора.","Раздел 12 вместе с приложением как раз содержит нужное."],sec:5}
  ],
  slow: {
   analogy: "Представьте, что вы проверяете толстую книгу рецептов на орехи для гостя с аллергией. Если пролистать её за вечер, вы найдёте орехи в очевидных рецептах, но пропустите «соус — см. стр. 214». Надёжнее идти по главам, выписывать каждое упоминание со страницей и отдельно заглянуть во все ссылки. С длинным документом работают так же.",
   steps: ["Проверьте, что модель видит весь документ: разделы, приложения, число страниц.","Спрашивайте так, чтобы модель сначала выписала цитаты с номерами пунктов.","Если документ огромный — разбейте его на части и задайте каждой один и тот же вопрос.","Сведите ответы и проверьте самое важное по оригиналу."],
   faq: [["Если документ влез в чат, зачем его делить?","Влезть и быть прочитанным внимательно — разное. В середине длинного текста модель чаще пропускает детали."],["Если цитата найдена, можно не проверять?","Критичные — проверяйте: по номеру пункта это минута. Модель может обрезать оговорку."],["Можно просто попросить краткое содержание?","Для общего понимания — да. Для поиска конкретных условий оно слишком грубое."]]
  },
  viz: [
   {kind:"table",title:"Стратегия по объёму документа",head:["Объём","Задача","Подход"],rows:[["до 30–50 стр.","любой вопрос","целиком + цитаты с пунктами"],["50–150 стр.","«найти всё»","части по разделам, единый промпт, сведение"],["150+ стр. или десятки файлов","регулярный поиск","карта документа, RAG или API-пайплайн"]]},
   {kind:"flow",title:"Протокол длинного документа",steps:["Проверка чтения","Глоссарий и ссылки","Части с перекрытием","Цитаты с адресом","Сведение","Проверка критичного по оригиналу"]},
   {kind:"chart",title:"Полнота поиска условий в 150-страничном договоре",labels:["Один запрос","Запрос + цитаты","Части по 30 стр.","Части + глоссарий"],values:[64,74,88,95],unit:"%",note:"Разбиение и контекст определений закрывают основную часть пропусков."}
  ],
  pod: [
   [0,"Артём, история: юрист спрашивает модель, есть ли ковенант по долговой нагрузке в 140-страничном договоре. Ответ — «нет». А он есть."],
   [1,"Знакомо. Угадаю: где-то в приложении, в таблице?"],
   [0,"Страница 118, приложение 4. Так длинные документы модели просто нельзя доверять?"],
   [1,"Можно, но не так. Первый вопрос — видела ли модель эту страницу вообще. Таблица из скана часто распознаётся кашей."],
   [0,"И как это проверить, не читая всё самой?"],
   [1,"Попросить перечислить разделы и приложения с числом страниц и сравнить с оглавлением. Пять секунд работы."],
   [0,"Хорошо, прочитала. Дальше?"],
   [1,"Цитаты перед выводами. Не «есть ли ковенант», а «выпиши дословно все положения о ковенантах с номером пункта». И только потом вывод."],
   [0,"Подожди, но если документ целиком влез в окно, зачем эти сложности?"],
   [1,"«Влез» и «прочитан внимательно» — разные вещи. Середина длинного текста у моделей проседает. На 150 страницах это заметно."],
   [0,"Насколько заметно?"],
   [1,"В нашей проверке одним запросом находилось около двух третей условий. Когда разбили на части по 30 страниц — под 90%."],
   [0,"А делить как? Ровно по 30 страниц?"],
   [1,"Лучше по разделам и с перекрытием в страницу-две. Иначе пункт на стыке потеряется."],
   [0,"Не согласна, что это нужно всегда. Для письма на пять страниц это смешно."],
   [1,"Конечно. До 30–50 страниц — целиком. Части нужны для задач «найти всё» в больших документах."],
   [0,"Окей. Но если читать кусками, модель не увидит определения из первого раздела."],
   [1,"Вот главный нюанс. Сначала собираем глоссарий определений и список приложений и прикладываем к каждой части."],
   [0,"Пример?"],
   [1,"«Существенное нарушение» в определениях — просрочка больше пяти рабочих дней. Без этого пункт о расторжении читается совсем иначе."],
   [0,"Угу. А если договор на английском, а отчёт нужен на русском?"],
   [1,"Цитаты оставляем в оригинале. Перевод цитаты — уже интерпретация, а indemnity и liability легко смешать."],
   [0,"Какая самая дорогая ошибка?"],
   [1,"Принять «не найдено» за «нет в документе». Это разные утверждения. «Не найдено» — повод проверить приложения и поискать по синонимам."],
   [0,"А сравнение версий — тоже цитатами?"],
   [1,"Таблицей: пункт, было, стало, значимость. Критичные строки — по оригиналу глазами. Пересказ «изменения несущественные» не принимаем."],
   [0,"Значит, юриста AI не заменяет."],
   [1,"Заменяет чтение, а не ответственность. Юрист проверяет цитаты по ссылкам вместо чтения 140 страниц."],
   [0,"Что сделать завтра?"],
   [1,"Взять длинный документ из текущей работы, проверить чтение, собрать глоссарий и прогнать поиск по частям. И сравнить с тем, что нашлось одним запросом."],
   [0,"Если разница будет заметной — поверю."]
  ],
  read: [
   ["Long context prompting tips — работа с длинным контекстом","https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/long-context-tips","Anthropic, документация"],
   ["Retrieval-augmented generation","https://en.wikipedia.org/wiki/Retrieval-augmented_generation","Википедия"],
   ["Hallucination (artificial intelligence)","https://en.wikipedia.org/wiki/Hallucination_(artificial_intelligence)","Википедия"]
  ],
  before: [
   ["Контекстное окно и внимание","Объясняет, почему длинный контекст читается неравномерно и где теряются детали."],
   ["Цепочки промптов и итерации","Анализ по частям и сведение — это цепочка шагов с единым форматом выхода."]
  ],
  after: [
   ["Извлечение данных в схему","Научит превращать найденное в документах в структурированные поля с контролем точности."],
   ["Факты, источники и RAG","Покажет, как работать не с одним документом, а с базой из сотен файлов."]
  ],
  see: [
   ["claude-mastery","Длинные документы","Практика с файлами, проектами и большим контекстом именно в Claude."],
   ["claude-mastery","Исследование и сравнение источников","Подробнее о сравнении версий и нескольких документов между собой."]
  ]
 },
 x_en: {
  mins: 32,
  hook: "A lawyer uploaded a 140-page credit agreement and asked whether it had any leverage covenants. The model confidently said “no” — but the covenant was in Schedule 4 on page 118, in a table that text recognition had turned to mush. How do you set up the work so that “not found” really means “not in the document”?",
  learn: ["Verify how well a document was read and recognize loss zones: scans, tables, schedules, the middle of long text","Split documents over 100–150 pages into meaningful overlapping parts and search them via quotes with clause addresses","Consolidate results across parts and documents, accounting for definitions and cross-references, without losing the link to the source"],
  sx: [
   ["The middle effect and splitting into parts","Even when a whole document fits in the context window, the model’s attention is uneven: facts at the beginning and end are found more reliably than in the middle, especially in texts hundreds of pages long. So “fits in the window” and “reliably read” are different thresholds. In practice: analyze documents up to 30–50 pages whole; for 100+ pages in “find everything” tasks (all penalties, all deadlines, all covenants) split the text into meaningful parts of 20–40 pages — by section, not at random boundaries. Leave a 1–2 page overlap between parts so a clause at the seam isn’t lost. Use the same prompt and the same output format for every part, then a separate consolidation step. In audit this is the classic setup: 12 parts of an annual report against one checklist, then a summary table with page numbers."],
   ["Definitions, cross-references and consolidation","Long documents are held together by cross-references: “subject to clause 7.3”, “as set out in Schedule 2”, and definitions in section 1 change the meaning of clauses in section 9. Read parts in isolation and the model won’t see that “Material Breach” in clause 1.14 includes a delay of more than 5 business days. The fix: first build a glossary of definitions and a list of schedules, and pass them into every step along with the part. At the consolidation step, ask the model to list clauses that refer elsewhere in the document and to confirm those places were analyzed too. In HR policies and procurement rules this is how you find exceptions that override the general rule — e.g., a “no tender up to 300k” limit that a schedule cancels for IT purchases."]
  ],
  micro: [
   ["The model listed 9 sections of the contract, but the original’s table of contents has 11 sections and 4 schedules. What do you do?",["Carry on — 9 of 11 is enough","Find out what wasn’t read: upload the missing parts separately or as text and re-run the check","Ask the model to “read more carefully”"],1,"A structure mismatch means lost text; conclusions on an incomplete document are unreliable."],
   ["The model says: “The late-payment penalty is 0.1% per day.” No quote. What do you do?",["Accept it — sounds plausible","Ask for the verbatim quote with the clause number and check it against the original","Ask whether the model is sure"],1,"A plausible number without a quote may come from typical contracts, not this one."],
   ["For a week you’ve been asking questions about a 200-page policy in different chats. What should the document map contain?",["A 3-paragraph summary","Sections with page numbers, key rules, numbers, definitions and a list of schedules","Only the list of definitions"],1,"A map must give addresses so any answer can be quickly checked against the original."],
   ["A counterparty sent a “new version” of a 40-page contract. What’s the reliable way to find the changes?",["Ask “what changed?” and accept the summary","Ask for a clause — before — after — significance table and check critical rows against the original","Read only the new version"],1,"A summary misses small but important edits; a table with critical checks is the standard."],
   ["You need every notice period in a 180-page supply agreement. Which setup is more reliable?",["Upload it whole and ask once","Split by section into 30–40 page parts with overlap, give every part the same prompt, then consolidate a table","Ask for a summary and look for notice periods in it"],1,"For “find everything” tasks, overlapping parts reduce misses from the middle of the text."],
   ["Clause 9.2: “upon a Material Breach — right to terminate”. Section 9 is analyzed. What’s missing?",["Nothing","The definition of “Material Breach” from the definitions section, which sets the meaning of 9.2","A translation of the clause"],1,"Definitions and cross-references change the meaning of clauses and must be pulled into the analysis."]
  ],
  why: ["Working with a long document comes down to two things: input quality and the distribution of attention. If the PDF parser lost a table or a schedule, the model will honestly answer from what it sees — which is why the structure check comes first. Inside a long context the model finds things better when the question comes after the document and it first extracts the relevant passages: “search” and “conclusion” are separated, and every conclusion is tied to a place in the text. A quote with an address turns an unverifiable answer into one you can check in a minute.","Limits: quotes reduce errors but don’t eliminate them — the model may quote the wrong clause or cut off an “except where…” proviso. Low-quality scans, handwritten edits and tables with merged cells remain risk zones; convert them first or check manually. For a base of hundreds of documents manual upload doesn’t scale — you need retrieval over chunks (RAG) or an API pipeline. And legally significant conclusions are still signed by a person: AI cuts the reading, not the responsibility."],
  edge: [
   ["What if the document is a poor-quality scan?","Run OCR first and spot-check 2–3 pages: do the numbers and clause numbers match the original? Ask the model to flag illegible spots instead of guessing. Move tables from scans separately and reconcile totals by hand."],
   ["What if you need to compare ten versions of a policy, not two?","Don’t compare everything with everything. Do pairwise comparisons of adjacent versions (v1→v2, v2→v3…) in one table format and consolidate them into a clause-by-clause change log. That shows when each rule appeared."],
   ["What if the document is in one language and the report is needed in another?","Keep quotes in the original language — translating a quote is already interpretation. Write conclusions and the table in the target language, with a clause number next to each quote. Fix translations of key terms (indemnity, warranty, material breach) in a glossary."],
   ["What if the model says “not found” but you’re sure the term is there?","Ask it to search by synonyms and typical wording (for auto-renewal: “shall be extended”, “unless either party gives notice”). Check that schedules were read. For long text, repeat the search on the relevant section only."]
  ],
  err2: ["Searching a 150-page document for “all instances” in one request and treating “not found” as proof of absence","Analyzing sections in isolation, ignoring definitions and references to schedules","Translating quotes along with conclusions and losing the original’s exact wording"],
  tpl2: [
   {title:"Long document analysis by parts",text:"This is part {{n}} of {{total}} of the document “{{title}}”, pages {{from–to}}.\n<glossary>{{definitions from section 1}}</glossary>\n<part>…</part>\n\nTask: find ALL provisions on “{{topic}}”.\nFor each: clause | page | verbatim quote | references to other clauses/schedules.\nIf a clause is cut at the part boundary, mark “continues in next part”.\nIf nothing is found, write “not found in this part”.\nDraw no conclusions — findings only."},
   {title:"Consolidating results across parts",text:"Below are the analysis results for {{total}} parts of the document in <results>.\n1. Merge into one table: clause | page | quote | topic.\n2. Remove duplicates from overlap zones (same clause number).\n3. List all cross-references and mark whether the referenced clause was found.\n4. Separately list references with no found clause — check them manually.\n5. Draw conclusions on “{{topic}}” only from the table rows."}
  ],
  quiz2: [
   ["A financial analyst is looking for every covenant in a 160-page credit agreement. The model found 3. How do you improve recall?",["Ask again with the same prompt in the same chat","Split by section into overlapping parts, search each with one prompt, consolidate, and check the schedules separately","Ask the model to “think harder”","Ask for a summary of each section and look for covenants in it rather than in the full original text of the agreement"],1,"Recall in a long document comes from parts, a single prompt and checking the schedules."],
   ["HR compares the leave policy with a new version. The model says: “the changes are minor.” Right next step?",["Accept the conclusion and approve the new version","Ask for a “clause — before — after — significance” table and check every row above low significance","Ask the model to confirm the conclusion again and list every section it compared line by line","Compare document lengths"],1,"A “minor” verdict without a change table can’t be verified."],
   ["Section 12 of a contract: “penalties as per Schedule 3”. Schedule 3 is a scanned table. What do you do?",["Assume there are no penalties since they’re not in the text","Check the schedule was read: ask the model to reproduce the table, compare with the original, and transcribe manually if needed","Ask the model to assume typical penalties for this type of contract and use them in place of the scanned table","Exclude section 12 from the analysis"],1,"A reference to a schedule requires checking that the schedule itself was read, especially if it’s a scan."]
  ],
  quizWhy: [
   {why:["A question without a read check gets an answer based on text that may have been read with losses.","","A summary of misread text inherits the errors.","A second document only adds more unverified context."],sec:0},
   {why:["Volume doesn’t make conclusions more reliable.","","It’s not about the law, it’s about verifiability.","Quotes aren’t there to slow anything down and barely do."],sec:1},
   {why:["A long chat accumulates noise and details get lost.","","The model doesn’t “remember” a document between chats.","A new chat every day doesn’t fix reading errors in the document or add any checks."],sec:2},
   {why:["The same request in the same context will likely return the same 3 covenants.","","“Think harder” doesn’t change how attention is spread across the document.","A summary loses details, and covenants are exactly details."],sec:4},
   {why:["Approving without a change table risks missing an important edit.","","Re-confirmation checks nothing.","Length says nothing about what the changes mean."],sec:3},
   {why:["Absence in the recognized text isn’t absence in the document.","","Typical penalties are a guess, not this contract’s terms.","Section 12 together with the schedule holds exactly what you need."],sec:5}
  ],
  slow: {
   analogy: "Imagine checking a thick cookbook for nuts because a guest has an allergy. Flip through it in one evening and you’ll catch nuts in the obvious recipes but miss “sauce — see p. 214”. It’s safer to go chapter by chapter, note every mention with its page, and follow every reference. That’s how you work with a long document.",
   steps: ["Check the model sees the whole document: sections, schedules, page count.","Ask so that the model first writes out quotes with clause numbers.","If the document is huge, split it into parts and ask each the same question.","Consolidate the answers and verify the most important ones against the original."],
   faq: [["If the document fit in the chat, why split it?","Fitting and being read carefully are different. The model misses details more often in the middle of long text."],["If a quote was found, can I skip checking?","Check the critical ones: it takes a minute by clause number. The model may cut off a proviso."],["Can I just ask for a summary?","For a general picture, yes. For finding specific terms it’s too coarse."]]
  },
  viz: [
   {kind:"table",title:"Strategy by document size",head:["Size","Task","Approach"],rows:[["up to 30–50 pp.","any question","whole document + quotes with clauses"],["50–150 pp.","“find everything”","parts by section, one prompt, consolidation"],["150+ pp. or dozens of files","recurring search","document map, RAG or an API pipeline"]]},
   {kind:"flow",title:"Long document protocol",steps:["Read check","Glossary and references","Overlapping parts","Quotes with addresses","Consolidation","Verify critical items in original"]},
   {kind:"chart",title:"Recall of terms in a 150-page contract",labels:["One request","Request + quotes","30-page parts","Parts + glossary"],values:[64,74,88,95],unit:"%",note:"Splitting plus definition context closes most of the misses."}
  ],
  pod: [
   [0,"Sam, here’s a story: a lawyer asks the model whether a 140-page agreement has a leverage covenant. Answer — “no”. But it’s there."],
   [1,"Sounds familiar. Let me guess: in a schedule, in a table?"],
   [0,"Page 118, Schedule 4. So long documents just can’t be trusted to a model?"],
   [1,"They can, just not like that. First question — did the model even see that page. A table from a scan is often recognized as mush."],
   [0,"And how do I check that without reading it all myself?"],
   [1,"Ask it to list sections and schedules with page counts and compare with the table of contents. Five seconds of work."],
   [0,"Fine, it’s read. Then?"],
   [1,"Quotes before conclusions. Not “is there a covenant”, but “quote verbatim every covenant provision with its clause number”. Only then the conclusion."],
   [0,"Hold on, if the whole document fit in the window, why the extra hoops?"],
   [1,"“Fit” and “read carefully” are different. Models sag in the middle of long text. At 150 pages it’s noticeable."],
   [0,"How noticeable?"],
   [1,"In our test, one request found about two thirds of the terms. Split into 30-page parts — close to 90%."],
   [0,"How do you split? Exactly 30 pages?"],
   [1,"Better by section, with a page or two of overlap. Otherwise a clause at the seam gets lost."],
   [0,"I disagree that you always need this. For a five-page letter it’s silly."],
   [1,"Of course. Up to 30–50 pages — whole. Parts are for “find everything” tasks in big documents."],
   [0,"Okay. But reading in chunks, the model won’t see the definitions in section one."],
   [1,"That’s the key nuance. First build a glossary of definitions and a list of schedules, and attach them to every part."],
   [0,"Example?"],
   [1,"“Material Breach” in the definitions is a delay of more than five business days. Without that, the termination clause reads completely differently."],
   [0,"Mm-hm. What if the contract is in one language and the report in another?"],
   [1,"Keep quotes in the original. Translating a quote is interpretation already, and indemnity and liability are easy to blur."],
   [0,"What’s the most expensive mistake?"],
   [1,"Treating “not found” as “not in the document”. Those are different claims. “Not found” is a reason to check the schedules and search by synonyms."],
   [0,"And comparing versions — also with quotes?"],
   [1,"With a table: clause, before, after, significance. Critical rows checked by eye against the original. We don’t accept “the changes are minor” as a summary."],
   [0,"So AI doesn’t replace the lawyer."],
   [1,"It replaces the reading, not the responsibility. The lawyer checks quotes by reference instead of reading 140 pages."],
   [0,"What should I do tomorrow?"],
   [1,"Take a long document from your current work, check the read, build a glossary and run the search by parts. Then compare with what one request found."],
   [0,"If the difference is noticeable, I’ll believe it."]
  ],
  read: [
   ["Long context prompting tips","https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/long-context-tips","Anthropic docs"],
   ["Retrieval-augmented generation","https://en.wikipedia.org/wiki/Retrieval-augmented_generation","Wikipedia"],
   ["Hallucination (artificial intelligence)","https://en.wikipedia.org/wiki/Hallucination_(artificial_intelligence)","Wikipedia"]
  ],
  before: [
   ["Контекстное окно и внимание","Explains why long context is read unevenly and where details get lost."],
   ["Цепочки промптов и итерации","Analysis by parts plus consolidation is a chain of steps with one output format."]
  ],
  after: [
   ["Извлечение данных в схему","Teaches you to turn what you find in documents into structured fields with accuracy control."],
   ["Факты, источники и RAG","Shows how to work not with one document but with a base of hundreds of files."]
  ],
  see: [
   ["claude-mastery","Длинные документы","Hands-on practice with files, projects and large context in Claude specifically."],
   ["claude-mastery","Исследование и сравнение источников","More on comparing versions and multiple documents against each other."]
  ]
 },
 narr: ["Привет! Сегодня — длинные документы. Договоры, отчёты, регламенты на десятки страниц. Здесь AI экономит больше всего времени. // Но здесь же проще всего получить красивый, но *неполный* ответ.","Представьте юриста. Он загрузил в чат кредитный договор на 140 страниц. И спросил: есть ли ковенанты по уровню долговой нагрузки? Модель уверенно ответила: «нет». А ковенант был. В приложении 4, на странице 118. В таблице, которую распознавание превратило в кашу. Модель не соврала. // Она просто не увидела эту страницу. Как сделать так, чтобы «не найдено» *правда* значило «нет в документе»?","Вот что вы освоите сегодня. Первое — проверять, как модель прочитала документ. И узнавать зоны потерь: сканы, таблицы, приложения, середину длинного текста. Второе — делить документы свыше 100–150 страниц на части с *перекрытием*. И искать в них через цитаты с адресом пункта. Третье — сводить результаты с учётом определений и перекрёстных ссылок. И при этом не терять привязку к источнику.","Начинаем всегда с одного шага — проверки чтения. Попросите у модели оглавление документа. И число страниц или разделов. Зачем это нужно? Сканы, таблицы и колонтитулы часто распознаются с ошибками. Особенно внимательно смотрите на приложения и таблицы. Сверьте полученную структуру с оригиналом. // Не совпадает — дальше работать *бессмысленно*.","Второй принцип — ~цитаты перед выводами~. Сначала модель выписывает дословные фрагменты, относящиеся к вопросу. Обязательно с указанием раздела. И только потом делает выводы. Это заметно снижает *галлюцинации*. // А ваша проверка превращается в быстрый просмотр цитат.","Вот таблица: какую стратегию выбрать по объёму документа. До 30–50 страниц — берём документ целиком. Плюс цитаты с номерами пунктов. От 50 до 150 страниц и задача «найти всё»? Делим на части по разделам. Один промпт на все части, затем сведение. // А 150+ страниц или десятки файлов — это уже регулярный поиск. Тут нужна *карта документа*, RAG или API-пайплайн.","Если с документом вы работаете не один раз, сделайте *карту*. Попросите модель собрать разделы, ключевые положения, цифры и определения. Карта получается компактной: разделы, положения, цифры и определения в одном месте. // Её удобно давать как контекст в новых чатах. И задавать по ней следующие вопросы.","Частая задача — сравнить две версии договора или регламента. Не просите пересказ своими словами. Просите ~таблицу изменений~. Колонки простые: пункт, было, стало, значимость изменения. // А критичные изменения всегда проверяйте по *оригиналу*.","На схеме — весь протокол работы с длинным документом. Шесть шагов подряд. Проверка чтения. Глоссарий и ссылки. Части с перекрытием. Цитаты с адресом. Сведение результатов. // И в конце — проверка *критичного* по оригиналу.","А вы замечали, что модель хуже видит середину длинного текста? Это не случайность. Даже если документ влезает в окно, внимание распределено неравномерно. Факты в начале и в конце находятся надёжнее, чем в середине. // Поэтому «влезает в окно» и «надёжно прочитан» — *разные* пороги. Документ до 30–50 страниц анализируйте целиком. Для 100+ страниц в задачах «найти всё» делите текст на части. По 20–40 страниц, по разделам, а не по случайным границам. Между частями оставляйте перекрытие в 1–2 страницы. Промпт и формат выхода для всех частей один. Потом идёт отдельный шаг сведения. В аудите так делят годовой отчёт на 12 частей с одним чек-листом.","Длинные документы держатся на *перекрёстных ссылках*. «С учётом п. 7.3», «в порядке, установленном Приложением 2». А определения из раздела 1 меняют смысл пунктов в разделе 9. Читаем части по отдельности — и модель этого не видит. Например, не поймёт, что «Существенное нарушение» включает просрочку свыше 5 рабочих дней. // Решение: сначала соберите глоссарий определений и перечень приложений. Передавайте их в каждый шаг вместе с частью. При сведении попросите отдельно перечислить пункты со ссылками. И проверить, что эти места тоже попали в анализ. Так находятся исключения вроде лимита «300 тыс. руб. без тендера», отменённого для ИТ-закупок.","Посмотрите, как меняется полнота поиска условий в договоре на 150 страниц. Цифры условные, для иллюстрации. Один запрос находит 64%. Запрос с цитатами — 74%. Части по 30 страниц — уже 88%. А части плюс глоссарий — *95%*. // Разбиение и контекст определений закрывают основную часть пропусков.","Теперь кейс — due diligence договоров аренды. Юристу нужно было прочитать 30 договоров по 20 страниц. Он искал условия досрочного расторжения и индексации. Что сделали? Для каждого договора — проверка чтения. Затем цитаты по 4 темам со ссылкой на пункт. И сводная таблица. Юрист проверял только цитаты по ссылкам. // Итог: день работы вместо *недели*. Все спорные условия подтвердили по оригиналам.","Теперь типичные ошибки. Не проверять, что документ прочитан целиком и корректно. Принимать выводы без цитат и номеров пунктов. Задавать 20 вопросов подряд в одном длинном чате. И сравнивать версии *на глаз* по пересказу модели. // Для каждой из них у вас теперь есть противоядие. Например, вместо 20 вопросов подряд — карта документа и новые чаты.","Почему это работает? Всё упирается в две вещи: качество входа и распределение внимания. Если парсер PDF потерял таблицу, модель честно ответит по тому, что видит. Поэтому проверка структуры идёт *первой*. Дальше модель лучше находит нужное, когда вопрос стоит после документа. А сама она сначала выписывает нужные фрагменты. Так поиск и вывод разделяются, и каждый вывод привязан к месту в тексте. // Цитата с адресом делает ответ проверяемым за минуту.","Коротко о главном. Сначала проверьте чтение: оглавление и число страниц. Цитаты — перед выводами, с указанием раздела. Для повторной работы — *карта* документа. А для двух версий — таблица изменений: пункт, было, стало, значимость. // И помните про середину длинного текста. Делите на части с перекрытием и собирайте глоссарий.","Это основа урока. Теперь закрепим: ответьте на вопросы, попробуйте тренажёр и сдайте лабораторную. Возьмите свой длинный документ и начните с *проверки чтения*. До встречи!"],
 narr_en: ["Hi there! Today it’s all about long documents. Contracts, reports, policies dozens of pages long. This is where AI saves the most time. // And where it’s easiest to get a polished but *incomplete* answer.","Picture a lawyer. She uploads a 140-page credit agreement to a chat. And asks: are there any leverage covenants? The model confidently says “no”. But there was one. In Schedule 4, on page 118. In a table that text recognition had turned to mush. // So how do you make “not found” *really* mean “not in the document”?","Here’s what you’ll learn today. First, check how well the model read a document. And spot the loss zones: scans, tables, schedules, the middle of long text. Second, split documents over 100–150 pages into parts with *overlap*. And search them through quotes with clause addresses. Third, consolidate results while respecting definitions and cross-references. All without losing the link to the source.","Always start with one step: check the read. Ask the model for the document’s table of contents. And the number of pages or sections. Why bother? Scans, tables and headers are often misread. Compare the structure you get with the original. // If it doesn’t match, there’s *no point* going further.","Principle two: ~quotes before conclusions~. First, the model pulls out verbatim passages relevant to the question. Always with the section reference. Only then does it draw conclusions. This noticeably cuts down *hallucinations*. // And your review turns into a quick scan of quotes.","Here’s a table: which strategy to pick by document size. Up to 30–50 pages, take the whole document. Plus quotes with clause numbers. 50 to 150 pages, and you need to “find everything”? Split it into parts by section. One prompt for every part, then consolidation. // 150+ pages or dozens of files means recurring search. That calls for a *document map*, RAG or an API pipeline.","If you’ll work with a document more than once, build a *map*. Ask the model to collect sections, key provisions, numbers and definitions. The map comes out compact. // It’s handy as context in new chats. And you can ask your follow-up questions against it.","A common task: comparing two versions of a contract or policy. Don’t ask for a retelling. Ask for ~a change table~. The columns are simple: clause, before, after, significance. // And always check critical changes against the *original*.","This diagram shows the whole long-document protocol. Six steps in a row. Read check. Glossary and references. Overlapping parts. Quotes with addresses. Consolidation. // And at the end, verify the *critical* items in the original.","Have you noticed that models see the middle of long text less clearly? That’s not a fluke. Even when a document fits in the window, attention is uneven. Facts at the beginning and end are found more reliably than in the middle. // So “fits in the window” and “reliably read” are *different* thresholds. Analyze documents up to 30–50 pages whole. For 100+ pages in “find everything” tasks, split the text into parts. 20–40 pages each, by section, not at random boundaries. Leave a 1–2 page overlap between parts. Use the same prompt and output format for every part. Then run a separate consolidation step. In audit, an annual report gets split into 12 parts with one checklist.","Long documents are held together by *cross-references*. “Subject to clause 7.3”. “As set out in Schedule 2”. And definitions in section 1 change the meaning of clauses in section 9. Read parts in isolation, and the model misses this. It won’t see that “Material Breach” includes a delay over 5 business days. // The fix: first build a glossary of definitions and a list of schedules. Pass them into every step along with the part. At consolidation, ask the model to list clauses that point elsewhere. And to confirm those places were analyzed too. That’s how you catch exceptions, like a “no tender” limit overridden for IT purchases.","Look how recall changes when searching a 150-page contract. The figures are illustrative. One request finds 64% of the terms. Request plus quotes: 74%. 30-page parts: already 88%. And parts plus a glossary: *95%*. // Splitting plus definition context closes most of the misses.","Now a case: lease due diligence. A lawyer had to read 30 leases, 20 pages each. He was looking for early-termination and indexation terms. So what changed? For each lease: a read check. Then quotes on 4 topics with clause references. And a summary table. The lawyer only verified quotes via the references. // The result: one day of work instead of a *week*. Every disputed term was confirmed against the originals.","Now the common mistakes. Not checking that the document was read fully and correctly. Accepting conclusions without quotes and clause numbers. Asking 20 questions in a row in one long chat. And comparing versions *by eye* from the model’s retelling. // You now have a fix for every one of these.","Why does this work? It comes down to two things: input quality and how attention is spread. If the PDF parser lost a table, the model honestly answers from what it sees. That’s why the structure check comes *first*. Next, the model finds things better when the question comes after the document. And when it first pulls out the relevant passages. Search and conclusion get separated, and every conclusion is tied to a place. // A quote with an address makes an answer checkable in a minute.","Quick recap. Check the read first: table of contents and page count. Quotes come before conclusions, with section references. For repeated work, build a *document map*. // And for two versions, a change table: clause, before, after, significance.","That’s the core of the lesson. Now let’s lock it in: answer the questions, try the practice task, submit the lab. Grab a long document of your own and start with a *read check*. See you soon!"]
});
