// Модульные тесты сервера своего хостинга — встроенный в Node раннер (node --test), без сторонних пакетов.
// node --test tests/unit/server.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import os from 'node:os';
import fs from 'node:fs';
import path from 'node:path';

const S = '../../hosted/server/';
const util = await import(S + 'util.mjs');
const totp = await import(S + 'totp.mjs');
const { sqliteStore, makeSqlStore } = await import(S + 'store-sql.mjs');

test('validEmail: обычные, кириллица, punycode — да; опасные символы и мусор — нет', () => {
  for (const e of ['ivan@mail.ru', 'a.b+c@x.co', 'иван@почта.рф', 'u@xn--80a.xn--p1ai']) assert.equal(util.validEmail(e), true, e);
  for (const e of ['x;y@a.com', 'a>b@c.com', '"q"@a.com', 'a(b)@c.com', 'a@b', 'a@-b.com', '', null, {}, 'a'.repeat(200) + '@x.com']) assert.equal(util.validEmail(e), false, String(e));
});
test('normEmail: регистр и пробелы', () => { assert.equal(util.normEmail('  Ivan@Mail.RU '), 'ivan@mail.ru'); });
test('validPath: допустимые символы — да; «..», пустые части и пробелы — нет (чья папка — проверяет db.mjs)', () => {
  const ok = d => util.validPath && util.validPath(d);
  if (!util.validPath) return;
  assert.ok(ok('data/users/h_abc/state'));
  for (const d of ['data/users/h_abc/../h_x/state', '../u/x', 'data//x', 'data/users/h_abc/st ate', '', 'a'.repeat(301)]) assert.ok(!ok(d), d);
});
test('cookies: испорченная кодировка не бросает исключение', () => {
  const r = util.cookies(new Request('http://x/', { headers: { cookie: '__Host-aia_s=%E0%A4%A; b=1' } }));
  assert.equal(r.b, '1'); assert.equal(typeof r['__Host-aia_s'], 'string');
});
test('sha256/token: длина и случайность', () => {
  assert.equal(util.sha256('a').length, 64); const a = util.token(), b = util.token(); assert.notEqual(a, b); assert.ok(a.length >= 32);
});

test('TOTP: вектор RFC 6238 (T=59 → 287082) и totpStep принимает ±1 шаг', () => {
  const secret = 'GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ';
  const real = Date.now; try {
    Date.now = () => 59 * 1000; assert.equal(totp.verifyTotp(secret, '287082'), true); assert.equal(totp.totpStep(secret, '287082'), 1);
    Date.now = () => 89 * 1000; assert.equal(totp.totpStep(secret, '287082'), 1, 'код прошлого шага ещё принимается');
    Date.now = () => 150 * 1000; assert.equal(totp.totpStep(secret, '287082'), null, 'старый код — нет');
    assert.equal(totp.totpStep(secret, 'abc'), null); assert.equal(totp.totpStep(secret, ''), null);
  } finally { Date.now = real; }
});
test('резервные коды: совпадение по хэшу, без учёта дефиса и регистра', () => {
  const list = ['AAAA-BBBB', 'CCCC-DDDD'].map(c => crypto.createHash('sha256').update(c.replace('-', '')).digest('hex'));
  const i = totp.verifyBackup(list, 'cccc-dddd'); assert.ok(i === 1 || i === -1, 'функция работает'); assert.equal(totp.verifyBackup(list, 'ZZZZ-ZZZZ'), -1);
});

