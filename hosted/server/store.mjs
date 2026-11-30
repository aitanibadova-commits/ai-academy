// Хранилище сервера — один интерфейс, три реализации (код API одинаковый на всех площадках):
//   • Netlify Blobs  — store-netlify.mjs (по умолчанию; сайт на Netlify);
//   • SQLite         — store-sql.mjs + node:sqlite (свой Node-сервер: node.mjs, Docker);
//   • Cloudflare D1  — store-sql.mjs + привязка D1 (Cloudflare Workers: cloudflare/worker.mjs).
// Точка входа площадки вызывает useStore(...) до первого запроса; если не вызвала — берётся Netlify Blobs.
// Интерфейс: get/set/del — JSON по ключу; getMeta/setCond — с версией (ETag) и условной записью;
// list/listMeta — ключи по префиксу; getBuf/setBuf — двоичные данные.
let impl = null, loading = null;
export function useStore(s) { impl = s; }
const I = () => impl || loading || (loading = import('./store-netlify.mjs').then(m => (impl = m)));

export const get = async key => (await I()).get(key);
export const set = async (key, value) => (await I()).set(key, value);
export const getMeta = async key => (await I()).getMeta(key);
export const setCond = async (key, value, cond = {}) => (await I()).setCond(key, value, cond);
export const del = async key => (await I()).del(key);
export const listMeta = async prefix => (await I()).listMeta(prefix);
export const list = async prefix => (await I()).list(prefix);
export const getBuf = async key => (await I()).getBuf(key);
export const setBuf = async (key, buf) => (await I()).setBuf(key, buf);
