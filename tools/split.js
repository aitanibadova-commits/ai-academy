// Разбивает монолит work.html на исходники src/: index.html, styles.css, js-модули по папкам.
// Каждый оператор верхнего уровня переносится целиком (вместе с комментариями над ним).
// Порядок файлов = порядок подключения; check-order.js проверяет, что при загрузке ничего не читается раньше объявления.
const fs = require('fs'), path = require('path');
const { load } = require('/tmp/aia/ana/lib.js');
const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'work.html'), OUT = path.join(ROOT, 'src');

// [файл, описание, ключи операторов]. Ключ: имена через запятую (как в ls.js) или 'L<строка>'.
const LAYOUT = [
 ['core/utils.js', 'Мелкие утилиты: DOM-селекторы, экранирование, даты, хэши, форматирование. Без зависимостей.',
  ['$,$$','esc','REDUCED','today','COLORS','hash','pal','slugify','sleep','fmtDate','addDays','fmtT','uid7','sessionStorageGet','sessionStorageSet','resizeImage','splitSent','stem','has','b64e','b64d','hexOf','sha256hex','sha1hex','rnd','fmtB','fmtDT','safeName','fileSlug','seededShuffle']],
 ['data/courses.js', 'Данные каталога курсов: направления, уровни, структура курсов и уроков (RU), английские названия.',
  ['CATEGORIES','LEVELS','LEVEL_RU','COURSE_DEF','LESSON_KIND','PRO_MINS','SKILLS','COURSE_EN']],
 ['data/models.js', 'Данные: AI-модели.', ['MODEL_DEF']],
 ['data/tools.js', 'Данные: AI-инструменты.', ['TOOL_CATS','TOOL_DEF']],
 ['data/prompts.js', 'Данные: библиотека промптов.', ['PROMPT_CATS']],
 ['data/practices.js', 'Данные: практические задания, подсказки к ним и режимы AI-симулятора.', ['PRACTICE_STEPS','PRACTICE','PRACTICE_HINTS','SIM_MODES']],
 ['data/projects.js', 'Данные: проекты для портфолио.', ['PROJECTS']],
 ['data/community.js', 'Данные: стартовые посты и участники сообщества.', ['COMMUNITY_SEED']],
 ['data/onboarding.js', 'Данные: вопросы онбординга, цели, роли и их соответствие курсам.', ['GOALS','ROLE_MAP','OUTCOME_MAP','TIME_OPTS','ONBOARDING','ONB_STAGES','ONB2','onbVisible']],
 ['data/admin.js', 'Данные: схема базы данных для вкладки «Схема» в админке (справочный текст).', ['PRISMA']],
 ['data/media-config.js', 'Публичные настройки медиа-конвейера (без секретов: ключи — только на сервере).', ['MEDIA_CONFIG']],
 ['data/content/pro-ru.js', 'Контент уроков курса «AI Pro» (RU): теория, кейсы, ошибки, лабораторные.', ['PRO','@call:Object.assign(PRO)']],
 ['data/content/pro-en.js', 'Контент уроков курса «AI Pro» (EN).', ['PRO_EN','@call:Object.assign(PRO_EN)']],
 ['data/content/prox.js', 'Расширенный контент уроков (RU и EN): хуки, визуализации, подкасты, микро-проверки.', ['PRO_X,PRO_X_EN','@call:Object.assign(PRO_X)','@call:Object.assign(PRO_X_EN)']],
 ['data/content/narr.js', 'Сценарии озвучки видеоуроков по слайдам (RU и EN).', ['NARR,NARR_EN','@call:Object.assign(NARR)','@call:Object.assign(NARR_EN)']],
 ['core/i18n.js', 'Язык интерфейса и курса: tx()/T(), названия курсов/уроков на нужном языке.',
  ['LANGS','prefLang','courseLang','lessonLang','cTitle','cDesc','mTitle','lTitle','itemTitle','hasLang','proData','T','CUR_LANG','tx','lt','ct','SEC_LABEL','ACT_LABEL']],
 ['core/catalog.js', 'Каталог: сборка COURSES/LESSONS/MODELS/TOOLS/PROMPTS из данных, поиск курса/урока, запись на курс.',
  ['COURSES','LESSONS','L1220','courseBy','allLessons','MODELS','modelBy','TOOLS','PROMPTS','L1294','findCourse','hydrateCustom','isEnrolled','enroll','isPro','proX','nextLessonOf','lessonByTitle','LESSON_MEDIA','L7449','USERS_SEED']],
 ['core/store.js', 'Состояние пользователя (Store): хранение, подписки, сброс.', ['Store']],
 ['core/progress.js', 'Прогресс и геймификация: XP, уровни, серия дней, навыки, достижения, сертификаты.',
  ['XP_RULES','addXP','streak','courseProgress','levelOf','skillLevels','ACHIEVEMENTS','checkAchievements','courseCert']],
 ['core/lessons.js', 'Модель урока: блоки, этапы (фазы), шаги теории, тесты, длительность этапов.',
  ['lessonBlocks','BLOCK_TYPES','proBlocks','genericBlocksEn','THEORY_TYPES','LEGACY_PH','phMap','setPhase','quizStats','lessonType','PHASES_FOR','PH_DEF','phName','theorySteps','secRef','subByRef','phaseRaw','phaseWeights','phaseTakeaways','quizByKey','buildSlides','EXAM_PASS','examQuestions']],
 ['core/idb.js', 'IndexedDB (через Dexie, если загрузился): офлайн-копия данных, журнал событий.', ['IDB']],
 ['core/crypto.js', 'Шифрование: ключ данных (AES-GCM), его обёртка паролем и ключом восстановления, TOTP.', ['SecureStore','ok2fa','TOTP']],
 ['core/vault.js', 'Хранилище пользовательских данных (Vault): облако + IndexedDB + localStorage, очередь отправки; Work/Files/Chats поверх него.',
  ['Vault','Work','Files','Chats','Keeper','L7501','Trash','TsNotes','Library','saveFile']],
 ['core/auth.js', 'Аккаунты: регистрация, вход, сессии, смена пароля, миграции; Sec — журнал и политики безопасности.',
  ['Auth','migrateLabs','migrateUser','pwEntropy','pwStrength','Sec','unlockPrompt','CSP_POLICY','L8924']],
 ['core/guard.js', 'Guard: проверка текста перед отправкой в AI (персональные данные, попытки подмены инструкций).', ['Guard','L9029']],
 ['core/storage.js', 'Квоты и очистка хранилища браузера, ZIP-экспорт всех данных.', ['Zip','exportAll','StorageMgr','L9078']],
 ['core/ai.js', 'AI-слой: провайдеры (Claude через window.claude или офлайн-заглушка), оценка промптов, наставник и методолог.',
  ['AI','L1413','L1437','scorePrompt','CRIT_RU','TUTOR_SYS','KB','Tutor','mentorSystem','mentorOffline','actionize']],
 ['core/plan.js', 'Учебный план и программа: сборка плана по ответам, «сегодня по плану», повторение, память наставника.',
  ['buildPlan','planWeekIndex','nextPlanItem','itemHref','savePlan','writePlan','planToday','templateProgram','generateProgram','memoryFromAnswers','mergeMemory','memoryText','BOX_DAYS','reviewAdd','reviewDue']],
 ['core/signals.js', 'Сигналы обучения и адаптация: счётчики событий, рекомендации методолога, уведомления.',
  ['Signals','planAdaptations','adaptations','applyAdapt','planNotifications','notifications','slowWeek','L4229']],
 ['core/media.js', 'Медиа: хранение видео/озвучки, YouTube, голос браузера, сценарии озвучки (Narr), робот-ведущий, конвейер сборки.',
  ['MediaStore','parseSubs','MediaCtl','Voice','L3363','EMBED_VIDEOS','ytUrl','ytSearch','videoBlock','bindVideos','L3366','mediaCfg','Narr','lessonScript','L9173','ROBOT_SVG','RoboHost','attachVoiceTrack','posterSvg','MediaPipeline','podLines','podTimeline','podMarkdown','podcastScript']],
 ['core/router.js', 'Роутер: таблица маршрутов, рендер страницы, переходы.', ['Pages','ROUTES','Router','parseRoute','lastRoute']],
 ['ui/components.js', 'Переиспользуемые элементы интерфейса: тосты, модалки, заголовки страниц, плитки, футер, «Отменить».',
  ['UI','toast','openModal','closeAll','copyText','autoGrow','aiBadge','footer','pageHead','backTo','hubTile','scoreView','undoToast','SaveInd','L7504','MD','notFound','enrollCta','SETUP','setupBar']],
 ['ui/effects.js', 'Анимации и атмосфера: физика карточек, главы-палитры, переходы страниц, эффекты, 3D-фон.',
  ['Phys','CHAPTERS','Ambient','Transit','L4192','enterAnim','Effects','Nudge','L4228','Wash','Hero3D']],
 ['ui/chat.js', 'Чат наставника: окно, подсказки, файлы, диктовка; плавающая кнопка наставника.',
  ['runChat','chatLang','chatSuggest','mountChat','addDictation','mountChatCore','initAssistant','askTutor']],
 ['ui/nav.js', 'Навигация: меню пользователя в шапке, поиск (Ctrl+K), компактная шапка при прокрутке.',
  ['renderNavAuth','SEARCH_STOP','searchAll','searchCatalog','openSearch','drawSearch','L9394','L9395','L9398','L9487']],
 ['ui/tour.js', 'Туры-подсказки по страницам и всплывающие медиа-подсказки.', ['Place','Tour','TOURS','TOUR_PAGES','pageTour','autoPageTour','startTour','MediaHint']],
 ['pages/home.js', 'Главная.', ['=Pages.home','=Pages.home.after','homeContinueWidget','heroCta']],
 ['pages/courses.js', 'Каталог курсов.', ['=Pages.courses','=Pages.courses.after']],
 ['pages/course.js', 'Страница курса: вкладки, программа, завершение модуля/курса.', ['=Pages.course','=Pages.course.after','COURSE_TABS','courseTabs','moduleDone','courseDone']],
 ['pages/lesson/blocks.js', 'Урок: отрисовка блоков теории, виджетов и визуализаций.', ['renderBlock','mountWidgets','genArt','vizSay','vizHtml']],
 ['pages/lesson/deck.js', 'Урок: слайды (Deck), робот-ведущий.', ['Deck','mountDeck','addRoboHost','mountDeckCore']],
 ['pages/lesson/video.js', 'Урок: видеоплеер, заметки к моментам, выделение текста.', ['mountVideo','noteDialog','bindSelBar','mountVideoPhase']],
 ['pages/lesson/podcast.js', 'Урок: подкаст-плеер.', ['mountPodcast7']],
 ['pages/lesson/practice.js', 'Урок: микро-проверки, тест, медленный режим, заметки, тренажёр (песочница), лабораторная.',
  ['microHtml','bindMicro','quizCard','bindCheck','slowHtml','drawSlow','toggleSlow','bindNotes7','sandboxHtml','bindSandbox','labHtml','bindLab','genericLab','labResultHtml','heuristicGrade','gradeLab']],
 ['pages/lesson/export.js', 'Урок: экспорт в Markdown и офлайн-HTML.', ['lessonMarkdown','lessonOfflineHtml','l7Download']],
 ['pages/lesson/lesson.js', 'Урок: страница и движок этапов (LX), навигация по шагам, горячие клавиши.',
  ['LX','phOK','phBlurb','gate7','l7Remaining','scrollBox','=Pages.lesson','l7Update','updPhaseNav','l7Show','l7Scroll','l7Sub','l7Next','l7Prev','l7Inter','renderPhase7','jumpToMoment','showHotkeys','L8062','=Pages.lesson.after','resumeBits']],
 ['pages/simulator.js', 'AI-симулятор.', ['=Pages.simulator','=Pages.simulator.after']],
 ['pages/practice.js', 'Практика: список заданий и задание.', ['=Pages.practice','=Pages.practice.after','practiceTask','practiceTaskAfter']],
 ['pages/models.js', 'AI-модели: каталог и карточка модели.', ['=Pages.models','=Pages.model']],
 ['pages/tools.js', 'AI-инструменты.', ['=Pages.tools','=Pages.tools.after','showTool']],
 ['pages/prompts.js', 'Библиотека промптов.', ['promptCard','=Pages.prompts','=Pages.prompts.after','customizePrompt']],
 ['pages/projects.js', 'Проекты.', ['=Pages.projects']],
 ['pages/community.js', 'Сообщество.', ['=Pages.community']],
 ['pages/admin.js', 'Админ-панель: курсы, уроки, схема данных.', ['=Pages.admin','=Pages.admin.after','defaultBlock','editBlocks']],
 ['pages/onboarding.js', 'Онбординг (опрос) и сборка программы.', ['=Pages.onboarding','=Pages.onboarding.after']],
 ['pages/plan.js', 'Мой план.', ['=Pages.plan','=Pages.plan.after']],
 ['pages/review.js', 'Повторение (интервальные карточки).', ['=Pages.review','=Pages.review.after']],
 ['pages/exam.js', 'Экзамены модулей и финальный.', ['=Pages.exam','=Pages.exam.after']],
 ['pages/auth.js', 'Регистрация, вход, восстановление пароля.', ['authShell','pwRules','storeNote','=Pages.signup','=Pages.login','=Pages.reset','bindPw','authAfter','=Pages.signup.after','=Pages.login.after','=Pages.reset.after']],
 ['pages/account.js', 'Личный кабинет: профиль, память AI, обучение, медиа, файлы, хранилище, безопасность, настройки, данные.',
  ['=Pages.account','=Pages.account.after','memoryTab','learnedFacts','bindMemory','pauseHtml','bindPex','mediaTab','bindMediaTab','securityTab','bindSecurityTab','storageTab','drawStorageTab','privacyTab','bindPrivacyTab']],
 ['pages/dashboard.js', 'My AI Journey (кабинет-хаб) и его разделы: прогресс, портфолио, мои курсы, программа, методолог, сигналы.',
  ['=Pages.dashboard','recommendCourses','=Pages.progress','=Pages.portfolio','=Pages.mycourses','=Pages.program','=Pages.mentor','=Pages.mentor.after','=Pages.signals']],
 ['pages/studio.js', 'Студия видеоуроков (загрузка медиа, статус конвейера).', ['=Pages.studio','=Pages.studio.after']],
 ['core/actions.js', 'Действия по клику (data-act) и глобальные горячие клавиши.', ['markLessonComplete','Actions','L9372','L9379','L9380']],
 ['app.js', 'Запуск приложения: тема, навигация, вход, первый рендер, туры. Подключается последним.',
  ['L9509','L9490','L9491','L9492','L9493','L9494','L9495','L9496','L9498','L9502','L9503','L9632']],
];
const DROP = new Set(['L1121','L9212','L9633']); // "use strict"-литерал первого блока и пустые операторы «;»

