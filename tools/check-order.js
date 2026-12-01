// Проверка порядка загрузки: ни один оператор верхнего уровня при выполнении не должен читать
// имя, которое объявлено позже (в следующем файле или ниже по тексту для const/let).
// Тела функций не учитываются, кроме немедленно вызываемых и колбэков forEach/map/… при загрузке.
const fs = require('fs'), path = require('path');
const acorn = require(require('path').join(__dirname,'node_modules','acorn'));
const walk = require(require('path').join(__dirname,'node_modules','acorn-walk'));
const SRC = process.argv[2] || path.join(__dirname, '..', 'src');   /* по умолчанию — src рядом с tools */
const order = JSON.parse(fs.readFileSync(path.join(SRC, 'manifest.json'))).scripts;
const LAZY_CB = /^(addEventListener|setTimeout|setInterval|then|catch|onStatus|onChange|requestAnimationFrame|sub|onLeave|defineProperty)$/;
const files = order.map(f => ({ f, ast: acorn.parse(fs.readFileSync(path.join(fs.existsSync(path.join(SRC, 'js')) ? path.join(SRC, 'js') : SRC, f), 'utf8'), { ecmaVersion: 'latest', locations: true }) }));
// все объявления: имя -> {file index, stmt index, hoisted, node}
const decl = {};
files.forEach((F, fi) => F.ast.body.forEach((st, si) => {
  const add = (n, hoisted) => { if (!decl[n]) decl[n] = { fi, si, hoisted, st }; };
  if (st.type === 'FunctionDeclaration') add(st.id.name, true);
  if (st.type === 'VariableDeclaration') st.declarations.forEach(d => d.id.type === 'Identifier' && add(d.id.name, false));
}));
function eagerRefs(node, out, seenFns) {
  const visit = (n, eager) => {
    if (!n || typeof n.type !== 'string') return;
    if (/Function/.test(n.type)) return; // вложенные функции не выполняются, пока их не вызовут
    if (n.type === 'Identifier') { out.add(n.name); return; }
    if (n.type === 'MemberExpression') { visit(n.object, eager); if (n.computed) visit(n.property, eager); return; }
    if (n.type === 'Property') { if (n.computed) visit(n.key, eager); if (n.method || n.kind !== 'init') return; visit(n.value, false); return; }
    if (n.type === 'MethodDefinition' || n.type === 'PropertyDefinition') return;
    if (n.type === 'CallExpression' || n.type === 'NewExpression') {
      const cal = n.callee; const name = cal.type === 'MemberExpression' && !cal.computed ? cal.property.name : cal.type === 'Identifier' ? cal.name : '';
      if (/Function/.test(cal.type)) visit(cal.body, true); else visit(cal, eager);
      n.arguments.forEach(a => /Function/.test(a.type) ? (LAZY_CB.test(name) ? null : visit(a.body, true)) : visit(a, eager));
      return;
    }
    if (n.type === 'TemplateLiteral' || n.type === 'TaggedTemplateExpression') { for (const k in n) if (n[k] && typeof n[k] === 'object') [].concat(n[k]).forEach(x => visit(x, eager)); return; }
    for (const k in n) { if (k === 'loc' || k === 'start' || k === 'end') continue; const v = n[k]; if (v && typeof v === 'object') [].concat(v).forEach(x => x && typeof x.type === 'string' && visit(x, eager)); }
  };
  visit(node, true);
}
let bad = 0;
files.forEach((F, fi) => F.ast.body.forEach((st, si) => {
  // объявление функции само по себе ничего не выполняет
  if (st.type === 'FunctionDeclaration') return;
  const refs = new Set();
  if (st.type === 'VariableDeclaration') st.declarations.forEach(d => d.init && (/Function/.test(d.init.type) ? null : eagerRefs(d.init, refs)));
  else eagerRefs(st, refs);
  // транзитивно: имена функций, вызванных при загрузке
  const queue = [...refs]; const seen = new Set();
  while (queue.length) { const n = queue.pop(); if (seen.has(n)) continue; seen.add(n); const d = decl[n]; if (!d) continue;
    if (d.st.type === 'FunctionDeclaration') { const r2 = new Set(); eagerRefs(d.st.body, r2); r2.forEach(x => { refs.add(x); queue.push(x); }); } }
  for (const n of refs) { const d = decl[n]; if (!d) continue;
    const ok = d.fi < fi || (d.fi === fi && (d.hoisted || d.si < si)) || (d.fi === fi && d.si === si);
    if (!ok) { bad++; console.log(`${F.f}:${st.loc.start.line} читает «${n}» до объявления (${files[d.fi].f}:${d.st.loc.start.line})`); } }
}));
console.log(bad ? `нарушений: ${bad}` : 'порядок загрузки корректен');
process.exit(bad ? 1 : 0);
