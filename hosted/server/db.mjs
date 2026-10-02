// Документы приложения — тот же интерфейс, что у хранилища Claude: doc(path).get/set/delete и список документов «папки».
// Доступ: data/users/<id>/… — только сам пользователь; media/… (опубликованные видео уроков) — читать могут все
// вошедшие, менять — только администраторы (переменная ADMIN_EMAILS).
import * as S from './store.mjs';
import { json, err, validPath, readJson } from './util.mjs';

const MAX_DOC = 4.5 * 1024 * 1024; // лимит запроса функции Netlify — 6 МБ
const isAdmin = user => (process.env.ADMIN_EMAILS || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean).includes(user.email);

function access(user, path, write) {
  const own = `data/users/${user.id}`;
  if (path === own || path.startsWith(own + '/')) return true;
  if (path.startsWith('media/')) return !write || isAdmin(user);
  return false;
}

export async function handleDb(req, user) {
  const url = new URL(req.url); const doc = url.searchParams.get('doc'); const col = url.searchParams.get('col');
  if (col != null) {
    if (req.method !== 'GET' || !validPath(col) || !access(user, col, false)) return err(400, 'forbidden');
    const prefix = 'd/' + col + '/'; const keys = (await S.list(prefix)).filter(k => !k.slice(prefix.length).includes('/'));
    const docs = await Promise.all(keys.map(async k => ({ id: k.slice(prefix.length), data: await S.get(k) })));
    return json({ docs: docs.filter(d => d.data != null) });
  }
  if (!validPath(doc)) return err(400, 'bad_path');
  if (!access(user, doc, req.method !== 'GET')) return err(400, 'forbidden');
  const key = 'd/' + doc;
  if (req.method === 'GET') { const data = await S.get(key); return json({ exists: data != null, data }); }
  if (req.method === 'PUT') { const data = await readJson(req, MAX_DOC); if (data === undefined) return err(400, 'empty'); await S.set(key, data); return json({ ok: true }); }
  if (req.method === 'DELETE') { await S.del(key); return json({ ok: true }); }
  return err(405, 'method');
}
