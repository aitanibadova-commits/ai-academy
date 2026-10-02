"use strict";
/* Доступ к каталогу */
const courseBy=s=>COURSES.find(c=>c.slug===s);
const allLessons=c=>c.modules.flatMap(m=>m.lessons);
const modelBy=s=>MODELS.find(m=>m.slug===s);
