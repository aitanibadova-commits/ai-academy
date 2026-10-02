"use strict";
/* =========================================================
   КАТАЛОГ: общие помощники (палитра, хэш, slug).
   Данные каталога — в data/courses.js, models.js, tools.js, prompts.js, practices.js, projects.js, community.js;
   все сущности разворачиваются из компактных описаний — так же, как их будет отдавать API.
   Модель данных = Prisma-схема (см. /admin → Схема).
   Все сущности генерируются из компактных описаний — так же,
   как их будет отдавать API. Модель данных = Prisma-схема (см. /admin → Схема).
   ========================================================= */
const COLORS=[["#6C8CFF","#B7A4FF"],["#57D1C9","#6C8CFF"],["#FF9A8B","#B7A4FF"],["#9CD6FF","#57D1C9"],["#C9A7FF","#FF9ACB"],["#7FE0B5","#9CD6FF"],["#F2C77A","#FF9A8B"],["#8FA2FF","#57D1C9"],["#B7A4FF","#6C8CFF"],["#FFB38A","#C9A7FF"]];
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const pal=s=>COLORS[hash(s)%COLORS.length];
const slugify=s=>s.toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/^-|-$/g,'');