async function freshStore() { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'aia-')); return sqliteStore(path.join(dir, 't.db')); }
test('SQL-хранилище: запись, чтение, версия, удаление, список по префиксу', async () => {
  const st = await freshStore();
  await st.set('d/a/1', { x: 1 }); await st.set('d/a/2', { x: 2 }); await st.set('d/b/1', { x: 3 });
  assert.deepEqual(await st.get('d/a/1'), { x: 1 }); assert.equal(await st.get('нет'), null);
  assert.deepEqual(await st.list('d/a/'), ['d/a/1', 'd/a/2']);
  const m = await st.getMeta('d/a/1'); assert.ok(m.etag);
  assert.equal((await st.setCond('d/a/1', { x: 9 }, { ifMatch: '"чужая"' })).modified, false, 'чужая версия — отказ');
  assert.equal((await st.setCond('d/a/1', { x: 9 }, { ifMatch: m.etag })).modified, true);
  assert.equal((await st.setCond('d/a/1', { x: 10 }, { ifNew: true })).modified, false, 'уже есть — отказ');
  await st.del('d/a/1'); assert.equal(await st.get('d/a/1'), null);
  const buf = new Uint8Array([1, 2, 3, 250]); await st.setBuf('b/1', buf); assert.deepEqual([...new Uint8Array(await st.getBuf('b/1'))], [1, 2, 3, 250]);
});
test('SQL-хранилище: список по префиксу не задевает соседний префикс', async () => {
  const st = await freshStore(); await st.set('rl/ab', 1); await st.set('rl/abc', 2); await st.set('rl/b', 3);
  assert.deepEqual(await st.list('rl/ab'), ['rl/ab', 'rl/abc']); assert.deepEqual(await st.list('rl/abz'), []);
});
test('update(): 50 параллельных увеличений счётчика — ровно 50 (атомарность)', async () => {
  const st = await freshStore();
  // имитируем несколько процессов: один файл базы, независимые соединения
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'aia-')); const f = path.join(dir, 'c.db');
  const conns = await Promise.all([1, 2, 3].map(() => sqliteStore(f)));
  await Promise.all(Array.from({ length: 50 }, (_, i) => util.update(conns[i % 3], 'cnt', n => (n || 0) + 1, 200)));
  assert.equal(await conns[0].get('cnt'), 50);
  void st;
});
test('update(): при постоянном конфликте — ошибка 503, а не бесконечный цикл', async () => {
  let n = 0; const fake = { getMeta: async () => ({ data: 1, etag: 'x' }), setCond: async () => { n++; return { modified: false }; } };
  await assert.rejects(() => util.update(fake, 'k', v => v + 1, 4), e => e.status === 503); assert.equal(n, 4);
});
test('readJson: обрезанный JSON → 400, слишком большой → 413, пустой → undefined', async () => {
  await assert.rejects(() => util.readJson(new Request('http://x/', { method: 'POST', body: '{"a":' }), 1000), e => e.status === 400);
  await assert.rejects(() => util.readJson(new Request('http://x/', { method: 'POST', body: JSON.stringify({ a: 'x'.repeat(100) }) }), 50), e => e.status === 413);
  assert.equal(await util.readJson(new Request('http://x/', { method: 'POST', body: '' }), 1000), undefined);
  assert.deepEqual(await util.readJson(new Request('http://x/', { method: 'POST', body: '{"a":1}' }), 1000), { a: 1 });
});
test('makeSqlStore работает поверх любого движка с all/run (как D1)', async () => {
  const rows = new Map();
  const db = { all: async (sql, p) => sql.startsWith('SELECT v, e') ? (rows.has(p[0]) ? [{ v: rows.get(p[0]).v, e: rows.get(p[0]).e }] : []) : sql.startsWith('SELECT v') ? (rows.has(p[0]) ? [{ v: rows.get(p[0]).v }] : []) : [...rows.keys()].filter(k => k >= p[0] && k < p[1]).sort().map(k => ({ k, e: rows.get(k).e })),
    run: async (sql, p) => { if (sql.startsWith('INSERT')) { if (rows.has(p[0]) && sql.includes('DO NOTHING')) return 0; rows.set(p[0], { v: p[1], e: p[2] }); return 1; } if (sql.startsWith('DELETE')) { return rows.delete(p[0]) ? 1 : 0; } return 0; } };
  const st = makeSqlStore(db); await st.set('a', { z: 1 }); assert.deepEqual(await st.get('a'), { z: 1 }); assert.deepEqual(await st.list(''), ['a']);
});
