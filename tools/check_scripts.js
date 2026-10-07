#!/usr/bin/env node
/* Проверка сценариев видеоуроков (src/js/data/scripts/**): структура, объёмы, допустимые схемы.
   Запуск: node tools/check_scripts.js [курс]   — печатает ошибки (✖) и предупреждения (⚠); код выхода 1 при ошибках.
   Правила совпадают с инструкцией для авторов сценариев (tools/SCRIPT_GUIDE.md). */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', 'src', 'js', 'data', 'scripts');
const only = process.argv[2];
let errors = 0, warns = 0, files = 0, chars = 0;
const len = s => String(s || '').length;
function check(file) {
  const rel = path.relative(ROOT, file); const src = fs.readFileSync(file, 'utf8'); const got = [];
  const Content = { script: (id, d) => got.push([id, d]) };
  try { new Function('Content', src)(Content); } catch (e) { console.log(`✖ ${rel}: не выполняется — ${e.message}`); errors++; return; }
  const E = m => { console.log(`✖ ${rel}: ${m}`); errors++; }, W = m => { console.log(`⚠ ${rel}: ${m}`); warns++; };
  if (got.length !== 1) return E('должен быть ровно один вызов Content.script');
  const [id, d] = got[0]; const want = rel.replace(/\.js$/, '').replace(/[\\/]/, '-');
  if (id !== want) E(`id «${id}», а по имени файла должен быть «${want}»`);
  const str = (k, a, b) => { if (typeof d[k] !== 'string') return E(`${k}: нужна строка`); if (len(d[k]) < a || len(d[k]) > b) E(`${k}: ${len(d[k])} знаков (нужно ${a}–${b})`); };
  str('lead', 150, 520); str('hook', 140, 560); str('why', 120, 480);
  if (!Array.isArray(d.learn) || d.learn.length !== 3) E('learn: нужно ровно 3 пункта'); else d.learn.forEach((x, i) => { if (len(x) < 30 || len(x) > 160) E(`learn[${i}]: ${len(x)} знаков (30–160)`); });
  const sec = (arr, k, a, b) => { if (!Array.isArray(arr) || arr.length < a || arr.length > b) return E(`${k}: нужно ${a}–${b} разделов`);
    arr.forEach(([h, p], i) => { if (len(h) < 3 || len(h) > 42) E(`${k}[${i}] заголовок: ${len(h)} знаков (3–42)`); if (len(p) < 260 || len(p) > 720) E(`${k}[${i}] «${h}»: текст ${len(p)} знаков (260–720)`); }); };
  sec(d.s, 's', 6, 8); sec(d.sx || [], 'sx', 0, 2);
  if (!Array.isArray(d.viz) || d.viz.length < 2 || d.viz.length > 3) E('viz: нужно 2–3 схемы');
  else d.viz.forEach((v, i) => { const t = `viz[${i}] (${v.kind})`;
    if (len(v.title) < 5 || len(v.title) > 70) E(`${t}: title ${len(v.title)} знаков (5–70)`);
    if (v.kind === 'flow') { if (!Array.isArray(v.steps) || v.steps.length < 3 || v.steps.length > 5) E(`${t}: steps — 3–5 шагов`); else v.steps.forEach((x, j) => len(x) > 70 && E(`${t}: шаг ${j} длиннее 70`)); }
    else if (v.kind === 'split') { if (len(v.bad) < 20 || len(v.bad) > 320 || len(v.good) < 40 || len(v.good) > 420) E(`${t}: bad 20–320, good 40–420 (сейчас ${len(v.bad)}/${len(v.good)})`); if (v.note && len(v.note) > 160) E(`${t}: note длиннее 160`); }
    else if (v.kind === 'table') { if (!Array.isArray(v.head) || v.head.length < 2 || v.head.length > 4) E(`${t}: head — 2–4 колонки`); else if (!Array.isArray(v.rows) || v.rows.length < 3 || v.rows.length > 5 || v.rows.some(r => r.length !== v.head.length || r.some(c => len(c) > 70))) E(`${t}: rows — 3–5 строк по числу колонок, ячейка ≤ 70`); }
    else if (v.kind === 'code') { if (len(v.text) < 40 || len(v.text) > 700 || String(v.text).split('\n').length > 13) E(`${t}: text 40–700 знаков и ≤ 13 строк`); }
    else E(`${t}: допустимы только flow, split, table, code`); });
  if (!d.cs || ['title', 'before', 'after', 'result'].some(k => len(d.cs[k]) < (k === 'title' ? 5 : 60) || len(d.cs[k]) > (k === 'title' ? 70 : 320))) E('cs: title 5–70, before/after/result 60–320');
  else if (!/^Пример/.test(d.cs.title)) W('cs.title лучше начинать с «Пример:» — это иллюстрация, а не реальный кейс');
  if (!Array.isArray(d.err) || d.err.length !== 4) E('err: нужно ровно 4 ошибки'); else d.err.forEach((x, i) => (len(x) < 25 || len(x) > 170) && E(`err[${i}]: ${len(x)} знаков (25–170)`));
  const all = JSON.stringify(d); chars += [d.lead, d.hook, d.why, ...d.s.map(x => x[1]), ...(d.sx || []).map(x => x[1])].join(' ').length;
  const pct = all.match(/\d+(?:[.,]\d+)?\s?%/g); if (pct) W(`проценты в тексте (${pct.slice(0, 4).join(', ')}) — допустимы только как пример настройки/порога, не как статистика`);
  if (/исследовани[ея] показ|по данным|согласно исследован|статистик[аи] показ/i.test(all)) W('похоже на ссылку на исследование/статистику — уберите или переформулируйте без цифр');
  if (/\$\s?\d|\d\s?(руб|₽|долл)/i.test(all)) W('цены/суммы — проверьте, что это явный пример, а не факт о тарифах');
  files++;
}
const walk = dir => fs.readdirSync(dir).forEach(f => { const p = path.join(dir, f); if (fs.statSync(p).isDirectory()) { if (!only || f === only) walk(p); } else if (/\d+-\d+\.js$/.test(f)) check(p); });
if (fs.existsSync(ROOT)) walk(ROOT);
console.log(`\nфайлов: ${files} · ошибок: ${errors} · предупреждений: ${warns} · текста озвучки ≈ ${Math.round(chars / 1000)} тыс. знаков`);
process.exit(errors ? 1 : 0);
