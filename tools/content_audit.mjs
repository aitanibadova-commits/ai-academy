// Проверка образовательного контента (уроки RU/EN): структура, тесты, полнота перевода, терминология, упоминания моделей.
// Ничего не меняет — печатает отчёт и пишет docs/CONTENT_AUDIT.json. Запуск: node tools/content_audit.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const D = path.join(ROOT, 'src/js/data');
const lessons = []; const byId = new Map();
const rec = id => { if (!byId.has(id)) { const r = { id, course: id.replace(/-\d+-\d+$/, '') }; byId.set(id, r); lessons.push(r); } return byId.get(id); };
const files = dir => { const out = []; if (!fs.existsSync(dir)) return out; for (const c of fs.readdirSync(dir).sort()) { const p = path.join(dir, c); if (fs.statSync(p).isDirectory()) fs.readdirSync(p).filter(f => f.endsWith('.js')).forEach(f => out.push([c, f, path.join(p, f)])); } return out; };
/* id урока — по каталогу курсов (core/palette.js + data/courses.js дают LESSONS); файл pro-урока назван не по id, а по порядку */
const catCtx = { window: {}, document: { documentElement: { dataset: {} } }, localStorage: { getItem: () => null }, console };
vm.createContext(catCtx); for (const f of ['src/js/core/palette.js', 'src/js/data/courses.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), catCtx);
const LES_ALL = vm.runInContext('typeof LESSONS!=="undefined"?LESSONS:{}', catCtx); const idByTitle = {}; Object.values(LES_ALL).forEach(L => { idByTitle[L.course + '|' + L.title] = L.id; });   /* одинаковые названия бывают в разных курсах */
for (const [course, f, p] of files(path.join(D, 'lessons'))) vm.runInNewContext(fs.readFileSync(p, 'utf8'), { Content: { lesson: (title, data) => { const r = rec(idByTitle[course + '|' + title] || course + '-' + f.replace('.js', '')); r.title = title; r.pro = data; } } });
Object.values(LES_ALL).forEach(L => { rec(L.id).title = rec(L.id).title || L.title; });
for (const [dir, key] of [['scripts', 'script'], ['scripts-en', 'script_en'], ['ext', 'ext'], ['ext-en', 'ext_en']])
  for (const [course, f, p] of files(path.join(D, dir))) vm.runInNewContext(fs.readFileSync(p, 'utf8'), { Content: { script: (id, d) => { rec(id)[key] = d; }, ext: (id, d) => { rec(id)[key] = d; }, lesson() {} } });
const issues = { critical: [], high: [], medium: [], low: [] }; const add = (lvl, id, msg) => issues[lvl].push(`${id}: ${msg}`);
const allText = { ru: [], en: [] };
const walkText = (o, out) => { if (typeof o === 'string') out.push(o); else if (Array.isArray(o)) o.forEach(x => walkText(x, out)); else if (o && typeof o === 'object') Object.values(o).forEach(x => walkText(x, out)); };

function checkQuiz(id, list, where) {
  if (!Array.isArray(list)) return;
  const seen = new Set();
  list.forEach((q, i) => {
    if (!Array.isArray(q)) return add('high', id, `${where}[${i}] — не массив`);
    const [text, opts, correct, why] = q;
    if (!text || typeof text !== 'string') add('high', id, `${where}[${i}] без текста вопроса`);
    if (!Array.isArray(opts) || opts.length < 2) return add('critical', id, `${where}[${i}] меньше двух вариантов`);
    if (!Number.isInteger(correct) || correct < 0 || correct >= opts.length) add('critical', id, `${where}[${i}] индекс верного ответа ${correct} вне вариантов (${opts.length})`);
    if (new Set(opts.map(o => String(o).trim().toLowerCase())).size !== opts.length) add('high', id, `${where}[${i}] повторяющиеся варианты ответа`);
    if (opts.some(o => !String(o).trim())) add('high', id, `${where}[${i}] пустой вариант`);
    const k = String(text).trim().toLowerCase(); if (seen.has(k)) add('medium', id, `${where}[${i}] вопрос повторяется внутри урока`); seen.add(k);
    if (why == null || !String(why).trim()) add('low', id, `${where}[${i}] нет объяснения ответа`);
    const lens = opts.map(o => String(o).length); if (Math.max(...lens) > 2.6 * Math.min(...lens) + 20 && lens.indexOf(Math.max(...lens)) === correct) add('low', id, `${where}[${i}] верный ответ заметно длиннее остальных (подсказка по длине)`);
  });
}
const qIndex = new Map(); let generic = 0;
for (const L of lessons) {
  const P = L.pro || {}; const ru = P.ru || {}, en = P.en || {}, x = P.x || {}, xen = P.x_en || {}; const sc = L.script || {}, scEn = L.script_en || {};
  [ru, x, sc, L.ext || {}].forEach(o => walkText(o, allText.ru)); [en, xen, scEn, L.ext_en || {}].forEach(o => walkText(o, allText.en));
  const lead = ru.lead || sc.lead, secs = ru.s || sc.s;
  if (!lead) add('high', L.id, 'нет вступления (lead)');
  if (!Array.isArray(secs) || !secs.length) add('high', L.id, 'нет разделов теории');
  (secs || []).forEach((s, i) => { if (!Array.isArray(s) || !s[0] || !String(s[1] || '').trim()) add('high', L.id, `раздел ${i + 1} пустой`); else if (String(s[1]).length < 120) add('low', L.id, `раздел «${s[0]}» очень короткий (${String(s[1]).length} симв.)`); });
  // перевод
  const ruBase = L.pro ? ru : sc, enBase = L.pro ? en : scEn;
  if (!enBase || !Object.keys(enBase).length) add('high', L.id, 'нет английской версии');
  else {
    for (const k of Object.keys(ruBase)) if (!['mins', 'video', 'widget'].includes(k) && ruBase[k] != null && (enBase[k] == null || (Array.isArray(ruBase[k]) && Array.isArray(enBase[k]) && enBase[k].length < ruBase[k].length))) add('medium', L.id, `EN: поле «${k}» отсутствует или короче RU`);
    const cyr = JSON.stringify(enBase).match(/[А-Яа-яЁё]{4,}/g); if (cyr && cyr.length > 3) add('medium', L.id, `EN содержит русский текст: ${[...new Set(cyr)].slice(0, 4).join(', ')}`);
  }
  // тесты: у pro-уроков ru.quiz (+ x.quiz2), у остальных — q в сценарии
  const qRu = L.pro ? ru.quiz : (Array.isArray(sc.q) ? sc.q : null), qEn = L.pro ? en.quiz : (Array.isArray(scEn.q) ? scEn.q : null);
  checkQuiz(L.id, qRu, 'тест'); checkQuiz(L.id + ' EN', qEn, 'тест EN'); checkQuiz(L.id, x.quiz2, 'тест 2'); checkQuiz(L.id + ' EN', xen.quiz2, 'тест 2 EN');
  if (!Array.isArray(qRu) || !qRu.length) { generic++; add('high', L.id, 'нет своего теста — показывается общий вопрос-заглушка, одинаковый для всех таких уроков'); }
  if (Array.isArray(qRu) && Array.isArray(qEn)) { if (qRu.length !== qEn.length) add('medium', L.id, `тест RU ${qRu.length} вопр. / EN ${qEn.length}`); qRu.forEach((q, i) => { const e = qEn[i]; if (Array.isArray(q) && Array.isArray(e) && q[2] !== e[2]) add('critical', L.id, `тест: вопрос ${i + 1} — верный ответ RU №${q[2] + 1}, EN №${e[2] + 1}`); }); }
  (qRu || []).forEach(q => { if (!Array.isArray(q)) return; const k = String(q[0]).trim().toLowerCase(); if (!qIndex.has(k)) qIndex.set(k, []); qIndex.get(k).push(L.id); });
  if (L.pro && !ru.lab && !ru.tpl && !(x.micro || []).length) add('low', L.id, 'нет практического задания');
}
for (const [q, ids] of qIndex) if (ids.length > 1) add('medium', ids.join(', '), `одинаковый вопрос теста в разных уроках: «${q.slice(0, 70)}»`);
// одинаковые и почти одинаковые названия уроков
const norm = t => String(t).toLowerCase().replace(/[^a-zа-яё0-9 ]/gi, '').replace(/\s+/g, ' ').trim();
const byTitle = new Map(); lessons.filter(L => L.title).forEach(L => { const k = norm(L.title); byTitle.set(k, [...(byTitle.get(k) || []), L.id]); });
for (const [t, ids] of byTitle) if (ids.length > 1) add('medium', ids.join(', '), `одинаковое название урока «${t}»`);
// терминология (RU): варианты написания одного понятия
const RU = allText.ru.join('\n');
const TERMS = [['промпт', /промпт/gi, /промт(?!е?р)/gi], ['нейросеть', /нейросет/gi, /нейронн\w* сет/gi], ['чат-бот', /чат-бот/gi, /чатбот/gi], ['датасет', /датасет/gi, /дата-сет/gi], ['онлайн', /онлайн/gi, /он-лайн/gi]];
const terms = TERMS.map(([n, a, b]) => ({ term: n, main: (RU.match(a) || []).length, variant: (RU.match(b) || []).length, variantRe: String(b) }));
terms.forEach(t => { if (t.variant && t.variant < t.main / 5) add('low', 'терминология', `«${t.term}»: основное написание ${t.main} раз, вариант ${t.variantRe} — ${t.variant}`); });
// упоминания конкретных версий моделей — сведения устаревают, их нужно сверять
const MODEL_RE = /\b(GPT-?\d(?:\.\d)?o?(?:-mini|-turbo)?|o\d(?:-mini|-pro)?|Claude \d(?:\.\d)?(?: (?:Opus|Sonnet|Haiku))?|(?:Opus|Sonnet|Haiku) \d(?:\.\d)?|Gemini \d(?:\.\d)?(?: (?:Pro|Flash|Ultra))?|Llama \d(?:\.\d)?|Mistral \w+|DeepSeek[- ]?[RV]\d|Qwen ?\d(?:\.\d)?|Grok ?\d)\b/g;
const models = {}; for (const L of lessons) { const t = []; walkText([L.pro, L.script, L.ext], t); for (const m of t.join(' ').match(MODEL_RE) || []) { models[m] = models[m] || new Set(); models[m].add(L.id); } }
const modelMentions = Object.fromEntries(Object.entries(models).map(([k, v]) => [k, { lessons: v.size, sample: [...v].slice(0, 3) }]).sort((a, b) => b[1].lessons - a[1].lessons));
const perCourse = {}; lessons.forEach(L => { const c = perCourse[L.course] = perCourse[L.course] || { lessons: 0, quizQ: 0, noQuiz: 0, pro: 0 }; c.lessons++; const q = L.pro ? (L.pro.ru || {}).quiz : (L.script || {}).q; if (Array.isArray(q) && q.length) c.quizQ += q.length; else c.noQuiz++; if (L.pro) c.pro++; });
const report = { lessons: lessons.length, genericQuizLessons: generic, perCourse, counts: Object.fromEntries(Object.entries(issues).map(([k, v]) => [k, v.length])), issues, terms, modelMentions };
fs.writeFileSync(path.join(ROOT, 'docs/CONTENT_AUDIT.json'), JSON.stringify(report, null, 1));
console.log('уроков:', lessons.length, '· замечаний:', report.counts);
for (const lvl of ['critical', 'high', 'medium']) issues[lvl].slice(0, 25).forEach(s => console.log(lvl.toUpperCase(), s));
console.log('терминология:', JSON.stringify(terms));
console.log('версии моделей в уроках:', JSON.stringify(Object.fromEntries(Object.entries(modelMentions).slice(0, 25).map(([k, v]) => [k, v.lessons]))));
