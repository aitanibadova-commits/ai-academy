// Хранилище Netlify Blobs (встроено в Netlify, отдельный аккаунт не нужен). Подключается через store.mjs.
// Ключи:  u/<id> — пользователь · e/<sha256(email)> — индекс по email · s/<sha256(токена)> — сеанс
//         us/<id> — список сеансов пользователя · d/<путь> — документы приложения · rl/… — счётчики попыток · q/… — квоты AI
//         ev/<sha256(токена)>, evu/<id> — ссылка подтверждения почты · pr/<sha256(токена)>, pru/<id> — ссылка сброса пароля
import { getStore } from '@netlify/blobs';

let store = null;
const st = () => store || (store = getStore({ name: 'ai-academy', consistency: 'strong' }));

export const get = key => st().get(key, { type: 'json' });
export const set = (key, value) => st().setJSON(key, value);
// с версией (ETag): чтение → {data, etag} | null; запись с условием → {modified, etag}
//   onlyIfMatch — записать, только если документ не менялся с прочитанной версии (защита от затирания с другого устройства)
//   onlyIfNew   — записать, только если документа ещё нет
export async function getMeta(key) { const r = await st().getWithMetadata(key, { type: 'json' }); return r ? { data: r.data, etag: r.etag } : null; }
export async function setCond(key, value, cond = {}) {
  const o = cond.ifMatch ? { onlyIfMatch: cond.ifMatch } : cond.ifNew ? { onlyIfNew: true } : {};
  const r = await st().setJSON(key, value, o); return { modified: r ? r.modified !== false : true, etag: r && r.etag };
}
export const del = key => st().delete(key);
// список с версиями: [{key, etag}] — по ним сервер понимает, какие документы у браузера уже есть, не читая их
export async function listMeta(prefix) {
  const out = [];
  for await (const page of st().list({ prefix, paginate: true })) page.blobs.forEach(b => out.push({ key: b.key, etag: b.etag || '' }));
  return out;
}
export async function list(prefix) {
  const keys = [];
  for await (const page of st().list({ prefix, paginate: true })) page.blobs.forEach(b => keys.push(b.key));
  return keys;
}
// двоичные данные (озвучка): хранятся как есть, без JSON
export const getBuf = key => st().get(key, { type: 'arrayBuffer' });
export const setBuf = (key, buf) => st().set(key, buf);
