#!/usr/bin/env node
/* Проверка расширений видеоуроков (src/js/data/ext/**): структура и объёмы по tools/EXT_GUIDE.md.
   Запуск: node tools/check_ext.js [курс]; код выхода 1 при ошибках. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', 'src', 'js', 'data', 'ext'); const only = process.argv[2];
let errors = 0, warns = 0, files = 0, total = 0; const len = s => String(s || '').length;
function check(file) {
  const rel = path.relative(ROOT, file); const got = [];
  try { new Function('Content', fs.readFileSync(file, 'utf8'))({ ext: (id, d) => got.push([id, d]) }); } catch (e) { console.log(`✖ ${rel}: не выполняется — ${e.message}`); errors++; return; }
  const E = m => { console.log(`✖ ${rel}: ${m}`); errors++; }, W = m => { console.log(`⚠ ${rel}: ${m}`); warns++; };
  if (got.length !== 1) return E('должен быть ровно один вызов Content.ext');
  const [id, d] = got[0]; const want = rel.replace(/\.js$/, '').replace(/[\\/]/, '-'); if (id !== want) E(`id «${id}», а должен быть «${want}»`);
  const pairs = (arr, k, a, b, h1, h2, t1, t2) => { if (!Array.isArray(arr) || arr.length < a || arr.length > b) return E(`${k}: нужно ${a}–${b}`);
    arr.forEach(([h, t], i) => { if (len(h) < h1 || len(h) > h2) E(`${k}[${i}] заголовок/вопрос: ${len(h)} (${h1}–${h2})`); if (len(t) < t1 || len(t) > t2) E(`${k}[${i}] текст: ${len(t)} (${t1}–${t2})`); }); };
  pairs(d.s, 's', 5, 6, 3, 42, 330, 720);
  if (!d.walk) E('нет walk'); else { if (len(d.walk.title) < 10 || len(d.walk.title) > 70) E('walk.title 10–70'); if (len(d.walk.task) < 120 || len(d.walk.task) > 400) E(`walk.task ${len(d.walk.task)} (120–400)`); pairs(d.walk.steps, 'walk.steps', 4, 5, 3, 42, 220, 520); }
  pairs(d.faq, 'faq', 3, 4, 15, 120, 200, 520);
  const n = [...(d.s || []).map(x => x[1]), d.walk && d.walk.task, ...((d.walk && d.walk.steps) || []).map(x => x[1]), ...(d.faq || []).flat()].join(' ').length;
  total += n; if (n < 4800) W(`озвучки ${n} знаков — меньше ~5 минут`);
  const all = JSON.stringify(d); const pct = all.match(/\d+(?:[.,]\d+)?\s?%/g); if (pct) W(`проценты (${pct.slice(0, 3).join(', ')}) — только как пример настройки, не статистика`);
  if (/исследовани[ея] показ|по данным (исследован|опрос)|согласно исследован/i.test(all)) W('похоже на ссылку на исследование — уберите');
  files++;
}
const walk = dir => fs.readdirSync(dir).forEach(f => { const p = path.join(dir, f); if (fs.statSync(p).isDirectory()) { if (!only || f === only) walk(p); } else if (/\d+-\d+\.js$/.test(f)) check(p); });
if (fs.existsSync(ROOT)) walk(ROOT);
console.log(`\nфайлов: ${files} · ошибок: ${errors} · предупреждений: ${warns} · озвучки ≈ ${Math.round(total / 1000)} тыс. знаков`);
process.exit(errors ? 1 : 0);
