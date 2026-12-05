/* Урок ai-foundations-2-5 · «Цепочки промптов и итерации»
   Весь контент урока на двух языках в одном месте:
     ru / en          — основа: lead, разделы s, кейс cs, ошибки err, шаблон tpl, лабораторная lab, тест q, видео…
     x / x_en         — расширенный контент: углублённые разделы, микро-проверки, подкаст, медленный режим, визуалы слайдов
     narr / narr_en   — сценарии озвучки слайдов (*ударение*, // пауза, ~медленно~)
   Файл подгружается лениво (Content.ensure), когда урок открывают или когда нужен поиск/наставник по всем урокам. */
Content.lesson("Цепочки промптов и итерации", {
 ru: {
  mins: 26,
  lead: "Сложный результат редко получается одним промптом. Профессионалы разбивают работу на цепочку: каждый шаг делает одну вещь хорошо, а выход шага становится входом следующего.",
  video: [
   ["T9aRN5JkmL8","AI prompt engineering: A deep dive","Anthropic","1 ч 16 мин"]
  ],
  q: "prompt chaining цепочки промптов",
  s: [
   ["Когда нужна цепочка","Если задача включает разные типы работы — исследование, анализ, написание, проверку — один промпт начинает делать всё поверхностно. Разбейте: «извлечь факты» → «проанализировать» → «написать черновик» → «проверить по критериям»."],
   ["Проверка как отдельный шаг","Самопроверка в том же ответе слабая. Отдельный шаг с ролью критика и чек-листом критериев находит заметно больше проблем. Затем третий шаг исправляет найденное."],
   ["Итерации без хаоса","Уточняйте по одному аспекту за раз и называйте критерий: «сократи до 150 слов, сохранив три цифры». Если правок больше трёх — перепишите исходный промпт: цепочка правок засоряет контекст."],
   ["Сохраняйте промежуточные результаты","Каждый шаг цепочки — артефакт, который можно проверить отдельно. Когда итог плохой, вы видите, на каком шаге сломалось, и чините только его."]
  ],
  cs: {
   title: "Коммерческое предложение",
   before: "Один промпт: «напиши КП для клиента по брифу» — общий текст, цифры из брифа частично потеряны.",
   after: "Цепочка: 1) извлечь из брифа потребности и цифры; 2) сопоставить с продуктом; 3) черновик КП; 4) критик проверяет по 6 критериям; 5) финальная правка.",
   result: "КП стали отправлять клиенту после одной проверки менеджером вместо переписывания."
  },
  err: ["Пытаться сделать всё одним гигантским промптом","Просить модель «проверь себя» в том же ответе","Вносить десятки мелких правок в одном чате","Не сохранять промежуточные результаты"],
  tpl: {
   title: "Шаг «Критик»",
   text: "Ты — придирчивый редактор. Проверь текст в <черновик> по критериям:\n1. {{критерий}}\n2. {{критерий}}\n…\nДля каждого критерия: выполнен / не выполнен + цитата-доказательство.\nНе переписывай текст — только перечисли проблемы по приоритету."
  },
  quiz: [
   ["Почему отдельный шаг проверки эффективнее самопроверки?",["Модель устаёт к концу длинного запроса и хуже замечает собственные ошибки в тексте","Новая роль и чистый контекст с чек-листом дают более критичный взгляд","Отдельный запрос дешевле, чем длинный ответ с проверкой","Это не эффективнее: модель видит те же данные и придёт к тем же выводам при любой роли"],1,"Разделение ролей снижает склонность подтверждать собственный текст."],
   ["Итог цепочки плохой. Первое действие?",["Переписать всю цепочку с нуля, объединив шаги в один подробный промпт","Проверить промежуточные результаты и найти шаг, где ошибка появилась","Перейти на более сильную модель","Добавить слово «пожалуйста» и «это важно» в каждый промпт цепочки"],1,"Цепочка позволяет локализовать ошибку."],
   ["Вы внесли 6 правок подряд, и текст стал хуже. Что делать?",["Сделать седьмую правку, уточнив формулировку","Собрать требования в новый исходный промпт и начать заново","Вернуться к первой версии и отправить её, раз все правки только ухудшали результат","Перейти на английский, где модель точнее"],1,"Длинная история правок засоряет контекст; чистый промпт с учётом всех требований эффективнее."]
  ],
  lab: {
   title: "Проектирование цепочки",
   brief: "Нужно раз в неделю готовить дайджест отраслевых новостей для руководства (10–15 новостей на входе, 1 страница на выходе). Спроектируйте цепочку промптов.",
   input: "Входные данные: список ссылок и текстов новостей за неделю (вставляется вручную).\nТребования: 1 страница, 5 главных событий, для каждого — «что это значит для нас», отдельный блок рисков, тон нейтральный.",
   deliver: "3–5 шагов цепочки: для каждого — задача, вход, выход и суть промпта. Отдельный шаг проверки с критериями.",
   rubric: [["Декомпозиция",30,"Шаги разделяют отбор, анализ, написание",["шаг","1","2","3"]],["Вход и выход шагов",25,"Для каждого шага указано, что получает и что отдаёт",["вход","выход","результат"]],["Шаг проверки",25,"Отдельная проверка по критериям",["провер","критик","критери"]],["Соответствие требованиям",20,"1 страница, 5 событий, «что значит для нас», риски",["5","страниц","риск","для нас"]]],
   ref: "Шаг 1. Отбор. Вход: все новости. Промпт: оцени релевантность каждой для компании по шкале 1–5 с обоснованием. Выход: таблица.\nШаг 2. Анализ. Вход: топ-5. Промпт: для каждой — суть в 2 предложениях и «что это значит для нас».\nШаг 3. Риски. Вход: все новости. Промпт: выдели сигналы риска.\nШаг 4. Черновик. Вход: выходы 2–3. Промпт: собери дайджест на 1 страницу в заданной структуре.\nШаг 5. Критик. Проверь: 1 страница, 5 событий, у каждого «для нас», нейтральный тон, нет фактов вне источников. Список правок."
  }
 },
 en: {
  lead: "Complex results rarely come from a single prompt. Professionals split the work into a chain: each step does one thing well, and each step’s output becomes the next step’s input.",
  q: "prompt chaining explained",
  s: [
   ["When you need a chain","If a task mixes different kinds of work — research, analysis, writing, review — one prompt starts doing everything shallowly. Split it: “extract facts” → “analyze” → “draft” → “review against criteria”."],
   ["Review as a separate step","Self-review inside the same answer is weak. A separate step with a critic role and a criteria checklist finds noticeably more problems. A third step then fixes what was found."],
   ["Iterating without chaos","Refine one aspect at a time and name the criterion: “cut to 150 words, keep the three numbers.” If you need more than three fixes, rewrite the original prompt — a chain of fixes clutters the context."],
   ["Keep intermediate results","Each step of a chain is an artifact you can check separately. When the final result is bad, you see which step broke and fix only that one."]
  ],
  cs: {
   title: "A sales proposal",
   before: "One prompt: “write a proposal for the client from this brief” — generic text, some numbers from the brief lost.",
   after: "Chain: 1) extract needs and numbers from the brief; 2) map them to the product; 3) draft; 4) critic checks 6 criteria; 5) final edit.",
   result: "Proposals now go out after one manager review instead of a rewrite."
  },
  err: ["Trying to do everything in one giant prompt","Asking the model to “check yourself” in the same answer","Making dozens of small edits in one chat","Not saving intermediate results"],
  tpl: {
   title: "The “Critic” step",
   text: "You are a demanding editor. Review the text in <draft> against the criteria:\n1. {{criterion}}\n2. {{criterion}}\n…\nFor each criterion: met / not met + a supporting quote.\nDo not rewrite the text — list problems in priority order."
  },
  quiz: [
   ["Why is a separate review step more effective than self-review?",["The model tires towards the end of a long request and notices its own mistakes less","A new role and clean context with a checklist give a more critical view","A separate request is cheaper than a long answer with a check","It isn’t more effective: the model sees the same data and reaches the same conclusions whatever the role"],1,"Separating roles reduces the tendency to approve one’s own text."],
   ["The chain’s output is bad. First move?",["Rewrite the whole chain from scratch, merging the steps into one prompt","Check intermediate results and find the step where the error appeared","Switch to a stronger model","Add “please”"],1,"A chain lets you localize the error."],
   ["You made 6 edits in a row and the text got worse. What now?",["Make a seventh edit with clearer wording","Collect the requirements into a new original prompt and start over","Go back to version one and send it, since every edit only made things worse","Switch to English, where the model is more precise"],1,"A long edit history clutters context; a clean prompt with all requirements works better."]
  ],
  lab: {
   title: "Designing a chain",
   brief: "Every week you need an industry news digest for leadership (10–15 news items in, 1 page out). Design a prompt chain.",
   input: "Input: a list of links and news texts for the week (pasted manually).\nRequirements: 1 page, 5 main events, “what it means for us” for each, a separate risks block, neutral tone.",
   deliver: "3–5 chain steps: task, input, output and the gist of the prompt for each. A separate review step with criteria.",
   rubric: [["Decomposition",30,"Steps separate selection, analysis, writing",["step","1","2","3"]],["Step inputs and outputs",25,"What each step receives and returns",["input","output","result"]],["Review step",25,"A separate check against criteria",["review","critic","criteri"]],["Meets requirements",20,"1 page, 5 events, “what it means for us”, risks",["5","page","risk","for us"]]],
   ref: "Step 1. Selection. Input: all news. Prompt: rate each item’s relevance to the company 1–5 with a reason. Output: table.\nStep 2. Analysis. Input: top 5. Prompt: for each — gist in 2 sentences and “what it means for us”.\nStep 3. Risks. Input: all news. Prompt: extract risk signals.\nStep 4. Draft. Input: outputs of 2–3. Prompt: assemble a 1-page digest in the set structure.\nStep 5. Critic. Check: 1 page, 5 events, each has “for us”, neutral tone, no facts outside sources. List of edits."
  }
 },
 x: {
  mins: 30,
  hook: "Аналитик отдела продаж каждую пятницу собирает обзор по 40 сделкам одним промптом на 1 200 слов. В трёх отчётах из пяти модель теряет пару сделок, путает стадии и пишет выводы, которые не следуют из цифр, — и он тратит час на поиск, где именно всё сломалось. Что нужно поменять: промпт, модель или саму форму работы?",
  learn: ["Разбивать сложную задачу на 3–6 шагов с явным входом, выходом и критерием готовности каждого","Встраивать отдельные шаги «критик» и «исправление» и понимать, когда проверку надёжнее сделать кодом, а не моделью","Вести итерации промпта как версии: менять одно за раз, прогонять на наборе примеров и откатываться при ухудшении"],
  sx: [
   ["Контракт между шагами","Самое хрупкое место цепочки — стык. Если шаг 1 отдаёт свободный текст, шаг 2 каждый раз получает немного разный вход и ведёт себя непредсказуемо. Задайте каждому шагу контракт: формат выхода (JSON, таблица, список в XML-тегах), обязательные поля и что писать, если данных нет. Между шагами поставьте «ворота» — простую проверку: все ли 40 сделок на месте, есть ли поле суммы, не пуст ли список рисков. Такие проверки часто надёжнее сделать формулой или кодом: посчитать строки точнее, чем спросить модель «всё ли ты учёл». В финансовой отчётности типичные ворота — сверка суммы по строкам с итогом из исходника: расхождение больше 0,5% останавливает цепочку. Если ворота не пройдены, шаг повторяется с текстом ошибки, а не передаёт брак дальше."],
   ["Итерация как эксперимент, а не переписка","Когда цепочка заработала, начинается шлифовка — и здесь легко потерять то, что уже было хорошо. Относитесь к промпту как к коду: у каждой версии есть номер, дата и одна строка «что изменили и зачем». Держите набор из 10–20 реальных входов (например, 15 брифов разных клиентов, включая 3 «неудобных») и прогоняйте на нём каждую новую версию шага. Сравнивайте не впечатление от одного ответа, а долю ответов, прошедших чек-лист: было 11 из 15, стало 13 из 15 — версия принята; стало 10 — откат. Меняйте одну вещь за раз, иначе не поймёте, что сработало. Так каждое улучшение видно в цифрах вашего набора, а не в ощущениях, и откат к прошлой версии занимает минуту."]
  ],
  micro: [
   ["Нужно по расшифровке 60-минутного звонка подготовить клиенту письмо-резюме с договорённостями. Как разбить работу?",["Один промпт «напиши письмо по звонку»","Шаг 1: извлечь договорённости, сроки и ответственных; шаг 2: написать письмо по этому списку","Три одинаковых промпта «напиши письмо» и выбрать лучший"],1,"Извлечение и написание — разные типы работы; письмо по готовому списку не теряет договорённости."],
   ["Критик на отдельном шаге нашёл 9 проблем в КП. Что дальше?",["Отправить клиенту — критик же проверил","Передать черновик и список проблем в шаг исправления, затем при необходимости снова критику","Попросить критика самому переписать весь текст"],1,"Критик диагностирует, исправление — отдельная роль; смешивание снижает качество обоих."],
   ["Пост для LinkedIn после 4 правок стал длиннее и потерял главную мысль. Лучший ход?",["Пятая правка «верни главную мысль»","Собрать все требования в новый исходный промпт и сгенерировать заново в чистом чате","Попросить модель вспомнить первую версию"],1,"После трёх правок выгоднее перезапуск с собранными требованиями."],
   ["Итоговый дайджест содержит факт, которого нет ни в одной новости. Где искать причину в первую очередь?",["Сразу в финальном шаге сборки","Пройти по сохранённым выходам шагов и найти первый, где факт появился","Сменить модель во всех шагах"],1,"Промежуточные артефакты позволяют найти шаг-источник, а не гадать."],
   ["Шаг 1 извлекает 40 сделок, шаг 2 их анализирует. Как проще всего поймать потерю сделок на стыке?",["Спросить модель на шаге 2: «все ли сделки на месте?»","Формулой или кодом сравнить число записей на выходе шага 1 с исходной выгрузкой","Никак — довериться модели"],1,"Подсчёт — детерминированная проверка, её надёжнее делать вне модели."],
   ["Новая версия промпта дала отличный ответ на одном брифе. Можно заменить старую?",["Да, результат же лучше","Сначала прогнать обе версии на одном наборе из 10–20 входов и сравнить долю прошедших чек-лист","Да, если новый ответ длиннее"],1,"Один пример не отличает улучшение от случайности."]
  ],
  why: ["Цепочка работает, потому что у модели ограниченное «внимание» на один проход: когда в одном промпте пять задач, каждая получает меньше явных инструкций, а ошибки ранних рассуждений тянут за собой поздние. Разбиение даёт каждому шагу короткий сфокусированный контекст, собственные критерии и возможность проверить результат до того, как он станет входом следующего шага. Отдельный критик помогает по той же причине: в новом контексте модель не «защищает» свой текст, а сверяет его с чек-листом. Плюс появляются точки контроля — места, где человек или код может остановить брак.","Границы: каждый шаг — это время, токены и ещё одно место для сбоя. Для простых задач (переписать абзац, ответить на письмо) цепочка из пяти шагов только замедлит работу. Критик не находит того, чего нет в его чек-листе, и не проверяет факты без источника. Если контракт между шагами не задан, цепочка превращается в «испорченный телефон», где ошибки накапливаются. Практическое правило: больше 5–6 шагов в ручной цепочке — сигнал упростить её или автоматизировать."],
  edge: [
   ["А что если нет времени на цепочку и результат нужен через 5 минут?","Сделайте минимальную версию из двух шагов: «извлечь и перечислить» и «написать по списку». Это на 1–2 минуты дольше одного промпта, но закрывает главный риск — потерю данных. Критика замените своим быстрым просмотром по трём пунктам."],
   ["А что если критик придирается ко всему и находит 30 «проблем»?","Ограничьте его: только нарушения заданных критериев, с цитатой-доказательством, не больше 7 пунктов по приоритету. Попросите разделить замечания на блокирующие и косметические. Исправляйте в первую очередь блокирующие."],
   ["А что если шаги делают разные модели или разные люди?","Тогда контракт между шагами ещё важнее: формат выхода, обязательные поля и пример корректного выхода. Передавайте вместе с результатом исходные данные, если следующий шаг должен сверяться с ними. Быстрая дешёвая модель обычно справляется с извлечением и классификацией, сильная нужна для анализа и финального текста."],
   ["А что если итог плохой, хотя каждый шаг по отдельности выглядит нормально?","Скорее всего, ошибка в декомпозиции: нужный тип работы не выделен в шаг (например, никто не сопоставляет цифры с целями клиента). Выпишите критерии конечного результата и для каждого найдите шаг, который за него отвечает. Критерий без ответственного шага — место, куда нужно добавить шаг."]
  ],
  err2: ["Не задавать формат выхода шага и передавать дальше свободный текст, который следующий шаг каждый раз читает по-своему","Менять в промпте несколько вещей одновременно и не понимать, что улучшило или ухудшило результат","Оценивать новую версию промпта по одному удачному примеру вместо набора из 10–20 входов"],
  tpl2: [
   {title:"Паспорт шага цепочки",text:"Шаг {{номер}}: {{название}}\nЗадача: {{одна задача одним глаголом}}\nВход: {{что получает и в каком формате}}\nВыход: {{JSON / таблица / <теги>}}, обязательные поля: {{поля}}\nЕсли данных нет: писать {{null / «не найдено»}}\nВорота перед передачей дальше: {{число записей / обязательные поля / сверка сумм}}\nЕсли ворота не пройдены: {{повторить шаг с текстом ошибки / остановить и позвать человека}}\nВерсия промпта: {{v№, дата, что изменено}}"},
   {title:"Шаг «Исправление по замечаниям»",text:"Ниже черновик в <черновик>, замечания критика в <замечания> и исходные данные в <источник>.\nИсправь ТОЛЬКО то, что указано в замечаниях с пометкой «блокирующее».\nНе меняй формулировки, факты и цифры, которых замечания не касаются.\nЕсли замечание противоречит данным в <источник>, не исправляй и отметь это.\nВыведи:\n1) исправленный текст в <итог>;\n2) список: номер замечания — что сделано / почему не сделано."}
  ],
  quiz2: [
   ["Цепочка для отчёта о сделках: извлечение → анализ → текст. В 2 отчётах из 10 пропадают сделки. Что внедрить в первую очередь?",["Добавить в финальный шаг фразу «не пропускай сделки» и повторять её в каждом промпте","Ворота после шага извлечения: сверить число записей с выгрузкой из CRM","Заменить три шага одним большим промптом","Добавить шаг, который пишет второй вариант отчёта, и выбирать из двух вариантов тот, где больше сделок"],1,"Потеря данных ловится детерминированной проверкой там, где возникает, — на стыке после извлечения."],
   ["Вы улучшили шаг «черновик письма» и хотите понять, стало ли лучше. Как правильно?",["Сгенерировать одно письмо новой версией и сравнить его на глаз со старым письмом, которое уже отправлялось клиентам","Спросить модель, какая версия промпта лучше","Прогнать старую и новую версии на одних и тех же 15 входах и сравнить долю прошедших чек-лист","Попросить коллегу оценить новую версию на его собственном примере письма и сравнить со старой"],2,"Только сравнение на общем наборе входов по одному критерию отличает улучшение от случайности."],
   ["Юрист строит цепочку для ответа на претензию: анализ претензии → поиск позиций в договоре → черновик ответа. Какой шаг чаще всего забывают?",["Шаг, который делает текст вежливее и мягче","Шаг проверки черновика по критериям: все доводы претензии отработаны, ссылки на пункты верны, тон уместен","Шаг генерации трёх вариантов заголовка и выбора самого убедительного из них для письма","Шаг сокращения текста вдвое"],1,"Проверка по критериям — отдельный шаг, который ловит пропущенные доводы и неверные ссылки."]
  ],
  quizWhy: [
   {why:["Модель не устаёт: между запросами у неё нет состояния усталости.","","Отдельный шаг, наоборот, стоит дополнительных токенов.","Практика показывает обратное: отдельная проверка находит больше проблем."],sec:1},
   {why:["Переписывать всё без диагноза — значит потерять работающие шаги.","","Смена модели не показывает, где появилась ошибка.","Вежливость не помогает найти сломанный шаг."],sec:3},
   {why:["Седьмая правка добавит ещё шума в уже засорённый контекст.","","Первая версия не учитывает требования, выявленные в правках.","Язык не связан с проблемой накопленных правок."],sec:2},
   {why:["Инструкция в конце не находит потерю, случившуюся на первом шаге.","","Один большой промпт вернёт исходную проблему поверхностной работы.","Второй вариант отчёта унаследует ту же потерю данных."],sec:4},
   {why:["Один пример не отличает улучшение от случайно удачного ответа.","У модели нет эталона, и она склонна хвалить более длинный вариант.","","Один чужой пример — та же случайность, что и собственный."],sec:5},
   {why:["Вежливость не проверяет, что доводы отработаны и ссылки на пункты верны.","","Заголовки не влияют на юридическое качество ответа.","Сокращение без проверки может выбросить нужные доводы."],sec:1}
  ],
  slow: {
   analogy: "Представьте ремонт квартиры. Если нанять одного человека «сделать всё», он будет и электриком, и штукатуром, и маляром — и где-то сэкономит силы. Нормальный ремонт идёт этапами: сначала проводка, потом стены, потом покраска, и перед каждым этапом кто-то принимает предыдущий. Цепочка промптов — такой же ремонт по этапам.",
   steps: ["Выпишите, какие разные виды работы есть в задаче: найти, понять, написать, проверить.","Для каждого вида сделайте отдельный промпт и решите, что он должен отдать следующему.","Сохраняйте результат каждого шага, чтобы видеть, где что пошло не так.","В конце — отдельный промпт-проверяющий со списком требований и отдельный — для исправлений."],
   faq: [["Это же дольше, чем один промпт?","На минуту-две. Зато вы не тратите полчаса на переделку, когда итог плохой."],["Можно делать цепочку в обычном чате?","Да. Каждый шаг — новое сообщение или новый чат, а результат прошлого шага вы вставляете в следующий."],["Сколько шагов нормально?","Обычно 2–5. Если больше шести, задачу стоит упростить или автоматизировать."]]
  },
  viz: [
   {kind:"split",title:"Один промпт против цепочки",bad:"«Проанализируй 40 сделок, найди риски, напиши обзор для директора и проверь цифры»\n→ 2 сделки потеряны, выводы не следуют из данных",good:"1. Извлечь сделки в таблицу → ворота: 40 строк\n2. Анализ стадий и рисков\n3. Черновик обзора\n4. Критик по 6 критериям\n5. Исправление блокирующих замечаний",note:"Каждый шаг делает одно дело и проверяется до передачи дальше."},
   {kind:"flow",title:"Цепочка с воротами",steps:["Извлечение","Ворота: число записей","Анализ","Черновик","Критик","Исправление"]},
   {kind:"chart",title:"Доля черновиков без правок по версиям промпта",labels:["v1","v2","v3","v4"],values:[42,55,68,76],unit:"%",note:"Каждая версия проверялась на одних и тех же 20 обращениях."}
  ],
  pod: [
   [1,"Недавно считал: наш аналитик тратил по пятницам около часа, чтобы понять, почему в обзоре по сделкам опять пропали две позиции."],
   [0,"Час в неделю — не катастрофа. Может, просто промпт плохой?"],
   [1,"Промпт был на 1 200 слов, очень подробный. В этом и проблема: он просил извлечь, проанализировать, написать и проверить — всё за раз."],
   [0,"Подожди, но модели сейчас мощные. Разве им трудно сделать четыре вещи?"],
   [1,"Сделать — нетрудно. Сделать все четыре хорошо и одинаково каждую неделю — трудно. Ошибка на извлечении тихо доезжает до финального текста."],
   [0,"Ладно. И что вы сделали?"],
   [1,"Разрезали на пять шагов. Первый только извлекает сделки в таблицу. И сразу после него — простая проверка: 40 строк в выгрузке, 40 в таблице."],
   [0,"Это модель проверяет?"],
   [1,"Нет, формула. Доверять модели подсчёт строк незачем, это делается за секунду без неё."],
   [0,"Угу. А где тогда проверяет модель?"],
   [1,"Отдельный шаг-критик. Новый чат, роль придирчивого редактора, шесть критериев. Он не переписывает, только перечисляет проблемы с цитатами."],
   [0,"Не согласна. Я могу написать в конце промпта «проверь себя» — то же самое."],
   [1,"Пробовали. В том же ответе модель почти всегда говорит «всё верно». Критик в чистом контексте находил в среднем четыре-пять замечаний на отчёт."],
   [0,"А он не начнёт придираться ко всему подряд?"],
   [1,"Начнёт, если не ограничить. Мы просим максимум семь пунктов и деление на блокирующие и косметические."],
   [0,"Хорошо, а итерации? Я обычно правлю текст в чате, пока не понравится."],
   [1,"И к шестой правке он становится хуже первой, да?"],
   [0,"Бывает, признаю."],
   [1,"Потому что контекст забит противоречивыми просьбами. Правило простое: больше трёх правок — собираю требования в новый промпт и начинаю с чистого листа."],
   [0,"А если я улучшаю сам промпт шага? Как понять, что стало лучше, а не просто повезло?"],
   [1,"Набор из 15–20 реальных входов. Прогоняем старую и новую версию, считаем, сколько прошли чек-лист. Было 11 из 15, стало 13 — принимаем."],
   [0,"Звучит как бюрократия ради одного отчёта."],
   [1,"Для разового отчёта — да, перебор. Для того, что делается каждую неделю, окупается за месяц."],
   [0,"А если нет времени на пять шагов?"],
   [1,"Минимум два: сначала извлечь и перечислить, потом писать по списку. Это закрывает главный риск — потерю данных."],
   [0,"Какая самая частая ошибка у тех, кто начинает строить цепочки?"],
   [1,"Не задают формат выхода. Шаг 1 отдаёт свободный текст, шаг 2 каждый раз читает его по-своему. Получается испорченный телефон."],
   [0,"То есть договориться между шагами, как между отделами."],
   [1,"Именно. Что отдаю, в каком формате и что пишу, если данных нет."],
   [0,"Итог?"],
   [1,"Возьмите одну регулярную задачу, распишите шаги с входом и выходом, добавьте критика и хотя бы одну проверку числом. И сохраняйте каждый промежуточный результат."],
   [0,"Попробую на еженедельном отчёте по поддержке. Посмотрим, сколько найдёт критик."]
  ],
  read: [
   ["Chain complex prompts — цепочки промптов","https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/chain-prompts","Anthropic, документация"],
   ["Building effective agents — паттерны workflow","https://www.anthropic.com/engineering/building-effective-agents","Anthropic, инженерный блог"],
   ["Define success and build evaluations","https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests","Anthropic, документация"]
  ],
  before: [
   ["Рассуждение и декомпозиция задач","Декомпозиция внутри одного промпта — основа для разбиения задачи на шаги цепочки."],
   ["Структурированный вывод","Контракт между шагами строится на форматах вывода: JSON, таблицы, XML-теги."]
  ],
  after: [
   ["От промпта к workflow и агентам","Покажет, как ручную цепочку превратить в автоматический workflow с ветвлениями."],
   ["Оценка качества: evals","Даст методику систематической оценки версий промпта на наборе примеров."]
  ],
  see: [
   ["prompt-engineering","Цепочки промптов","Больше шаблонов цепочек и разбор передачи контекста между шагами."],
   ["ai-agents","Оркестратор и исполнители","Как цепочку шагов распределяют между агентами с разными ролями."]
  ]
 },
 x_en: {
  mins: 30,
  hook: "Every Friday a sales analyst builds a review of 40 deals with a single 1,200-word prompt. In three reports out of five the model drops a couple of deals, mixes up stages and writes conclusions that don’t follow from the numbers — and he spends an hour hunting for where it broke. What needs to change: the prompt, the model, or the shape of the work itself?",
  learn: ["Break a complex task into 3–6 steps, each with an explicit input, output and definition of done","Add separate “critic” and “fix” steps, and know when a check is more reliable in code than in the model","Iterate on prompts as versions: change one thing at a time, run on a test set, and roll back on regressions"],
  sx: [
   ["The contract between steps","The most fragile part of a chain is the joint. If step 1 returns free text, step 2 gets a slightly different input every time and behaves unpredictably. Give each step a contract: output format (JSON, a table, a list in XML tags), required fields, and what to write when data is missing. Between steps, put a “gate” — a simple check: are all 40 deals present, is there an amount field, is the risk list non-empty. Such checks are often more reliable as a formula or code: counting rows beats asking the model “did you cover everything?”. In financial reporting a typical gate is reconciling the sum of line items with the total in the source: a gap over 0.5% stops the chain. If the gate fails, the step is re-run with the error message instead of passing defects downstream."],
   ["Iteration as an experiment, not a chat","Once the chain works, polishing begins — and it’s easy to lose what was already good. Treat the prompt like code: each version has a number, a date and one line on “what changed and why”. Keep a set of 10–20 real inputs (say, 15 briefs from different clients, including 3 awkward ones) and run every new version of a step on it. Compare not your impression of one answer but the share of answers that pass the checklist: 11 of 15 before, 13 of 15 after — accepted; 10 — roll back. Change one thing at a time, or you won’t know what worked. That way every improvement shows up in the numbers on your own set rather than in impressions, and rolling back to the previous version takes a minute."]
  ],
  micro: [
   ["You need a recap email with agreed actions from the transcript of a 60-minute client call. How do you split the work?",["One prompt: “write an email about the call”","Step 1: extract agreements, deadlines and owners; step 2: write the email from that list","Three identical “write the email” prompts, then pick the best"],1,"Extraction and writing are different kinds of work; an email written from a list doesn’t lose agreements."],
   ["A separate critic step found 9 problems in a proposal. What next?",["Send it to the client — the critic checked it","Pass the draft and the problem list to a fix step, then back to the critic if needed","Ask the critic to rewrite the whole text itself"],1,"The critic diagnoses, fixing is a separate role; mixing them hurts both."],
   ["After 4 edits a LinkedIn post got longer and lost its main point. Best move?",["A fifth edit: “bring back the main point”","Collect all requirements into a new original prompt and regenerate in a clean chat","Ask the model to recall the first version"],1,"After three edits, a restart with consolidated requirements pays off."],
   ["The final digest contains a fact that isn’t in any of the news items. Where do you look first?",["Straight at the final assembly step","Go through the saved step outputs and find the first one where the fact appeared","Switch models in every step"],1,"Intermediate artifacts let you find the source step instead of guessing."],
   ["Step 1 extracts 40 deals, step 2 analyzes them. What’s the simplest way to catch lost deals at the joint?",["Ask the model in step 2: “are all deals here?”","Use a formula or code to compare the record count from step 1 with the source export","You can’t — trust the model"],1,"Counting is a deterministic check and is more reliable outside the model."],
   ["A new prompt version gave a great answer on one brief. Can it replace the old one?",["Yes, the result is better","First run both versions on the same set of 10–20 inputs and compare the pass rate on the checklist","Yes, if the new answer is longer"],1,"One example can’t distinguish improvement from luck."]
  ],
  why: ["A chain works because the model has limited “attention” per pass: when one prompt holds five tasks, each gets fewer explicit instructions, and errors in early reasoning drag later reasoning with them. Splitting gives every step a short, focused context, its own criteria and a chance to check the result before it becomes the next step’s input. A separate critic helps for the same reason: in a fresh context the model doesn’t “defend” its own text, it compares it against a checklist. You also gain control points — places where a person or code can stop a defect.","Limits: every step costs time, tokens and one more place to fail. For simple tasks (rewrite a paragraph, reply to an email) a five-step chain only slows you down. A critic won’t find what isn’t on its checklist and can’t verify facts without a source. Without a contract between steps, a chain becomes a game of telephone where errors accumulate. Rule of thumb: more than 5–6 steps in a manual chain is a signal to simplify or automate it."],
  edge: [
   ["What if there’s no time for a chain and you need the result in 5 minutes?","Use a minimal two-step version: “extract and list” and “write from the list”. It takes 1–2 minutes longer than one prompt but closes the main risk — losing data. Replace the critic with your own quick three-point scan."],
   ["What if the critic nitpicks everything and finds 30 “problems”?","Constrain it: only violations of the stated criteria, with a supporting quote, at most 7 items by priority. Ask it to split findings into blocking and cosmetic. Fix the blocking ones first."],
   ["What if different models or different people run the steps?","Then the contract between steps matters even more: output format, required fields and an example of a correct output. Pass the source data along with the result if the next step must check against it. A fast, cheap model usually handles extraction and classification; a strong one is needed for analysis and the final text."],
   ["What if the final result is bad even though every step looks fine on its own?","Most likely the decomposition is wrong: a needed kind of work isn’t a step (e.g., nobody maps the numbers to the client’s goals). List the criteria for the final result and find the step responsible for each. A criterion with no owning step is where you add a step."]
  ],
  err2: ["Not defining a step’s output format and passing free text downstream, which the next step reads differently every time","Changing several things in a prompt at once and not knowing what helped or hurt","Judging a new prompt version by one lucky example instead of a set of 10–20 inputs"],
  tpl2: [
   {title:"Chain step spec",text:"Step {{number}}: {{name}}\nTask: {{one task, one verb}}\nInput: {{what it receives and in what format}}\nOutput: {{JSON / table / <tags>}}, required fields: {{fields}}\nIf data is missing: write {{null / “not found”}}\nGate before passing on: {{record count / required fields / totals reconciliation}}\nIf the gate fails: {{re-run the step with the error text / stop and call a human}}\nPrompt version: {{v#, date, what changed}}"},
   {title:"The “Fix from review” step",text:"Below is a draft in <draft>, the critic’s findings in <findings> and the source data in <source>.\nFix ONLY the findings marked “blocking”.\nDo not change wording, facts or numbers the findings don’t mention.\nIf a finding contradicts the data in <source>, don’t apply it and flag it.\nOutput:\n1) the corrected text in <final>;\n2) a list: finding number — what was done / why not."}
  ],
  quiz2: [
   ["A deal-report chain: extraction → analysis → text. In 2 of 10 reports deals go missing. What do you add first?",["A line in the final step: “don’t skip deals”, repeated in every prompt of the chain","A gate after extraction: reconcile the record count with the CRM export","Replace the three steps with one big prompt","Add a step that writes a second version of the report and choose whichever version lists more deals"],1,"Data loss is caught by a deterministic check where it occurs — at the joint after extraction."],
   ["You improved the “email draft” step and want to know if it’s better. What’s the right way?",["Generate one email with the new version and eyeball it against an old email that was already sent to customers","Ask the model which prompt version is better","Run the old and new versions on the same 15 inputs and compare the checklist pass rate","Ask a colleague to judge the new version on their own example email and compare it with the old"],2,"Only a comparison on a shared input set with one criterion separates improvement from luck."],
   ["A lawyer builds a chain for replying to a claim letter: analyze the claim → find positions in the contract → draft a reply. Which step is most often forgotten?",["A step that makes the text more polite and softer","A review of the draft against criteria: every argument in the claim addressed, clause references correct, tone appropriate","A step generating three headline options and choosing the most persuasive of them","A step cutting the text in half"],1,"Criteria-based review is a separate step that catches missed arguments and wrong references."]
  ],
  quizWhy: [
   {why:["The model doesn’t get tired: it has no fatigue state between requests.","","A separate step actually costs extra tokens.","Practice shows the opposite: a separate review finds more problems."],sec:1},
   {why:["Rewriting everything without a diagnosis throws away the steps that work.","","Switching models doesn’t show where the error appeared.","Politeness doesn’t help find the broken step."],sec:3},
   {why:["A seventh edit adds more noise to an already cluttered context.","","Version one ignores requirements that surfaced during the edits.","Language has nothing to do with accumulated edits."],sec:2},
   {why:["An instruction at the end can’t find a loss that happened in step one.","","One big prompt brings back the original problem of shallow work.","A second report inherits the same data loss."],sec:4},
   {why:["One example can’t separate improvement from a lucky answer.","The model has no reference and tends to favor the longer version.","","One colleague’s example is the same randomness as your own."],sec:5},
   {why:["Politeness doesn’t check that the arguments are addressed and clause references are correct.","","Headlines don’t affect the legal quality of the reply.","Cutting without review may drop needed arguments."],sec:1}
  ],
  slow: {
   analogy: "Think of renovating an apartment. If you hire one person to “do everything”, they’re electrician, plasterer and painter at once — and they’ll cut corners somewhere. A proper renovation goes in stages: wiring, then walls, then paint, and before each stage someone signs off the previous one. A prompt chain is the same renovation, in stages.",
   steps: ["Write down the different kinds of work in the task: find, understand, write, check.","Make a separate prompt for each and decide what it must hand to the next.","Save each step’s result so you can see where things went wrong.","Finish with a separate reviewer prompt with a list of requirements, and a separate one for fixes."],
   faq: [["Isn’t that slower than one prompt?","By a minute or two. But you don’t spend half an hour redoing it when the result is bad."],["Can I chain in a normal chat?","Yes. Each step is a new message or a new chat, and you paste the previous step’s result into the next."],["How many steps is normal?","Usually 2–5. More than six means the task should be simplified or automated."]]
  },
  viz: [
   {kind:"split",title:"One prompt vs a chain",bad:"“Analyze 40 deals, find risks, write a review for the director and check the numbers”\n→ 2 deals lost, conclusions don’t follow from the data",good:"1. Extract deals to a table → gate: 40 rows\n2. Analyze stages and risks\n3. Draft the review\n4. Critic against 6 criteria\n5. Fix blocking findings",note:"Each step does one job and is checked before passing on."},
   {kind:"flow",title:"A chain with gates",steps:["Extraction","Gate: record count","Analysis","Draft","Critic","Fix"]},
   {kind:"chart",title:"Share of drafts sent without edits, by prompt version",labels:["v1","v2","v3","v4"],values:[42,55,68,76],unit:"%",note:"Every version was tested on the same 20 tickets."}
  ],
  pod: [
   [1,"I did the math recently: our analyst spent about an hour every Friday figuring out why two deals had vanished from the review again."],
   [0,"An hour a week isn’t a disaster. Maybe the prompt is just bad?"],
   [1,"It was a 1,200-word prompt, very detailed. That’s the problem: it asked to extract, analyze, write and check — all at once."],
   [0,"Hold on, models are powerful now. Is four things really hard for them?"],
   [1,"Doing them isn’t hard. Doing all four well and the same way every week is. An extraction error quietly rides all the way to the final text."],
   [0,"Fine. So what did you do?"],
   [1,"Cut it into five steps. The first only extracts deals into a table. Right after it — a simple check: 40 rows in the export, 40 in the table."],
   [0,"The model checks that?"],
   [1,"No, a formula. There’s no reason to trust a model with counting rows; it takes a second without it."],
   [0,"Mm-hm. So where does the model check?"],
   [1,"A separate critic step. New chat, the role of a demanding editor, six criteria. It doesn’t rewrite, it only lists problems with quotes."],
   [0,"I disagree. I can just write “check yourself” at the end of the prompt — same thing."],
   [1,"We tried. In the same answer the model almost always says “all correct”. The critic in a clean context found four or five issues per report on average."],
   [0,"Won’t it start nitpicking everything?"],
   [1,"It will if you don’t constrain it. We ask for seven items max, split into blocking and cosmetic."],
   [0,"Okay, what about iterating? I usually keep editing in chat until I like it."],
   [1,"And by the sixth edit it’s worse than the first, right?"],
   [0,"It happens, I admit."],
   [1,"Because the context is full of conflicting requests. Simple rule: more than three edits — I collect the requirements into a new prompt and start clean."],
   [0,"And if I’m improving the step prompt itself? How do I know it got better and I didn’t just get lucky?"],
   [1,"A set of 15–20 real inputs. Run the old and new versions, count how many pass the checklist. 11 of 15 before, 13 after — accepted."],
   [0,"Sounds like bureaucracy for one report."],
   [1,"For a one-off report, yes, overkill. For something done every week, it pays back within a month."],
   [0,"What if there’s no time for five steps?"],
   [1,"Two minimum: extract and list first, then write from the list. That closes the main risk — losing data."],
   [0,"What’s the most common mistake when people start building chains?"],
   [1,"They don’t define the output format. Step 1 returns free text, step 2 reads it differently every time. A game of telephone."],
   [0,"So steps need an agreement, like departments do."],
   [1,"Exactly. What I hand over, in what format, and what I write when data is missing."],
   [0,"Bottom line?"],
   [1,"Take one recurring task, write out the steps with inputs and outputs, add a critic and at least one numeric check. And save every intermediate result."],
   [0,"I’ll try it on the weekly support report. Let’s see how much the critic finds."]
  ],
  read: [
   ["Chain complex prompts","https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/chain-prompts","Anthropic docs"],
   ["Building effective agents","https://www.anthropic.com/engineering/building-effective-agents","Anthropic Engineering"],
   ["Define success and build evaluations","https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests","Anthropic docs"]
  ],
  before: [
   ["Рассуждение и декомпозиция задач","Decomposition inside one prompt is the foundation for splitting a task into chain steps."],
   ["Структурированный вывод","The contract between steps is built on output formats: JSON, tables, XML tags."]
  ],
  after: [
   ["От промпта к workflow и агентам","Shows how to turn a manual chain into an automated workflow with branching."],
   ["Оценка качества: evals","Gives a method for systematically evaluating prompt versions on a test set."]
  ],
  see: [
   ["prompt-engineering","Цепочки промптов","More chain templates and a deep dive on passing context between steps."],
   ["ai-agents","Оркестратор и исполнители","How a chain of steps is distributed across agents with different roles."]
  ]
 },
 narr: ["Привет! Сегодня говорим о цепочках промптов и итерациях. Сложный результат редко получается с одного запроса. // Давайте разберёмся, как профессионалы делят работу на *шаги*.","Представьте аналитика отдела продаж. Каждую пятницу он готовит обзор по 40 сделкам. Всё делает одним промптом на 1 200 слов. И в трёх отчётах из пяти что-то ломается. Модель теряет пару сделок и путает стадии. Пишет выводы, которые не следуют из цифр. А он тратит час, чтобы найти, где именно сбой. // Как думаете, что тут менять: промпт, модель или *саму форму* работы?","Вот что вы сможете после урока. Первое — разбивать сложную задачу на 3–6 шагов. У каждого шага свой вход, выход и критерий готовности. Второе — встраивать отдельные шаги «критик» и «исправление». И понимать, когда проверку надёжнее доверить *коду*, а не модели. Третье — вести итерации промпта как версии. Меняем одно за раз, прогоняем на примерах, откатываемся при ухудшении.","Когда вообще нужна цепочка? Смотрите на типы работы внутри задачи. Исследование, анализ, написание текста, проверка — это разные дела. Если свалить их в один промпт, каждое сделается *поверхностно*. // Поэтому разбиваем. Сначала извлечь факты. Потом проанализировать их. Затем написать черновик. И наконец проверить его по критериям.","Теперь про проверку. Просьба «проверь себя» в том же ответе работает слабо. Гораздо лучше отдельный шаг. У него роль критика и чёткий чек-лист критериев. // Такой критик находит *заметно* больше проблем. А третий шаг спокойно исправляет всё найденное.","Посмотрите на сравнение. Слева — один промпт на всё сразу. «Проанализируй 40 сделок, найди риски, напиши обзор и проверь цифры». Итог: 2 сделки потеряны, выводы не следуют из данных. Справа — цепочка из 5 шагов. Сначала сделки извлекаются в таблицу, и ворота проверяют 40 строк. Дальше анализ стадий и рисков, черновик обзора. Потом критик по 6 критериям и исправление блокирующих замечаний. // Каждый шаг делает *одно* дело и проверяется до передачи дальше.","Дальше — итерации. Тут очень легко устроить хаос. Правило простое: уточняйте *один* аспект за раз. И сразу называйте критерий. Например: «сократи до 150 слов, сохранив три цифры». А если правок уже больше трёх? // Тогда перепишите исходный промпт. Длинная цепочка правок только засоряет контекст.","Следующий принцип — сохраняйте промежуточные результаты. Каждый шаг цепочки — это ~отдельный артефакт~. Его можно открыть и проверить само по себе. Что это даёт на практике? Итог получился плохим — и вы сразу видите, на каком шаге сломалось. // Чините только этот шаг. Остальное работает, его *не трогаете*.","Вот так выглядит цепочка с воротами. Сначала извлечение. Потом ворота: проверяем число записей. Дальше анализ, черновик, критик и исправление. Обратите внимание именно на ворота. // Это *контрольная точка* между шагами. Через неё брак дальше не проходит.","Самое хрупкое место цепочки — *стык* между шагами. Если шаг 1 отдаёт свободный текст, шаг 2 каждый раз получает разный вход. И ведёт себя непредсказуемо. Поэтому задайте каждому шагу ~контракт~: формат выхода, обязательные поля и что писать без данных. Формат — JSON, таблица или список в XML-тегах. Между шагами ставим ворота: все ли 40 сделок на месте, есть ли суммы? // Такие проверки надёжнее делать кодом, а не вопросом к модели. Посчитать строки точнее, чем спросить «всё ли ты учла». В финансах типичные ворота — сверка суммы строк с итогом из исходника. Расхождение больше 0,5% останавливает цепочку. Не прошли ворота — шаг повторяется с текстом ошибки.","Цепочка заработала — начинается шлифовка. И тут легко потерять то, что уже было хорошо. Относитесь к промпту как к *коду*. У каждой версии — номер, дата и строка «что изменили и зачем». Держите набор из 10–20 реальных входов. Например, 15 брифов разных клиентов, из них 3 неудобных. Прогоняйте на нём каждую новую версию шага. Сравнивайте не впечатление, а долю ответов, прошедших чек-лист. Было 11 из 15, стало 13 — версию принимаем. Стало 10 — откат. // И меняйте одну вещь за раз, иначе не поймёте, что сработало.","А вот условный пример в цифрах. На графике — доля черновиков, отправленных без правок. Версия 1 — 42%. Версия 2 — уже 55%. Третья — 68%, четвёртая — *76%*. // Важно: каждую версию проверяли на одних и тех же 20 обращениях. Только так версии можно честно сравнить. Так каждое улучшение видно в цифрах вашего набора, а не в ощущениях.","Теперь история из практики — коммерческое предложение. Раньше КП писали одним промптом: «напиши КП для клиента по брифу». Получался общий текст, а часть цифр из брифа терялась. Что сделали? Построили цепочку из 5 шагов. Извлечь из брифа потребности и цифры. Сопоставить их с продуктом. Написать черновик. Критик проверяет его по 6 критериям. И финальная правка. // Результат: КП уходят клиенту после *одной* проверки менеджером, без переписывания.","Теперь типичные ошибки. Первая — делать всё одним гигантским промптом. Вторая — просить модель «проверь себя» в том же ответе. Третья — вносить десятки мелких правок в одном чате. И четвёртая — не сохранять *промежуточные* результаты. // Каждая из них лечится тем, что мы сегодня разобрали.","Почему цепочка вообще работает? У модели ограниченное внимание на один проход. Пять задач в одном промпте — и каждой достаётся меньше явных инструкций. А ошибки ранних рассуждений тянут за собой поздние. Цепочка даёт каждому шагу *короткий* сфокусированный контекст. У шага свои критерии и своя проверка до передачи дальше. Критик в новом контексте не защищает свой текст. // Он просто сверяет его с чек-листом. Плюс появляются точки контроля, где человек или код остановит брак.","Давайте соберём главное. Разные типы работы — это разные шаги цепочки. Проверка — отдельным шагом, а не в том же ответе. Итерации — по одному аспекту и с *понятным* критерием. И каждый промежуточный результат сохраняем. // Так вы всегда найдёте, где именно сломалось.","Вот и вся основа урока. Теперь закрепим: ответьте на вопросы, попробуйте тренажёр и сдайте лабораторную. Соберите свою первую *цепочку* с воротами. До встречи на следующем уроке!"],
 narr_en: ["Hi there! Today we’re talking about prompt chains and iteration. Complex results rarely come from a single prompt. // Let’s see how pros split the work into *steps*.","Picture a sales analyst. Every Friday he builds a review of 40 deals. He does it all with one 1,200-word prompt. And in three reports out of five, something breaks. The model drops a couple of deals and mixes up stages. It writes conclusions that don’t follow from the numbers. Then he spends an hour hunting for where it broke. // What would you change: the prompt, the model, or *the shape* of the work?","Here’s what you’ll be able to do after this lesson. First, break a complex task into 3–6 steps. Each step gets an input, an output and a definition of done. Second, add separate “critic” and “fix” steps. And know when a check is more reliable in *code* than in the model. Third, iterate on prompts as versions. Change one thing at a time, run a test set, roll back on regressions.","So when do you need a chain? Look at the kinds of work inside the task. Research, analysis, writing, review — these are different jobs. Cram them into one prompt, and each gets done *shallowly*. // So we split it. First, extract the facts. Then analyze them. Then write a draft. And finally, review it against criteria.","Now, about review. Asking the model to “check yourself” in the same answer is weak. A separate step works much better. It has a critic role and a clear checklist of criteria. // That critic finds *noticeably* more problems. Then a third step fixes everything it found.","Take a look at this comparison. On one side, a single prompt that does everything. “Analyze 40 deals, find risks, write a review and check the numbers”. The result: 2 deals lost, conclusions that don’t follow from the data. On the other side, a chain of 5 steps. First, deals go into a table, and a gate checks for 40 rows. Then stage and risk analysis, and a draft review. Then a critic with 6 criteria, and fixes for blocking findings. // Each step does *one* job and is checked before passing it on.","Next up: iteration. This is where chaos creeps in. The rule is simple: refine *one* aspect at a time. And name the criterion right away. For example: “cut to 150 words, keep the three numbers”. More than three fixes already? // Then rewrite the original prompt. A long chain of fixes just clutters the context.","Next principle: keep your intermediate results. Every step of a chain is ~an artifact of its own~. You can open it and check it separately. Why does that matter? When the final result is bad, you see exactly which step broke. // You fix only that step. The rest works, so you *leave it alone*.","Here’s what a chain with gates looks like. First, extraction. Then a gate that checks the record count. After that: analysis, draft, critic and fix. Pay attention to the gate. // It’s a *checkpoint* between steps. Defects don’t get past it.","The most fragile part of a chain is the *joint* between steps. If step 1 returns free text, step 2 gets a different input every time. And it behaves unpredictably. So give each step ~a contract~: output format, required fields, missing-data rule. The format can be JSON, a table, or a list in XML tags. Between steps, put a gate: are all 40 deals there, are amounts present? // These checks are more reliable in code than as a question to the model. Counting rows beats asking “did you cover everything?”. In finance, a typical gate reconciles line items with the source total. A gap over 0.5% stops the chain. If the gate fails, the step reruns with the error message.","Once the chain works, polishing begins. And it’s easy to lose what was already good. Treat your prompt like *code*. Each version gets a number, a date and one line on what changed and why. Keep a set of 10–20 real inputs. Say, 15 briefs from different clients, including 3 awkward ones. Run every new version of a step on that set. Compare pass rates on the checklist, not your gut feeling. 11 of 15 before, 13 after — you accept it. 10 — you roll back. // And change one thing at a time, or you won’t know what worked.","Here’s an illustrative example in numbers. The chart shows the share of drafts sent without edits. Version 1: 42%. Version 2: already 55%. Version 3: 68%, and version 4: *76%*. // Key point: every version was tested on the same 20 tickets. That’s the only fair way to compare them. That way every improvement shows up in your own numbers, not in impressions.","Now a story from practice: a sales proposal. It used to be one prompt: “write a proposal for the client from this brief”. The text came out generic, and some numbers from the brief got lost. So what changed? The team built a chain of 5 steps. Extract needs and numbers from the brief. Map them to the product. Write a draft. A critic checks it against 6 criteria. Then a final edit. // Now proposals go out after *one* manager review, with no rewrite.","Now for the common mistakes. One: trying to do everything in one giant prompt. Two: asking the model to “check yourself” in the same answer. Three: making dozens of small edits in one chat. And four: not saving *intermediate* results. // Each one is fixed by what we covered today.","So why does a chain actually work? A model has limited attention per pass. Put five tasks in one prompt, and each gets fewer explicit instructions. And errors in early reasoning drag the later reasoning down. A chain gives every step a *short*, focused context. Each step has its own criteria and its own check before passing on. In a fresh context, the critic doesn’t defend its own text. // It just compares it against the checklist. You also gain checkpoints where a person or code can stop a defect.","Let’s pull it together. Different kinds of work mean different steps in the chain. Review is its own step, not part of the same answer. Iterate one aspect at a time, with a *clear* criterion. And save every intermediate result. // That way you’ll always know where it broke.","That’s the core of the lesson. Now let’s lock it in: answer the questions, try the practice task, submit the lab. Build your first *chain* with gates. See you in the next lesson!"]
});
