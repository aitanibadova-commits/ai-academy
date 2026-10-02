/* Урок ai-foundations-2-2 · «Few-shot и эталоны качества»
   Весь контент урока на двух языках в одном месте:
     ru / en          — основа: lead, разделы s, кейс cs, ошибки err, шаблон tpl, лабораторная lab, тест q, видео…
     x / x_en         — расширенный контент: углублённые разделы, микро-проверки, подкаст, медленный режим, визуалы слайдов
     narr / narr_en   — сценарии озвучки слайдов (*ударение*, // пауза, ~медленно~)
   Файл подгружается лениво (Content.ensure), когда урок открывают или когда нужен поиск/наставник по всем урокам. */
Content.lesson("Few-shot и эталоны качества", {
 ru: {
  mins: 26,
  lead: "Пример стоит тысячи слов инструкции. Few-shot — техника, при которой вы показываете модели 1–5 образцов входа и правильного выхода. Это самый надёжный способ задать стиль, формат и уровень качества.",
  video: [
   ["T9aRN5JkmL8","AI prompt engineering: A deep dive","Anthropic","1 ч 16 мин"]
  ],
  q: "few-shot prompting примеры в промптах",
  s: [
   ["Когда нужны примеры","Когда стиль трудно описать словами (тон бренда, формат заметок), когда нужна строгая структура вывода, когда модель систематически ошибается в пограничных случаях. Для простых задач примеры не нужны — они тратят токены."],
   ["Как подбирать примеры","Примеры должны быть разнообразными: разные ситуации, длины, пограничные случаи. Если все примеры похожи, модель скопирует их слишком буквально — даже конкретные слова и длину. Включите хотя бы один «сложный» пример, где правильный ответ неочевиден."],
   ["Разметка примеров","Оформляйте примеры единообразно: теги <пример>, <вход>, <выход>. Явно отделяйте их от реальной задачи, чтобы модель не приняла пример за данные."],
   ["Эталон вместо описания","Если у вас есть лучший образец работы — письмо, отчёт, пост, — вставьте его и попросите сделать новый результат «на том же уровне и в той же структуре». Это быстрее, чем формулировать требования к стилю."]
  ],
  cs: {
   title: "Тон бренда в соцсетях",
   before: "Инструкция «пиши дружелюбно, но профессионально, с лёгким юмором» давала посты, которые команда называла «как у всех».",
   after: "В промпт добавлены 3 лучших поста бренда за год с разной тематикой и один пример «как не надо» с пояснением.",
   result: "Доля постов, принятых без правок, выросла с 20% до 70%."
  },
  err: ["Давать однотипные примеры — модель копирует их буквально","Смешивать примеры с реальными данными без разметки","Использовать примеры, которые сами содержат ошибки","Давать 10+ примеров там, где хватило бы двух"],
  tpl: {
   title: "Структура few-shot промпта",
   text: "Задача: {{описание}}\n\n<примеры>\n<пример>\n<вход>…</вход>\n<выход>…</выход>\n</пример>\n<пример> (пограничный случай)\n<вход>…</вход>\n<выход>…</выход>\n</пример>\n</примеры>\n\nТеперь выполни задачу для:\n<вход>{{данные}}</вход>"
  },
  quiz: [
   ["Все три примера в промпте — короткие позитивные отзывы. Какой риск?",["Никакого","Модель будет плохо обрабатывать длинные и негативные отзывы, копируя шаблон","Модель перестанет понимать русский","Это слишком дорого"],1,"Однотипные примеры сужают поведение модели."],
   ["Как лучше всего задать сложный для описания стиль?",["Написать больше прилагательных","Показать 2–3 разнообразных образца","Попросить «сделай красиво»","Указать температуру"],1,"Образцы передают стиль точнее описаний."],
   ["Зачем включать пограничный пример?",["Для объёма","Чтобы показать правильное решение там, где модель чаще ошибается","Чтобы запутать модель","Этого требует формат"],1,"Пограничные случаи — главное место, где few-shot даёт выигрыш."]
  ],
  lab: {
   title: "Few-shot для оценки отзывов",
   brief: "Маркетплейс хочет автоматически извлекать из отзывов: тональность, главную проблему и предложение по улучшению. Составьте few-shot промпт.",
   input: "Отзывы для обработки:\n1. «Кроссовки отличные, но доставка шла 12 дней вместо 3. Курьер не позвонил.»\n2. «Всё супер!»\n3. «Размер маломерит на полразмера, пришлось возвращать. Хорошо, что возврат быстрый.»",
   deliver: "Промпт с 2–3 разнообразными примерами (включая короткий и смешанный), форматом вывода и правилами для пустых полей.",
   rubric: [["Разнообразие примеров",35,"Короткий, смешанный, негативный",["пример","смешан","коротк","негатив"]],["Разметка",20,"Примеры отделены от данных",["<","пример","вход","выход"]],["Формат вывода",25,"Единый формат с полями",["json","тональн","проблем","формат"]],["Правила пустых значений",20,"Что писать, если проблемы нет",["нет","null","не указан","пусто"]]],
   ref: "Извлеки из отзыва: tone (позитив/негатив/смешанный), problem, suggestion. Если поля нет — null.\n<пример><вход>«Отлично, всё пришло вовремя»</вход><выход>{\"tone\":\"позитив\",\"problem\":null,\"suggestion\":null}</выход></пример>\n<пример><вход>«Товар хороший, но коробка была мятая»</вход><выход>{\"tone\":\"смешанный\",\"problem\":\"упаковка повреждена\",\"suggestion\":\"усилить упаковку\"}</выход></пример>\n<пример><вход>«Пришёл не тот цвет, поддержка не отвечает 3 дня»</вход><выход>{\"tone\":\"негатив\",\"problem\":\"неверный товар; медленная поддержка\",\"suggestion\":\"проверка комплектации; SLA поддержки\"}</выход></пример>\nТеперь обработай каждый отзыв из <отзывы>. Выводи только JSON-массив."
  }
 },
 en: {
  lead: "An example is worth a thousand words of instruction. Few-shot prompting means showing the model 1–5 samples of input and correct output. It is the most reliable way to set style, format and the quality bar.",
  q: "few-shot prompting examples",
  s: [
   ["When examples are needed","When style is hard to describe (brand voice, note format), when strict output structure is required, when the model systematically fails on edge cases. Simple tasks don’t need examples — they just cost tokens."],
   ["Choosing examples","Examples should be diverse: different situations, lengths, edge cases. If all examples look alike, the model copies them too literally — even specific words and length. Include at least one “hard” example where the right answer isn’t obvious."],
   ["Marking up examples","Format examples consistently with tags: <example>, <input>, <output>. Separate them clearly from the real task so the model doesn’t mistake an example for data."],
   ["A benchmark instead of a description","If you have a best sample of the work — an email, a report, a post — paste it and ask for a new result “at the same level and with the same structure.” That is faster than writing style requirements."]
  ],
  cs: {
   title: "Brand voice on social media",
   before: "The instruction “write friendly but professional, with light humor” produced posts the team called “like everyone else’s”.",
   after: "The prompt got the brand’s 3 best posts of the year on different topics plus one “don’t do this” example with an explanation.",
   result: "Posts accepted without edits went from 20% to 70%."
  },
  err: ["Giving near-identical examples — the model copies them literally","Mixing examples with real data without markup","Using examples that themselves contain mistakes","Giving 10+ examples where two would do"],
  tpl: {
   title: "Few-shot prompt structure",
   text: "Task: {{description}}\n\n<examples>\n<example>\n<input>…</input>\n<output>…</output>\n</example>\n<example> (edge case)\n<input>…</input>\n<output>…</output>\n</example>\n</examples>\n\nNow do the task for:\n<input>{{data}}</input>"
  },
  quiz: [
   ["All three examples in a prompt are short positive reviews. What is the risk?",["None","The model will handle long and negative reviews poorly, copying the pattern","The model will stop understanding English","It is too expensive"],1,"Uniform examples narrow the model’s behavior."],
   ["What is the best way to convey a style that is hard to describe?",["Add more adjectives","Show 2–3 diverse samples","Ask it to “make it nice”","Set the temperature"],1,"Samples convey style more precisely than descriptions."],
   ["Why include an edge-case example?",["For volume","To show the correct handling where the model most often errs","To confuse the model","The format requires it"],1,"Edge cases are where few-shot pays off most."]
  ],
  lab: {
   title: "Few-shot for review analysis",
   brief: "A marketplace wants to extract from reviews: sentiment, the main problem and a suggested improvement. Build a few-shot prompt.",
   input: "Reviews to process:\n1. “Great sneakers, but delivery took 12 days instead of 3. The courier never called.”\n2. “All super!”\n3. “Runs half a size small, had to return them. Glad the return was quick.”",
   deliver: "A prompt with 2–3 diverse examples (including a short one and a mixed one), an output format and rules for empty fields.",
   rubric: [["Example diversity",35,"Short, mixed, negative",["example","mixed","short","negative"]],["Markup",20,"Examples separated from data",["<","example","input","output"]],["Output format",25,"A consistent format with fields",["json","sentiment","problem","format"]],["Empty-value rules",20,"What to output if there is no problem",["null","none","not stated","empty"]]],
   ref: "Extract from each review: tone (positive/negative/mixed), problem, suggestion. If a field is absent — null.\n<example><input>“Great, arrived on time”</input><output>{\"tone\":\"positive\",\"problem\":null,\"suggestion\":null}</output></example>\n<example><input>“Good product but the box was crushed”</input><output>{\"tone\":\"mixed\",\"problem\":\"damaged packaging\",\"suggestion\":\"stronger packaging\"}</output></example>\n<example><input>“Wrong color arrived, support silent for 3 days”</input><output>{\"tone\":\"negative\",\"problem\":\"wrong item; slow support\",\"suggestion\":\"order picking checks; support SLA\"}</output></example>\nNow process each review in <reviews>. Output only a JSON array."
  }
 },
 x: {
  mins: 34,
  hook: "Поддержка банка: 12 операторов, модель пишет черновики ответов по инструкции о тоне на 800 слов. Старший смены правит 6 черновиков из 10 — и правки каждый раз одни и те же: «слишком канцелярско», «не тот порядок», «нет следующего шага для клиента». Что изменится, если вместо ещё двух абзацев инструкции показать модели три ответа, которые смена сама считает эталонными?",
  learn: ["Собирать набор из 3–5 примеров, который покрывает реальные входы, баланс меток и пограничные случаи","Строить контрастные пары «плохо → хорошо» и библиотеку эталонов, из которой примеры подбираются под конкретный запрос","Проверять вклад примеров на 20–30 тестовых входах и убирать те, что не дают прироста"],
  sx: [
   ["Баланс, порядок и утечка деталей","Модель подхватывает из примеров не только то, что вы хотели показать, но и поверхностные признаки: длину, первое слово, частоту меток. Если в классификаторе обращений 3 примера из 4 помечены «жалоба», на неоднозначных письмах доля «жалоб» заметно вырастет — модель усвоила распределение, а не правило. Поэтому метки в примерах балансируйте поровну или пропорционально реальному потоку, а порядок перемешивайте: последний пример обычно влияет на ответ сильнее остальных. Длину варьируйте намеренно — один ответ в 2 строки, другой в 8, — иначе все ответы выйдут одной длины. Отдельный риск — утечка деталей: если в эталонном письме фигурирует «договор № 4471 на 350 000 ₽», через десяток запросов эти цифры всплывут в ответах про другие договоры. Используйте явно условные данные (ООО «Альфа», 100 000 ₽) и проверяйте выдачу поиском по уникальным словам из примеров."],
   ["Библиотека эталонов и проверка вклада примеров","Лучшие примеры не придумывают, а отбирают из истории: ответы поддержки, принятые без правок и с высокой оценкой клиента; письма продаж, на которые клиент ответил; заключения юристов, одобренные партнёром. Наберите 30–50 кандидатов, сгруппируйте по типам входов (для поддержки: возврат, блокировка карты, жалоба на сотрудника, вопрос о тарифе) и возьмите по одному сильному представителю на кластер. Если типов больше 6–8, не впихивайте всё в один промпт: храните библиотеку и подставляйте 2–3 примера под категорию текущего запроса — это делается простым правилом в автоматизации или поиском похожих. Вклад проверяйте, как любое изменение: 20–30 реальных входов, прогон без примеров, с набором A и с набором B, считаете долю ответов, принятых без правок. Затем убирайте примеры по одному: если качество не падает, пример лишний и только тратит токены. Библиотеку пересматривайте при смене продукта, тарифов или тона — устаревший эталон молча тянет качество вниз."]
  ],
  micro: [
   ["Вы автоматизируете ответы на вопрос «как сменить тариф» — ответ всегда по одной короткой инструкции. Нужны ли примеры?",["Да, минимум пять","Скорее нет: задача простая, хватит чёткой инструкции","Да, но только отрицательные"],1,"Few-shot окупается там, где стиль или формат трудно описать; для шаблонной задачи он просто тратит токены."],
   ["Все эталоны для сводок совещаний — планёрки отдела продаж по 30 минут. Что проверить в первую очередь?",["Как модель справится с часовым совещанием юристов без принятых решений","Сколько токенов занимают примеры","Нравятся ли примеры руководителю"],0,"Однотипные примеры сужают поведение: проверяйте входы, которые на них не похожи."],
   ["Модель стала вставлять в ответ клиенту фразы из примера. Вероятная причина?",["Слишком низкая температура","Примеры не отделены от задачи разметкой","В примерах слишком мало слов"],1,"Без тегов граница между образцом и данными размыта, и модель принимает пример за материал."],
   ["У вас есть лучший коммерческий отчёт квартала. Как использовать его эффективнее всего?",["Пересказать его структуру своими словами","Вставить целиком как эталон и попросить новый отчёт на том же уровне и в той же структуре","Попросить модель угадать, какой отчёт вам нравится"],1,"Эталон передаёт структуру, глубину и тон точнее любого описания."],
   ["В 4 примерах классификатора 3 помечены «срочно». Что произойдёт на неоднозначных тикетах?",["Ничего, модель читает только правило","Модель чаще будет ставить «срочно»","Модель откажется классифицировать"],1,"Распределение меток в примерах работает как подсказка о вероятном ответе."],
   ["Убрали один из четырёх примеров — доля принятых ответов почти не изменилась (68% → 67%). Что делать?",["Вернуть пример на всякий случай","Оставить набор без него: пример не даёт вклада","Добавить ещё два похожих"],1,"Пример без измеримого вклада только увеличивает стоимость и риск копирования."]
  ],
  why: ["Модель предсказывает продолжение текста, и примеры для неё — сильнейший сигнал о том, какое продолжение уместно. Прилагательные вроде «дружелюбно, но профессионально» допускают тысячи трактовок, а три готовых ответа сужают их до конкретной длины, порядка блоков, лексики и уровня детализации. Механизм внимания находит в контексте похожие структуры и воспроизводит их шаблон — поэтому формат из примеров повторяется почти безошибочно, а вместе с ним и случайные особенности: длина, первое слово, названия. Отсюда главное правило: всё, что одинаково во всех примерах, модель считает обязательным; всё, что различается, — свободным.","Примеры не добавляют модели знаний: если в эталоне ставка 16%, модель не узнает актуальную ставку по вашему продукту — факты надо давать в контексте. Few-shot плохо чинит логику: если модель ошибается в расчёте, пример с готовым ответом без хода решения научит формату, а не счёту — показывайте рассуждение внутри примера или выносите расчёт в отдельный шаг. У рассуждающих моделей лишние примеры иногда ухудшают результат, ограничивая подход, — там начинайте с инструкции и добавляйте примеры, только когда видите конкретную ошибку. И длинные эталоны стоят денег: 5 примеров по 700 токенов на 10 000 запросах в месяц — это 35 млн входных токенов."],
  edge: [
   ["А что если хорошего примера пока нет ни одного?","Сгенерируйте 5–6 вариантов с моделью, дайте эксперту выбрать лучший и отредактировать его — это и будет первый эталон. Через 2–3 недели работы замените его реальными ответами, принятыми без правок. Главное — эталон должен пройти через человека, иначе вы закрепляете средний уровень модели."],
   ["А что если эталоны содержат клиентские данные — договоры, суммы, ФИО?","Обезличьте: имена замените условными, суммы — округлёнными значениями другого порядка, реквизиты — плейсхолдерами. Структура и тон при этом сохраняются полностью. Сверьтесь с политикой компании: в банках и медицине даже обезличенные документы иногда нельзя передавать во внешние сервисы."],
   ["А что если модель копирует пример почти слово в слово?","Это признак, что примеров мало или они слишком похожи на входы. Добавьте второй-третий пример с другой лексикой, явно напишите «примеры показывают структуру и тон, не копируй формулировки» и проверьте, нет ли в инструкции фразы «сделай так же, как в примере»."],
   ["А что если категорий 40, как в классификаторе тикетов?","Показать все 40 примерами нельзя и не нужно. Дайте полный список категорий с однострочными определениями, а примерами покажите только 4–6 пар, которые чаще всего путают (например, «возврат» и «отмена заказа»). Для остального — двухшаговая схема: сначала группа из 5–6, затем категория внутри группы с примерами именно этой группы."]
  ],
  err2: ["Инструкция и примеры противоречат друг другу: просите до 80 слов, а эталон — на 250, и модель следует эталону","Вставлять реальные ФИО, суммы и номера договоров — они всплывают в ответах про других клиентов","Месяцами не пересматривать набор примеров, хотя продукт, тарифы или тон бренда уже изменились"],
  tpl2: [
   {title:"Контрастная пара «плохо → хорошо»",text:"Задача: {{что нужно написать}} для {{аудитория}}.\n\n<плохой_пример>\n{{типичный слабый вариант}}\n</плохой_пример>\n<почему_плохо>{{2–3 конкретные причины}}</почему_плохо>\n\n<хороший_пример>\n{{эталонный вариант}}\n</хороший_пример>\n<почему_хорошо>{{что именно в нём работает}}</почему_хорошо>\n\nПримеры показывают структуру и уровень — не копируй формулировки.\nТеперь выполни задачу для:\n<вход>{{данные}}</вход>"},
   {title:"Чек-лист отбора эталонов",text:"1. Источник: {{история ответов/писем/отчётов}} за {{период}}\n2. Критерий эталона: принят без правок + {{метрика: оценка клиента, ответ, одобрение}}\n3. Кластеры входов: {{тип 1}}, {{тип 2}}, {{тип 3}}, {{пограничный случай}}\n4. По одному лучшему примеру на кластер, разной длины\n5. Обезличить: имена, суммы, реквизиты → условные\n6. Тест: 20–30 входов — без примеров / набор A / набор B\n7. Абляция: убрать по одному, оставить только дающие прирост\n8. Дата пересмотра: {{дата}}, владелец: {{кто}}"}
  ],
  quiz2: [
   ["Юрфирма даёт модели 4 эталонных заключения по договорам аренды, во всех вывод «риски допустимые». На новом договоре с односторонним правом расторжения модель снова пишет «риски допустимые». Что исправить в первую очередь?",["Повысить температуру","Добавить в инструкцию слово «внимательно»","Добавить эталон с выводом «риски высокие» и пограничный случай","Удалить все примеры"],2,"Одинаковый вывод во всех эталонах модель считает частью формата — нужен баланс меток и пограничный пример."],
   ["Маркетолог вставил в промпт эталонный пост о запуске продукта с промокодом SPRING25. Через неделю промокод появился в постах про вебинар и вакансию. Что это?",["Утечка конкретных деталей из примера — нужны условные данные и проверка по уникальным словам","Галлюцинация, не связанная с примерами","Нормальное поведение: промокод повышает конверсию","Ошибка токенизатора"],0,"Модель переносит яркие конкретные детали из эталона, если их не заменить условными."],
   ["Поддержка спорит: оставить 6 примеров (2 400 токенов) или 3. Тест на 30 обращениях: без примеров — 31% принятых без правок, 3 примера — 66%, 6 примеров — 67%. Что разумнее?",["Оставить 6: качество выше","Убрать примеры совсем","Добавить ещё 6, раз рост есть","Оставить 3: разница в 1 п.п. в пределах шума, а стоимость вдвое ниже"],3,"На 30 входах 1 п.п. — шум, а удвоенные токены оплачиваются на каждом запросе."]
  ],
  quizWhy: [
   {why:["Однотипные примеры и есть риск: модель переносит их длину и тон на все входы.","","Язык понимания от примеров не зависит.","Три коротких отзыва стоят копейки; проблема не в цене, а в перекосе."],sec:1},
   {why:["Прилагательные трактуются по-разному, стиль из них не восстанавливается.","","«Сделай красиво» не задаёт никакого критерия.","Температура влияет на разброс, а не на стиль."],sec:3},
   {why:["Объём сам по себе ничего не даёт и увеличивает стоимость.","","Пограничный пример снимает путаницу, а не создаёт её.","Формат не требует пограничных примеров — это ваше решение ради качества."],sec:1},
   {why:["Температура не меняет усвоенное из примеров распределение выводов.","Слово «внимательно» не перевешивает четыре одинаковых эталона.","","Удалив примеры, вы потеряете формат и тон; достаточно сбалансировать набор."],sec:4},
   {why:["","Галлюцинация берётся ниоткуда, а здесь источник очевиден — эталон.","Промокод чужой кампании вводит клиентов в заблуждение и ломает учёт.","Токенизатор не переносит слова между запросами."],sec:4},
   {why:["Прирост в 1 п.п. на 30 входах — шум, а цена вдвое выше.","Без примеров качество падает с 66% до 31%.","Рост от 3 к 6 уже почти нулевой, дальше будет только дороже.",""],sec:5}
  ],
  slow: {
   analogy: "Представьте, что вы объясняете новому сотруднику, как писать ответы клиентам. Можно полчаса рассказывать «будь вежлив, но не слащав», а можно дать три письма, которыми команда гордится, и сказать «пиши вот так». Второй способ почти всегда быстрее. Но если все три письма про возврат денег, новичок растеряется при первом же вопросе о доставке.",
   steps: ["Проверьте, нужны ли примеры вообще: если задачу легко описать словами — обойдитесь инструкцией","Возьмите 2–3 лучших реальных результата, разных по ситуации и длине","Добавьте один сложный случай, где правильный ответ неочевиден","Оберните примеры в теги, отделите от задачи и проверьте на 10–20 новых входах"],
   faq: [["Сколько примеров нужно?","Обычно 2–4. Больше пяти редко даёт прирост, но всегда стоит денег."],["Можно ли показывать плохой пример?","Да, если рядом хороший и объяснение, чем они отличаются. Плохой пример без пояснения опасен."],["Примеры должны быть на ту же тему, что задача?","Лучше на похожие, но не на ту же самую — иначе модель скопирует детали."]]
  },
  viz: [
   {kind:"split",title:"Описание стиля vs эталон",bad:"Пиши ответ клиенту дружелюбно, но профессионально,\nкоротко, но полно, с заботой, без канцелярита.",good:"<пример>\n<вход>Карта заблокирована, не могу оплатить</вход>\n<выход>Понимаю, как это неудобно. Карту\nзаблокировала система защиты после входа\nиз другой страны. Разблокировать: …\nЕсли не получится — напишите сюда.</выход>\n</пример>",note:"Эталон задаёт длину, порядок и тон, которые словами не передать."},
   {kind:"chart",title:"Черновики, принятые без правок (30 обращений)",labels:["Без примеров","3 однотипных","3 разнообразных","6 разнообразных"],values:[31,44,66,67],unit:"%",note:"Разнообразие даёт больше, чем количество."},
   {kind:"flow",title:"Жизненный цикл библиотеки эталонов",steps:["Выгрузить ответы, принятые без правок","Сгруппировать по типам входов","Взять лучший на кластер и обезличить","A/B на 30 входах","Убрать примеры без вклада","Пересмотр раз в квартал"]}
  ],
  pod: [
   [0,"Артём, я вчера видела промпт на две страницы про тон бренда. И ответы всё равно звучали как пресс-релиз."],
   [1,"Классика. У нас в поддержке банка было 800 слов инструкции — старший смены правил шесть черновиков из десяти."],
   [0,"И что, дописали ещё страницу?"],
   [1,"Наоборот. Сократили инструкцию втрое и вставили три ответа, которые смена сама назвала лучшими. Правок стало вдвое меньше."],
   [0,"Подожди, но это же подгонка. Модель просто скопирует эти три письма."],
   [1,"Скопирует, если они одинаковые. Если все три про возврат и по пять строк — все ответы будут по пять строк и с интонацией возврата."],
   [0,"То есть примеры учат не только тому, что ты хотел."],
   [1,"Именно. Всё, что совпадает во всех примерах, модель считает правилом. Длина, первое слово, даже вывод."],
   [0,"Вывод? Это как?"],
   [1,"Был случай у юристов: четыре эталонных заключения, во всех «риски допустимые». Приходит договор с односторонним расторжением — и модель пишет то же самое."],
   [0,"Жёстко. Так может, вообще без примеров, раз они так давят?"],
   [1,"Для простых задач — да. «Как сменить тариф» эталонов не требует. Примеры нужны, когда стиль или формат трудно описать словами."],
   [0,"Ладно. Как тогда выбирать примеры?"],
   [1,"Из истории: ответы, принятые без правок. Группируешь по типам входов, берёшь по одному лучшему на тип. Плюс один пограничный, где легко ошибиться."],
   [0,"А если типов сорок? Классификатор тикетов, например."],
   [1,"Тогда не сорок примеров. Список категорий с определениями, а примерами — только пары, которые путают. «Возврат» против «отмены заказа»."],
   [0,"Угу. А реальные данные в примерах? Суммы, номера договоров."],
   [1,"Обезличивать обязательно. У маркетологов промокод из эталонного поста неделю гулял по постам про вакансии."],
   [0,"Смешно и грустно. А количество? Больше — лучше?"],
   [1,"Не согласен. Мы мерили: три примера — 66% принятых, шесть — 67%. Разница в пределах шума, а токенов вдвое больше."],
   [0,"Подожди, 30 обращений — это разве тест?"],
   [1,"Чтобы увидеть, что шесть не лучше трёх, — достаточно. Чтобы запускать на весь поток — нет, там нужен набор побольше."],
   [0,"Честно. Самая частая ошибка, кроме однотипности?"],
   [1,"Инструкция спорит с примером. Пишут «до 80 слов», а эталон на 250. Модель почти всегда верит примеру."],
   [0,"Потому что пример конкретнее."],
   [1,"Да. Пример — самый сильный сигнал в промпте. Поэтому он должен быть безупречным, иначе ты тиражируешь собственную ошибку."],
   [0,"Хорошо, итог. Что сделать завтра?"],
   [1,"Выгрузить 30 ответов, принятых без правок. Выбрать три разных и один сложный. Прогнать на 20 новых входах с примерами и без."],
   [0,"И убрать те, что не дают прироста."],
   [1,"И поставить дату пересмотра. Эталон годичной давности — уже не эталон."]
  ],
  read: [
   ["Multishot prompting: примеры в промпте","https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/multishot-prompting","Anthropic, документация"],
   ["Обзор промпт-инжиниринга","https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview","Anthropic, документация"],
   ["Руководство по промпт-инжинирингу","https://platform.openai.com/docs/guides/prompt-engineering","OpenAI, документация"]
  ],
  before: [
   ["Анатомия сильного промпта","Примеры встраиваются в уже собранный промпт с ролью, задачей и критериями — без этого каркаса они не спасут."]
  ],
  after: [
   ["Рассуждение и декомпозиция задач","Покажет, как давать в примерах не только ответ, но и ход решения."],
   ["Оценка качества: evals","Научит системно измерять вклад примеров, а не оценивать на глаз."]
  ],
  see: [
   ["prompt-engineering","Few-shot примеры","Больше практики по подбору и оформлению примеров для разных типов задач."],
   ["ai-marketing","Tone of voice бренда","Как собрать эталоны голоса бренда и держать единый тон в серии текстов."]
  ]
 },
 x_en: {
  mins: 34,
  hook: "A bank’s support desk: 12 agents, and a model drafting replies from an 800-word tone guide. The shift lead edits 6 drafts out of 10 — and the edits are always the same: “too bureaucratic”, “wrong order”, “no next step for the customer”. What changes if, instead of two more paragraphs of instructions, you show the model three replies the team itself considers the gold standard?",
  learn: ["Assemble a set of 3–5 examples that covers real inputs, balanced labels and edge cases","Build “bad → good” contrast pairs and a library of benchmarks from which examples are picked per request","Test each example’s contribution on 20–30 inputs and drop the ones that add nothing"],
  sx: [
   ["Balance, order and detail leakage","The model picks up not only what you meant to show but also surface features: length, first word, label frequency. If 3 of 4 examples in a ticket classifier are labeled “complaint”, the share of “complaints” on ambiguous emails will rise noticeably — the model learned the distribution, not the rule. So balance labels evenly or in proportion to real traffic, and shuffle the order: the last example usually weighs more than the rest. Vary length on purpose — one reply of 2 lines, another of 8 — otherwise every answer comes out the same length. A separate risk is detail leakage: if a benchmark email mentions “contract #4471 for $35,000”, a dozen requests later those numbers will surface in replies about other contracts. Use obviously placeholder data (Acme LLC, $10,000) and check outputs by searching for unique words from your examples."],
   ["A benchmark library and measuring each example’s value","The best examples are not invented but selected from history: support replies accepted without edits and rated highly by customers; sales emails that got a reply; legal memos approved by a partner. Collect 30–50 candidates, group them by input type (for support: refund, card block, complaint about staff, pricing question) and take one strong representative per cluster. If there are more than 6–8 types, don’t cram them all into one prompt: keep a library and insert 2–3 examples matching the current request’s category — a simple rule in your automation or a similarity search does it. Measure contribution like any other change: 20–30 real inputs, run with no examples, with set A and with set B, and count the share of answers accepted without edits. Then remove examples one at a time: if quality doesn’t drop, the example is dead weight that only costs tokens. Revisit the library when the product, pricing or tone changes — an outdated benchmark silently drags quality down."]
  ],
  micro: [
   ["You’re automating answers to “how do I change my plan?” — the answer is always the same short instruction. Do you need examples?",["Yes, at least five","Probably not: the task is simple, a clear instruction is enough","Yes, but only negative ones"],1,"Few-shot pays off where style or format is hard to describe; for a templated task it just costs tokens."],
   ["All your meeting-summary benchmarks are 30-minute sales stand-ups. What should you test first?",["How the model handles an hour-long legal meeting with no decisions","How many tokens the examples take","Whether your manager likes the examples"],0,"Uniform examples narrow behavior: test inputs that don’t resemble them."],
   ["The model started pasting phrases from an example into customer replies. Likely cause?",["Temperature too low","Examples aren’t separated from the task with markup","The examples are too short"],1,"Without tags the line between sample and data blurs, and the model treats the example as material."],
   ["You have the best sales report of the quarter. What’s the most effective way to use it?",["Paraphrase its structure in your own words","Paste it in full as a benchmark and ask for a new report at the same level and structure","Ask the model to guess what report you like"],1,"A benchmark conveys structure, depth and tone more precisely than any description."],
   ["In a classifier with 4 examples, 3 are labeled “urgent”. What happens on ambiguous tickets?",["Nothing, the model only reads the rule","The model will pick “urgent” more often","The model will refuse to classify"],1,"The label distribution in examples acts as a hint about the likely answer."],
   ["You removed one of four examples and the acceptance rate barely moved (68% → 67%). What now?",["Put it back just in case","Keep the set without it: the example adds nothing","Add two more similar ones"],1,"An example with no measurable contribution only adds cost and copying risk."]
  ],
  why: ["The model predicts how text continues, and examples are the strongest signal of what continuation fits. Adjectives like “friendly but professional” allow thousands of interpretations, while three finished replies narrow them down to a concrete length, block order, vocabulary and level of detail. The attention mechanism finds similar structures in the context and reproduces their pattern — which is why the format of examples is copied almost flawlessly, along with accidental features: length, first word, names. Hence the key rule: whatever is identical across all examples, the model treats as mandatory; whatever varies, it treats as free.","Examples don’t add knowledge: if a benchmark mentions a 16% rate, the model won’t learn your product’s current rate — facts belong in the context. Few-shot is poor at fixing logic: if the model miscalculates, an example with a ready answer and no working will teach format, not arithmetic — show the reasoning inside the example or move the calculation to a separate step. With reasoning models, extra examples sometimes hurt by constraining the approach — start with instructions there and add examples only when you see a specific error. And long benchmarks cost money: 5 examples of 700 tokens across 10,000 requests a month is 35 million input tokens."],
  edge: [
   ["What if you don’t have a single good example yet?","Generate 5–6 variants with the model, have an expert pick the best and edit it — that becomes your first benchmark. After 2–3 weeks of work, replace it with real replies accepted without edits. The key is that a benchmark must pass through a human; otherwise you lock in the model’s average level."],
   ["What if the benchmarks contain client data — contracts, amounts, names?","Anonymize: swap names for placeholders, amounts for rounded values of a different magnitude, account details for tokens. Structure and tone survive completely. Check company policy: in banking and healthcare even anonymized documents sometimes can’t go to external services."],
   ["What if the model copies an example almost word for word?","That signals too few examples or examples too close to the inputs. Add a second or third example with different wording, state explicitly “examples show structure and tone — don’t copy the phrasing”, and check that your instructions don’t say “do it exactly like the example”."],
   ["What if there are 40 categories, as in a ticket classifier?","You can’t and needn’t show all 40 as examples. Give the full category list with one-line definitions, and use examples only for the 4–6 pairs most often confused (say, “refund” vs “order cancellation”). For the rest, use a two-step scheme: first a group of 5–6, then the category within the group, with examples from that group only."]
  ],
  err2: ["Instructions and examples contradict each other: you ask for under 80 words, the benchmark is 250, and the model follows the benchmark","Pasting real names, amounts and contract numbers — they surface in replies about other clients","Leaving the example set untouched for months while the product, pricing or brand voice has changed"],
  tpl2: [
   {title:"“Bad → good” contrast pair",text:"Task: {{what to write}} for {{audience}}.\n\n<bad_example>\n{{typical weak version}}\n</bad_example>\n<why_bad>{{2–3 specific reasons}}</why_bad>\n\n<good_example>\n{{benchmark version}}\n</good_example>\n<why_good>{{what exactly works in it}}</why_good>\n\nExamples show structure and level — don’t copy the phrasing.\nNow do the task for:\n<input>{{data}}</input>"},
   {title:"Benchmark selection checklist",text:"1. Source: {{history of replies/emails/reports}} for {{period}}\n2. Benchmark criterion: accepted without edits + {{metric: customer rating, reply, approval}}\n3. Input clusters: {{type 1}}, {{type 2}}, {{type 3}}, {{edge case}}\n4. One best example per cluster, varied length\n5. Anonymize: names, amounts, account details → placeholders\n6. Test: 20–30 inputs — no examples / set A / set B\n7. Ablation: remove one at a time, keep only those that add value\n8. Review date: {{date}}, owner: {{who}}"}
  ],
  quiz2: [
   ["A law firm gives the model 4 benchmark memos on lease agreements, all concluding “risks acceptable”. On a new contract with a unilateral termination right the model again writes “risks acceptable”. What do you fix first?",["Raise the temperature","Add the word “carefully” to the instructions","Add a benchmark concluding “high risk” and an edge case","Delete all examples"],2,"A conclusion identical across all benchmarks is read as part of the format — you need balanced labels and an edge case."],
   ["A marketer pasted a benchmark product-launch post with promo code SPRING25. A week later the code appeared in posts about a webinar and a job opening. What is this?",["Leakage of specific details from the example — use placeholder data and check for unique words","A hallucination unrelated to examples","Normal behavior: promo codes lift conversion","A tokenizer bug"],0,"The model carries vivid specific details from a benchmark unless they are replaced with placeholders."],
   ["Support is debating 6 examples (2,400 tokens) vs 3. A test on 30 tickets: no examples — 31% accepted without edits, 3 examples — 66%, 6 examples — 67%. What’s sensible?",["Keep 6: quality is higher","Drop examples entirely","Add 6 more since it keeps growing","Keep 3: a 1-point gap is within noise, and the cost is half"],3,"On 30 inputs, 1 point is noise, while doubled tokens are paid on every request."]
  ],
  quizWhy: [
   {why:["Uniform examples are exactly the risk: the model carries their length and tone to every input.","","Language comprehension doesn’t depend on examples.","Three short reviews cost pennies; the problem is skew, not price."],sec:1},
   {why:["Adjectives are interpreted differently; style can’t be reconstructed from them.","","“Make it nice” sets no criterion at all.","Temperature affects variance, not style."],sec:3},
   {why:["Volume by itself adds nothing and raises cost.","","An edge-case example removes confusion rather than creating it.","The format doesn’t require edge cases — it’s your choice for quality."],sec:1},
   {why:["Temperature doesn’t change the conclusion distribution learned from examples.","The word “carefully” won’t outweigh four identical benchmarks.","","Deleting examples loses format and tone; balancing the set is enough."],sec:4},
   {why:["","A hallucination comes from nowhere; here the source is obvious — the benchmark.","Another campaign’s code misleads customers and breaks tracking.","A tokenizer doesn’t carry words between requests."],sec:4},
   {why:["A 1-point gain on 30 inputs is noise, at double the price.","Without examples quality drops from 66% to 31%.","The gain from 3 to 6 is already near zero; more will only cost more.",""],sec:5}
  ],
  slow: {
   analogy: "Imagine explaining to a new hire how to reply to customers. You could spend half an hour saying “be polite but not syrupy”, or hand over three emails the team is proud of and say “write like this”. The second almost always works faster. But if all three emails are about refunds, the newcomer will be lost at the first question about delivery.",
   steps: ["Check whether you need examples at all: if the task is easy to describe, instructions will do","Take 2–3 of your best real results, different in situation and length","Add one hard case where the right answer isn’t obvious","Wrap examples in tags, separate them from the task and test on 10–20 new inputs"],
   faq: [["How many examples do I need?","Usually 2–4. More than five rarely helps but always costs money."],["Can I show a bad example?","Yes, if a good one sits next to it with an explanation of the difference. A bad example without explanation is risky."],["Should examples be on the same topic as the task?","Similar, but not identical — otherwise the model copies details."]]
  },
  viz: [
   {kind:"split",title:"Describing style vs a benchmark",bad:"Reply to the customer in a friendly but professional way,\nbrief but complete, caring, no jargon.",good:"<example>\n<input>My card is blocked, I can’t pay</input>\n<output>I understand how frustrating that is. Our\nfraud system blocked the card after a login\nfrom another country. To unblock: …\nIf that doesn’t work, reply here.</output>\n</example>",note:"A benchmark sets length, order and tone that words can’t convey."},
   {kind:"chart",title:"Drafts accepted without edits (30 tickets)",labels:["No examples","3 uniform","3 diverse","6 diverse"],values:[31,44,66,67],unit:"%",note:"Diversity beats quantity."},
   {kind:"flow",title:"Benchmark library lifecycle",steps:["Export replies accepted without edits","Group by input type","Pick the best per cluster and anonymize","A/B on 30 inputs","Drop examples that add nothing","Review every quarter"]}
  ],
  pod: [
   [0,"Sam, yesterday I saw a two-page prompt about brand voice. And the replies still sounded like a press release."],
   [1,"Classic. Our bank support desk had an 800-word guide — the shift lead edited six drafts out of ten."],
   [0,"So you added another page?"],
   [1,"The opposite. We cut the guide by two-thirds and pasted three replies the team called their best. Edits halved."],
   [0,"Wait, isn’t that overfitting? The model will just copy those three emails."],
   [1,"It will if they’re identical. If all three are five-line refund replies, every answer comes out five lines with a refund tone."],
   [0,"So examples teach more than you intended."],
   [1,"Exactly. Whatever matches across all examples, the model treats as a rule. Length, first word, even the conclusion."],
   [0,"The conclusion? How?"],
   [1,"A law firm case: four benchmark memos, all saying “risks acceptable”. A contract with unilateral termination comes in — and the model writes the same thing."],
   [0,"Ouch. So maybe skip examples altogether if they push that hard?"],
   [1,"For simple tasks, yes. “How do I change my plan” needs no benchmarks. Examples earn their place when style or format is hard to put into words."],
   [0,"Fine. Then how do you pick them?"],
   [1,"From history: replies accepted without edits. Group by input type, take the best one per type. Plus one edge case where it’s easy to slip."],
   [0,"And if there are forty types? A ticket classifier, say."],
   [1,"Then not forty examples. A category list with definitions, and examples only for the pairs people confuse. “Refund” versus “order cancellation”."],
   [0,"Right. What about real data in examples? Amounts, contract numbers."],
   [1,"Anonymize, always. A marketing team had a promo code from a benchmark post wander into job ads for a week."],
   [0,"Funny and sad. And quantity — more is better?"],
   [1,"I disagree. We measured: three examples, 66% accepted; six, 67%. That’s noise, at twice the tokens."],
   [0,"Hold on, is 30 tickets even a test?"],
   [1,"Enough to see six isn’t better than three. Not enough to roll out to the whole queue — that needs a bigger set."],
   [0,"Fair. The most common mistake besides uniformity?"],
   [1,"Instructions arguing with the example. “Under 80 words”, and the benchmark is 250. The model almost always trusts the example."],
   [0,"Because the example is more concrete."],
   [1,"Yes. An example is the strongest signal in a prompt. So it has to be flawless, or you mass-produce your own mistake."],
   [0,"OK, wrap it up. What do I do tomorrow?"],
   [1,"Export 30 replies accepted without edits. Pick three different ones and one hard one. Run 20 new inputs with and without them."],
   [0,"And drop the ones that add nothing."],
   [1,"And set a review date. A benchmark from a year ago isn’t a benchmark anymore."]
  ],
  read: [
   ["Multishot prompting: using examples","https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/multishot-prompting","Anthropic docs"],
   ["Prompt engineering overview","https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview","Anthropic docs"],
   ["Prompt engineering guide","https://platform.openai.com/docs/guides/prompt-engineering","OpenAI docs"]
  ],
  before: [
   ["Анатомия сильного промпта","Examples slot into a prompt that already has a role, task and criteria — without that frame they won’t save it."]
  ],
  after: [
   ["Рассуждение и декомпозиция задач","Shows how to put not just the answer but the working into examples."],
   ["Оценка качества: evals","Teaches you to measure each example’s value systematically rather than by eye."]
  ],
  see: [
   ["prompt-engineering","Few-shot примеры","More practice selecting and formatting examples for different task types."],
   ["ai-marketing","Tone of voice бренда","How to collect brand-voice benchmarks and keep one tone across a series of texts."]
  ]
 },
 narr: ["Привет! Сегодня говорим о few-shot и эталонах качества. Идея простая: *пример* стоит тысячи слов инструкции. Покажите модели 1–5 образцов, и она поймёт стиль, формат и уровень. Давайте разберёмся, как это делать правильно.","Представьте поддержку банка: 12 операторов, модель пишет черновики ответов. У неё есть инструкция о тоне на 800 слов. И всё равно старший смены правит 6 черновиков из 10. Правки одни и те же: «канцелярско», «не тот порядок», «нет следующего шага». Модель старается, но попадает мимо. // А теперь вопрос. Что изменится, если показать модели 3 ответа, которые смена считает *эталонными*?","Вот что вы унесёте с этого урока. Первое: вы соберёте набор из 3–5 примеров. Он покроет реальные входы, баланс меток и пограничные случаи. Второе: научитесь строить контрастные пары «плохо — хорошо» и *библиотеку* эталонов. Третье: будете проверять вклад примеров на 20–30 тестовых входах. // А лишние — смело убирать. Всё — на реальных цифрах и кейсах.","Начнём с главного: когда примеры вообще нужны. Первый случай — стиль трудно описать словами. Например, тон бренда или формат заметок. Второй — нужна строгая структура вывода. Третий — модель *систематически* ошибается в пограничных случаях. А вот для простых задач примеры не нужны. // Они просто тратят токены.","Теперь о том, как их подбирать. Примеры должны быть *разнообразными*: разные ситуации, длины, пограничные случаи. Если все примеры похожи, модель скопирует их слишком буквально. Вплоть до конкретных слов и длины ответа. Модель учится на всём, что видит. Поэтому обязательно добавьте хотя бы один сложный, неочевидный пример. // Такой, где правильный ответ неочевиден.","Смотрите на слайд. Слева — описание стиля: «дружелюбно, но профессионально, коротко, но полно». Звучит разумно, но каждый поймёт это *по-своему*. Справа — эталон: клиент пишет, что карта заблокирована. Ответ начинается с сочувствия, потом объясняет причину и даёт шаги. А в конце — что делать, если не получится. // ~Эталон задаёт длину, порядок и тон~, которые словами не передать.","Важная техническая деталь — *разметка*. Оформляйте примеры единообразно, тегами: пример, вход, выход. Одинаковая разметка во всех примерах — уже половина успеха. И явно отделяйте примеры от реальной задачи. Пусть модель видит: вот образцы, а вот настоящая работа. // Иначе она может принять пример за данные.","Есть приём ещё проще. Возьмите свой лучший образец работы. Письмо, отчёт, пост — неважно. Вставьте его в промпт. И попросите новый результат «на том же уровне и в той же структуре». Модель сама подхватит длину, тон и порядок блоков. // Это *быстрее*, чем формулировать требования к стилю.","А теперь цифры: 30 обращений, считаем черновики, принятые без правок. Без примеров — 31%. 3 однотипных примера — 44%. 3 разнообразных — уже 66%, больше чем вдвое против нуля примеров. А 6 разнообразных — всего 67%. Заметьте: удвоили примеры, а прибавили 1 процент. // Вывод простой: *разнообразие* даёт больше, чем количество.","Осторожно: модель копирует и поверхностные признаки — длину, первое слово, частоту меток. Если 3 примера из 4 помечены «жалоба», спорные письма тоже чаще станут «жалобами». Модель усвоила *распределение*, а не правило. // Поэтому балансируйте метки и перемешивайте порядок — последний пример влияет сильнее. И варьируйте длину: один ответ в 2 строки, другой в 8. Второй риск — утечка: «договор № 4471 на 350 000 ₽» всплывёт в чужих ответах. Берите условные данные вроде ООО «Альфа» и ищите в выдаче уникальные слова из примеров.","Хорошие примеры не придумывают. Их *отбирают* из истории: ответы без правок, письма, на которые клиент ответил. Наберите 30–50 кандидатов, сгруппируйте по типам входов и возьмите лучший из каждой группы. Если типов больше 6–8, храните библиотеку и подставляйте 2–3 подходящих примера. Вклад проверяйте на 20–30 реальных входах: без примеров, с набором A и с набором B. Потом убирайте примеры по одному: если качество не падает, пример лишний. // И помните: ~устаревший эталон молча тянет качество вниз~.","На схеме — жизненный цикл библиотеки эталонов. Выгружаем ответы, принятые без правок. Группируем по типам входов. Берём лучший на кластер и обезличиваем. Дальше A/B-тест на 30 входах и чистка примеров без вклада. Каждый шаг простой, но вместе они держат качество. // И *раз в квартал* — пересмотр.","Теперь история из жизни, про соцсети. Бренд писал посты по инструкции: «дружелюбно, но профессионально, с лёгким юмором». Команда называла результат коротко: «как у всех». Тогда в промпт добавили 3 лучших поста за год на разные темы. И один пример «как не надо» — с пояснением. Антипример здесь сработал не хуже эталонов. // Доля постов без правок выросла с 20% до *70%*.","Коротко о типичных ошибках. Однотипные примеры — модель копирует их буквально. Примеры вперемешку с данными, без разметки. Примеры, в которых сами есть ошибки — модель честно их повторит. // И 10+ примеров там, где хватило бы *двух*. Каждая такая ошибка тихо портит результат. Проверьте свои промпты — наверняка найдёте хотя бы одну.","А вы замечали, что модель повторяет формат примеров почти идеально? Она предсказывает продолжение текста, и примеры — *сильнейший* сигнал для неё. «Дружелюбно, но профессионально» допускает тысячи трактовок. А 3 готовых ответа сужают их до конкретной длины, порядка и лексики. Но заодно копируются и случайности: длина, первое слово, названия. // ~Всё, что одинаково во всех примерах, модель считает обязательным~. Всё, что различается, — свободным.","Давайте соберём главное. Примеры нужны, когда стиль трудно описать, нужна строгая структура или модель путается. Подбирайте их *разнообразными*. Оформляйте единообразно, тегами, и отделяйте от задачи. // А если есть лучший образец работы — просто покажите его. Это быстрее любых описаний стиля. А библиотеку эталонов проверяйте тестами и регулярно обновляйте.","Вот и всё на сегодня. Теперь ваш ход: ответьте на вопросы, попробуйте тренажёр и сдайте лабораторную. // Соберите свои первые *3 эталона*. До встречи!"],
 narr_en: ["Hi there! Today we’re talking about few-shot prompting and quality benchmarks. The idea is simple: an *example* beats a thousand words of instruction. Show the model 1–5 samples, and it picks up style, format and quality. Let’s see how to do it right.","Picture a bank’s support desk: 12 agents and a model drafting replies. It follows an 800-word tone guide. Still, the shift lead edits 6 drafts out of 10. The edits never change: “too bureaucratic”, “wrong order”, “no next step”. The model tries, but keeps missing. // So here’s the question. What changes if you show the model 3 replies the team calls *gold standard*?","Here’s what you’ll take away today. First, you’ll build a set of 3–5 examples. It will cover real inputs, balanced labels and edge cases. Second, you’ll create “bad to good” contrast pairs and a benchmark *library*. Third, you’ll test examples on 20–30 inputs. // And drop the ones that add nothing.","Let’s start with when you need examples at all. One: the style is hard to put into words, like brand voice. Two: you need a strict output structure. Three: the model *keeps* failing on edge cases. For simple tasks, skip them. // They just burn tokens.","Now, how to pick them. Examples should be *diverse*: different situations, lengths, edge cases. If they all look alike, the model copies them too literally. Even the exact words and the length. It learns from everything it sees. So include at least one hard example. // One where the right answer isn’t obvious.","Look at the slide. On the left, a style description: “friendly but professional, brief but complete”. Sounds fine, but everyone reads it *differently*. On the right, a real benchmark: a customer’s card is blocked. The reply shows empathy, explains why and gives the steps. Then it offers a fallback. // ~A benchmark sets length, order and tone~ in a way words can’t.","A quick technical point: *markup*. Format examples consistently, with tags: example, input, output. Consistent markup across all examples is half the battle. And separate examples clearly from the real task. Let the model see: these are samples, and this is the actual job. // That way it won’t mistake an example for data.","There’s an even simpler trick. Take your best piece of work. An email, a report, a post — anything. Paste it into the prompt. Then ask for a new result “at the same level and structure”. The model picks up length, tone and block order on its own. // It’s *faster* than writing style rules.","Now the numbers: 30 tickets, drafts accepted without edits. No examples gives 31%, and 3 uniform examples give 44%. 3 diverse examples jump to 66%. 6 diverse ones reach just 67%. Notice: double the examples, and you gain 1 point. // *Diversity* beats quantity.","Careful: the model copies surface features too, like length, first word and label frequency. If 3 of 4 examples say “complaint”, ambiguous emails drift toward “complaint”. It learned the *distribution*, not the rule. // So balance labels, shuffle the order, and vary length on purpose. The last example usually weighs the most. Another risk is leakage: “contract #4471 for $35,000” will surface in other replies. Use placeholders like Acme LLC, and search outputs for unique words from your examples.","Good examples aren’t invented. They’re *selected* from history: replies accepted without edits, emails that got an answer. Collect 30–50 candidates, group them by input type, and keep the best per group. With more than 6–8 types, keep a library and insert 2–3 matching examples. Measure the effect on 20–30 real inputs: no examples, set A, set B. Then remove examples one by one: if quality holds, that one was dead weight. // And remember: ~an outdated benchmark silently drags quality down~.","The slide shows the library lifecycle. Export replies accepted without edits. Group them by input type. Pick the best per cluster and anonymize it. Then run A/B on 30 inputs and drop examples that add nothing. Each step is simple, but together they hold quality. // And review *every quarter*.","Here’s a real story. A brand wrote posts from the brief “friendly but professional, with light humor”. The team called the result “like everyone else’s”. So they added the brand’s 3 best posts of the year, on different topics. Plus one “don’t do this” example with an explanation. The anti-example worked as well as the benchmarks. // Posts accepted without edits went from 20% to *70%*.","Common mistakes, quickly. Near-identical examples, which the model copies literally. Examples mixed with real data, with no markup. Examples that contain mistakes themselves — the model faithfully repeats them. // And 10+ examples where *2* would do. Each of these quietly hurts the result.","Ever noticed how the model copies the format of examples almost perfectly? The model predicts how text continues, and examples are its *strongest* signal. “Friendly but professional” allows thousands of readings. 3 finished replies narrow it to a concrete length, order and vocabulary. But accidental features get copied too: length, first word, names. // ~Whatever is identical across examples, the model treats as mandatory~. Whatever varies, it treats as free.","Let’s wrap up. Use examples when style is hard to describe, structure is strict, or edge cases fail. Pick them *diverse*. Mark them up consistently and keep them apart from the task. // And if you have a best sample of your work, just show it. It’s faster than any style description.","That’s it for today. Now it’s your turn: answer the questions, try the practice task and submit the lab. // Build your first *3 benchmarks*. See you next time!"]
});
