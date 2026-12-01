// Атаки на сервер своего хостинга — реальными запросами, как их сделал бы злоумышленник (без браузера и без кода сайта).
// Запуск: tests/security/t_server_attacks.sh  (SERVER=dev|node|cf — какой сервер, см. tests/scale/server.sh)
import crypto from 'node:crypto';
const BASE = (process.env.HOSTED_URL || 'http://localhost:8894/').replace(/\/$/, '');
let fails = 0; const results = [];
/* эмулятор Netlify Blobs (SERVER=dev) сам проверяет версию и пишет НЕ атомарно (между проверкой и записью есть await) —
   параллельные проверки лимитов на нём не показательны; на SQLite и D1 они проверяются по-настоящему */
const EMU = process.env.EMULATOR === '1';
const par = (name, ok, info) => EMU && !ok ? (console.log(`SKIP ${name} — эмулятор Blobs не атомарен`, JSON.stringify(info)), results.push(true)) : check(name, ok, info);
const check = (name, ok, info = '') => { results.push(ok); if (!ok) fails++; console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`, typeof info === 'string' ? info : JSON.stringify(info)); };
let ipN = 1; const freshIp = () => `10.99.${(ipN >> 8) & 255}.${ipN++ & 255}`;

async function api(method, path, { body, cookie, ip = '10.1.1.1', headers = {}, raw } = {}) {
  const h = { 'x-aia': '1', 'x-nf-client-connection-ip': ip, 'x-forwarded-for': ip, 'cf-connecting-ip': ip, ...headers };
  if (cookie) h.cookie = cookie; if (body !== undefined && typeof body !== 'string') h['content-type'] = 'application/json';
  const r = await fetch(BASE + '/api/' + path, { method, headers: h, body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body) });
  const text = await r.text(); let data = null; try { data = JSON.parse(text); } catch { }
  const sc = r.headers.get('set-cookie'); const m = sc && sc.match(/__Host-aia_s=([^;]*)/);
  return { status: r.status, data, text, setCookie: sc, cookie: m && m[1] ? '__Host-aia_s=' + m[1] : null };
}
// TOTP (RFC 6238) — как у приложения-аутентификатора
const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
const b32 = s => { let bits = ''; for (const c of s) bits += A.indexOf(c).toString(2).padStart(5, '0'); const out = []; for (let i = 0; i + 8 <= bits.length; i += 8) out.push(parseInt(bits.slice(i, i + 8), 2)); return Buffer.from(out); };
const totp = (secret, step = Math.floor(Date.now() / 30000)) => { const b = Buffer.alloc(8); b.writeBigUInt64BE(BigInt(step)); const h = crypto.createHmac('sha1', b32(secret)).update(b).digest(); const o = h[h.length - 1] & 15;
  return String(((h[o] & 127) << 24 | h[o + 1] << 16 | h[o + 2] << 8 | h[o + 3]) % 1e6).padStart(6, '0'); };
const sha = s => crypto.createHash('sha256').update(s).digest('hex');

async function signup(email, pw = 'Lunar-Otter-58x') { const ip = freshIp(); const r = await api('POST', 'auth/signup', { body: { email, password: pw, name: 'T', remember: true }, ip }); return { ...r, ip, email, pw, uid: r.data && r.data.user && r.data.user.id }; }
async function login(email, pw, totpCode, ip = freshIp()) { return api('POST', 'auth/login', { body: { email, password: pw, totp: totpCode, remember: true }, ip }); }
const accPath = uid => `data/users/${uid}/account`;
async function putDoc(cookie, doc, data, ip) { return api('PUT', 'db?doc=' + encodeURIComponent(doc), { body: data, cookie, ip }); }
async function getDoc(cookie, doc, ip) { return api('GET', 'db?doc=' + encodeURIComponent(doc), { cookie, ip }); }

const stamp = Date.now().toString(36);
const until = async (ms) => new Promise(r => setTimeout(r, ms));

// ---------- 1. подделка запроса с чужого сайта ----------
{
  const u = await signup(`csrf.${stamp}@example.com`);
  const r = await fetch(BASE + '/api/db?doc=' + encodeURIComponent(accPath(u.uid)), { method: 'PUT', headers: { cookie: u.cookie, 'content-type': 'text/plain' }, body: '{"x":1}' });
  check('запрос без заголовка X-AIA (как форма с чужого сайта) отклонён', r.status === 400 && (await r.json()).error === 'csrf');
  const o = await fetch(BASE + '/api/db', { method: 'OPTIONS', headers: { origin: 'https://evil.example', 'access-control-request-method': 'PUT', 'access-control-request-headers': 'x-aia' } });
  check('чужому сайту не разрешено слать X-AIA (нет CORS-разрешения)', !o.headers.get('access-control-allow-origin'), o.headers.get('access-control-allow-origin') || 'нет заголовка');
  check('cookie сеанса: HttpOnly, Secure, SameSite, __Host-', /HttpOnly/.test(u.setCookie) && /Secure/.test(u.setCookie) && /SameSite=Lax/.test(u.setCookie) && /^__Host-/.test(u.setCookie), u.setCookie.split(';').slice(1).join(';'));
}

// ---------- 2. чужие данные, обход путей ----------
{
  const a = await signup(`a.${stamp}@example.com`), b = await signup(`b.${stamp}@example.com`);
  await putDoc(a.cookie, `data/users/${a.uid}/state`, { secret: 'A' }, a.ip);
  const r1 = await getDoc(b.cookie, `data/users/${a.uid}/state`, b.ip);
  const r2 = await getDoc(b.cookie, `data/users/${b.uid}/../${a.uid}/state`, b.ip);
  const r3 = await api('GET', `db?col=${encodeURIComponent('data/users/' + a.uid)}`, { cookie: b.cookie, ip: b.ip });
  const r4 = await api('POST', 'db/batch', { body: { ops: [{ doc: `data/users/${a.uid}/state`, data: { pwned: 1 } }] }, cookie: b.cookie, ip: b.ip });
  const r5 = await getDoc(b.cookie, 'u/' + a.uid, b.ip);
  check('чужой документ не читается, «..» и служебные ключи отклонены, чужая запись отклонена',
    [r1, r2, r3, r4, r5].every(r => r.status === 400) && !JSON.stringify([r1, r2, r3, r4, r5].map(r => r.data)).includes('"A"'), [r1, r2, r3, r4, r5].map(r => r.data && r.data.error));
  const r6 = await putDoc(b.cookie, 'media/videos/x', { title: 'x' }, b.ip);
  check('обычный ученик не может публиковать в media/', r6.status === 400 && r6.data.error === 'forbidden');
}

// ---------- 3. администратор по адресу: «занять» адрес до администратора нельзя ----------
{
  const boss = await signup(`boss@example.com`);   // сервер запущен с ADMIN_EMAILS=boss@example.com и MAIL_SINK=1 (письма включены)
  const r = await putDoc(boss.cookie, 'media/videos/x', { title: 'чужой ролик' }, boss.ip);
  check('неподтверждённый адрес из ADMIN_EMAILS не даёт прав администратора', r.status === 400 && r.data && r.data.error === 'forbidden', r.data);
}

// ---------- 4. перебор пароля параллельными запросами ----------
{
  const v = await signup(`victim.${stamp}@example.com`);
  const rs = await Promise.all(Array.from({ length: 30 }, (_, i) => login(v.email, 'wrong-' + i, '', freshIp())));
  const tried = rs.filter(r => r.status === 401).length, blocked = rs.filter(r => r.status === 429).length;
  par('30 одновременных попыток подобрать пароль: проверено не больше 10, остальные заблокированы', tried <= 11 && blocked >= 19, { проверено: tried, заблокировано: blocked });
  const ok = await login(v.email, v.pw);
  par('во время блокировки не войти даже с верным паролем (не подсказываем, что пароль верный)', ok.status === 429);
}

// ---------- 5. украденный сеанс не позволяет навсегда захватить аккаунт ----------
{
  const u = await signup(`twofa.${stamp}@example.com`);
  const secret = 'JBSWY3DPEHPK3PXPJBSWY3DPEHPK3PXP', backup = ['AAAA-BBBB', 'CCCC-DDDD'];
  const acc0 = (await getDoc(u.cookie, accPath(u.uid), u.ip)).data.data || { email: u.email };
  const recov = { v: 1, salt: 's', wrapped: 'w', rsalt: 'ORIG', rwrapped: 'ORIGW' };
  // свежий сеанс (только что зарегистрировался) — включить 2FA и задать ключ восстановления можно
  const e1 = await putDoc(u.cookie, accPath(u.uid), { ...acc0, enc: recov, totp: { enabled: true, secret, backup: backup.map(c => sha(c.replace('-', ''))) } }, u.ip);
  check('включить 2FA и сохранить ключ восстановления — можно', e1.status === 200, e1.data);
  // «украденный» сеанс: вход с паролем и кодом, но спустя время (имитируем старый сеанс — снимаем свежесть через сервер нельзя, поэтому
  // берём сеанс, а затем ждём? — нет: проверяем через сеанс, созданный ДРУГИМ способом). Самый честный способ: старый сеанс = сеанс регистрации
  // после того, как истекли 15 минут, — в тесте ждать нельзя, поэтому сервер запущен с AIA_TEST_FRESH_MS=1500 (свежесть 1,5 с).
  await until(2000);
  const acc1 = (await getDoc(u.cookie, accPath(u.uid), u.ip)).data.data;
  const off = await putDoc(u.cookie, accPath(u.uid), { ...acc1, totp: { enabled: false } }, u.ip);
  check('старый сеанс: выключить 2FA без кода — отклонено', off.status === 400 && off.data.error === 'need_2fa_proof', off.data);
  const swap = await putDoc(u.cookie, accPath(u.uid), { ...acc1, enc: { ...recov, rsalt: 'EVIL', rwrapped: 'EVILW' } }, u.ip);
  check('старый сеанс: подменить ключ восстановления без пароля — отклонено', swap.status === 400 && swap.data.error === 'need_reauth', swap.data);
  const bat = await api('POST', 'db/batch', { body: { ops: [{ doc: accPath(u.uid), data: { ...acc1, totp: { enabled: false } } }] }, cookie: u.cookie, ip: u.ip });
  check('то же через пакетную запись — отклонено', bat.status === 200 && bat.data.results[0].ok === false && bat.data.results[0].error === 'need_2fa_proof', bat.data.results);
  const del = await api('DELETE', 'auth/account', { cookie: u.cookie, ip: u.ip });
  check('старый сеанс: удалить аккаунт без пароля — отклонено', del.status === 401 && del.data.error === 'need_reauth', del.data);
  const delDoc = await api('DELETE', 'db?doc=' + encodeURIComponent(accPath(u.uid)), { cookie: u.cookie, ip: u.ip });
  check('старый сеанс: стереть документ аккаунта — отклонено', delDoc.status === 400, delDoc.data);
  const consume = await putDoc(u.cookie, accPath(u.uid), { ...acc1, totp: { ...acc1.totp, backup: acc1.totp.backup.slice(1) } }, u.ip);
  check('вычеркнуть использованный резервный код — можно без подтверждения', consume.status === 200, consume.data);
  // подтверждение личности
  const badEl = await api('POST', 'auth/elevate', { body: { totp: '000000' }, cookie: u.cookie, ip: u.ip });
  check('подтверждение неверным кодом — отклонено', badEl.status === 401, badEl.data);
  const code = totp(secret);
  const el = await api('POST', 'auth/elevate', { body: { totp: code }, cookie: u.cookie, ip: u.ip });
  check('подтверждение верным кодом — принято', el.status === 200 && el.data.otp === true, el.data);
  const replay = await api('POST', 'auth/elevate', { body: { totp: code }, cookie: u.cookie, ip: u.ip });
  check('тот же код второй раз (повтор перехваченного кода) — отклонён', replay.status === 401, replay.data);
  const acc2 = (await getDoc(u.cookie, accPath(u.uid), u.ip)).data.data;
  const off2 = await putDoc(u.cookie, accPath(u.uid), { ...acc2, totp: { enabled: false } }, u.ip);
  check('после подтверждения кодом выключить 2FA — можно', off2.status === 200, off2.data);
  const swap2 = await putDoc(u.cookie, accPath(u.uid), { ...acc2, totp: { enabled: false }, enc: { ...recov, rsalt: 'NEW', rwrapped: 'NEWW' } }, u.ip);
  check('ключ восстановления без пароля — по-прежнему нельзя (код 2FA его не заменяет)', swap2.status === 400 && swap2.data.error === 'need_reauth', swap2.data);
  const pw = await api('POST', 'auth/elevate', { body: { password: u.pw }, cookie: u.cookie, ip: u.ip });
  const swap3 = await putDoc(u.cookie, accPath(u.uid), { ...acc2, totp: { enabled: false }, enc: { ...recov, rsalt: 'NEW', rwrapped: 'NEWW' } }, u.ip);
  check('после подтверждения паролем — новый ключ восстановления сохраняется', pw.status === 200 && swap3.status === 200, [pw.data, swap3.data]);
  // перебор пароля через форму подтверждения с украденного сеанса
  const u2 = await signup(`elev.${stamp}@example.com`);
  const tries = await Promise.all(Array.from({ length: 20 }, (_, i) => api('POST', 'auth/elevate', { body: { password: 'nope' + i }, cookie: u2.cookie, ip: u2.ip })));
  par('перебор пароля через подтверждение: не больше 10 попыток за 15 минут', tries.filter(r => r.status === 401).length <= 11 && tries.some(r => r.status === 429), tries.map(r => r.status).join(','));
  const pwTries = await Promise.all(Array.from({ length: 20 }, (_, i) => api('POST', 'auth/password', { body: { old: 'nope' + i, password: 'Another-Pass-77' }, cookie: u2.cookie, ip: u2.ip })));
  par('перебор старого пароля через смену пароля — ограничен', pwTries.some(r => r.status === 429), pwTries.map(r => r.status).join(','));
}

// ---------- 6. вход с 2FA: повтор того же кода ----------
{
  const u = await signup(`replay.${stamp}@example.com`); const secret = 'KRUGS4ZANFZSAYJAORSXG5BAMFXGI3ZA';
  const acc = (await getDoc(u.cookie, accPath(u.uid), u.ip)).data.data || {};
  await putDoc(u.cookie, accPath(u.uid), { ...acc, totp: { enabled: true, secret, backup: [] } }, u.ip);
  const code = totp(secret);
  const l1 = await login(u.email, u.pw, code); const l2 = await login(u.email, u.pw, code);
  check('вход с кодом 2FA: первый раз — да, тот же код повторно — нет', l1.status === 200 && l2.status === 401 && l2.data.error === 'bad_2fa', [l1.status, l2.data]);
}

// ---------- 7. выход и смена пароля действительно закрывают сеансы ----------
{
  const u = await signup(`sess.${stamp}@example.com`);
  const other = await login(u.email, u.pw);
  await api('POST', 'auth/logout', { cookie: u.cookie, ip: u.ip }); await until(50);
  const me1 = await api('GET', 'auth/me', { cookie: u.cookie, ip: u.ip });
  check('после выхода старая cookie не работает', me1.data && me1.data.user === null);
  const ch = await api('POST', 'auth/password', { body: { old: u.pw, password: 'Brand-New-Pass-91' }, cookie: other.cookie, ip: u.ip });
  const third = await login(u.email, 'Brand-New-Pass-91');
  await api('POST', 'auth/password', { body: { old: 'Brand-New-Pass-91', password: 'Third-Pass-Word-3' }, cookie: third.cookie, ip: u.ip });
  await until(11000);   // кэш сеансов в памяти экземпляра — до 10 секунд
  const me2 = await api('GET', 'auth/me', { cookie: other.cookie, ip: u.ip });
  check('смена пароля завершает другие сеансы (не позже чем через 10 с)', ch.status === 200 && me2.data && me2.data.user === null, me2.data);
}

// ---------- 8. дневной лимит вопросов к модели: параллельные запросы не проскакивают ----------
{
  const u = await signup(`ai.${stamp}@example.com`);
  const rs = await Promise.all(Array.from({ length: 12 }, (_, i) => api('POST', 'ai', { body: { turns: [{ role: 'user', content: 'q' + i }] }, cookie: u.cookie, ip: u.ip })));
  const ok = rs.filter(r => r.status === 200).length;
  par('12 одновременных вопросов при лимите 3 в день: ответов не больше 3', ok <= 3 && ok >= 1, { ответов: ok, коды: rs.map(r => r.status).join(',') });
}

// ---------- 8б. одновременная регистрация на один адрес ----------
{
  const email = `race.${stamp}@example.com`;
  const rs = await Promise.all(Array.from({ length: 6 }, () => api('POST', 'auth/signup', { body: { email, password: 'Lunar-Otter-58x', name: 'R' }, ip: freshIp() })));
  par('6 одновременных регистраций на один адрес: создан ровно один аккаунт', rs.filter(r => r.status === 200).length === 1, rs.map(r => r.status).join(','));
}

// ---------- 9. испорченный ввод не роняет сервер и не раскрывает внутренности ----------
{
  const r1 = await api('GET', 'auth/me', { headers: { cookie: '__Host-aia_s=%E0%A4%A' } });
  const r2 = await api('POST', 'auth/login', { body: '{"email":', ip: freshIp() });
  const r3 = await api('POST', 'auth/login', { body: JSON.stringify({ email: 'x@example.com', password: 'a'.repeat(9000) }), ip: freshIp() });
  const u = await signup(`big.${stamp}@example.com`);
  const r4 = await api('POST', 'db/batch', { body: { ops: Array.from({ length: 51 }, (_, i) => ({ doc: `data/users/${u.uid}/d${i}`, data: 1 })) }, cookie: u.cookie, ip: u.ip });
  const r5 = await api('POST', 'auth/login', { body: { email: { $ne: null }, password: { $gt: '' } }, ip: freshIp() });
  const leak = [r1, r2, r3, r4, r5].some(r => /at |Error:|stack|\.mjs|node_modules/.test(r.text));
  check('испорченная cookie, обрезанный JSON, огромное поле, 51 операция, объекты вместо строк — отказ без падения и без утечки',
    r1.status === 200 && r2.status === 400 && [400, 401, 413].includes(r3.status) && r4.status === 400 && [400, 401].includes(r5.status) && !leak,
    [r1.status, r2.status, r3.status, r4.status, r5.status]);
}

const n = results.length;
console.log(fails ? `SOME FAILED (${fails} из ${n})` : `ALL PASS (${n})`);
process.exit(fails ? 1 : 0);