const { h, blocks } = load(SRC);
const stmts = [];
for (const b of blocks) {
  if (!b.stmts) continue;
  let prevEnd = b.off;
  b.stmts.forEach((s, k) => {
    let start = prevEnd; // захватываем комментарии/пробелы перед оператором
    let end = s.end;
    if (k === b.stmts.length - 1) end = b.off + b.code.length; // хвост блока — к последнему оператору
    s.text = h.slice(start, end).replace(/^\s*\n/, '').replace(/\s+$/, '');
    s.block = b.bi; s.key = s.names.join(',');
    prevEnd = s.end; stmts.push(s);
  });
}
const used = new Set(); const files = {};
const take = (s, f) => { if (used.has(s)) throw new Error('twice: ' + s.line + ' ' + s.key); used.add(s); (files[f] = files[f] || []).push(s); };
for (const [f, , keys] of LAYOUT) for (const k of keys) {
  if (k.startsWith('@')) { const m = stmts.filter(s => s.key === k.slice(1)); if (!m.length) throw new Error('no stmts ' + k); m.forEach(s => take(s, f)); continue; }
  const m = k.startsWith('L') && /^L\d+$/.test(k) ? stmts.filter(s => s.line === +k.slice(1)) : stmts.filter(s => s.key === k);
  if (m.length < 1) throw new Error('no stmt for key ' + k + ' (' + f + ')');
  if (m.length > 1 && !k.startsWith('L')) throw new Error('ambiguous key ' + k + ': ' + m.map(s => s.line));
  m.forEach(s => take(s, f));
}
const left = stmts.filter(s => !used.has(s) && !DROP.has('L' + s.line));
if (left.length) { console.error('UNASSIGNED:\n' + left.map(s => s.block + ' L' + s.line + ' ' + s.key).join('\n')); process.exit(1); }

