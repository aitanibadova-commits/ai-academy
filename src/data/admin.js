/* data/admin.js — Данные: схема базы данных для вкладки «Схема» в админке (справочный текст). Загружается по требованию. */
const PRISMA=`model User {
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
}`;
