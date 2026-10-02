/* Урок ai-foundations-5-2 · «Оценка качества: evals»
   Весь контент урока на двух языках в одном месте:
     ru / en          — основа: lead, разделы s, кейс cs, ошибки err, шаблон tpl, лабораторная lab, тест q, видео…
     x / x_en         — расширенный контент: углублённые разделы, микро-проверки, подкаст, медленный режим, визуалы слайдов
     narr / narr_en   — сценарии озвучки слайдов (*ударение*, // пауза, ~медленно~)
   Файл подгружается лениво (Content.ensure), когда урок открывают или когда нужен поиск/наставник по всем урокам. */
Content.lesson("Оценка качества: evals", {
 ru: {
  mins: 26,
  lead: "«Кажется, стало лучше» — не метрика. Evals — систематическая оценка качества AI-результатов на наборе тестов. Это то, что отличает любительское использование AI от профессионального процесса.",
  video: [],
  q: "LLM evaluation evals как оценивать качество промптов",
  s: [
   ["Тестовый набор","20–100 реальных входов с эталонными ответами или критериями. Включите типичные случаи, сложные, пограничные и те, где раньше были ошибки. Набор растёт вместе с процессом: каждая найденная ошибка становится новым тестом."],
   ["Способы оценки","Точное совпадение — для классификации и извлечения. Рубрика с баллами — для текстов (оценивают люди или модель-оценщик). Попарное сравнение — «какой из двух ответов лучше» — надёжнее абсолютных оценок."],
   ["Модель как оценщик","Модель может оценивать ответы по рубрике — это масштабирует оценку. Но оценщика нужно откалибровать: сверить его оценки с оценками людей на 20–30 примерах. Без калибровки оценщик может систематически ошибаться."],
   ["Регрессия","После каждого изменения промпта или смены модели прогоняйте весь набор. Улучшение в одном месте часто ломает другое."]
  ],
  cs: {
   title: "Ассистент ответов на тендерные вопросы",
   before: "Промпт правили по жалобам; каждая правка чинила один случай и ломала другие.",
   after: "Набор из 60 вопросов с эталонами, рубрика из 4 критериев, модель-оценщик, откалиброванная на 25 ответах, прогон при каждой правке.",
   result: "Средний балл вырос с 3,1 до 4,3 за три итерации без регрессий."
  },
  err: ["Оценивать качество по нескольким впечатлениям","Использовать модель-оценщик без калибровки","Не прогонять весь набор после изменения","Не добавлять найденные ошибки в набор"],
  tpl: {
   title: "Рубрика оценки",
   text: "Критерий 1: {{название}} — 1: не выполнено … 5: выполнено полностью\nКритерий 2: …\nКритерий 3: …\nОценщик: для каждого критерия балл + одно предложение обоснования с цитатой из ответа."
  },
  quiz: [
   ["Почему попарное сравнение часто надёжнее оценки по шкале?",["Быстрее","Людям и моделям проще сказать, какой из двух ответов лучше, чем поставить абсолютный балл","Дешевле","Так принято"],1,"Относительные суждения стабильнее абсолютных."],
   ["Что нужно сделать перед использованием модели-оценщика?",["Ничего","Откалибровать: сравнить её оценки с оценками людей на выборке","Увеличить температуру","Дать ей другой язык"],1,"Калибровка подтверждает, что оценщик согласуется с людьми."],
   ["Вы улучшили промпт для сложных случаев. Что обязательно?",["Отправить в работу","Прогнать весь тестовый набор, проверив отсутствие регрессий","Удалить старые тесты","Сменить модель"],1,"Регрессионный прогон защищает от поломок."]
  ],
  lab: {
   title: "Эval для вашего процесса",
   brief: "Спроектируйте систему оценки качества для AI-ассистента, который пишет ответы на отзывы клиентов на маркетплейсе.",
   input: "Поток: 300 отзывов в неделю. Требования: вежливость, конкретный ответ на суть отзыва, предложение решения при негативе, без обещаний сверх политики, до 80 слов.",
   deliver: "Состав тестового набора, рубрика (4–5 критериев со шкалой), способ оценки, калибровка, процесс регрессии.",
   rubric: [["Тестовый набор",25,"Типы отзывов и размер",["набор","негатив","позитив","сложн"]],["Рубрика",30,"Критерии из требований со шкалой",["критери","шкал","1","5"]],["Калибровка",25,"Сверка оценщика с людьми",["калибр","сверк","люд"]],["Регрессия",20,"Прогон при изменениях, пополнение набора",["регресс","прогон","каждом измен","пополн"]]],
   ref: "Набор: 50 отзывов — 20 негативных (включая агрессивные и с требованием компенсации), 15 смешанных, 15 позитивных. Рубрика 1–5: вежливость; ответ на суть; решение при негативе; соответствие политике; длина ≤ 80 слов (да/нет). Оценка: модель-оценщик по рубрике + попарное сравнение версий. Калибровка: 2 менеджера оценивают 30 ответов, сверка с оценщиком, правка рубрики до согласия. Регрессия: полный прогон при каждой правке промпта; каждая жалоба клиента — новый тест."
  }
 },
 en: {
  lead: "“It seems better” is not a metric. Evals are systematic evaluation of AI output against a test set. They are what separates amateur AI use from a professional process.",
  q: "LLM evaluation evals how to measure prompt quality",
  s: [
   ["The test set","20–100 real inputs with reference answers or criteria. Include typical, hard and edge cases, and the ones that failed before. The set grows with the process: every error found becomes a new test."],
   ["Evaluation methods","Exact match — for classification and extraction. A rubric with scores — for text (graded by people or a model grader). Pairwise comparison — “which of two answers is better” — is more reliable than absolute scores."],
   ["The model as a grader","A model can grade answers against a rubric — this scales evaluation. But the grader must be calibrated: compare its scores with human scores on 20–30 examples. An uncalibrated grader can be systematically wrong."],
   ["Regression","After every prompt change or model switch, rerun the whole set. An improvement in one place often breaks another."]
  ],
  cs: {
   title: "An assistant for tender questions",
   before: "The prompt was edited in response to complaints; each edit fixed one case and broke others.",
   after: "A 60-question set with references, a 4-criterion rubric, a model grader calibrated on 25 answers, a run on every edit.",
   result: "The average score rose from 3.1 to 4.3 in three iterations with no regressions."
  },
  err: ["Judging quality on a handful of impressions","Using a model grader without calibration","Not rerunning the full set after a change","Not adding found errors to the set"],
  tpl: {
   title: "Grading rubric",
   text: "Criterion 1: {{name}} — 1: not met … 5: fully met\nCriterion 2: …\nCriterion 3: …\nGrader: for each criterion a score + one sentence of justification quoting the answer."
  },
  quiz: [
   ["Why is pairwise comparison often more reliable than scoring on a scale?",["It is faster","People and models find it easier to say which of two answers is better than to assign an absolute score","It is cheaper","It is customary"],1,"Relative judgments are more stable than absolute ones."],
   ["What must you do before using a model grader?",["Nothing","Calibrate it: compare its scores with human scores on a sample","Raise the temperature","Give it another language"],1,"Calibration confirms the grader agrees with people."],
   ["You improved the prompt for hard cases. What is mandatory?",["Ship it","Rerun the full test set and check for regressions","Delete old tests","Switch models"],1,"A regression run guards against breakage."]
  ],
  lab: {
   title: "An eval for your process",
   brief: "Design a quality evaluation system for an AI assistant that writes replies to customer reviews on a marketplace.",
   input: "Volume: 300 reviews a week. Requirements: politeness, a specific response to the substance of the review, a proposed solution for negative reviews, no promises beyond policy, up to 80 words.",
   deliver: "Test set composition, a rubric (4–5 criteria with a scale), evaluation method, calibration, regression process.",
   rubric: [["Test set",25,"Review types and size",["set","negative","positive","hard"]],["Rubric",30,"Criteria from the requirements with a scale",["criteri","scale","1","5"]],["Calibration",25,"Grader checked against people",["calibrat","compar","human"]],["Regression",20,"Runs on changes, growing the set",["regress","run","every change","add"]]],
   ref: "Set: 50 reviews — 20 negative (including aggressive ones and compensation demands), 15 mixed, 15 positive. Rubric 1–5: politeness; addresses the substance; solution for negatives; policy compliance; ≤ 80 words (yes/no). Evaluation: a model grader on the rubric + pairwise comparison of versions. Calibration: 2 managers grade 30 replies, compare with the grader, adjust the rubric until they agree. Regression: full run on every prompt edit; every customer complaint becomes a new test."
  }
 },
 x: {
  mins: 34,
  hook: "Вы поправили промпт ассистента поддержки: на пяти проверенных тикетах ответы стали лучше, и вы выкатили правку. Через неделю доля эскалаций выросла с 8% до 13% — сломались ответы про возвраты, которые вы не проверяли. Как узнать, что изменение действительно улучшение, до того как его увидят 2 000 клиентов?",
  learn: ["Собрать тестовый набор из 30–60 реальных случаев с разметкой по типам и проверяемыми критериями","Написать рубрику и откалибровать модель-оценщика по согласию с людьми","Решать по цифрам, выкатывать ли правку промпта или смену модели, с учётом шума малого набора и регрессий по сегментам"],
  sx: [
   ["Сколько тестов нужно и когда разница — шум","Результат на наборе — это оценка с погрешностью. Для доли успешных ответов стандартная ошибка ≈ √(p(1−p)/n): при p = 0,8 и n = 50 это около 5,7 п.п., то есть «было 80%, стало 84%» на 50 тестах неотличимо от случайности. Практическое правило: на 50 тестах всерьёз обсуждайте разницу от 10 п.п., на 200 — от 5 п.п. Сильнее средних работает парный разбор: обе версии прогоняются на одних и тех же входах, и вы считаете, сколько случаев починилось и сколько сломалось — «+9 / −2» информативнее, чем «4,1 против 4,0». Модель недетерминирована, поэтому спорные тесты прогоняйте 3 раза и смотрите на стабильность. И всегда разбивайте итог по сегментам: у юриста общий балл договорного ассистента вырос с 3,8 до 4,1, а по договорам аренды упал с 4,2 до 3,1 — среднее это скрыло."],
   ["Evals после запуска: выборка, сигналы и дрейф","Офлайн-набор проверяет то, что вы предвидели; реальный поток приносит новое. Поэтому в работе держат три контура. Первый — выборочная проверка: 3–5% ответов (или хотя бы 20 в неделю) человек оценивает по той же рубрике, что и набор. Второй — косвенные сигналы: доля ответов, которые менеджер переписал больше чем наполовину, эскалации, повторные обращения, отказы модели отвечать. Третий — дрейф: раз в месяц сравните темы входящих с составом набора; если в HR-ассистент пошли вопросы про новую систему KPI, которых в наборе нет, добавьте 10–15 таких тестов. В банковской поддержке типичная картина: после запуска нового продукта качество «падает» не из-за промпта, а потому что в базе знаний нет ответов, и выборка ловит это за 1–2 недели. Каждый плохой случай из выборки переносите в офлайн-набор с разметкой — так набор постепенно становится картой реальных рисков."]
  ],
  micro: [
   ["Вы собираете набор для ассистента, классифицирующего обращения. 90% реальных обращений простые. Как правильнее?",["Взять 50 случайных обращений как есть","Взять реальные обращения, но специально добавить сложные, пограничные и прошлые ошибки","Придумать 50 обращений самому"],1,"Случайная выборка почти не проверит редкие, но дорогие ошибки, а выдуманные входы не похожи на реальность."],
   ["Ассистент извлекает ИНН и сумму из счетов. Какой способ оценки подходит?",["Точное совпадение по каждому полю","Рубрика 1–5 за «качество извлечения»","Попарное сравнение с прошлой версией"],0,"У извлечения есть однозначный правильный ответ — достаточно сравнить поля."],
   ["Модель-оценщик согласна с людьми в 62% случаев, люди между собой — в 85%. Что делать?",["Использовать: 62% лучше, чем ничего","Уточнить рубрику и якорные примеры баллов, затем перекалибровать","Заменить оценщика более крупной моделью, не меняя рубрику"],1,"Большой разрыв с согласием людей обычно говорит о неясной рубрике; сначала чинят критерии и примеры."],
   ["Вы перевели ассистента на более дешёвую модель. Средний балл тот же. Что проверить до перехода?",["Ничего — балл не изменился","Только скорость ответа","Какие тесты сломались и в каких сегментах, даже если среднее совпало"],2,"Одинаковое среднее может скрывать поломки в важном сегменте, компенсированные улучшениями в другом."],
   ["Версия B набрала 82% против 78% у версии A на 50 тестах. Вывод?",["B лучше, выкатываем","Разница в пределах шума: разобрать починенные и сломанные случаи и расширить набор","A лучше, раз B не дала 10 п.п."],1,"4 п.п. на 50 тестах меньше погрешности; решают парный разбор и больший набор."],
   ["Через месяц после запуска менеджеры переписывают 30% ответов вместо 10%, а офлайн-балл прежний. Вероятная причина?",["Сломался оценщик","Сменился поток: появились темы, которых нет в наборе","Менеджеры стали придирчивее"],1,"Стабильный офлайн-балл при росте правок — признак дрейфа входов; нужна выборка и пополнение набора."]
  ],
  why: ["Evals работают, потому что превращают качество из впечатления в измерение на фиксированных входах. Модель чувствительна к формулировкам: правка, улучшающая один тип ответа, меняет распределение вероятностей и для остальных, а человек, проверяющий «на глаз» 3–5 примеров, видит именно те, о которых думал. Фиксированный набор убирает эффект выбора, рубрика — разброс в понимании слова «хорошо», а попарное сравнение опирается на то, что относительные суждения у людей и моделей стабильнее абсолютных. Модель-оценщик масштабирует это до сотен прогонов в день, но наследует смещения — любовь к длинным ответам, к своему стилю, к первой позиции в паре, — поэтому её и калибруют по людям.","Границы: evals измеряют только то, что вы в них положили. Набор из 40 тестов не гарантирует качества на новом типе запросов, а рубрика «вежливость, полнота, длина» не поймает ошибку в цифре, если нет критерия «факты сверены с источником». Для задач с высокой ценой ошибки — юридические заключения, финансовые расчёты, медицинские тексты — evals не заменяют выборочной экспертной проверки. И не стоит строить тяжёлую систему оценки для процесса, который запускается раз в квартал: там достаточно чек-листа и внимательного чтения."],
  edge: [
   ["А что если у задачи нет одного правильного ответа — например, рекламные заголовки?","Оценивайте не совпадение, а проверяемые свойства: соответствие брифу, наличие выгоды, длина, отсутствие запрещённых обещаний. Для «цепкости» используйте попарное сравнение версий маркетологом на 20–30 брифах. Финальный судья — рынок: A/B-тест CTR, но до него доходят только варианты, прошедшие рубрику."],
   ["А что если нет времени писать эталонные ответы для 50 тестов?","Эталон не обязателен: для большинства текстовых задач достаточно входа и 3–5 проверяемых критериев («назван срок возврата 14 дней», «нет обещания компенсации»). Такие критерии пишутся за 2–3 минуты на тест. Начните с 20 тестов за час и растите набор из реальных ошибок."],
   ["А что если оценщик и генератор — одна и та же модель?","Это допустимо, но риск самопредпочтения выше: модель склонна одобрять собственный стиль. Снижайте его: оценка по конкретным критериям с цитатой из ответа вместо «общего впечатления», смена порядка в попарном сравнении, регулярная сверка с людьми. Если есть возможность, берите оценщиком другую модель."],
   ["А что если данные для тестов конфиденциальны — договоры, зарплаты, персональные данные?","Обезличьте: замените имена, суммы и реквизиты на правдоподобные фиктивные, сохранив структуру и сложность. Храните набор там же, где исходные данные, с теми же правами доступа. Прогоняйте только через одобренные в компании модели и тарифы, где данные не используются для обучения."]
  ],
  err2: ["Подгонять промпт под тестовый набор, пока он не станет «идеальным» на 40 тестах и хуже на реальном потоке, — держите отложенную часть набора, которую не смотрите при правках","Смотреть только средний балл и не разбивать результат по сегментам и типам ошибок","Менять одновременно промпт, модель и настройки — после этого невозможно понять, что дало эффект"],
  tpl2: [
   {title:"Промпт модели-оценщика",text:"Ты — строгий оценщик ответов {{тип ассистента}}.\n<вход>{{вход}}</вход>\n<ответ>{{ответ}}</ответ>\n<критерии>{{критерии со шкалой 1–5 и якорными примерами для 1, 3 и 5}}</критерии>\nДля каждого критерия: сначала цитата из ответа, затем одно предложение обоснования, затем балл.\nНе учитывай длину ответа, если её нет в критериях.\nЕсли критерий нельзя оценить, поставь null и объясни почему.\nВерни JSON: {\"критерии\":[{\"id\":\"\",\"цитата\":\"\",\"обоснование\":\"\",\"балл\":0}],\"итог\":\"pass|fail\"}"},
   {title:"Журнал прогона и решение о выкатке",text:"Версия: {{было}} → {{стало}} | изменение (одно): {{что поменяли}}\nНабор: {{N}} тестов, сегменты: {{список}}\nИтог: {{балл A}} → {{балл B}} | починилось: +{{k}} | сломалось: −{{m}}\nПо сегментам: {{сегмент}}: {{A}} → {{B}}\nСломанные случаи (id и причина): {{…}}\nКритичные тесты (должны проходить всегда): {{пройдено}}/{{всего}}\nРешение: выкатить / доработать / откатить — потому что {{…}}\nНовые тесты по итогам прогона: {{…}}"}
  ],
  quiz2: [
   ["HR-ассистент отвечает сотрудникам про отпуска. После правки промпта общий балл вырос с 4,0 до 4,3, но 3 из 5 тестов про отпуск за свой счёт стали хуже. Что делать?",["Выкатить: среднее выросло","Откатить все правки","Разобрать 3 сломанных теста, поправить промпт и повторить полный прогон перед выкаткой","Удалить эти 3 теста как нетипичные"],2,"Регрессии в конкретном сегменте разбирают и чинят, а не усредняют и не удаляют."],
   ["Модель-оценщик ставит длинным ответам в среднем на 0,7 балла больше, хотя люди этого не делают. Лучшее первое действие?",["Прописать оценщику, что длина не учитывается, добавить якорный пример короткого ответа на 5 баллов и перекалибровать","Сократить все ответы генератора","Отказаться от оценщика","Вычитать 0,7 из оценок длинных ответов"],0,"Смещение оценщика устраняют в его инструкции и подтверждают повторной калибровкой."],
   ["Юридический отдел просит оценивать ассистента, который делает выжимки договоров. Какие критерии сильнее?",["«Качество выжимки» по шкале 1–10","Совпадение слов с эталонной выжимкой","Длина не больше страницы","Все ключевые условия (срок, сумма, штрафы, расторжение) указаны, каждое со ссылкой на пункт, нет условий, которых нет в договоре"],3,"Проверяемые критерии с опорой на текст договора ловят и пропуски, и выдумки."]
  ],
  quizWhy: [
   {why:["Дело не в скорости: попарное сравнение бывает даже дольше.","","Стоимость сопоставима; выигрыш — в стабильности суждений.","Традиция не объясняет надёжность — её объясняет устойчивость относительных оценок."],sec:1},
   {why:["Без проверки неизвестно, совпадают ли оценки модели с оценками людей.","","Температура влияет на разброс, а не на согласие с людьми.","Смена языка не устраняет систематические смещения оценщика."],sec:2},
   {why:["Без полного прогона правка для сложных случаев может сломать типичные.","","Старые тесты как раз ловят регрессии — удалять их нельзя.","Смена модели — отдельное изменение, которое само требует прогона."],sec:3},
   {why:["Среднее скрывает регрессию в сегменте, важном для сотрудников.","Полный откат выбрасывает реальное улучшение вместо точечного исправления.","","Удаление неудобных тестов делает набор слепым к реальной проблеме."],sec:4},
   {why:["","Это меняет генератор, а проблема — в смещении оценщика.","Откалиброванный оценщик полезен; отказ от него лишает оценку масштаба.","Поправка вслепую не устраняет смещение и ломается, когда меняется распределение длин."],sec:2},
   {why:["Размытая шкала без критериев даёт нестабильные оценки.","Совпадение слов не отличает верный пересказ от ошибки в сумме.","Длину проверить легко, но она ничего не говорит о полноте и точности.",""],sec:1}
  ],
  slow: {
   analogy: "Представьте, что вы меняете рецепт фирменного пирога в кафе. Можно попробовать один кусок и сказать «вроде вкуснее». А можно испечь старую и новую версии, дать десяти постоянным гостям попробовать вслепую и спросить, какой лучше, — и отдельно проверить, не стал ли пирог слишком сладким для тех, кто берёт его к кофе. Evals — это второй способ, только для ответов модели.",
   steps: ["Соберите 20–50 реальных примеров задачи, включая трудные и те, где раньше были ошибки.","Запишите, что считается хорошим ответом: 3–5 проверяемых критериев.","Прогоните текущую версию и запишите результат — это точка отсчёта.","После любой правки прогоните все примеры снова и сравните: что починилось, что сломалось."],
   faq: [["Это нужно только программистам?","Нет. Набор можно вести в обычной таблице: колонка «вход», колонка «критерии», колонки с оценками разных версий."],["Сколько времени это занимает?","Первый набор — 1–2 часа. Прогон с моделью-оценщиком — минуты, ручная оценка 30 ответов — около 40 минут."],["Можно ли доверить модели ставить оценки?","Да, если вы проверили на 20–30 примерах, что её оценки совпадают с вашими, и повторяете проверку после смены рубрики."]]
  },
  viz: [
   {kind:"split",title:"Проверка правки промпта",bad:"Проверил на 3 примерах\n«Стало заметно лучше»\nВыкатил в пятницу",good:"Прогон 60 тестов: 4,0 → 4,3\n+9 починилось / −3 сломалось (возвраты)\nИсправил, повторил: +9 / −0 → выкатка",note:"Решение принимают по полному прогону и списку поломок, а не по впечатлению."},
   {kind:"chart",title:"Погрешность доли успешных ответов при p ≈ 80%",labels:["20 тестов","50 тестов","100 тестов","200 тестов"],values:[8.9,5.7,4,2.8],unit:" п.п.",note:"Чем меньше набор, тем большую разницу нужно увидеть, чтобы ей поверить."},
   {kind:"flow",title:"Цикл evals",steps:["Реальные входы и прошлые ошибки","Критерии и рубрика","Прогон и калибровка оценщика","Разбор: починилось / сломалось","Решение и пополнение набора"]}
  ],
  pod: [
   [0,"Артём, у меня история. Коллега поправил промпт бота поддержки, проверил на пяти тикетах — отлично. Через неделю эскалаций стало в полтора раза больше."],
   [1,"Классика. Он проверил то, что чинил. А сломалось то, на что не смотрел — скорее всего, соседняя тема."],
   [0,"Так и было, возвраты. Но слушай, пять тикетов — это же не ноль. Он хоть что-то проверил."],
   [1,"Проверил впечатление. Пять примеров, которые он сам выбрал, — это не измерение, это подтверждение своей гипотезы."],
   [0,"Хорошо, а сколько надо? Сто? У меня нет времени размечать сто тикетов."],
   [1,"Начни с тридцати–пятидесяти реальных. Но не случайных: добавь сложные, пограничные и те, где уже ошибались. И не пиши эталонные ответы — хватит трёх–пяти проверяемых критериев на тест."],
   [0,"Например?"],
   [1,"«Назван срок возврата 14 дней». «Нет обещания компенсации». «Не больше 80 слов». Это проверяет кто угодно — человек или модель."],
   [0,"Вот. Модель. Ты предлагаешь, чтобы одна нейросеть оценивала другую? Это же как студент проверяет свою контрольную."],
   [1,"Верно, но есть нюанс. Оценщика сначала калибруют: вы с коллегой оцениваете тридцать ответов, модель — те же тридцать, и смотрите, насколько вы совпадаете."],
   [0,"И если не совпадаем?"],
   [1,"Чаще всего виновата рубрика. Если люди между собой согласны на 85%, а с моделью на 60 — значит, критерии размытые. Добавляете якорные примеры на 1, 3 и 5 баллов, и согласие растёт."],
   [0,"Угу. А смещения? Я читала, что модели любят длинные ответы."],
   [1,"Любят. Поэтому в инструкции оценщика прямо пишем: длину не учитывать, сначала цитата из ответа, потом балл. И в попарном сравнении меняем порядок ответов."],
   [0,"Ладно. Прогнала я новую версию: было 78%, стало 82%. Выкатываю?"],
   [1,"На пятидесяти тестах — нет. Погрешность там около шести пунктов, четыре пункта — шум."],
   [0,"Подожди, то есть вся эта работа, а ответа нет?"],
   [1,"Ответ есть, если смотреть не на среднее, а парно: сколько тестов починилось и сколько сломалось. «Плюс девять, минус ноль» — это уже аргумент. «Плюс девять, минус шесть» — повод разбираться."],
   [0,"Хорошо, контрпример. Средний балл вырос, а сломались три теста про отпуск за свой счёт. HR говорит: это редкий случай, давайте выкатим."],
   [1,"Редкий, но на нём сотрудник может потерять деньги. Я бы разобрал эти три, поправил и прогнал всё заново. Удалять неудобные тесты — худшее, что можно сделать."],
   [0,"А что если задача творческая? Рекламные заголовки — там нет правильного ответа."],
   [1,"Правильного нет, проверяемые свойства есть: соответствие брифу, выгода, длина, нет запрещённых обещаний. А «цепкость» — попарно, глазами маркетолога. Потом всё равно A/B-тест."],
   [0,"Последнее. Набор собрали, всё зелёное. Можно успокоиться?"],
   [1,"Нет. Поток меняется. Держи выборку — 20 ответов в неделю по той же рубрике — и следи, сколько ответов менеджеры переписывают. Если правок стало втрое больше, а офлайн-балл прежний — пришли новые темы."],
   [0,"И каждый плохой случай — в набор."],
   [1,"Именно. Набор становится картой ваших реальных рисков."],
   [0,"Типичная ошибка, по-твоему?"],
   [1,"Поменять промпт, модель и настройки за один раз. Балл вырос — а почему, уже никто не скажет."],
   [0,"Итак, что сделать завтра?"],
   [1,"Возьми один свой процесс, выгрузи тридцать реальных случаев, напиши по три критерия на каждый и прогони текущую версию. Это твоя точка отсчёта — без неё любое «стало лучше» ничего не значит."]
  ],
  read: [
   ["Создание тестов и критериев успеха","https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests","Документация Anthropic"],
   ["Building effective agents (раздел об оценке и итерациях)","https://www.anthropic.com/engineering/building-effective-agents","Инженерный блог Anthropic"],
   ["Обзор промпт-инжиниринга: сначала критерии успеха","https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview","Документация Anthropic"]
  ],
  before: [
   ["Few-shot и эталоны качества","эталоны из того урока становятся якорями рубрики и первыми тестами набора"],
   ["Системные промпты и персональные ассистенты","evals нужнее всего для ассистента, которым пользуются регулярно и который вы продолжаете править"]
  ],
  after: [
   ["От промпта к workflow и агентам","автоматизацию без evals нельзя безопасно масштабировать: набор станет контролем каждого шага"],
   ["Capstone: AI-система для вашей работы","раздел качества в итоговом проекте строится на этом уроке"]
  ],
  see: [
   ["prompt-engineering","A/B-тест промптов","подробнее о сравнении версий промптов на одном наборе"],
   ["ai-agents","Оценка агентов","как оценивать не один ответ, а траекторию из многих шагов и вызовов инструментов"]
  ]
 },
 x_en: {
  mins: 34,
  hook: "You tweaked the support assistant’s prompt: on the five tickets you checked, the answers got better, so you shipped it. A week later the escalation rate climbed from 8% to 13% — replies about refunds, which you never checked, broke. How do you know a change is actually an improvement before 2,000 customers see it?",
  learn: ["Build a test set of 30–60 real cases, tagged by type, with checkable criteria","Write a rubric and calibrate a model grader against human agreement","Decide with numbers whether to ship a prompt edit or a model switch, accounting for small-set noise and per-segment regressions"],
  sx: [
   ["How many tests you need and when a difference is noise","A score on a test set is an estimate with error. For a pass rate the standard error is ≈ √(p(1−p)/n): at p = 0.8 and n = 50 that is about 5.7 points, so “80% went to 84%” on 50 tests is indistinguishable from chance. Rule of thumb: on 50 tests take differences of 10+ points seriously; on 200 tests, 5+ points. A paired breakdown beats averages: run both versions on the same inputs and count how many cases got fixed and how many broke — “+9 / −2” says more than “4.1 vs 4.0”. Models are non-deterministic, so run borderline tests 3 times and look at stability. And always split results by segment: a legal team saw its contract assistant’s overall score rise from 3.8 to 4.1 while lease agreements dropped from 4.2 to 3.1 — the average hid it."],
   ["Evals after launch: sampling, signals and drift","An offline set checks what you anticipated; live traffic brings something new. So production runs three loops. First, spot checks: a person grades 3–5% of answers (or at least 20 a week) with the same rubric as the test set. Second, indirect signals: the share of answers an agent rewrote by more than half, escalations, repeat contacts, model refusals. Third, drift: once a month compare incoming topics with the test set; if your HR assistant starts getting questions about a new KPI scheme that the set doesn’t cover, add 10–15 such tests. A typical pattern in bank support: after a new product launch, quality “drops” not because of the prompt but because the knowledge base has no answers — spot checks catch this within 1–2 weeks. Move every bad case from sampling into the offline set, tagged — over time the set becomes a map of your real risks."]
  ],
  micro: [
   ["You’re building a set for an assistant that classifies requests. 90% of real requests are simple. What’s the right approach?",["Take 50 random requests as they are","Take real requests but deliberately add hard, edge and previously failed cases","Invent 50 requests yourself"],1,"A random sample barely tests rare but costly errors, and invented inputs don’t look like reality."],
   ["An assistant extracts the tax ID and amount from invoices. Which evaluation method fits?",["Exact match on each field","A 1–5 rubric for “extraction quality”","Pairwise comparison with the previous version"],0,"Extraction has one correct answer — comparing fields is enough."],
   ["The model grader agrees with people 62% of the time; people agree with each other 85% of the time. What do you do?",["Use it: 62% is better than nothing","Sharpen the rubric and anchor examples, then recalibrate","Swap in a bigger grader model without changing the rubric"],1,"A big gap versus human agreement usually means a vague rubric; fix the criteria and examples first."],
   ["You moved the assistant to a cheaper model. The average score is unchanged. What do you check before switching?",["Nothing — the score didn’t change","Only response speed","Which tests broke and in which segments, even though the average matches"],2,"An identical average can hide breakage in an important segment offset by gains elsewhere."],
   ["Version B scored 82% vs 78% for version A on 50 tests. Conclusion?",["B is better, ship it","The difference is within noise: review fixed and broken cases and grow the set","A is better since B didn’t gain 10 points"],1,"4 points on 50 tests is below the error margin; a paired review and a bigger set decide."],
   ["A month after launch, agents rewrite 30% of answers instead of 10%, but the offline score is unchanged. Likely cause?",["The grader broke","Traffic shifted: new topics appeared that aren’t in the set","Agents got pickier"],1,"A stable offline score with rising edits signals input drift; sample and grow the set."]
  ],
  why: ["Evals work because they turn quality from an impression into a measurement on fixed inputs. Models are sensitive to wording: an edit that improves one kind of answer shifts the probability distribution for the others too, and a person checking 3–5 examples “by eye” sees exactly the ones they were thinking about. A fixed set removes selection bias, a rubric removes disagreement about what “good” means, and pairwise comparison relies on the fact that relative judgments — by people and models — are more stable than absolute ones. A model grader scales this to hundreds of runs a day but inherits biases — a taste for long answers, for its own style, for the first position in a pair — which is why it is calibrated against people.","Limits: evals measure only what you put into them. A 40-test set doesn’t guarantee quality on a new kind of request, and a “politeness, completeness, length” rubric won’t catch a wrong number unless there’s a “facts checked against the source” criterion. For high-stakes tasks — legal opinions, financial calculations, medical texts — evals don’t replace expert spot review. And don’t build a heavy evaluation system for a process that runs once a quarter: a checklist and careful reading are enough there."],
  edge: [
   ["What if the task has no single right answer — ad headlines, say?","Grade checkable properties, not matches: fit with the brief, a clear benefit, length, no prohibited claims. For “catchiness”, have a marketer compare versions pairwise on 20–30 briefs. The final judge is the market — an A/B test on CTR — but only variants that passed the rubric get there."],
   ["What if there’s no time to write reference answers for 50 tests?","A reference isn’t required: for most text tasks an input plus 3–5 checkable criteria is enough (“states the 14-day return window”, “no promise of compensation”). Such criteria take 2–3 minutes per test. Start with 20 tests in an hour and grow the set from real errors."],
   ["What if the grader and the generator are the same model?","That’s acceptable, but self-preference risk is higher: the model tends to approve its own style. Reduce it: grade on specific criteria with a quote from the answer instead of an “overall impression”, swap order in pairwise comparisons, and regularly check agreement with people. If you can, use a different model as the grader."],
   ["What if the test data is confidential — contracts, salaries, personal data?","Anonymize it: replace names, amounts and account details with plausible fakes while keeping structure and difficulty. Store the set wherever the source data lives, with the same access rights. Run it only through company-approved models and plans where data isn’t used for training."]
  ],
  err2: ["Tuning the prompt to the test set until it’s “perfect” on 40 tests and worse on real traffic — keep a held-out part of the set you don’t look at while editing","Looking only at the average score without splitting by segment and error type","Changing the prompt, the model and the settings at once — afterwards nobody can tell what caused the effect"],
  tpl2: [
   {title:"Model grader prompt",text:"You are a strict grader of answers from {{assistant type}}.\n<input>{{input}}</input>\n<answer>{{answer}}</answer>\n<criteria>{{criteria with a 1–5 scale and anchor examples for 1, 3 and 5}}</criteria>\nFor each criterion: first a quote from the answer, then one sentence of reasoning, then the score.\nIgnore answer length unless it is one of the criteria.\nIf a criterion can’t be assessed, return null and explain why.\nReturn JSON: {\"criteria\":[{\"id\":\"\",\"quote\":\"\",\"reasoning\":\"\",\"score\":0}],\"verdict\":\"pass|fail\"}"},
   {title:"Run log and ship decision",text:"Version: {{old}} → {{new}} | change (one): {{what changed}}\nSet: {{N}} tests, segments: {{list}}\nOverall: {{score A}} → {{score B}} | fixed: +{{k}} | broken: −{{m}}\nBy segment: {{segment}}: {{A}} → {{B}}\nBroken cases (id and cause): {{…}}\nCritical tests (must always pass): {{passed}}/{{total}}\nDecision: ship / rework / roll back — because {{…}}\nNew tests added after this run: {{…}}"}
  ],
  quiz2: [
   ["An HR assistant answers employees’ questions about leave. After a prompt edit the overall score rose from 4.0 to 4.3, but 3 of 5 tests about unpaid leave got worse. What do you do?",["Ship it: the average went up","Roll back all edits","Review the 3 broken tests, fix the prompt and rerun the full set before shipping","Delete those 3 tests as atypical"],2,"Regressions in a specific segment get investigated and fixed, not averaged away or deleted."],
   ["The model grader gives long answers 0.7 points more on average, though people don’t. Best first action?",["Tell the grader to ignore length, add an anchor example of a short 5-point answer, and recalibrate","Shorten all generator answers","Drop the grader","Subtract 0.7 from long answers’ scores"],0,"Grader bias is fixed in the grader’s instructions and confirmed by recalibration."],
   ["The legal team wants to evaluate an assistant that summarizes contracts. Which criteria are stronger?",["“Summary quality” on a 1–10 scale","Word overlap with a reference summary","No longer than one page","All key terms (term, amount, penalties, termination) present, each with a clause reference, and no terms that aren’t in the contract"],3,"Checkable criteria anchored in the contract text catch both omissions and inventions."]
  ],
  quizWhy: [
   {why:["Speed isn’t the point: pairwise comparison can even take longer.","","Cost is comparable; the gain is stability of judgment.","Custom doesn’t explain reliability — the stability of relative judgments does."],sec:1},
   {why:["Without a check you don’t know whether the model’s scores match people’s.","","Temperature affects variance, not agreement with people.","Switching language doesn’t remove a grader’s systematic biases."],sec:2},
   {why:["Without a full run, a fix for hard cases can break typical ones.","","Old tests are exactly what catches regressions — never delete them.","A model switch is a separate change that needs its own run."],sec:3},
   {why:["The average hides a regression in a segment that matters to employees.","A full rollback throws away a real improvement instead of fixing one spot.","","Deleting inconvenient tests blinds the set to a real problem."],sec:4},
   {why:["","That changes the generator, while the problem is the grader’s bias.","A calibrated grader is useful; dropping it loses scale.","A blind correction doesn’t remove the bias and breaks when the length distribution shifts."],sec:2},
   {why:["A vague scale with no criteria gives unstable scores.","Word overlap can’t tell a correct paraphrase from a wrong amount.","Length is easy to check but says nothing about completeness or accuracy.",""],sec:1}
  ],
  slow: {
   analogy: "Imagine you’re changing the recipe for a café’s signature pie. You could taste one slice and say “seems better”. Or you could bake the old and new versions, have ten regulars taste them blind and say which they prefer — and separately check the pie hasn’t become too sweet for people who order it with coffee. Evals are the second way, applied to a model’s answers.",
   steps: ["Collect 20–50 real examples of the task, including hard ones and ones that went wrong before.","Write down what a good answer is: 3–5 checkable criteria.","Run the current version and record the result — that’s your baseline.","After any edit, rerun all the examples and compare: what got fixed, what broke."],
   faq: [["Is this only for programmers?","No. A plain spreadsheet works: an “input” column, a “criteria” column, and a score column per version."],["How long does it take?","The first set takes 1–2 hours. A run with a model grader takes minutes; hand-grading 30 answers takes about 40 minutes."],["Can I trust a model to grade?","Yes, if you’ve checked on 20–30 examples that its scores match yours, and you recheck whenever the rubric changes."]]
  },
  viz: [
   {kind:"split",title:"Checking a prompt edit",bad:"Tried it on 3 examples\n“Noticeably better”\nShipped on Friday",good:"Ran 60 tests: 4.0 → 4.3\n+9 fixed / −3 broken (refunds)\nFixed, reran: +9 / −0 → shipped",note:"Ship decisions come from a full run and a list of breakages, not an impression."},
   {kind:"chart",title:"Error margin of a pass rate at p ≈ 80%",labels:["20 tests","50 tests","100 tests","200 tests"],values:[8.9,5.7,4,2.8],unit:" pts",note:"The smaller the set, the bigger the difference you need before believing it."},
   {kind:"flow",title:"The eval loop",steps:["Real inputs and past failures","Criteria and rubric","Run and calibrate the grader","Review: fixed / broken","Decide and grow the set"]}
  ],
  pod: [
   [0,"Sam, story for you. A colleague tweaked the support bot’s prompt, checked five tickets — great. A week later escalations were up by half."],
   [1,"Classic. He checked what he was fixing. What broke was what he wasn’t looking at — probably a neighboring topic."],
   [0,"It was refunds. But come on, five tickets isn’t zero. He checked something."],
   [1,"He checked an impression. Five examples he picked himself isn’t a measurement, it’s confirming his own hypothesis."],
   [0,"Fine, so how many? A hundred? I don’t have time to label a hundred tickets."],
   [1,"Start with thirty to fifty real ones. Not random, though: add the hard ones, the edge cases, the ones that already failed. And skip reference answers — three to five checkable criteria per test is enough."],
   [0,"Like what?"],
   [1,"“States the 14-day return window.” “No promise of compensation.” “Under 80 words.” Anyone can check that — a person or a model."],
   [0,"There it is. A model. You want one AI grading another? That’s a student marking their own exam."],
   [1,"Fair, but there’s a nuance. You calibrate the grader first: you and a colleague grade thirty answers, the model grades the same thirty, and you see how much you agree."],
   [0,"And if we don’t?"],
   [1,"Usually the rubric is to blame. If people agree with each other 85% of the time and with the model only 60, the criteria are fuzzy. Add anchor examples for 1, 3 and 5 and agreement goes up."],
   [0,"Mm-hm. What about bias? I’ve read models love long answers."],
   [1,"They do. So the grader’s instructions say it outright: ignore length, quote the answer first, then score. And in pairwise comparisons we swap the order."],
   [0,"Okay. I ran the new version: 78% went to 82%. Ship it?"],
   [1,"On fifty tests, no. The margin there is about six points; four points is noise."],
   [0,"Wait, so all that work and no answer?"],
   [1,"There is an answer if you look pairwise instead of at the average: how many tests got fixed and how many broke. “Plus nine, minus zero” is an argument. “Plus nine, minus six” is a reason to dig in."],
   [0,"Counterexample. The average rose, but three tests on unpaid leave broke. HR says it’s a rare case, let’s ship."],
   [1,"Rare, but an employee can lose money on it. I’d review those three, fix them and rerun everything. Deleting inconvenient tests is the worst thing you can do."],
   [0,"What if the task is creative? Ad headlines — there’s no right answer."],
   [1,"No right answer, but checkable properties: fits the brief, has a benefit, length, no banned claims. And “catchiness” goes pairwise, through a marketer’s eyes. Then an A/B test anyway."],
   [0,"Last one. The set is built, everything’s green. Can I relax?"],
   [1,"No. Traffic changes. Keep sampling — twenty answers a week on the same rubric — and watch how many answers agents rewrite. If edits triple and the offline score doesn’t move, new topics have arrived."],
   [0,"And every bad case goes into the set."],
   [1,"Exactly. The set becomes a map of your real risks."],
   [0,"The most common mistake, in your view?"],
   [1,"Changing the prompt, the model and the settings in one go. The score rose — and nobody can say why."],
   [0,"So, what do I do tomorrow?"],
   [1,"Take one of your processes, export thirty real cases, write three criteria for each and run the current version. That’s your baseline — without it, “it got better” means nothing."]
  ],
  read: [
   ["Define success criteria and build evaluations","https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests","Anthropic Docs"],
   ["Building effective agents (on evaluation and iteration)","https://www.anthropic.com/engineering/building-effective-agents","Anthropic Engineering"],
   ["Prompt engineering overview: success criteria first","https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview","Anthropic Docs"]
  ],
  before: [
   ["Few-shot и эталоны качества","the reference examples from that lesson become your rubric anchors and first tests"],
   ["Системные промпты и персональные ассистенты","evals matter most for an assistant people use regularly and you keep editing"]
  ],
  after: [
   ["От промпта к workflow и агентам","automation can’t be scaled safely without evals: the set becomes the control for each step"],
   ["Capstone: AI-система для вашей работы","the quality section of the capstone is built on this lesson"]
  ],
  see: [
   ["prompt-engineering","A/B-тест промптов","more on comparing prompt versions on the same set"],
   ["ai-agents","Оценка агентов","how to evaluate a trajectory of many steps and tool calls rather than a single answer"]
  ]
 },
 narr: ["Привет! Сегодня разбираем evals — оценку качества. «Кажется, стало лучше» — это не метрика. ~Evals — систематическая проверка AI на наборе тестов~. Именно это отличает хобби от *профессионального* процесса.","Представьте: вы поправили промпт ассистента поддержки. Проверили на пяти тикетах, ответы стали лучше. Выкатили правку. Через неделю доля эскалаций выросла с 8% до *13%*. // Сломались ответы про возвраты, которые вы не проверяли. Как узнать, что правка — правда улучшение? Причём до того, как её увидят 2 000 клиентов.","Вот что вы сможете после урока. Первое — собрать тестовый набор из 30–60 реальных случаев. С разметкой по типам и проверяемыми критериями. Второе — написать рубрику и откалибровать модель-оценщика по людям. И третье, самое важное. // Решать *по цифрам*, выкатывать ли правку промпта или новую модель. С учётом шума малого набора и регрессий по сегментам.","Начнём с основы — тестового набора. Это 20–100 *реальных* входов с эталонными ответами или критериями. Берите не только типичные случаи. Добавьте сложные, пограничные и те, где модель уже ошибалась. И вот что важно. // Набор растёт вместе с процессом. Каждая найденная ошибка становится новым тестом. Для старта хватит 30–60 случаев.","Как оценивать ответы? Есть три способа. Точное совпадение — для классификации и извлечения данных. Рубрика с баллами — для текстов. Баллы ставят люди или модель-оценщик. И попарное сравнение: какой из двух ответов лучше? Оно *надёжнее*, чем абсолютные оценки. Сравнить двух кандидатов проще, чем поставить точный балл одному.","Смотрите на эту схему. Слева — как обычно бывает: 3 примера, «стало заметно лучше», выкатка в пятницу. Справа — прогон на 60 тестах. Средний балл вырос с 4,0 до 4,3. Но разбор показал: 9 случаев починилось, 3 сломалось. // Сломались, конечно, возвраты. Исправили, прогнали снова: плюс 9, минус *0*. Вот теперь можно выкатывать. Решение — по полному прогону и списку поломок, а не по впечатлению.","Модель может сама оценивать ответы по рубрике. Это отлично масштабирует проверку. Но есть подвох. // Оценщика нужно *откалибровать*. Сверьте его оценки с оценками людей на 20–30 примерах. Без этого он может ошибаться систематически. И вы даже не заметите. Представьте оценщика, который просто любит длинные ответы.","Теперь про регрессию. ~После каждой правки промпта или смены модели прогоняйте весь набор~. Весь, а не пару любимых примеров. Даже если правка крошечная. Улучшение в одном месте часто *ломает* другое. Ровно как с возвратами в нашей истории.","Посмотрите на график. Это погрешность доли успешных ответов, когда успех около 80%. На 20 тестах погрешность почти 9 пунктов. На 50 — 5,7. На 100 — 4, на 200 — 2,8. // Вывод простой. Чем меньше набор, тем *большую* разницу нужно увидеть, чтобы ей поверить.","Результат на наборе — это оценка с погрешностью. Скажем, на 50 тестах было 80%, стало 84%. Это *неотличимо* от случайности. Правило такое: на 50 тестах обсуждайте разницу от 10 пунктов, на 200 — от 5. Лучше средних работает парный разбор: сколько починилось и сколько сломалось. «Плюс 9, минус 2» говорит больше, чем «4,1 против 4,0». Модель недетерминирована, поэтому спорные тесты гоняйте 3 раза. И всегда смотрите на сегменты. У юриста общий балл вырос с 3,8 до 4,1. А по договорам аренды упал с 4,2 до 3,1. // Среднее это скрыло.","Офлайн-набор проверяет то, что вы предвидели. А реальный поток приносит новое. Поэтому после запуска держат три контура. Первый — выборка: человек оценивает 3–5% ответов, или хотя бы 20 в неделю. Второй — косвенные сигналы: переписанные ответы, эскалации, повторные обращения, отказы. Третий — *дрейф*: раз в месяц сравнивайте темы входящих с набором. Скажем, в HR-ассистент пошли вопросы про новую систему KPI. Добавьте 10–15 таких тестов. А вы замечали, как быстро меняются вопросы клиентов? В банковской поддержке после запуска продукта качество часто «падает». Дело не в промпте — в базе знаний просто нет ответов. Выборка ловит это за 1–2 недели. // Каждый плохой случай из выборки переносите в набор. Так он становится картой реальных рисков.","Вот весь цикл evals на одной схеме. Начинаем с реальных входов и прошлых ошибок. Дальше — критерии и рубрика. Потом прогон и калибровка оценщика. Затем разбор: что починилось, что сломалось. И наконец решение плюс пополнение набора. // Цикл *замкнут*: каждый круг делает набор сильнее.","Теперь история. Команда делала ассистента ответов на тендерные вопросы. Промпт правили по жалобам. Каждая правка чинила один случай и ломала другие. Тогда собрали набор из 60 вопросов с эталонами и рубрику из 4 критериев. Модель-оценщика откалибровали на 25 ответах и гоняли прогон при каждой правке. Итог: средний балл вырос с 3,1 до *4,3* за три итерации. // И без единой регрессии. Заметьте: никакой магии, просто дисциплина.","Теперь типичные ошибки. Судить о качестве по нескольким впечатлениям. Доверять модели-оценщику без калибровки. Не прогонять *весь* набор после изменения. И не добавлять найденные ошибки в набор. Узнали себя хотя бы в одном пункте? Это нормально — теперь вы знаете, что делать.","Почему evals работают? Они превращают качество из впечатления в *измерение*. Модель чувствительна к формулировкам. Правка для одного типа ответов влияет и на остальные. А глазами мы проверяем ровно те примеры, о которых думали. Фиксированный набор убирает этот эффект выбора. Рубрика убирает разброс в понимании слова «хорошо». Модель-оценщик масштабирует всё до сотен прогонов в день. Но она любит длинные ответы, свой стиль и первую позицию в паре. // Поэтому её и калибруют по людям.","Коротко о главном. Тестовый набор — 20–100 реальных входов с эталонами или критериями. Точное совпадение — для классификации, рубрика — для текстов. Модель-оценщик масштабирует проверку, но только после калибровки. И после *каждой* правки — прогон всего набора.","Вот и вся основа. Теперь закрепим: ответьте на вопросы и попробуйте тренажёр. А потом сдайте лабораторную с оценкой по рубрике. До встречи на следующем уроке!"],
 narr_en: ["Hi! Today we’re talking about evals — measuring quality. “It seems better” is not a metric. ~Evals are a systematic check of AI output on a test set~. That’s what separates a hobby from a *professional* process.","Picture this. You tweak your support assistant’s prompt. You check five tickets, and the answers look better. So you ship it. A week later, escalations jump from 8% to *13%*. // Refund replies broke — and you never checked those. How do you know a change is a real improvement? Before 2,000 customers see it?","Here’s what you’ll be able to do. First, build a test set of 30–60 real cases. Tagged by type, with checkable criteria. Second, write a rubric and calibrate a model grader against people. And third, the big one. // Decide *with numbers* whether to ship a prompt edit or a model switch. Accounting for small-set noise and per-segment regressions.","Let’s start with the foundation: the test set. It’s 20–100 *real* inputs with reference answers or criteria. Don’t just use typical cases. Add hard ones, edge cases, and the ones that failed before. And here’s the key. // The set grows with the process. Every error you find becomes a new test.","How do you grade answers? There are three ways. Exact match — for classification and extraction. A rubric with scores — for text. People or a model grader give the scores. And pairwise comparison: which of two answers is better? It’s *more reliable* than absolute scores.","Look at this split. On the left, the usual story: 3 examples, “noticeably better”, shipped on Friday. On the right, a run of 60 tests. The average went from 4.0 to 4.3. But the breakdown showed 9 cases fixed and 3 broken. // Refunds, of course. Fix it, rerun: plus 9, minus *0*. Now you can ship.","A model can grade answers against a rubric. That scales evaluation nicely. But there’s a catch. // The grader has to be *calibrated*. Compare its scores with human scores on 20–30 examples. Without that, it can be systematically wrong. And you won’t even notice.","Now, regression. ~After any prompt change or model switch, rerun the whole set~. The whole set, not a few favorite examples. An improvement in one place often *breaks* another. Just like the refunds in our story.","Take a look at this chart. It’s the error margin on a pass rate around 80%. With 20 tests, the margin is almost 9 points. With 50, it’s 5.7. With 100, it’s 4, and with 200, 2.8. // The takeaway is simple. The smaller the set, the *bigger* the difference you need to believe it.","A score on a test set is an estimate with error. Say you went from 80% to 84% on 50 tests. That’s *indistinguishable* from chance. Rule of thumb: on 50 tests, care about 10 points or more. On 200 tests, 5 or more. A paired breakdown beats averages: count what got fixed and what broke. “Plus 9, minus 2” says more than “4.1 vs 4.0”. Models are non-deterministic, so run borderline tests 3 times. And always split by segment. A legal team saw the overall score rise from 3.8 to 4.1. But lease agreements dropped from 4.2 to 3.1. // The average hid it.","An offline set checks what you anticipated. Live traffic brings something new. So after launch, you run three loops. First, spot checks: a person grades 3–5% of answers, or at least 20 a week. Second, indirect signals: rewritten answers, escalations, repeat contacts, refusals. Third, *drift*: once a month, compare incoming topics with your set. Have you noticed how fast customer questions change? // Move every bad case from sampling into the set. Over time, it becomes a map of your real risks.","Here’s the whole eval loop in one picture. Start with real inputs and past failures. Then criteria and a rubric. Then a run and grader calibration. Then the review: what got fixed, what broke. Finally, a decision — and a bigger set. // The loop is *closed*: every round makes the set stronger.","Now a story. A team built an assistant for tender questions. They edited the prompt based on complaints. Each edit fixed one case and broke others. So they built a 60-question set with references and a 4-criterion rubric. They calibrated a model grader on 25 answers and ran it on every edit. The result: the average score rose from 3.1 to *4.3* in three iterations. // With zero regressions.","Now the common mistakes. Judging quality on a handful of impressions. Trusting a model grader without calibration. Not rerunning the *whole* set after a change. And not adding found errors to the set. Recognize yourself in any of these? That’s fine — now you know what to do.","So why do evals work? They turn quality from an impression into a *measurement*. Models are sensitive to wording. An edit for one kind of answer shifts the others too. And by eye, we check exactly the examples we were thinking about. A fixed set removes that selection bias. A rubric removes arguments about what “good” means. A model grader scales this to hundreds of runs a day. But it likes long answers, its own style, and the first position in a pair. // That’s why it’s calibrated against people.","Quick recap. A test set is 20–100 real inputs with references or criteria. Exact match for classification, a rubric for text. A model grader scales evaluation, but only once it’s calibrated. And after *every* change, rerun the whole set.","That’s the core of the lesson. Now let’s lock it in: answer the questions and try the practice task. Then submit the rubric-graded lab. See you in the next lesson!"]
});