fs.rmSync(OUT, { recursive: true, force: true });
const order = [];
for (const [f, desc] of LAYOUT) {
  const list = (files[f] || []).sort((a, b) => a.start - b.start); // внутри файла — исходный порядок
  const body = list.map(s => s.text).join('\n');
  const p = path.join(OUT, f); fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, `/* ${f} — ${desc} */\n${body}\n`);
  order.push(f);
}
// styles.css — первый <style> в <head>
const st = h.match(/<style>([\s\S]*?)<\/style>/);
fs.writeFileSync(path.join(OUT, 'styles.css'), st[1].replace(/^\n/, ''));
// исходники медиа-конвейера: были встроены в HTML как text/plain
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
for (const b of blocks.filter(b => b.plain)) {
  const id = b.attrs.match(/id="([^"]+)"/)[1];
  fs.writeFileSync(path.join(OUT, 'assets', id === 'pipelineSrc' ? 'media_pipeline.py' : 'README-pipeline.md'), b.code.replace(/^\n/, ''));
}
// index.html — каркас: стили и скрипты подставляет сборщик
let idx = h.replace(/<style>[\s\S]*?<\/style>/, '<!--@styles-->');
let firstScript = true;
idx = idx.replace(/\n?<script([^>]*)>[\s\S]*?<\/script>/g, (m, attrs) => {
  if (/text\/plain/.test(attrs)) { const id = attrs.match(/id="([^"]+)"/)[1]; return `\n<!--@asset:${id}-->`; }
  if (firstScript) { firstScript = false; return '\n<!--@scripts-->'; }
  return '';
});
fs.writeFileSync(path.join(OUT, 'index.html'), idx);
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify({ scripts: order }, null, 1));
console.log('files', order.length, 'stmts', stmts.length, 'dropped', [...DROP].join(' '));
