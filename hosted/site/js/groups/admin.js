I18N.add({"admin.kursy":["Курсы"],"admin.konstruktor_uroka":["Конструктор урока"],"admin.kontent":["Контент"],"admin.polzovateli":["Пользователи"],"admin.analitika":["Аналитика"],"admin.shema_dannyh":["Схема данных"],"admin.sozdat_kurs":["Создать курс"],"admin.kurs":["Курс"],"admin.moduli":["Модули"],"admin.uroki":["Уроки"],"admin.versiya":["Версия"],"admin.obnovlen":["Обновлён"],"admin.urok_sobiraetsya_iz":["Урок собирается из блоков — без изменения кода"],"admin.predprosmotr":["Предпросмотр"],"admin.urok":["Урок"],"admin.dobavit_blok":["Добавить блок"],"admin.vyshe":["Выше"],"admin.udalit":["Удалить"],"admin.kontent_platformy":["Контент платформы"],"admin.modeli_instrumenty_i":["Модели, инструменты и промпты добавляются как записи данных: новая модель получает страницу, симулятор и связи с курсами автоматически."],"admin.praktiki":["Практики"],"admin.proekty":["Проекты"],"admin.tipy_blokov":["Типы блоков"],"admin.imya":["Имя"],"admin.tekuschiy_kurs":["Текущий курс"],"admin.progress":["Прогресс"],"admin.aktivnost":["Активность"],"admin.zavershennye_uroki_14":["Завершённые уроки, 14 дней"],"admin.gde_uhodyat_ucheniki":["Где уходят ученики"],"admin.aktivnye_za_7":["Активные за 7 дней"],"admin.zavershili_urok_segodn":["Завершили урок сегодня"],"admin.sredniy_prompt_score":["Средний Prompt Score"],"admin.shema_dannyh_prisma":["Схема данных (Prisma)"],"admin.relyacionnaya_model_po":["Реляционная модель, по которой устроены данные прототипа."],"admin.kopirovat":["Копировать"],"admin.rol_administrator":["Роль: администратор"],"admin.razdely_cms":["Разделы CMS"],"admin.sbrosit_moi_dannye":["Сбросить мои данные"]}),Pages.admin=(r,s)=>{s=s||"courses";const d=Store.get(),l=[["courses",$t("admin.kursy")],["lesson",$t("admin.konstruktor_uroka")],["content",$t("admin.kontent")],["users",$t("admin.polzovateli")],["analytics",$t("admin.analitika")],["schema",$t("admin.shema_dannyh")]];let a="";if(s==="courses"){const t=[...COURSES,...d.customCourses.map(hydrateCustom)];a=`<div class="row between" style="margin-bottom:16px"><h2 class="h3">${$t("admin.kursy")}</h2><button class="btn primary" data-act="newCourse">${$t("admin.sozdat_kurs")}</button></div>
    <div class="tbl-wrap"><table class="table"><thead><tr><th>${$t("admin.kurs")}</th><th>${$t("admin.moduli")}</th><th>${$t("admin.uroki")}</th><th>${$t("admin.versiya")}</th><th>${$t("admin.obnovlen")}</th><th></th></tr></thead><tbody>${t.map(e=>`<tr><td><b style="font-weight:500">${esc(e.title)}</b><div class="xs muted">${esc(CATEGORIES.find(n=>n.id===e.cat)?.name||"")}</div></td><td>${e.modules.length}</td><td>${e.lessonCount}</td><td>${e.version}</td><td class="muted">${e.updated}</td><td><a class="btn sm ghost" href="#/admin/lesson?c=${e.slug}">${$t("admin.uroki")}</a></td></tr>`).join("")}</tbody></table></div>`}if(s==="lesson"){const t=findCourse(r.get("c")||COURSES[0].slug)||COURSES[0],e=r.get("l")||allLessons(t)[0].id,n=LESSONS[e],m=lessonBlocks(n);a=`<div class="row between" style="margin-bottom:12px"><div><h2 class="h3">${$t("admin.konstruktor_uroka")}</h2><p class="xs muted">${$t("admin.urok_sobiraetsya_iz")}</p></div><a class="btn" href="#/lesson/${e}">${$t("admin.predprosmotr")}</a></div>
    <div class="row" style="margin-bottom:14px"><select class="select" id="aCourse" style="width:auto" aria-label="${$t("admin.kurs")}">${[...COURSES,...d.customCourses.map(hydrateCustom)].map(i=>`<option value="${i.slug}" ${i.slug===t.slug?"selected":""}>${esc(i.title)}</option>`).join("")}</select><select class="select" id="aLesson" style="width:auto;max-width:320px" aria-label="${$t("admin.urok")}">${allLessons(t).map(i=>`<option value="${i.id}" ${i.id===e?"selected":""}>${esc(i.title)}</option>`).join("")}</select></div>
    <div id="blockList" data-lid="${e}">${m.map((i,o)=>`<div class="block-item"><span class="xs muted">${o+1}</span><div><span class="badge iris">${i.type}</span><div class="small t2" style="margin-top:6px">${esc(i.heading||i.title||i.q||i.text||i.widget||i.lang||"").slice(0,90)}</div></div><div class="row" style="gap:4px"><button class="btn sm ghost icon" data-act="blkUp" data-i="${o}" aria-label="${$t("admin.vyshe")}">↑</button><button class="btn sm ghost icon" data-act="blkDel" data-i="${o}" aria-label="${$t("admin.udalit")}">✕</button></div></div>`).join("")}</div>
    <div class="xs muted" style="margin:16px 0 8px">${$t("admin.dobavit_blok")}</div><div class="block-types">${BLOCK_TYPES.map(i=>`<button data-act="blkAdd" data-t="${i}">+ ${i}</button>`).join("")}</div>`}if(s==="content"&&(a=`<h2 class="h3" style="margin-bottom:16px">${$t("admin.kontent_platformy")}</h2><div class="grid g3">${[[$t("admin.kursy"),COURSES.length+d.customCourses.length],[$t("admin.moduli"),COURSES.reduce((t,e)=>t+e.modules.length,0)],[$t("admin.uroki"),Object.keys(LESSONS).length],["AI models",MODELS.length],["AI tools",TOOLS.length],["Prompts",PROMPTS.length],[$t("admin.praktiki"),PRACTICE.length],[$t("admin.proekty"),PROJECTS.length],[$t("admin.tipy_blokov"),BLOCK_TYPES.length]].map(([t,e])=>`<div class="tile stat"><span class="xs muted">${t}</span><b>${e}</b></div>`).join("")}</div>
    <p class="small muted" style="margin-top:16px">${$t("admin.modeli_instrumenty_i")}</p>`),s==="users"&&(a=`<h2 class="h3" style="margin-bottom:16px">${$t("admin.polzovateli")}</h2><div class="tbl-wrap"><table class="table"><thead><tr><th>${$t("admin.imya")}</th><th>${$t("admin.tekuschiy_kurs")}</th><th>${$t("admin.progress")}</th><th>XP</th><th>${$t("admin.aktivnost")}</th></tr></thead><tbody>${USERS_SEED.map(t=>`<tr><td>${t.name}</td><td class="muted">${esc(t.course)}</td><td style="min-width:120px">${UI.bar(t.progress)}<span class="xs muted">${t.progress}%</span></td><td>${t.xp}</td><td class="muted">${t.last}</td></tr>`).join("")}</tbody></table></div>`),s==="analytics"){const t=Array.from({length:14},(e,n)=>40+hash("d"+n)%60+n*3);a=`<h2 class="h3" style="margin-bottom:16px">${$t("admin.analitika")}</h2><div class="grid g4">${[[$t("admin.aktivnye_za_7"),"2 481"],[$t("admin.zavershili_urok_segodn"),"612"],[$t("admin.sredniy_prompt_score"),"71"],["Retention D7","46%"]].map(([e,n])=>`<div class="tile stat"><span class="xs muted">${e}</span><b>${n}</b></div>`).join("")}</div>
    <div class="panel pad" style="margin-top:16px"><b class="small">${$t("admin.zavershennye_uroki_14")}</b><div class="spark" style="margin-top:14px">${t.map(e=>`<i style="height:${e}%"></i>`).join("")}</div></div>
    <div class="panel pad" style="margin-top:16px"><b class="small">${$t("admin.gde_uhodyat_ucheniki")}</b>${COURSES.slice(0,5).map(e=>`<div class="crit" style="grid-template-columns:1fr 160px 40px"><span class="small t2">${esc(e.title)}</span>${UI.bar(40+hash(e.slug)%50)}<span class="xs">${40+hash(e.slug)%50}%</span></div>`).join("")}</div>`}return s==="schema"&&(a=`<h2 class="h3" style="margin-bottom:6px">${$t("admin.shema_dannyh_prisma")}</h2><p class="small muted" style="margin-bottom:14px">${$t("admin.relyacionnaya_model_po")}</p><div class="code"><div class="code-h"><span>schema.prisma</span><button class="btn sm ghost" data-copy-el="#schemaPre">${$t("admin.kopirovat")}</button></div><pre id="schemaPre">${esc(PRISMA)}</pre></div>`),`<div class="wrap"><div class="row between" style="margin-bottom:var(--s5)"><h1 class="h1">Admin CMS</h1><span class="badge warn">${$t("admin.rol_administrator")}</span></div>
  <div class="admin"><nav class="a-nav" aria-label="${$t("admin.razdely_cms")}">${l.map(([t,e])=>`<a href="#/admin/${t}" ${t===s?'aria-current="page"':""}>${e}</a>`).join("")}<button class="btn sm ghost" style="margin-top:14px" data-act="resetAll">${$t("admin.sbrosit_moi_dannye")}</button></nav><div class="panel pad" style="min-width:0">${a}</div></div></div>`},Pages.admin.after=(r,s)=>{s==="lesson"&&($("#aCourse").onchange=d=>Router.go("#/admin/lesson?c="+d.target.value,!0),$("#aLesson").onchange=d=>Router.go(`#/admin/lesson?c=${$("#aCourse").value}&l=${d.target.value}`,!0))};const PRISMA=`model User {
  id String @id @default(cuid())
  email String @unique
  name String
  role Role @default(STUDENT)
  xp Int @default(0)
  progress Progress[]
  projects Project[]
  certificates Certificate[]
  achievements UserAchievement[]
  posts CommunityPost[]
  comments Comment[]
  notifications Notification[]
  savedPrompts Prompt[] @relation("SavedPrompts")
  createdAt DateTime @default(now())
}

model Course {
  id String @id @default(cuid())
  slug String @unique
  title String
  description String
  level Level
  category String
  version String
  modelVersion String?
  updatedAt DateTime @updatedAt
  changelog Json
  modules Module[]
  skills Skill[]
  models Model[]
}

model Module {
  id String @id @default(cuid())
  courseId String
  course Course @relation(fields:[courseId], references:[id])
  order Int
  title String
  lessons Lesson[]
  practice Practice?
}

model Lesson {
  id String @id @default(cuid())
  moduleId String
  module Module @relation(fields:[moduleId], references:[id])
  order Int
  title String
  minutes Int
  blocks LessonBlock[]
  progress Progress[]
  updatedInVersion String?
}

model LessonBlock {
  id String @id @default(cuid())
  lessonId String
  lesson Lesson @relation(fields:[lessonId], references:[id])
  order Int
  type BlockType
  data Json
}

enum BlockType {
  TEXT
  VIDEO
  IMAGE
  INTERACTIVE
  QUIZ
  CODE
  PROMPT
  SIMULATOR
  AI_TASK
  ASSIGNMENT
  DOWNLOAD
  CHECKLIST
}

model Quiz {
  id String @id @default(cuid())
  blockId String @unique
  questions Question[]
}

model Question {
  id String @id @default(cuid())
  quizId String
  quiz Quiz @relation(fields:[quizId], references:[id])
  text String
  answers Answer[]
}

model Answer {
  id String @id @default(cuid())
  questionId String
  question Question @relation(fields:[questionId], references:[id])
  text String
  correct Boolean
}

model Practice {
  id String @id @default(cuid())
  moduleId String @unique
  module Module @relation(fields:[moduleId], references:[id])
  title String
  brief String
  steps Json
  rubric Json
  xp Int
}

model Simulator {
  id String @id @default(cuid())
  kind String
  modelId String?
  mission Json
}

model Project {
  id String @id @default(cuid())
  userId String?
  user User? @relation(fields:[userId], references:[id])
  templateId String
  title String
  steps Json
  result Json?
  status String
}

model Skill {
  id String @id @default(cuid())
  name String @unique
  parentId String?
  courses Course[]
}

model Model {
  id String @id @default(cuid())
  slug String @unique
  name String
  vendor String
  type String
  pricing String
  strengths String[]
  limits String[]
  changelog Json
  courses Course[]
}

model Tool {
  id String @id @default(cuid())
  slug String @unique
  name String
  category String
  pricing String
  rating Float
  useCases String[]
}

model Prompt {
  id String @id @default(cuid())
  title String
  category String
  model String
  text String
  variables String[]
  example Json
  result String
  savedBy User[] @relation("SavedPrompts")
}

model Progress {
  id String @id @default(cuid())
  userId String
  user User @relation(fields:[userId], references:[id])
  lessonId String
  lesson Lesson @relation(fields:[lessonId], references:[id])
  completedAt DateTime?
  score Int?
  @@unique([userId, lessonId])
}

model Achievement {
  id String @id
  name String
  description String
  users UserAchievement[]
}

model UserAchievement {
  userId String
  achievementId String
  user User @relation(fields:[userId], references:[id])
  achievement Achievement @relation(fields:[achievementId], references:[id])
  earnedAt DateTime @default(now())
  @@id([userId, achievementId])
}

model Certificate {
  id String @id @default(cuid())
  userId String
  user User @relation(fields:[userId], references:[id])
  courseId String
  issuedAt DateTime @default(now())
}

model Comment {
  id String @id @default(cuid())
  userId String
  user User @relation(fields:[userId], references:[id])
  postId String
  body String
}

model CommunityPost {
  id String @id @default(cuid())
  userId String
  user User @relation(fields:[userId], references:[id])
  kind String
  title String
  body String
  likes Int @default(0)
}

model Notification {
  id String @id @default(cuid())
  userId String
  user User @relation(fields:[userId], references:[id])
  text String
  read Boolean @default(false)
}

enum Role {
  STUDENT
  INSTRUCTOR
  ADMIN
}

enum Level {
  BEGINNER
  INTERMEDIATE
  ADVANCED
  EXPERT
}`;Lazy.mark("admin");
