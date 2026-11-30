// Хранилище на SQL — одна таблица «ключ → значение + версия». Работает поверх двух движков:
//   • node:sqlite (встроен в Node.js 22+, без сторонних пакетов) — свой сервер, см. node.mjs;
//   • Cloudflare D1 (SQLite в облаке Cloudflare) — см. cloudflare/worker.mjs.
// Почему так, а не таблицы под каждую сущность: весь код API уже написан под «ключ → JSON» (Netlify Blobs), и одна
// таблица с первичным ключом даёт то же самое: чтение и запись по ключу — один поиск по индексу, список по префиксу —
// один проход по диапазону индекса (k >= 'префикс' AND k < 'префикс￿'), а не перебор всей базы.
// Версия (ETag) меняется при каждой записи; условная запись — одним SQL-оператором, поэтому две одновременные записи
// одного документа не затрут друг друга (вторая получит conflict, браузер объединит и повторит).
import crypto from 'node:crypto';

export const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v BLOB, e TEXT NOT NULL, t INTEGER NOT NULL) WITHOUT ROWID`,
];
const newTag = () => '"' + crypto.randomBytes(9).toString('base64url') + '"';
const END = '￿';

/* db — тонкий слой над движком:  all(sql, params) → строки;  run(sql, params) → число изменённых строк */
export function makeSqlStore(db) {
  const enc = v => JSON.stringify(v);
  const dec = v => v == null ? null : JSON.parse(typeof v === 'string' ? v : new TextDecoder().decode(v));
  const one = async (sql, p) => (await db.all(sql, p))[0] || null;
  const S = {
    async get(key) { const r = await one('SELECT v FROM kv WHERE k = ?', [key]); return r ? dec(r.v) : null; },
    async set(key, value) { await S.setCond(key, value); },
    async getMeta(key) { const r = await one('SELECT v, e FROM kv WHERE k = ?', [key]); return r ? { data: dec(r.v), etag: r.e } : null; },
    async setCond(key, value, cond = {}) {
      const e = newTag(), v = enc(value), t = Date.now(); let n;
      if (cond.ifMatch) n = await db.run('UPDATE kv SET v = ?, e = ?, t = ? WHERE k = ? AND e = ?', [v, e, t, key, cond.ifMatch]);
      else if (cond.ifNew) n = await db.run('INSERT INTO kv (k, v, e, t) VALUES (?, ?, ?, ?) ON CONFLICT(k) DO NOTHING', [key, v, e, t]);
      else n = await db.run('INSERT INTO kv (k, v, e, t) VALUES (?, ?, ?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v, e = excluded.e, t = excluded.t', [key, v, e, t]);
      return n > 0 ? { modified: true, etag: e } : { modified: false };
    },
    async del(key) { await db.run('DELETE FROM kv WHERE k = ?', [key]); },
    async listMeta(prefix) { return (await db.all('SELECT k, e FROM kv WHERE k >= ? AND k < ? ORDER BY k', [prefix, prefix + END])).map(r => ({ key: r.k, etag: r.e })); },
    async list(prefix) { return (await db.all('SELECT k FROM kv WHERE k >= ? AND k < ? ORDER BY k', [prefix, prefix + END])).map(r => r.k); },
    async getBuf(key) { const r = await one('SELECT v FROM kv WHERE k = ?', [key]); if (!r || r.v == null) return null;
      const u = typeof r.v === 'string' ? new TextEncoder().encode(r.v) : r.v instanceof ArrayBuffer ? new Uint8Array(r.v) : new Uint8Array(r.v);
      return u.buffer.slice(u.byteOffset, u.byteOffset + u.byteLength); },
    async setBuf(key, buf) { const b = buf instanceof ArrayBuffer ? new Uint8Array(buf) : new Uint8Array(buf.buffer || buf, buf.byteOffset || 0, buf.byteLength);
      await db.run('INSERT INTO kv (k, v, e, t) VALUES (?, ?, ?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v, e = excluded.e, t = excluded.t', [key, b, newTag(), Date.now()]); },
  };
  return S;
}

/* node:sqlite — файл базы на диске. WAL: читатели не ждут писателя; busy_timeout: несколько процессов сервера
   (кластер по ядрам процессора) пишут в один файл по очереди, а не падают с «database is locked». */
export async function sqliteStore(file) {
  const { DatabaseSync } = await import('node:sqlite');
  const d = new DatabaseSync(file);
  d.exec('PRAGMA journal_mode = WAL; PRAGMA synchronous = NORMAL; PRAGMA busy_timeout = 10000; PRAGMA cache_size = -32000;');
  SCHEMA.forEach(s => d.exec(s));
  const cache = new Map(); const prep = sql => cache.get(sql) || (cache.set(sql, d.prepare(sql)), cache.get(sql));
  return makeSqlStore({
    all: async (sql, p) => prep(sql).all(...p),
    run: async (sql, p) => Number(prep(sql).run(...p).changes),
  });
}

/* Cloudflare D1 — привязка env.DB из wrangler.toml */
export function d1Store(D1) {
  return makeSqlStore({
    all: async (sql, p) => (await D1.prepare(sql).bind(...p).all()).results,
    run: async (sql, p) => (await D1.prepare(sql).bind(...p).run()).meta.changes,
  });
}
