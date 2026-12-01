// Документы приложения — тот же интерфейс, что у хранилища Claude: doc(path).get/set/delete и список документов «папки».
// Доступ: data/users/<id>/… — только сам пользователь; media/… (опубликованные видео уроков) — читать могут все
// вошедшие, менять — только администраторы (переменная ADMIN_EMAILS).
// Экономия вызовов функций и чтений хранилища (каждый запрос к /api — один вызов функции Netlify):
//   • POST /api/db/batch — до 50 изменений одним запросом (браузер копит изменения и шлёт пачкой);
//   • GET ?col=…&prefix=a_,b_&limit=&after= — только документы с нужными префиксами и по страницам, а не вся папка;
//   • версии (ETag): ответ на чтение несёт etag; запись с If-Match не затрёт изменения, сделанные с другого устройства
//     (ответ 409 conflict с текущей версией — браузер объединяет и повторяет).
import * as S from './store.mjs';
import { json, err, validPath, readJson } from './util.mjs';
import { elevatedNow } from './auth.mjs';

const MAX_DOC = 4.5 * 1024 * 1024; // лимит запроса функции Netlify — 6 МБ
const MAX_OPS = 50, MAX_LIMIT = 1000, DEF_LIMIT = 500;
/* Администратор (может менять опубликованные видео media/…):
   • ADMIN_IDS — id пользователей (надёжнее всего: id выдаёт сервер, его нельзя «занять» заранее);
   • ADMIN_EMAILS — адреса; но если на сайте включены письма, адрес должен быть ПОДТВЕРЖДЁН — иначе любой, кто
     зарегистрируется с адресом администратора раньше него, получил бы права администратора. */
const list = v => (v || '').split(',').map(s => s.trim()).filter(Boolean);
const mailOn = () => !!((process.env.SMTP_USER && process.env.SMTP_PASS) || process.env.RESEND_API_KEY || process.env.MAIL_SINK === '1');
const isAdmin = user => list(process.env.ADMIN_IDS).includes(user.id) ||
  (list(process.env.ADMIN_EMAILS).map(s => s.toLowerCase()).includes(user.email) && (user.verified || !mailOn()));

export function access(user, path, write) {
  const own = `data/users/${user.id}`;
  if (path === own || path.startsWith(own + '/')) return true;
  if (path.startsWith('media/')) return !write || isAdmin(user);
  return false;
}
const validPrefix = p => p === '' || /^[A-Za-z0-9_\-.:@]{1,60}$/.test(p);

/* чтение одного документа с версией */
export async function readDoc(doc) { const r = await S.getMeta('d/' + doc); return r && r.data != null ? { exists: true, data: r.data, etag: r.etag } : { exists: false, data: null }; }

/* Документ аккаунта хранит то, что защищает вход: двухфакторную защиту (секрет, резервные коды) и ключ восстановления.
   Менять это может только тот, кто недавно подтвердил личность (см. elevated в auth.mjs), а не любой обладатель сеанса:
   иначе украденный сеанс позволял бы выключить 2FA или подложить свой ключ восстановления и сбросить им пароль. */
const ACCOUNT = /^data\/users\/[^/]+\/account$/;
const subset = (a, b) => Array.isArray(a) && Array.isArray(b) && a.every(x => b.includes(x));
async function guardAccount(op, c) {
  if (!ACCOUNT.test(op.doc)) return null;
  const cur = await S.get('d/' + op.doc); if (!cur) return null;           /* первое создание аккаунта */
  const next = op.del ? {} : (op.data && typeof op.data === 'object' ? op.data : {});
  const ct = cur.totp || {}, nt = next.totp || {};
  if (ct.enabled) {
    const same = nt.enabled && nt.secret === ct.secret && (subset(nt.backup || [], ct.backup || []));   /* вычеркнуть использованный код — можно */
    if (!same && !(await elevatedNow(c, { otp: true }))) return 'need_2fa_proof';
  }
  const ce = cur.enc || {}, ne = next.enc || {};
  if (ce.rwrapped && (ne.rwrapped !== ce.rwrapped || ne.rsalt !== ce.rsalt) && !(await elevatedNow(c, { pw: true }))) return 'need_reauth';
  return null;
}

/* одна операция записи: set (с условием версии) или удаление */
async function writeOp(op, c) {
  const key = 'd/' + op.doc;
  if (c) { const g = await guardAccount(op, c); if (g) return { ok: false, error: g }; }
  if (op.del) { await S.del(key); return { ok: true }; }
  if (op.data === undefined) return { ok: false, error: 'empty' };
  const cond = op.ifMatch ? { ifMatch: op.ifMatch } : op.ifNew ? { ifNew: true } : {};
  const r = await S.setCond(key, op.data, cond);
  if (!r.modified) { const cur = await readDoc(op.doc); return { ok: false, error: 'conflict', ...cur }; }
  return { ok: true, etag: r.etag };
}

