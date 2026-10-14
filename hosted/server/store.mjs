// Хранилище: Netlify Blobs (встроено в Netlify, отдельный аккаунт не нужен).
// Ключи:  u/<id> — пользователь · e/<sha256(email)> — индекс по email · s/<sha256(токена)> — сеанс
//         us/<id> — список сеансов пользователя · d/<путь> — документы приложения · rl/… — счётчики попыток · q/… — квоты AI
//         ev/<sha256(токена)>, evu/<id> — ссылка подтверждения почты · pr/<sha256(токена)>, pru/<id> — ссылка сброса пароля
import { getStore } from '@netlify/blobs';

let store = null;
const st = () => store || (store = getStore({ name: 'ai-academy', consistency: 'strong' }));

export const get = key => st().get(key, { type: 'json' });
export const set = (key, value) => st().setJSON(key, value);
export const del = key => st().delete(key);
export async function list(prefix) {
  const keys = [];
  for await (const page of st().list({ prefix, paginate: true })) page.blobs.forEach(b => keys.push(b.key));
  return keys;
}
// двоичные данные (озвучка): хранятся как есть, без JSON
export const getBuf = key => st().get(key, { type: 'arrayBuffer' });
export const setBuf = (key, buf) => st().set(key, buf);
