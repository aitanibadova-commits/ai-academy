"use strict";
/* tools (50) */

const TOOL_DEF='ChatGPT:Text,Claude:Text,Gemini:Text,Perplexity:Research,NotebookLM:Research,Elicit:Research,Consensus:Research,Midjourney:Image,Flux:Image,Ideogram:Image,Krea:Image,Recraft:Image,Runway:Video,Kling:Video,Pika:Video,Synthesia:Video,HeyGen:Video,Descript:Video,ElevenLabs:Audio,Suno:Audio,Udio:Audio,Whisper:Audio,Cursor:Coding,Claude Code:Coding,Codex:Coding,GitHub Copilot:Coding,Lovable:Coding,Replit:Coding,Bolt:Coding,v0:Coding,Windsurf:Coding,n8n:Automation,Make:Automation,Zapier:Automation,Relevance AI:Agents,CrewAI:Agents,LangGraph:Agents,Dify:Agents,Notion AI:Productivity,Gamma:Productivity,Otter:Productivity,Fireflies:Productivity,Grammarly:Text,Jasper:Text,Copy.ai:Text,Tome:Productivity,Julius:Research,Hex:Research,Framer AI:Coding,Figma AI:Image'.split(',').map(s=>s.split(':'));
const TOOL_CATS=['Text','Image','Video','Audio','Coding','Research','Automation','Agents','Productivity'];
const TOOLS=TOOL_DEF.map(([name,cat],i)=>({slug:slugify(name),name,cat,
  desc:{Text:'Написание, редактура и анализ текстов.',Image:'Генерация и редактирование изображений.',Video:'Создание и монтаж видео с помощью AI.',Audio:'Голос, речь и музыка.',Coding:'Написание, объяснение и отладка кода.',Research:'Поиск, анализ источников и данных.',Automation:'Связывает сервисы и автоматизирует процессы.',Agents:'Платформа для создания AI-агентов.',Productivity:'Встречи, заметки, документы и презентации.'}[cat],
  /* цен и рейтингов не выдумываем: тариф — только из проверенной карточки модели (MODEL_DEF), иначе — ссылка на сайт сервиса; рейтинга нет (нет данных) */
  pricing:null,rating:null,
  uses:{Text:['Письма','Статьи','Редактура'],Image:['Креативы','Мудборды','Иллюстрации'],Video:['Реклама','Обучение','Соцсети'],Audio:['Озвучка','Подкасты','Транскрибация'],Coding:['Прототипы','Рефакторинг','Дебаг'],Research:['Обзоры','Факт-чекинг','Данные'],Automation:['CRM','Отчёты','Уведомления'],Agents:['Поддержка','Ресёрч','Операции'],Productivity:['Встречи','Презентации','Заметки']}[cat]}));
/* тариф из карточки модели, если она есть (models.js загружается раньше страниц) */
function toolPricing(t){ const m=typeof MODELS!=='undefined'&&MODELS.find(x=>x.name===t.name); return m&&m.pricing||null }