/* список документов папки: по префиксам, отсортировано по имени, страница limit после ключа after.
   known — {id: начало ETag} документов, которые уже лежат у браузера (IndexedDB): если версия на сервере та же,
   документ не читается и не отправляется, вместо него — {id, etag, same:1}. Запуск приложения у ученика с сотнями
   черновиков стоит одно чтение списка вместо сотни чтений документов. */
const etagKey = e => String(e || '').replace(/^W\//, '').replace(/"/g, '').slice(0, 16);
export async function listDocs(col, prefixes, limit, after, known) {
  const base = 'd/' + col + '/';
  const meta = new Map();
  for (const p of prefixes.length ? prefixes : ['']) (await S.listMeta(base + p)).forEach(b => { if (!b.key.slice(base.length).includes('/')) meta.set(b.key.slice(base.length), b.etag); });
  let ids = [...meta.keys()].sort(); if (after) ids = ids.filter(id => id > after);
  const page = ids.slice(0, limit), next = ids.length > limit ? page[page.length - 1] : null;
  const docs = await Promise.all(page.map(async id => {
    const e = meta.get(id); if (known && e && known[id] && known[id] === etagKey(e)) return { id, etag: e, same: 1 };
    const r = await S.getMeta(base + id); return r && r.data != null ? { id, data: r.data, etag: r.etag } : null; }));
  return { docs: docs.filter(Boolean), next };
}
export const parsePrefixes = s => (s ? String(s).split(',').map(x => x.trim()).filter((x, i, a) => a.indexOf(x) === i) : []);

/* Защита от лавины запросов одного ученика (зациклившаяся вкладка, скрипт). Счётчик — в памяти экземпляра сервера,
   поэтому на Netlify/Cloudflare (много экземпляров) это не строгий лимит, а предохранитель; строгие лимиты — у входа и модели. */
const RATE = new Map(), RATE_N = 240, RATE_WIN = 60e3;
function tooFast(uid) { const t = Date.now(); let r = RATE.get(uid); if (!r || t - r.t > RATE_WIN) { r = { t, n: 0 }; RATE.set(uid, r); if (RATE.size > 20000) RATE.clear(); } return ++r.n > RATE_N; }

export async function handleDb(req, user, sub = '', c = null) {
  if (tooFast(user.id)) return err(429, 'too_many');
  const url = new URL(req.url);
  if (sub === 'batch') {
    if (req.method !== 'POST') return err(405, 'method');
    const body = await readJson(req, MAX_DOC); const ops = body && Array.isArray(body.ops) ? body.ops : null;
    if (!ops || !ops.length || ops.length > MAX_OPS) return err(400, 'bad_batch');
    for (const op of ops) { if (!op || !validPath(op.doc)) return err(400, 'bad_path'); if (!access(user, op.doc, true)) return err(400, 'forbidden'); }
    const results = await Promise.all(ops.map(op => writeOp(op, c).catch(e => ({ ok: false, error: 'server' }))));
    return json({ results });
  }
  const doc = url.searchParams.get('doc'); const col = url.searchParams.get('col');
  if (col != null) {
    if (req.method !== 'GET' || !validPath(col) || !access(user, col, false)) return err(400, 'forbidden');
    const prefixes = parsePrefixes(url.searchParams.get('prefix')); if (!prefixes.every(validPrefix) || prefixes.length > 10) return err(400, 'bad_prefix');
    const limit = Math.min(MAX_LIMIT, Math.max(1, +url.searchParams.get('limit') || DEF_LIMIT)); const after = url.searchParams.get('after') || '';
    return json(await listDocs(col, prefixes, limit, after));
  }
  if (!validPath(doc)) return err(400, 'bad_path');
  if (!access(user, doc, req.method !== 'GET')) return err(400, 'forbidden');
  if (req.method === 'GET') return json(await readDoc(doc));
  if (req.method === 'PUT') {
    const data = await readJson(req, MAX_DOC); if (data === undefined) return err(400, 'empty');
    const r = await writeOp({ doc, data, ifMatch: req.headers.get('if-match') || undefined, ifNew: req.headers.get('if-none-match') === '*' }, c);
    return r.ok ? json({ ok: true, etag: r.etag }) : r.error === 'conflict' ? json(r, 409) : err(400, r.error);
  }
  if (req.method === 'DELETE') { const g = await guardAccount({ doc, del: true }, c); if (g) return err(400, g); await S.del('d/' + doc); return json({ ok: true }); }
  return err(405, 'method');
}
