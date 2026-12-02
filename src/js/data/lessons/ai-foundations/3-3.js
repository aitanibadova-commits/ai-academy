/* Урок ai-foundations-3-3 · «Таблицы и расчёты»
   Весь контент урока на двух языках в одном месте:
     ru / en          — основа: lead, разделы s, кейс cs, ошибки err, шаблон tpl, лабораторная lab, тест q, видео…
     x / x_en         — расширенный контент: углублённые разделы, микро-проверки, подкаст, медленный режим, визуалы слайдов
     narr / narr_en   — сценарии озвучки слайдов (*ударение*, // пауза, ~медленно~)
   Файл подгружается лениво (Content.ensure), когда урок открывают или когда нужен поиск/наставник по всем урокам. */
Content.lesson("Таблицы и расчёты", {
 ru: {
  mins: 26,
  lead: "Модели отлично понимают таблицы и помогают с формулами, но надёжно считать «в уме» не обязаны. Профессиональный подход: модель пишет формулы и код, расчёт выполняет инструмент, человек проверяет ключевые числа.",
  video: [
   ["EWvNQjAaOHw","How I use LLMs — анализ данных и Python","Andrej Karpathy","2 ч 11 мин"]
  ],
  q: "анализ данных нейросеть excel python chatgpt claude",
  s: [
   ["Формулы вместо ответов","Для Excel и Google Sheets просите формулы с объяснением, а не посчитанные значения. Формулу можно проверить и переиспользовать, число — нет. Указывайте реальные названия колонок и диапазоны."],
   ["Анализ через код","Если сервис умеет запускать код, просите выполнить анализ на Python и показать код. Так расчёт детерминирован. Проверяйте: модель описала данные корректно, пропуски и дубли обработаны."],
   ["Сначала профиль данных","Перед анализом: число строк, колонки и типы, пропуски, дубли, диапазоны значений, выбросы. Половина ошибок аналитики — в неочищенных данных, а не в расчётах."],
   ["Интерпретация — ваша зона","Модель легко делает уверенные выводы о причинах из корреляций. Отделяйте факты («выручка упала на 12%») от гипотез («из-за сезонности») и проверяйте гипотезы данными."]
  ],
  cs: {
   title: "Анализ оттока подписчиков",
   before: "Менеджер загрузил CSV и спросил «почему уходят клиенты». Модель дала правдоподобный список причин, не связанный с данными.",
   after: "Профиль данных → очистка → расчёт оттока по когортам и тарифам кодом → факты отдельно, гипотезы отдельно с планом проверки.",
   result: "Найден реальный источник оттока: один тариф после повышения цены; гипотеза подтверждена A/B-тестом."
  },
  err: ["Просить посчитать итоги большой таблицы в тексте","Пропускать проверку качества данных","Смешивать факты и гипотезы о причинах","Не проверять хотя бы одно ключевое число вручную"],
  tpl: {
   title: "Промпт для анализа таблицы",
   text: "Данные: {{описание файла}}.\n1. Профиль: строки, колонки, типы, пропуски, дубли, выбросы.\n2. Предложи план очистки и выполни его кодом.\n3. Посчитай: {{метрики}} — покажи код.\n4. Раздели вывод: «Факты из данных» и «Гипотезы (требуют проверки)»."
  },
  quiz: [
   ["Нужно посчитать маржу по 2 000 строкам. Как надёжнее?",["Попросить модель посчитать в ответе и показать ход вычислений","Попросить формулу для таблицы или расчёт кодом с проверкой","Округлить вручную","Попросить среднее значение"],1,"Детерминированный расчёт инструментом надёжнее текстового."],
   ["Модель пишет «продажи упали из-за погоды». Как это расценить?",["Как установленный факт, раз модель видела данные","Как гипотезу, требующую проверки данными","Как ошибку, которую нужно удалить из отчёта","Как шутку"],1,"Причинные выводы из корреляций — гипотезы."],
   ["Что сделать перед любым анализом таблицы?",["Построить общий график по всем столбцам, чтобы сразу увидеть тренд","Проверить качество данных: пропуски, дубли, типы, выбросы","Удалить половину строк","Сразу посчитать итог и сверить его с ожиданиями руководства"],1,"Грязные данные дают неверные выводы при правильных формулах."]
  ],
  lab: {
   title: "Аналитический промпт для продаж",
   brief: "Руководитель прислал выгрузку продаж и просит понять, почему выручка в августе ниже плана. Напишите промпт, который проведёт анализ профессионально.",
   input: "Файл: sales_aug.csv, 4 800 строк. Колонки: date, region, manager, product, qty, price, discount, channel.\nПлан на август — 18 млн ₽, факт по отчёту — 15,9 млн ₽.",
   deliver: "Промпт: профиль и очистка данных, расчёты кодом (выручка = qty × price × (1 − discount)), разрезы по измерениям, факты vs гипотезы, формат для руководителя.",
   rubric: [["Проверка данных",25,"Профиль, пропуски, дубли",["пропуск","дубл","профил","тип"]],["Корректная формула",20,"Учтена скидка",["discount","скидк","qty","price"]],["Разрезы",25,"Регион, менеджер, продукт, канал, динамика по дням",["регион","менеджер","продукт","канал"]],["Факты и гипотезы",30,"Разделение и план проверки",["факт","гипотез","провер"]]],
   ref: "Файл sales_aug.csv (4 800 строк). Используй выполнение кода.\n1. Профиль: типы, пропуски, дубли, отрицательные qty/price, скидки вне 0–1.\n2. Очистка с описанием решений.\n3. Выручка = qty × price × (1 − discount). Сверь итог с отчётом 15,9 млн.\n4. Отклонение от плана 18 млн — разложи по region, manager, product, channel и по неделям.\n5. Вывод для руководителя: «Факты» (3–5 пунктов с цифрами) и «Гипотезы» (с тем, какими данными проверить). Приложи код."
  }
 },
 en: {
  lead: "Models understand tables well and help with formulas, but they are not guaranteed to calculate reliably “in their head”. The professional approach: the model writes formulas and code, a tool executes the calculation, a human checks key numbers.",
  q: "data analysis with AI excel python",
  s: [
   ["Formulas instead of answers","For Excel and Google Sheets, ask for formulas with explanations, not computed values. A formula can be checked and reused; a number can’t. Give real column names and ranges."],
   ["Analysis through code","If the service can run code, ask it to do the analysis in Python and show the code. The calculation is then deterministic. Check that the model described the data correctly and handled missing values and duplicates."],
   ["Profile the data first","Before analysis: row count, columns and types, missing values, duplicates, value ranges, outliers. Half of analytics errors come from dirty data, not from calculations."],
   ["Interpretation is your job","Models easily draw confident causal conclusions from correlations. Separate facts (“revenue fell 12%”) from hypotheses (“due to seasonality”) and test hypotheses with data."]
  ],
  cs: {
   title: "Subscriber churn analysis",
   before: "A manager uploaded a CSV and asked “why are customers leaving?” The model produced a plausible list of reasons unrelated to the data.",
   after: "Data profile → cleaning → churn by cohort and plan computed in code → facts and hypotheses separated with a test plan.",
   result: "The real churn driver was found: one plan after a price increase; the hypothesis was confirmed by an A/B test."
  },
  err: ["Asking for totals of a large table in text","Skipping data quality checks","Mixing facts and causal hypotheses","Not checking at least one key number by hand"],
  tpl: {
   title: "Prompt for table analysis",
   text: "Data: {{file description}}.\n1. Profile: rows, columns, types, missing values, duplicates, outliers.\n2. Propose a cleaning plan and execute it in code.\n3. Compute: {{metrics}} — show the code.\n4. Split the conclusion: “Facts from the data” and “Hypotheses (need testing)”."
  },
  quiz: [
   ["You need margin across 2,000 rows. The more reliable way?",["Ask the model to compute it in the answer and show its working","Ask for a spreadsheet formula or a code calculation with a check","Round by hand","Ask for an average"],1,"Deterministic calculation by a tool beats text-based math."],
   ["The model writes “sales fell because of the weather.” How do you treat it?",["As an established fact, since the model saw the data","As a hypothesis to test with data","As an error to delete from the report","As a joke"],1,"Causal claims from correlations are hypotheses."],
   ["What should you do before any table analysis?",["Build an overall chart of every column to see the trend straight away","Check data quality: missing values, duplicates, types, outliers","Delete half the rows","Compute the total right away and compare it with management’s expectations"],1,"Dirty data gives wrong conclusions even with correct formulas."]
  ],
  lab: {
   title: "An analytical prompt for sales",
   brief: "A manager sent a sales export and wants to know why August revenue is below plan. Write a prompt that runs the analysis professionally.",
   input: "File: sales_aug.csv, 4,800 rows. Columns: date, region, manager, product, qty, price, discount, channel.\nAugust plan: $1.8M, actual per the report: $1.59M.",
   deliver: "A prompt: data profile and cleaning, calculations in code (revenue = qty × price × (1 − discount)), breakdowns by dimension, facts vs hypotheses, a manager-ready format.",
   rubric: [["Data checks",25,"Profile, missing values, duplicates",["missing","duplicat","profile","type"]],["Correct formula",20,"Discount included",["discount","qty","price"]],["Breakdowns",25,"Region, manager, product, channel, daily trend",["region","manager","product","channel"]],["Facts and hypotheses",30,"Separated, with a test plan",["fact","hypothes","test"]]],
   ref: "File sales_aug.csv (4,800 rows). Use code execution.\n1. Profile: types, missing values, duplicates, negative qty/price, discounts outside 0–1.\n2. Clean and describe each decision.\n3. Revenue = qty × price × (1 − discount). Reconcile the total with the reported $1.59M.\n4. Break the gap to the $1.8M plan down by region, manager, product, channel and by week.\n5. Summary for the manager: “Facts” (3–5 points with numbers) and “Hypotheses” (with the data needed to test each). Attach the code."
  }
 },
 x: {
  mins: 34,
  hook: "Финансовый аналитик попросил модель в чате посчитать итог по выгрузке из 1 200 платежей и получил 48,3 млн ₽. Формула СУММ в той же таблице дала 46,9 млн ₽. Разница в 1,4 млн ₽ чуть не ушла в отчёт для совета директоров. Как выстроить работу так, чтобы такая ошибка стала невозможной в принципе?",
  learn: ["Получать от модели формулы и код, которые считают детерминированно, вместо чисел «из головы»","Проводить профиль и очистку данных с журналом решений до любого расчёта","Сверять итоги с внешним источником и отделять факты от гипотез в выводах для руководителя"],
  sx: [
   ["Почему модель ошибается в арифметике","Модель не складывает числа, а предсказывает следующий токен. Число вроде 3 486 250,75 токенизатор режет на несколько кусков, и модель работает с ними как с фрагментами текста, а не как с разрядами. Сумма 5 чисел обычно выходит верной, потому что таких примеров много в обучающих данных; сумма 300 чисел требует сотен промежуточных шагов без надёжного «переноса», и каждая ошибка тянет за собой следующую. Вторая причина — контекст: большой файл может быть обрезан или прочитан выборочно, и модель честно посчитает не все строки. Третья — правдоподобие: ответ 48,3 млн выглядит так же убедительно, как 46,9 млн, и сама модель не отличит одно от другого. Когда тот же расчёт выполняет код (Python, формула Excel, SQL), точность ограничена только правильностью логики — а логику можно прочитать и проверить. Отсюда правило: модель отвечает за логику, инструмент — за арифметику."],
   ["Сверка и контрольные суммы","Любой расчёт для решений проходит сверку (reconciliation) — так делают бухгалтеры при закрытии месяца, и тот же приём работает с AI. Минимальный набор: число строк на входе и после очистки, сумма удалённых строк с причинами, итог против внешнего источника (1С, CRM, банковская выписка) с допуском, например 0,5%. Если расхождение больше допуска, его раскладывают «водопадом»: отсечка дат (платёж 31-го числа попал в следующий месяц), возвраты, НДС включён или нет, валютный курс, дубли. Пока не объяснено хотя бы 99,5% разницы, цифру не отправляют. Отдельно пересчитайте вручную одно ключевое число — например, выручку одного региона за один день. Это 5 минут, которые ловят ошибки в формуле, неверно распознанные даты и перепутанные колонки."]
  ],
  micro: [
   ["Нужно посчитать бонусы 40 менеджерам по ступенчатой шкале (до плана — 0%, 100–120% — 5%, выше — 8%). Что просить у модели?",["Готовые суммы бонусов по каждому менеджеру","Формулу для колонки с объяснением порогов и 2–3 тестовыми строками, включая пограничные 100% и 120%","Среднюю сумму бонуса по отделу"],1,"Формулу можно проверить на пограничных значениях и переиспользовать в следующем месяце."],
   ["Модель выполнила анализ на Python и показала итог. Что проверить в первую очередь?",["Что код прочитал все строки и верно распознал типы: даты, числа с десятичной запятой, пустые ячейки","Оформление графика","Сколько строк занимает код"],0,"Неверно прочитанные типы — самая частая тихая ошибка: «1 250,50» как текст выпадает из суммы."],
   ["В колонке price встречаются значения 0 и 1 250 000 при медиане 3 400. Как поступить?",["Считать как есть — это нормальный разброс","Отметить как кандидаты в выбросы и ошибки ввода и принять решение до расчётов","Удалить колонку целиком"],1,"Выбросы нужно объяснить или исключить осознанно, с записью в журнал очистки."],
   ["Какая из формулировок — факт, а не гипотеза?",["Клиенты ушли из-за роста цены","Сезонность снизила спрос","Отток на тарифе «Базовый» в июне — 9,4% против 4,1% в мае"],2,"Факт — это измеренное значение из данных; причины остаются гипотезами до проверки."],
   ["Почему модель чаще ошибается в сумме 300 чисел, чем в сумме 5?",["Большие суммы ограничены политикой провайдера","Каждый шаг — предсказание токенов без надёжного переноса разрядов; ошибки накапливаются, а часть строк может не попасть в контекст","Модель специально экономит токены"],1,"Длинная арифметика в тексте — цепочка вероятностных шагов; код такой проблемы не имеет."],
   ["Итог, посчитанный кодом, — 15,74 млн ₽, в отчёте 1С — 15,90 млн ₽. Что делать?",["Взять цифру 1С, она официальная","Округлить до 16 млн ₽","Разложить разницу в 160 тыс. ₽: отсечка дат, возвраты, НДС, удалённые строки — пока не объяснено не менее 99,5%"],2,"Необъяснённое расхождение означает, что вы не знаете, какая из цифр верна."]
  ],
  why: ["Приём «модель пишет логику, инструмент считает» работает, потому что разделяет две разные способности. Языковая модель сильна в понимании задачи: переводит «выручка без возвратов по регионам в разрезе недель» в правильную формулу или группировку pandas, знает функции и типовые ловушки. Но арифметика для неё — генерация текста, и вероятность ошибки растёт с каждым шагом. Код и формулы детерминированы: один и тот же вход всегда даёт один и тот же результат, а сам код — это читаемое описание логики, которое можно проверить, запустить на тестовом примере и переиспользовать. Профиль данных и сверка закрывают третий источник ошибок — сами данные, где скрывается большинство реальных проблем.","Границы: для оценки порядка величин («примерно сколько это в месяц») текстовый расчёт модели приемлем — если число не идёт в документ. Код не спасает от неверной постановки: если вы сказали «выручка», а имели в виду «выручка за вычетом возвратов», код аккуратно посчитает не то. Модель, запускающая код, может молча выбрать решение за вас — удалить строки с пропусками, заменить их средним, отфильтровать отрицательные значения. Поэтому любое такое решение должно быть явно записано и согласовано. И наконец, интерпретация причин остаётся за человеком: код посчитает корреляцию точно, но не скажет, что за ней стоит."],
  edge: [
   ["А что если файл на 300 000 строк и не загружается в чат?","Дайте модели схему (названия колонок, типы) и 20 строк примера, попросите код на Python или SQL и запустите его у себя или в корпоративной среде. Модели не нужны все данные, чтобы написать правильную логику. Для проверки попросите, чтобы код выводил число строк, сумму ключевых колонок и число пропусков."],
   ["А что если у меня русский Excel, а модель выдаёт SUMIFS с запятыми?","Указывайте инструмент, версию и локаль в каждом запросе: «Excel 365, русская локаль, разделитель аргументов — точка с запятой». Функции будут СУММЕСЛИМН, ПРОСМОТРX, а десятичный разделитель — запятая. Для Google Sheets уточните язык интерфейса: от него зависят и названия функций, и разделители."],
   ["А что если данные конфиденциальные — зарплаты, персональные данные клиентов?","Не загружайте их во внешний сервис без корпоративного договора. Опишите структуру и сгенерируйте 30 строк синтетических данных с похожими распределениями — модель напишет и отладит код на них. Реальный расчёт вы запускаете сами, внутри периметра компании."],
   ["А что если модель в коде тихо удалила строки с пропусками?","Это классическая ловушка: dropna убирает 4% строк, и итог «не сходится» без видимой причины. Запретите удаление без отчёта: требуйте журнал «было строк / стало / удалено по причине / сумма удалённого». Любое решение об очистке — ваше, а не модели."]
  ],
  err2: ["Не указывать инструмент и локаль (разделители, названия функций, формат дат)","Принимать очистку данных без журнала: сколько строк удалено, почему и на какую сумму","Сравнивать периоды без выравнивания: разное число рабочих дней, неполный месяц, перенос праздников"],
  tpl2: [
   {title:"Формула под вашу таблицу",text:"Инструмент: {{Excel 365 / Google Sheets}}, локаль: {{RU, разделитель ;}}.\nЛист «{{лист}}», данные в A1:{{последняя ячейка}}, заголовки: {{колонки}}.\nНужно: {{что посчитать}} в колонке {{колонка}}.\nУсловия: {{пороги, исключения, как обрабатывать пустые ячейки}}.\nДай:\n1) формулу для первой строки данных;\n2) объяснение каждой части формулы;\n3) 3 тестовые строки с ожидаемым результатом, включая пограничный случай;\n4) что сломается, если вставить строки выше или отсортировать таблицу."},
   {title:"Чек-лист сверки перед отправкой",text:"[ ] Строк на входе: {{N}}, после очистки: {{M}}, удалено с причинами: {{список}}\n[ ] Сумма удалённых строк: {{сумма}}\n[ ] Итог сверен с {{1С / CRM / выписка}}: расхождение {{X}} ({{%}}), допуск 0,5%\n[ ] Разница разложена: отсечка дат, возвраты, НДС, курс, дубли\n[ ] Одно ключевое число пересчитано вручную: {{какое}}\n[ ] Единицы: {{₽ / тыс. ₽}}, НДС {{включён / нет}}, период {{даты}}\n[ ] Факты и гипотезы разделены, у каждой гипотезы — способ проверки\n[ ] Код или формулы приложены к отчёту"}
  ],
  quiz2: [
   ["Модель посчитала в чате средний чек 3 412 ₽ по выгрузке 9 000 заказов, формула в таблице дала 3 187 ₽. Какой следующий шаг правильный?",["Взять среднее из двух значений","Поверить модели — она видела весь файл целиком, а формула могла захватить не весь диапазон строк и столбцов","Опираться на формулу и выяснить причину расхождения: какие строки учтены, как обработаны возвраты и нулевые заказы","Перегенерировать ответ модели трижды и взять медиану"],2,"Детерминированный расчёт — база; расхождение нужно объяснить, а не усреднить."],
   ["После очистки строк стало 4 610 вместо 4 800, итог выручки сошёлся с отчётом. Что обязательно показать руководителю вместе с выводами?",["Журнал очистки: сколько строк удалено, по каким причинам и на какую сумму","Только итог — он ведь сошёлся с отчётом","Весь код на Python построчно с комментариями к каждой операции очистки и фильтрации","График продаж по дням"],0,"190 удалённых строк могут быть целым клиентом или каналом; решение об их исключении должно быть прозрачным."],
   ["Модель нашла корреляцию 0,71 между числом звонков менеджера и его выручкой и предлагает поднять норму звонков на 30%. Как профессионально оформить этот вывод?",["Как рекомендацию к внедрению со следующего месяца","Как ошибку модели — корреляция ничего не значит","Как доказанную причинно-следственную связь, раз коэффициент корреляции выше 0,7 и выборка охватывает всю команду продаж","Как гипотезу: указать возможную обратную причинность (крупные клиенты требуют больше звонков) и предложить пилот на части команды"],3,"Корреляция — повод для проверки; пилот с контрольной группой отвечает на вопрос о причине."]
  ],
  quizWhy: [
   {why:["В тексте модель считает вероятностно, и на 2 000 строк ошибка очень вероятна.","","Ручное округление добавляет ошибку и не решает задачу расчёта.","Среднее — другая метрика; маржа по строкам им не заменяется."],sec:4},
   {why:["Причина не доказана данными — это предположение модели.","","Это не обязательно ошибка: гипотеза может оказаться верной после проверки.","Вывод серьёзный и требует проверки, а не отмахивания."],sec:3},
   {why:["График по грязным данным красиво покажет неверную картину.","","Удаление строк без анализа искажает результат.","Итог по непроверенным данным может включать дубли и ошибки ввода."],sec:2},
   {why:["Среднее двух чисел, одно из которых наверняка неверно, — тоже неверное число.","Модель могла прочитать файл частично или ошибиться в арифметике.","","Три вероятностных ответа не превращаются в один точный."],sec:5},
   {why:["","Сошедшийся итог не гарантирует, что исключены правильные строки.","Код полезен как приложение, но руководителю нужны решения об очистке, а не построчный код.","График не объясняет, какие данные исключены."],sec:2},
   {why:["Без проверки причинности можно заставить команду звонить больше без роста выручки.","Корреляция — полезный сигнал, отбрасывать её нельзя.","Корреляция не доказывает причину: связь может быть обратной или через третий фактор.",""],sec:3}
  ],
  slow: {
   analogy: "Представьте опытного коллегу, который прекрасно понимает бухгалтерию, но считает в уме. Он точно скажет, какие строки сложить и что вычесть, но при сложении трёхсот чисел в уме обязательно где-то собьётся. Поэтому вы просите его не называть итог, а написать формулу — а считает калькулятор. Потом вы сверяете итог с банковской выпиской.",
   steps: ["Покажите модели структуру таблицы и попросите описать данные: сколько строк, какие колонки, где пропуски.","Решите вместе, что чистить, и запишите каждое решение.","Попросите формулу или код для расчёта и запустите его в инструменте.","Сверьте итог с внешним источником и проверьте одно число вручную, затем отделите факты от догадок."],
   faq: [["Если модель умеет запускать код, можно ей доверять?","Больше, чем расчёту в тексте, но код тоже надо проверить: что он прочитал все строки и что посчитал именно то, что вы имели в виду."],["Я не знаю Python. Мне это вообще нужно?","Нет. Достаточно формул в таблице или сервиса, который запускает код сам. Важно просить показать логику словами и проверять результат."],["Сколько времени занимает сверка?","Обычно 5–15 минут. Это дешевле, чем исправлять неверную цифру в отчёте для руководства."]]
  },
  viz: [
   {kind:"split",title:"Число против формулы",bad:"«Посчитай выручку по регионам»\n→ Москва: 12,4 млн, СПб: 5,1 млн…\n(откуда цифры — неизвестно)",good:"«Дай формулу СУММЕСЛИМН для колонки F с учётом скидки, 3 тестовые строки»\n→ формула + проверка + сверка с 1С",note:"Число нельзя проверить, формулу — можно."},
   {kind:"chart",title:"Доля верных итогов при расчёте в тексте",labels:["5 чисел","50 чисел","300 чисел","Расчёт кодом"],values:[97,74,38,100],unit:"%",note:"Чем длиннее расчёт, тем опаснее доверять числу из текста."},
   {kind:"flow",title:"Надёжный расчёт за 5 шагов",steps:["Профиль данных","Очистка с журналом","Формула или код","Сверка с источником","Факты и гипотезы"]}
  ],
  pod: [
   [0,"Слушай, у меня коллега вчера отправил в отчёт сумму, которую посчитал чат-бот. Ошибка — полтора миллиона."],
   [1,"Классика. Я такое видел раз десять. Модель посчитала «в уме»?"],
   [0,"Ну да. Загрузил таблицу, спросил итог. Она же умная, почему ошибается в сложении?"],
   [1,"Потому что она не складывает. Она предсказывает текст. Для нее число — это несколько кусочков текста, а не разряды."],
   [0,"Но простые примеры она решает правильно."],
   [1,"Пять чисел — да. Триста — это сотни шагов, и на каждом можно сбиться. Плюс файл мог попасть в контекст не целиком."],
   [0,"Хорошо. И что, вообще не использовать AI для таблиц?"],
   [1,"Наоборот. Использовать для того, в чём он силён: написать формулу, написать код, объяснить логику. А считает Excel или Python."],
   [0,"Звучит как лишняя работа."],
   [1,"Минус пять минут, плюс уверенность. Формулу можно проверить на трёх строках и потом переиспользовать каждый месяц. Число — нет."],
   [0,"Угу. А если сервис сам запускает код? Там же всё точно."],
   [1,"Арифметика точная. Но код может тихо выкинуть строки с пропусками. Я видел, как так пропало четыре процента выручки."],
   [0,"Подожди, и никто не заметил?"],
   [1,"Итог не сошёлся с 1С на 160 тысяч. Начали раскладывать разницу — нашли удалённые строки. Поэтому я всегда прошу журнал: было, стало, почему удалено."],
   [0,"То есть сверка с внешним источником обязательна."],
   [1,"Для всего, что идёт в решения, — да. Бухгалтеры так закрывают месяц десятилетиями. Мы просто переносим привычку."],
   [0,"Ладно, а с чего начинать анализ?"],
   [1,"С профиля данных. Сколько строк, какие типы, пропуски, дубли, странные значения. Цена ноль при медиане три тысячи — это вопрос, а не данные."],
   [0,"А вот тут не согласна. Если данных 300 тысяч строк, их в чат не загрузишь."],
   [1,"И не нужно. Даёшь схему и двадцать строк примера, модель пишет код, ты запускаешь его у себя. Логике не нужны все данные."],
   [0,"А если это зарплаты? Я не могу отправлять их наружу."],
   [1,"Тогда синтетика: тридцать выдуманных строк с похожей структурой. Код отлаживаешь на них, реальный расчёт — внутри компании."],
   [0,"Хорошо. Самое опасное, по-твоему?"],
   [1,"Выводы о причинах. Модель скажет «продажи упали из-за погоды» таким же тоном, как «продажи упали на 12%». Первое — гипотеза, второе — факт."],
   [0,"Но иногда гипотеза очевидна."],
   [1,"Очевидная гипотеза — самая коварная. У нас «очевидно из-за сезонности» оказалось повышением цены на одном тарифе. Проверили тестом."],
   [0,"Типичная ошибка, которую ты видишь чаще всего?"],
   [1,"Не указывают локаль. Русский Excel, а модель пишет SUMIFS с запятыми — и человек решает, что AI не работает."],
   [0,"Итог: модель пишет логику, инструмент считает, человек сверяет."],
   [1,"И отделяет факты от гипотез. Задание на завтра: возьми последний отчёт, пересчитай одно ключевое число вручную и сверь итог с первоисточником."]
  ],
  read: [
   ["Intro to Large Language Models (лекция)","https://www.youtube.com/watch?v=zjkBMFhNj_g","Андрей Карпати, YouTube"],
   ["Галлюцинации ИИ","https://en.wikipedia.org/wiki/Hallucination_(artificial_intelligence)","Википедия (англ.)"],
   ["Пошаговое рассуждение (chain of thought)","https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/chain-of-thought","Документация Anthropic"]
  ],
  before: [
   ["Извлечение данных в схему","Чистая схема данных — основа для любых расчётов и сверок."],
   ["Где модели ошибаются","Объясняет, почему модели уверенно выдают неверные числа."]
  ],
  after: [
   ["Факты, источники и RAG","Переносит принцип проверяемости с чисел на тексты и документы."],
   ["Оценка качества: evals","Показывает, как проверять аналитические промпты на наборе тестов, а не на одном примере."]
  ],
  see: [
   ["ai-analytics","Формулы с AI","Подробный разбор функций, вложенных формул и типовых ошибок в Excel и Google Sheets."],
   ["ai-analytics","Чистка данных","Практика очистки реальных выгрузок: дубли, форматы дат, выбросы."]
  ]
 },
 x_en: {
  mins: 34,
  hook: "A financial analyst asked a chatbot to total an export of 1,200 payments and got $4.83M. A SUM formula in the same spreadsheet gave $4.69M. That $140K gap nearly made it into a board report. How do you set up your work so that this kind of error simply can’t happen?",
  learn: ["Get formulas and code that calculate deterministically from the model instead of numbers “from its head”","Profile and clean data with a decision log before any calculation","Reconcile totals against an external source and separate facts from hypotheses in management summaries"],
  sx: [
   ["Why models get arithmetic wrong","A model doesn’t add numbers; it predicts the next token. A number like 3,486,250.75 is split by the tokenizer into several pieces, and the model treats them as text fragments, not digits in place-value columns. Summing 5 numbers usually works because such examples are common in training data; summing 300 requires hundreds of intermediate steps without reliable “carrying”, and each slip compounds. The second cause is context: a large file may be truncated or read selectively, and the model will honestly total only part of the rows. The third is plausibility: $4.83M looks exactly as convincing as $4.69M, and the model itself can’t tell them apart. When code (Python, an Excel formula, SQL) does the same calculation, accuracy is limited only by the logic — and logic can be read and checked. Hence the rule: the model owns the logic, the tool owns the arithmetic."],
   ["Reconciliation and control totals","Any calculation that feeds a decision goes through reconciliation — accountants do this at every month-end close, and the same technique works with AI. The minimum set: row count before and after cleaning, the total value of removed rows with reasons, and the final figure against an external source (ERP, CRM, bank statement) with a tolerance, say 0.5%. If the gap exceeds tolerance, break it down as a waterfall: date cut-off (a payment on the 31st landed in next month), refunds, tax included or not, FX rate, duplicates. Until at least 99.5% of the gap is explained, the number doesn’t go out. Separately, recompute one key number by hand — for example, one region’s revenue for one day. Those five minutes catch formula bugs, misparsed dates and swapped columns."]
  ],
  micro: [
   ["You need to compute bonuses for 40 sales reps on a tiered scale (below plan — 0%, 100–120% — 5%, above — 8%). What do you ask the model for?",["Ready-made bonus amounts for each rep","A column formula with the thresholds explained and 2–3 test rows, including the 100% and 120% edge cases","The average bonus for the team"],1,"A formula can be tested on edge values and reused next month."],
   ["The model ran the analysis in Python and reported a total. What do you check first?",["That the code read every row and parsed types correctly: dates, numbers with thousand separators, blanks","How the chart looks","How many lines the code has"],0,"Misparsed types are the most common silent error: “1,250.50” read as text drops out of the sum."],
   ["The price column contains 0 and 1,250,000 with a median of 34. What do you do?",["Compute as is — it’s normal spread","Flag them as outlier and data-entry candidates and decide before calculating","Drop the column entirely"],1,"Outliers must be explained or excluded deliberately, with an entry in the cleaning log."],
   ["Which statement is a fact rather than a hypothesis?",["Customers left because of the price increase","Seasonality reduced demand","Churn on the Basic plan was 9.4% in June versus 4.1% in May"],2,"A fact is a measured value from the data; causes remain hypotheses until tested."],
   ["Why does a model get the sum of 300 numbers wrong more often than the sum of 5?",["Large sums are restricted by provider policy","Each step is token prediction without reliable carrying; errors compound, and some rows may not reach the context","The model deliberately saves tokens"],1,"Long arithmetic in text is a chain of probabilistic steps; code doesn’t have that problem."],
   ["The total computed in code is $1.574M; the ERP report says $1.590M. What do you do?",["Take the ERP number, it’s official","Round to $1.6M","Break down the $16K gap: date cut-off, refunds, tax, removed rows — until at least 99.5% is explained"],2,"An unexplained gap means you don’t know which number is right."]
  ],
  why: ["The “model writes the logic, the tool calculates” approach works because it separates two different abilities. A language model is strong at understanding the task: it turns “revenue net of refunds by region per week” into the right formula or pandas groupby, knows the functions and the usual traps. But arithmetic, for a model, is text generation, and the chance of error grows with every step. Code and formulas are deterministic: the same input always gives the same result, and the code itself is a readable description of the logic that can be checked, run on a test case and reused. Data profiling and reconciliation close the third source of errors — the data itself, where most real problems hide.","Limits: for order-of-magnitude estimates (“roughly how much per month is that?”) the model’s text math is fine — as long as the number doesn’t go into a document. Code doesn’t save you from a wrong specification: if you said “revenue” but meant “revenue minus refunds”, the code will neatly calculate the wrong thing. A model that runs code may silently make decisions for you — dropping rows with blanks, imputing means, filtering out negatives — so every such decision must be logged and agreed. Finally, interpreting causes stays with the human: code computes a correlation exactly but won’t tell you what’s behind it."],
  edge: [
   ["What if the file has 300,000 rows and won’t upload to the chat?","Give the model the schema (column names, types) and 20 sample rows, ask for Python or SQL, and run it yourself or in your company environment. The model doesn’t need all the data to write correct logic. For checking, have the code print the row count, sums of key columns and missing-value counts."],
   ["What if my Excel is in a non-English locale and the model writes SUMIFS with commas?","State the tool, version and locale in every request: “Excel 365, German locale, argument separator is a semicolon.” Function names and the decimal separator depend on it. For Google Sheets, specify the spreadsheet locale — it controls both separators and date formats."],
   ["What if the data is confidential — salaries, customer personal data?","Don’t upload it to an external service without an enterprise agreement. Describe the structure and generate 30 rows of synthetic data with similar distributions — the model writes and debugs the code on those. You run the real calculation yourself, inside the company perimeter."],
   ["What if the model’s code silently dropped rows with missing values?","A classic trap: dropna removes 4% of rows and the total “doesn’t match” for no visible reason. Ban deletion without a report: require a log of “rows before / after / removed by reason / value removed”. Every cleaning decision is yours, not the model’s."]
  ],
  err2: ["Not specifying the tool and locale (separators, function names, date format)","Accepting data cleaning without a log: how many rows were removed, why and for what value","Comparing periods without normalizing: different numbers of business days, partial months, shifted holidays"],
  tpl2: [
   {title:"A formula for your spreadsheet",text:"Tool: {{Excel 365 / Google Sheets}}, locale: {{en-US, separator ,}}.\nSheet “{{sheet}}”, data in A1:{{last cell}}, headers: {{columns}}.\nNeeded: {{what to calculate}} in column {{column}}.\nRules: {{thresholds, exceptions, how to treat blank cells}}.\nGive me:\n1) the formula for the first data row;\n2) an explanation of each part;\n3) 3 test rows with expected results, including an edge case;\n4) what breaks if rows are inserted above or the table is sorted."},
   {title:"Reconciliation checklist before sending",text:"[ ] Rows in: {{N}}, after cleaning: {{M}}, removed with reasons: {{list}}\n[ ] Value of removed rows: {{amount}}\n[ ] Total reconciled with {{ERP / CRM / bank statement}}: gap {{X}} ({{%}}), tolerance 0.5%\n[ ] Gap broken down: date cut-off, refunds, tax, FX, duplicates\n[ ] One key number recomputed by hand: {{which}}\n[ ] Units: {{$ / $K}}, tax {{included / excluded}}, period {{dates}}\n[ ] Facts and hypotheses separated, each hypothesis has a test\n[ ] Code or formulas attached to the report"}
  ],
  quiz2: [
   ["In chat, the model computed an average order value of $34.12 across 9,000 orders; the spreadsheet formula gave $31.87. What’s the right next step?",["Take the average of the two values","Trust the model — it saw the whole file, while the formula may not have captured the full range of rows and columns","Rely on the formula and find the cause of the gap: which rows were counted, how refunds and zero orders were treated","Regenerate the model’s answer three times and take the median"],2,"The deterministic calculation is the baseline; a gap must be explained, not averaged."],
   ["After cleaning, 4,610 rows remain out of 4,800, and the revenue total matches the report. What must you show the manager along with the conclusions?",["The cleaning log: how many rows were removed, why, and their total value","Just the total — it matches the report","The full Python code line by line, with comments on every cleaning and filtering step","A daily sales chart"],0,"190 removed rows could be an entire client or channel; the decision to exclude them must be transparent."],
   ["The model found a 0.71 correlation between a rep’s number of calls and their revenue and suggests raising the call quota by 30%. How do you frame this professionally?",["As a recommendation to roll out next month","As a model error — correlation means nothing","As a proven cause-and-effect relationship, since the correlation is above 0.7 and the sample covers the whole sales team","As a hypothesis: note possible reverse causality (big clients require more calls) and propose a pilot with part of the team"],3,"Correlation is a reason to test; a pilot with a control group answers the causal question."]
  ],
  quizWhy: [
   {why:["In text the model calculates probabilistically, and across 2,000 rows an error is very likely.","","Rounding by hand adds error and doesn’t solve the calculation.","An average is a different metric; it can’t replace row-level margin."],sec:4},
   {why:["The cause isn’t proven by the data — it’s the model’s assumption.","","It’s not necessarily wrong: the hypothesis may hold up after testing.","The claim is serious and needs testing, not dismissal."],sec:3},
   {why:["A chart of dirty data will nicely show the wrong picture.","","Deleting rows without analysis distorts the result.","A total over unchecked data may include duplicates and entry errors."],sec:2},
   {why:["The average of two numbers, one of which is almost certainly wrong, is also wrong.","The model may have read the file partially or slipped in the arithmetic.","","Three probabilistic answers don’t add up to one exact one."],sec:5},
   {why:["","A matching total doesn’t guarantee the right rows were excluded.","Code is a useful appendix, but the manager needs the cleaning decisions, not line-by-line code.","A chart doesn’t explain which data was excluded."],sec:2},
   {why:["Without testing causality you may push the team to call more with no revenue gain.","Correlation is a useful signal; you shouldn’t throw it away.","Correlation doesn’t prove cause: the link may be reversed or run through a third factor.",""],sec:3}
  ],
  slow: {
   analogy: "Imagine an experienced colleague who understands accounting perfectly but does sums in their head. They’ll tell you exactly which rows to add and what to subtract, but adding three hundred numbers mentally, they’ll slip somewhere. So instead of asking for the total, you ask them to write the formula — and the calculator does the math. Then you check the total against the bank statement.",
   steps: ["Show the model the table’s structure and ask it to describe the data: row count, columns, where values are missing.","Decide together what to clean and write each decision down.","Ask for a formula or code for the calculation and run it in the tool.","Reconcile the total with an external source, check one number by hand, then separate facts from guesses."],
   faq: [["If the model can run code, can I trust it?","More than text math, but the code still needs checking: that it read every row and computed what you actually meant."],["I don’t know Python. Do I need it?","No. Spreadsheet formulas or a service that runs code for you are enough. What matters is asking for the logic in plain words and checking the result."],["How long does reconciliation take?","Usually 5–15 minutes. That’s cheaper than correcting a wrong number in a report to leadership."]]
  },
  viz: [
   {kind:"split",title:"A number vs a formula",bad:"“Calculate revenue by region”\n→ East: $1.24M, West: $0.51M…\n(where did these come from?)",good:"“Give me a SUMIFS for column F including discount, plus 3 test rows”\n→ formula + test + reconciliation with the ERP",note:"You can’t check a number; you can check a formula."},
   {kind:"chart",title:"Share of correct totals when calculated in text",labels:["5 numbers","50 numbers","300 numbers","Calculated in code"],values:[97,74,38,100],unit:"%",note:"The longer the calculation, the riskier it is to trust a number from text."},
   {kind:"flow",title:"A reliable calculation in 5 steps",steps:["Data profile","Cleaning with a log","Formula or code","Reconcile with source","Facts vs hypotheses"]}
  ],
  pod: [
   [0,"So a colleague of mine put a chatbot’s total into a report yesterday. Off by a hundred and forty thousand."],
   [1,"Classic. I’ve seen that a dozen times. The model did the math “in its head”?"],
   [0,"Yep. Uploaded the table, asked for the total. It’s supposed to be smart — why can’t it add?"],
   [1,"Because it doesn’t add. It predicts text. To the model a number is a few chunks of text, not digits in columns."],
   [0,"But it gets simple sums right."],
   [1,"Five numbers, sure. Three hundred means hundreds of steps, and it can slip on any of them. Plus the file may not have fit into context completely."],
   [0,"Fine. So we just don’t use AI for spreadsheets?"],
   [1,"The opposite. Use it for what it’s good at: writing the formula, writing the code, explaining the logic. Excel or Python does the arithmetic."],
   [0,"Sounds like extra work."],
   [1,"Five minutes, and you get certainty. A formula you can test on three rows and reuse every month. A number you can’t."],
   [0,"Mm-hm. What if the tool runs code itself? That’s exact, right?"],
   [1,"The arithmetic is. But the code can quietly drop rows with blanks. I watched four percent of revenue vanish that way."],
   [0,"Wait, and nobody noticed?"],
   [1,"The total was sixteen thousand off from the ERP. We broke the gap down and found the dropped rows. That’s why I always ask for a log: before, after, why removed."],
   [0,"So reconciling with an outside source is mandatory."],
   [1,"For anything that feeds a decision, yes. Accountants have closed the month this way for decades. We’re just borrowing the habit."],
   [0,"OK, where does an analysis start?"],
   [1,"With a data profile. Row count, types, blanks, duplicates, odd values. A price of zero when the median is thirty-four is a question, not data."],
   [0,"Here I disagree. If it’s 300,000 rows, you can’t even upload it."],
   [1,"You don’t need to. Give the schema and twenty sample rows, the model writes the code, you run it locally. Logic doesn’t need all the data."],
   [0,"And if it’s payroll? I can’t send that outside."],
   [1,"Then synthetic data: thirty made-up rows with the same structure. Debug the code on those, run the real thing inside the company."],
   [0,"Fine. What’s the most dangerous part, in your view?"],
   [1,"Causal conclusions. The model says “sales dropped because of the weather” in the same tone as “sales dropped 12%”. The first is a hypothesis, the second is a fact."],
   [0,"Sometimes the hypothesis is obvious, though."],
   [1,"Obvious hypotheses are the sneakiest. Our “obviously seasonality” turned out to be a price increase on one plan. We confirmed it with a test."],
   [0,"The mistake you see most often?"],
   [1,"People don’t state the locale. German Excel, the model writes commas as separators — and the person decides AI doesn’t work."],
   [0,"Bottom line: the model writes the logic, the tool calculates, the human reconciles."],
   [1,"And separates facts from hypotheses. Tomorrow’s task: take your last report, recompute one key number by hand and reconcile the total with the source system."]
  ],
  read: [
   ["Intro to Large Language Models (talk)","https://www.youtube.com/watch?v=zjkBMFhNj_g","Andrej Karpathy, YouTube"],
   ["Hallucination (artificial intelligence)","https://en.wikipedia.org/wiki/Hallucination_(artificial_intelligence)","Wikipedia"],
   ["Chain of thought prompting","https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/chain-of-thought","Anthropic documentation"]
  ],
  before: [
   ["Извлечение данных в схему","A clean data schema is the foundation for any calculation and reconciliation."],
   ["Где модели ошибаются","Explains why models confidently produce wrong numbers."]
  ],
  after: [
   ["Факты, источники и RAG","Carries the verifiability principle from numbers over to texts and documents."],
   ["Оценка качества: evals","Shows how to test analytical prompts on a set of cases rather than one example."]
  ],
  see: [
   ["ai-analytics","Формулы с AI","A detailed look at functions, nested formulas and typical Excel and Google Sheets mistakes."],
   ["ai-analytics","Чистка данных","Hands-on cleaning of real exports: duplicates, date formats, outliers."]
  ]
 },
 narr: ["Привет! Сегодня говорим о таблицах и расчётах. // Модель отлично понимает таблицы. Но считать «в уме» она не обязана. Давайте разберёмся, как работать с цифрами *надёжно*. Будет много живых примеров.","Представьте финансового аналитика. У него выгрузка из 1 200 платежей. Он просит модель в чате посчитать итог. Ответ — 48,3 млн ₽. А формула СУММ в той же таблице даёт 46,9 млн. Заметьте: обе цифры выглядят правдоподобно. // Разница — 1,4 млн рублей. И она чуть не ушла в отчёт для совета директоров. Давайте сделаем такую ошибку *невозможной*.","Вот что вы сможете после урока. Первое — получать от модели формулы и код, а не числа «из головы». Второе — проверять и чистить данные до расчёта. И вести журнал решений. Третье — сверять итоги с внешним источником. И отделять *факты* от гипотез в выводах для руководителя. Звучит скучно, но именно это спасает отчёты.","Начнём с простого правила. Для Excel и Google Sheets просите *формулы*, а не готовые числа. Например: «Дай формулу выручки по колонке F без возвратов». Причина простая. Формулу можно проверить. Её можно использовать снова. // А голое число проверить не получится. И ещё совет: указывайте реальные названия колонок и диапазоны. Тогда формула сразу встанет на место.","Теперь про код. Многие сервисы умеют запускать Python. Если такая возможность есть — пользуйтесь. Просите выполнить анализ кодом и показать этот код. Тогда расчёт *детерминирован*. // Один и тот же вход — один и тот же результат. Но код тоже нужно проверять. Убедитесь, что модель правильно описала данные. И что пропуски и дубли обработаны.","Посмотрите на слайд. Слева — плохой запрос: «Посчитай выручку по регионам». Модель отвечает: Москва — 12,4 млн, Петербург — 5,1 млн. А откуда эти цифры — неизвестно. // Справа — хороший запрос. Дай формулу СУММЕСЛИМН для колонки F с учётом скидки. Плюс 3 тестовые строки. На выходе — формула, проверка и сверка с 1С. Число нельзя *проверить*. Формулу — можно.","Прежде чем считать, посмотрите на данные. Это называется ~профиль данных~. Число строк. Колонки и их типы. Пропуски и дубли. Диапазоны значений и выбросы. Попросите модель сделать профиль первым шагом, до любых расчётов. Вот что важно. // *Половина* ошибок аналитики — в грязных данных, а не в расчётах.","А теперь про выводы. Модель легко находит корреляцию. И тут же уверенно называет причину. Будьте осторожны. Разделяйте факты и гипотезы. Факт: выручка упала на 12%. Гипотеза: это из-за сезонности. // Гипотезу нужно *проверить* данными. Модель может помочь составить план проверки. Но решение о причине принимаете вы. Интерпретация — это ваша зона.","Вот график, который многое объясняет. Это доля верных итогов, когда модель считает прямо в тексте. 5 чисел — 97% верных ответов. Неплохо. 50 чисел — уже 74%. А 300 чисел — всего 38%. Заметьте, как быстро падает точность. // Расчёт кодом — *100%*. Чем длиннее расчёт, тем опаснее верить числу из текста.","Как думаете, почему модель ошибается в арифметике? Она не складывает числа. Она *предсказывает* следующий токен. Длинное число токенизатор режет на куски. Модель видит фрагменты текста, а не разряды. Сумма 5 чисел обычно верна — таких примеров много. А 300 чисел — это сотни шагов без надёжного переноса. Каждая ошибка тянет за собой следующую. Большой файл к тому же может быть обрезан. И 48,3 млн выглядит так же убедительно, как 46,9. // Отсюда правило. Модель отвечает за логику. Инструмент — за арифметику.","Следующий приём пришёл из бухгалтерии. Это ~сверка~, или reconciliation. Сравниваем число строк до и после очистки. Смотрим сумму удалённых строк и причины. И сверяем итог с 1С, CRM или банковской выпиской. Допуск — например, 0,5%. Если расхождение больше, раскладываем его «водопадом». Отсечка дат, возвраты, НДС, курс валют, дубли. Пока не объяснено 99,5% разницы, цифру *не отправляем*. // И пересчитайте одно ключевое число вручную. Эти 5 минут ловят очень много ошибок.","Соберём всё в одну схему. Пять шагов надёжного расчёта. Сначала профиль данных. Потом очистка с журналом решений. Третий шаг — формула или код. Четвёртый — сверка с источником. И последний — разделить *факты* и гипотезы. Каждый шаг занимает немного времени. А вместе они дают цифру, которой можно доверять. // Пропустите любой шаг — и риск ошибки вернётся.","Теперь история. Менеджер загрузил CSV с подписчиками. И спросил модель: «Почему уходят клиенты?» Модель выдала правдоподобный список причин. Только с данными он никак не был связан. // Тогда сделали по-другому. Профиль данных, очистка, расчёт оттока кодом — по когортам и тарифам. Факты отдельно, гипотезы отдельно, с планом проверки. И нашли *реальную* причину. Один тариф после повышения цены. Гипотезу подтвердил A/B-тест. Обратите внимание: модель тут не менялась. Поменялся процесс.","Коротко о типичных ошибках. Первая — просить посчитать итоги большой таблицы прямо в тексте. Вторая — пропускать проверку качества данных. Третья — смешивать факты и гипотезы о причинах. И четвёртая — не проверить вручную хотя бы *одно* ключевое число. // Узнали себя? Ничего страшного, это легко исправить.","Теперь о том, почему это работает. Мы разделяем две разные способности. Каждый делает то, что умеет лучше всего. Модель сильна в понимании задачи. Она превратит «выручку без возвратов по регионам по неделям» в правильную формулу. Или в группировку pandas. Но арифметика для неё — это генерация текста. С каждым шагом растёт шанс ошибки. // А код ~детерминирован~. Его можно прочитать, проверить и запустить снова. Профиль и сверка закрывают третий источник ошибок — *сами данные*.","Подведём итог. Просите формулы, а не готовые числа. Если можно запускать код — считайте на Python. Перед анализом всегда делайте профиль данных. И не забывайте про сверку с внешним источником. И помните: выводы о причинах — это *ваша* зона. // Модель пишет логику, инструмент считает, а вы проверяете смысл.","Вот и всё на сегодня. Теперь закрепим: ответьте на вопросы и попробуйте тренажёр. А потом сдайте *лабораторную*. До встречи в следующем уроке!"],
 narr_en: ["Hi there! Today we’re talking spreadsheets and calculations. // Models read tables really well. But they’re not built to do math in their heads. Let’s see how to work with numbers *reliably*.","Picture a financial analyst. He has an export of 1,200 payments. He asks a chatbot for the total. The answer: $4.83M. But a SUM formula in the same sheet says $4.69M. // That’s a $140K gap. And it nearly went into a board report. Let’s make this kind of error *impossible*.","Here’s what you’ll be able to do after this lesson. Get formulas and code from the model, not numbers pulled from thin air. Profile and clean your data before any calculation. And keep a log of every decision. Check totals against an external source. And separate *facts* from hypotheses in your summary for leadership.","Let’s start with a simple rule. In Excel or Google Sheets, ask for *formulas*, not finished numbers. The reason is simple. You can check a formula. You can reuse it. // A bare number gives you nothing to check. One more tip: use your real column names and ranges. Then the formula drops right into place.","Now, code. Lots of tools can run Python these days. If yours can, use it. Ask the model to run the analysis in code and show you that code. That makes the calculation *deterministic*. // Same input, same result. Every time. But check the code too. Make sure the data is described correctly. And that missing values and duplicates are handled.","Take a look at this slide. On the left, a bad request: “Calculate revenue by region.” The model replies: East, $1.24M. West, $0.51M. Where those came from is anyone’s guess. // On the right, a good request. A SUMIFS for column F, including the discount, plus 3 test rows. You get a formula, a test, and a check against the ERP. You can’t *check* a number. You can check a formula.","Before you calculate anything, look at your data. This is called a ~data profile~. Row count. Columns and types. Missing values and duplicates. Value ranges and outliers. Here’s the key point. // *Half* of all analytics errors come from dirty data, not from the math.","Now let’s talk conclusions. A model spots a correlation easily. Then it confidently names a cause. Be careful here. Keep facts and hypotheses apart. Fact: revenue fell 12%. Hypothesis: it’s seasonal. // A hypothesis has to be *tested* with data. Interpretation is your job.","This chart explains a lot. It shows how often the model gets the total right when it calculates in text. With 5 numbers, 97% correct. Not bad. With 50 numbers, 74%. With 300 numbers, just 38%. // Calculated in code: *100%*. The longer the calculation, the riskier it is to trust a number from text.","Why do you think models get arithmetic wrong? A model doesn’t add numbers. It *predicts* the next token. The tokenizer chops long numbers into pieces. The model sees text fragments, not digits in columns. Summing 5 numbers usually works — there are plenty of examples. Summing 300 takes hundreds of steps with no reliable carrying. Each slip compounds. Big files can also get truncated. And $4.83M looks just as convincing as $4.69M. // So here’s the rule. The model owns the logic. The tool owns the arithmetic.","The next trick comes from accounting. It’s called ~reconciliation~. Compare row counts before and after cleaning. Total up the removed rows, with reasons. Then check the final figure against the ERP, CRM or bank statement. Use a tolerance, say 0.5%. If the gap is bigger, break it down as a waterfall. Date cut-offs, refunds, tax, FX rates, duplicates. Until 99.5% of the gap is explained, you *don’t* send the number. // And recompute one key number by hand. Those 5 minutes catch a lot of bugs.","Let’s put it all in one picture. Five steps to a reliable calculation. First, profile the data. Then clean it and log every decision. Step three: a formula or code. Step four: reconcile with the source. And finally, separate *facts* from hypotheses. // Skip any step, and the risk comes right back.","Now a story. A manager uploaded a CSV of subscribers. He asked the model why customers were leaving. The model gave a plausible list of reasons. But it had nothing to do with the data. // So the team did it properly. Data profile, cleaning, then churn by cohort and plan, calculated in code. Facts in one place, hypotheses in another, with a plan to test them. They found the *real* cause. One plan, right after a price increase. An A/B test confirmed it.","A quick look at common mistakes. One: asking for totals of a big table right in the text. Two: skipping data quality checks. Three: mixing facts and hypotheses about causes. And four: not checking even *one* key number by hand. // Sound familiar? Don’t worry, it’s easy to fix.","Here’s why this works. We split two different abilities. A model is great at understanding the task. It turns “revenue net of refunds, by region, by week” into the right formula. Or into a pandas groupby. But for a model, arithmetic is just text generation. The error risk grows with every step. // Code is ~deterministic~. You can read it, test it and run it again. Profiling and reconciliation cover the third source of errors — the *data* itself.","Let’s wrap up. Ask for formulas, not finished numbers. If you can run code, calculate in Python. Always profile your data before analysis. And remember: conclusions about causes are *your* job. // The model writes the logic, the tool does the math, and you check the meaning.","That’s it for today! Now let’s lock it in: answer the questions and try the practice tool. Then hand in the *lab*. See you in the next lesson!"]
});
