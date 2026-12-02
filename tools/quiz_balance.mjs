// Тесты уроков: неверные варианты ответа не должны быть заметно короче верного — иначе тест проходится выбором
// самого длинного ответа. Инструмент выгружает вопросы и применяет переписанные варианты (верный ответ, его номер
// и объяснение не трогаются). Правки вносятся точечной заменой строк в исходных файлах, форматирование сохраняется.
//   node tools/quiz_balance.mjs stats                — доля вопросов, где верный ответ самый длинный
//   node tools/quiz_balance.mjs dump <курс|pro> [lim] — вопросы с подсказкой по длине (RU и EN рядом)
//   node tools/quiz_balance.mjs apply <правки.json>   — {"ключ":{"ru":{"номер варианта":"текст"},"en":{…}}}
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const D = path.join(ROOT, 'src/js/data');

function load() {
  const items = [];   // {key, course, ru:{file,q}, en:{file,q}}
  const run = (file, ctx) => vm.runInNewContext(fs.readFileSync(file, 'utf8'), ctx);
  for (const c of fs.readdirSync(path.join(D, 'scripts')).sort()) for (const f of fs.readdirSync(path.join(D, 'scripts', c)).sort()) {
    const fr = path.join(D, 'scripts', c, f), fe = path.join(D, 'scripts-en', c, f); let ru = [], en = [];
    run(fr, { Content: { script: (id, d) => { ru = d.q || []; }, ext() {}, lesson() {} } });
    if (fs.existsSync(fe)) run(fe, { Content: { script: (id, d) => { en = d.q || []; }, ext() {}, lesson() {} } });
    ru.forEach((q, i) => items.push({ key: `${c}/${f}#q${i}`, course: c, ru: { file: fr, q }, en: en[i] ? { file: fe, q: en[i] } : null }));
  }
  for (const f of fs.readdirSync(path.join(D, 'lessons/ai-foundations')).sort()) {
    const fp = path.join(D, 'lessons/ai-foundations', f); let d = {};
    run(fp, { Content: { lesson: (t, x) => { d = x; } } });
    for (const [kr, ke, tag] of [['ru.quiz', 'en.quiz', 'quiz'], ['x.quiz2', 'x_en.quiz2', 'quiz2']]) {
      const g = p => p.split('.').reduce((o, k) => o && o[k], d) || [];
      const ru = g(kr), en = g(ke);
      ru.forEach((q, i) => items.push({ key: `pro/${f}#${tag}${i}`, course: 'pro', ru: { file: fp, q }, en: en[i] ? { file: fp, q: en[i], en: true } : null }));
    }
  }
  return items;
}
const longest = q => { const L = q[1].map(o => String(o).length); return L[q[2]] > Math.max(...L.filter((_, i) => i !== q[2])); };
const cmd = process.argv[2];
if (cmd === 'stats') {
  const it = load(); const by = {}; let n = 0, b = 0, bEn = 0, nEn = 0;
  it.forEach(x => { n++; const l = longest(x.ru.q); if (l) b++; by[x.course] = by[x.course] || [0, 0]; by[x.course][0]++; if (l) by[x.course][1]++; if (x.en) { nEn++; if (longest(x.en.q)) bEn++; } });
  console.log(`RU: верный ответ самый длинный в ${b} из ${n} (${Math.round(b / n * 100)} %) · EN: ${bEn} из ${nEn} (${Math.round(bEn / nEn * 100)} %)`);
  console.log(Object.entries(by).map(([k, v]) => `${k} ${v[1]}/${v[0]}`).join(' · '));
} else if (cmd === 'dump') {
  const lim = +process.argv[4] || 1e9;
  load().filter(x => x.course === process.argv[3] && (longest(x.ru.q) || (x.en && longest(x.en.q)))).slice(0, lim).forEach(x => {
    const show = q => q[1].map((o, i) => `${i === q[2] ? '✓' : ' '}${i}(${String(o).length}) ${o}`).join('\n   ');
    console.log(`## ${x.key}\nRU ${x.ru.q[0]}\n   ${show(x.ru.q)}`); if (x.en) console.log(`EN ${x.en.q[0]}\n   ${show(x.en.q)}`);
  });
} else if (cmd === 'left') {
  // компактно: только языки, где верный ответ всё ещё самый длинный; «✓N» — верный, в скобках длина
  load().filter(x => x.course === process.argv[3]).forEach(x => {
    const ls = [['RU', x.ru.q], ['EN', x.en && x.en.q]].filter(([, q]) => q && longest(q)); if (!ls.length) return;
    console.log('#' + x.key); ls.forEach(([l, q]) => console.log(l, q[0], '|', q[1].map((o, i) => `${i === q[2] ? '✓' : ''}${i}(${String(o).length}):${o}`).join(' | ')));
  });
} else if (cmd === 'second') {
  // верный ответ — второй по длине: кандидаты, где ближайший более короткий неверный вариант легко удлинить
  const rank = q => { const L = q[1].map(o => String(o).length); return L.filter(l => l > L[q[2]]).length; };
  const near = q => { const L = q[1].map(o => String(o).length); let bi = -1; L.forEach((l, i) => { if (i !== q[2] && l <= L[q[2]] && (bi < 0 || l > L[bi])) bi = i; }); return bi; };
  const lim = +process.argv[4] || 1e9; let n = 0;
  load().filter(x => x.course === process.argv[3] && rank(x.ru.q) === 1 && x.en && rank(x.en.q) === 1).forEach(x => {
    if (n++ >= lim) return; console.log('#' + x.key);
    [['RU', x.ru.q], ['EN', x.en.q]].forEach(([l, q]) => { const i = near(q); console.log(l, q[0], '| ✓', String(q[1][q[2]]).length, q[1][q[2]], '| удлинить', i, `(${String(q[1][i]).length}):`, q[1][i]); });
  });
} else if (cmd === 'apply') {
  const edits = JSON.parse(fs.readFileSync(process.argv[3], 'utf8')); const items = new Map(load().map(x => [x.key, x]));
  const texts = {}; const get = f => texts[f] ?? (texts[f] = fs.readFileSync(f, 'utf8'));
  let ok = 0, miss = [];
  for (const [key, e] of Object.entries(edits)) {
    const it = items.get(key); if (!it) { miss.push(key + ': нет вопроса'); continue; }
    for (const lang of ['ru', 'en']) {
      if (!e[lang]) continue; const side = it[lang]; if (!side) { miss.push(key + ': нет ' + lang); continue; }
      let s = get(side.file); const qs = JSON.stringify(side.q[0]); let at = s.indexOf(qs);
      if (lang === 'en' && side.en) { /* pro-урок: английский тест — в том же файле после русского; ищем последнее вхождение */ at = s.lastIndexOf(qs); }
      if (at < 0) { miss.push(`${key} ${lang}: вопрос не найден в файле`); continue; }
      for (const [idx, nt] of Object.entries(e[lang])) {
        const i = +idx; if (i === side.q[2]) { miss.push(`${key} ${lang}: попытка изменить верный ответ ${i}`); continue; }
        const old = JSON.stringify(side.q[1][i]); const p = s.indexOf(old, at);
        if (p < 0 || p - at > 4000) { miss.push(`${key} ${lang}: вариант ${i} не найден`); continue; }
        s = s.slice(0, p) + JSON.stringify(String(nt)) + s.slice(p + old.length); ok++;
      }
      texts[side.file] = s;
    }
  }
  for (const [f, s] of Object.entries(texts)) { try { vm.runInNewContext(s, { Content: { script() {}, ext() {}, lesson() {} } }); fs.writeFileSync(f, s); } catch (err) { miss.push(f + ': файл сломался бы — не записан: ' + err.message); } }
  console.log(`заменено вариантов: ${ok}`); miss.forEach(m => console.log('!', m));
}
