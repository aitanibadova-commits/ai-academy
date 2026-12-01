// Проверка ленивых модулей: какие места основного кода обращаются к именам, объявленным только в модулях «по требованию».
// Каждое такое место должно выполняться только после загрузки модуля (ROUTE_DATA, ensure, needData).
const fs = require('fs'), path = require('path');
const acorn = require(require('path').join(__dirname,'node_modules','acorn'));
const walk = require(require('path').join(__dirname,'node_modules','acorn-walk'));
const SRC = process.argv[2] || path.join(__dirname, '..', 'src');   /* по умолчанию — src рядом с tools */
const man = JSON.parse(fs.readFileSync(path.join(SRC, 'manifest.json')));
const parse = f => acorn.parse(fs.readFileSync(path.join(fs.existsSync(path.join(SRC, 'js')) ? path.join(SRC, 'js') : SRC, f), 'utf8'), { ecmaVersion: 'latest', locations: true });
const lazyNames = {};
for (const f of man.lazy || []) for (const st of parse(f).body) {
  if (st.type === 'FunctionDeclaration') lazyNames[st.id.name] = f;
  if (st.type === 'VariableDeclaration') st.declarations.forEach(d => d.id.type === 'Identifier' && (lazyNames[d.id.name] = f));
}
const eagerDecl = new Set();
for (const f of man.scripts) for (const st of parse(f).body) {
  if (st.type === 'FunctionDeclaration') eagerDecl.add(st.id.name);
  if (st.type === 'VariableDeclaration') st.declarations.forEach(d => d.id.type === 'Identifier' && eagerDecl.add(d.id.name));
}
const out = {};
for (const f of man.scripts) {
  walk.full(parse(f), n => { if (n.type === 'Identifier' && lazyNames[n.name] && !eagerDecl.has(n.name)) { const k = `${n.name} (${lazyNames[n.name]})`; (out[k] = out[k] || new Set()).add(f + ':' + n.loc.start.line); } });
}
for (const [k, v] of Object.entries(out)) console.log(k + '\n   ' + [...v].join('\n   '));
console.log(Object.keys(out).length ? '' : 'обращений к ленивым модулям из основного кода нет');
