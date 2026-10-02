/* =========================================================
   УРОК: метаданные и помощники, нужные до загрузки плеера урока (быстрый старт).
   Этапы урока (PHASES_FOR, theorySteps, phaseRaw…) — в core/lesson-phases.js, грузится вместе с плеером.
   ========================================================= */

/* ---------- LessonContent ---------- */
const proX=L=>{ if(!L||L.course!=='ai-foundations'||typeof PRO_X==='undefined'||!PRO_X[L.title]) return null; return lessonLang(L)==='en'&&PRO_X_EN[L.title]?PRO_X_EN[L.title]:PRO_X[L.title] };
/* длительность pro-уроков считается при сборке (data/lesson-index.js → LESSON_META.mins) и применяется в core/content.js */
/* Каталог настоящих записей уроков. Пусто, пока видео не опубликованы: никаких выдуманных src.
   Формат: { [lessonId]: { sources:{mp4, hls}, poster, duration, chapters:[{t,title}], transcript:[{t,text}] } } */
const LESSON_MEDIA={};
const fmtT=s=>{ s=Math.max(0,Math.floor(+s||0)); const h=Math.floor(s/3600), m=Math.floor(s%3600/60), x=s%60; return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0') };
const nextLessonOf=L=>{ const ls=allLessons(findCourse(L.course)); return ls[ls.findIndex(x=>x.id===L.id)+1]||null };
const lessonByTitle=(t,slug)=>Object.values(LESSONS).find(l=>l.title===t&&(!slug||l.course===slug));
const uid7=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);

function lessonType(L){ if(!isPro(L)) return 'short'; if(lessonMeta(L)?.capstone) return 'capstone'; return [1,2].includes(L.module)?'practical':'deep' }
const PH_DEF={intro:['Старт','Start'],video:['Видеоурок','Video lesson'],theory:['Теория','Theory'],deep:['Глубже','Go deeper'],podcast:['Подкаст','Podcast'],check:['Проверка','Check'],practice:['Тренажёр','Practice'],lab:['Лабораторная','Lab'],summary:['Итоги','Wrap-up']};
const phName=(L,k)=>k==='practice'&&lessonType(L)==='practical'?tx('Попробуйте сами','Try it first'):tx(...PH_DEF[k]);
