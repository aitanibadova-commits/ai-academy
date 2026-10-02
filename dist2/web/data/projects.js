/* data/projects.js — Данные: проекты для портфолио. */
/* projects (10) */
const PROJECTS=[
 ['AI Marketing Project','Полноценная маркетинговая кампания: исследование, позиционирование, креативы, медиаплан.','ai-marketing','marketing'],
 ['AI Developer Project','AI-powered веб-приложение: от идеи до деплоя.','vibe-coding','dev'],
 ['AI Business Project','Автоматизированный бизнес-процесс с измеримым эффектом.','ai-business','business'],
 ['AI Designer Project','Brand identity: нейминг, логотип, палитра, брендбук.','ai-design','design'],
 ['AI Content Project','Контент-система на месяц с автопубликацией.','ai-content','content'],
 ['AI Analyst Project','Исследование данных с дашбордом и рекомендациями.','ai-analytics','analytics'],
 ['AI Agent Project','Агент для реального процесса с мониторингом.','ai-agents','business'],
 ['AI-система для моей работы','Итоговый проект курса AI Pro: процесс, промпты, контроль качества, безопасность и измеренный эффект.','ai-foundations','work'],
 ['Prompt System Project','Библиотека промптов для команды с документацией.','prompt-engineering','work'],
 ['Claude Workflow Project','Рабочий процесс на Claude: документы, код и автоматизация.','claude-mastery','work']
].map(([title,desc,course,cat],i)=>({id:`pr${i+1}`,title,desc,course,cat,steps:['Бриф','Исследование','Создание','Проверка','Публикация'],xp:300}));
