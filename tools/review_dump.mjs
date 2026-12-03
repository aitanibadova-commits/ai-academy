// Выгрузка курса для ручной экспертной проверки: программа, затем каждый урок целиком (сценарий + расширение) в читаемом виде.
//   node tools/review_dump.mjs <курс> [ru|en] > out.txt
// Для ai-foundations выводит и pro-уроки (data/lessons/ai-foundations).
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); const D = path.join(ROOT, 'src/js/data');
const course = process.argv[2], lang = process.argv[3] || 'ru', en = lang === 'en';
const run = (f, ctx) => vm.runInNewContext(fs.readFileSync(f, 'utf8'), ctx);
// программа курса из courses.js
let defs = []; run(path.join(D, 'courses.js'), { hash: () => 0, slugify: s => s, console, PRO_MINS: {}, Object, Array, String, JSON, Math, Date, Set, Map, window: {}, COURSE_DEF: undefined, get COURSES() { return [] } });
const src = fs.readFileSync(path.join(D, 'courses.js'), 'utf8'); const m = src.match(new RegExp(`\\['${course}','([^']+)'[^\\[]*\\[[^\\]]*\\],\\[[^\\]]*\\],'[^']*','([^']*)',\\[([\\s\\S]*?)\\]\\]`));
if (m) { console.log(`# КУРС ${course}: ${m[1]}\n${m[2]}\n`); m[3].split(/',\s*'/).map(s => s.replace(/^\s*'|'\s*$/g, '')).forEach((mod, i) => console.log(`Модуль ${i + 1}. ${mod.replace('|', ': ').replace(/;/g, ' · ')}`)); console.log(''); }
const fmt = v => Array.isArray(v) ? v.map(x => Array.isArray(x) ? x.map(fmt).join(' | ') : (typeof x === 'object' && x ? JSON.stringify(x) : String(x))).join('\n  - ') : (typeof v === 'object' && v ? JSON.stringify(v) : String(v));
const sd = path.join(D, en ? 'scripts-en' : 'scripts', course), xd = path.join(D, en ? 'ext-en' : 'ext', course);
if (fs.existsSync(sd)) for (const f of fs.readdirSync(sd).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))) {
  let d = {}, x = {}; run(path.join(sd, f), { Content: { script: (id, v) => { d = v }, ext() {}, lesson() {} } });
  if (fs.existsSync(path.join(xd, f))) run(path.join(xd, f), { Content: { ext: (id, v) => { x = v }, script() {}, lesson() {} } });
  console.log(`\n================ ${course}-${f.replace('.js', '')} ================`);
  for (const k of ['lead', 'hook', 'learn']) if (d[k]) console.log(`[${k}] ${fmt(d[k])}`);
  (d.s || []).forEach(([t, b]) => console.log(`\n## ${t}\n${b}`));
  (d.sx || []).forEach(([t, b]) => console.log(`\n## (sx) ${t}\n${b}`));
  if (d.viz) console.log(`\n[viz] ${JSON.stringify(d.viz)}`);
  if (d.cs) console.log(`\n[кейс] ${d.cs.title}\n  до: ${d.cs.before}\n  после: ${d.cs.after}${d.cs.result ? '\n  итог: ' + d.cs.result : ''}`);
  if (d.err) console.log(`\n[ошибки]\n  - ${fmt(d.err)}`);
  if (d.why) console.log(`\n[почему] ${d.why}`);
  for (const [k, v] of Object.entries(x)) { if (k === 's') v.forEach(([t, b]) => console.log(`\n## (доп.) ${t}\n${b}`)); else console.log(`\n[доп. ${k}] ${fmt(v)}`); }
  (d.q || []).forEach((q, i) => console.log(`\nВ${i + 1}. ${q[0]}\n${q[1].map((o, j) => `  ${j === q[2] ? '✓' : ' '} ${o}`).join('\n')}\n  → ${q[3]}`));
}
if (course === 'ai-foundations') for (const f of fs.readdirSync(path.join(D, 'lessons/ai-foundations')).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))) {
  let t = '', d = {}; run(path.join(D, 'lessons/ai-foundations', f), { Content: { lesson: (tt, v) => { t = tt; d = v } } });
  const L = en ? d.en : d.ru, X = en ? d.x_en : d.x; console.log(`\n================ PRO ${f}: ${t} ================\n${JSON.stringify(L, null, 1)}\n--- расширение ---\n${JSON.stringify(X, null, 1)}`);
}
