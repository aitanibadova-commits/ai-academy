// Нагрузочный тест API своего хостинга (hosted/server) на ЛОКАЛЬНОМ сервере dev.mjs — это НЕ тест Netlify.
// Что моделируется: N виртуальных учеников, у каждого — типичный сеанс, снятый сетевым профилем клиента
// (tests/scale/net_profile.py): запуск приложения одним запросом /api/boot, несколько пакетов изменений /api/db/batch,
// одно чтение документа. Регистрация (scrypt — самая дорогая операция сервера) меряется отдельно.
// Каждый виртуальный ученик ходит со своего «адреса» (заголовок x-nf-client-connection-ip), чтобы защита от подбора
// пароля не путала их друг с другом.
//
// Ограничения — честно:
//  • сервер, хранилище (эмулятор Netlify Blobs на диске) и генератор нагрузки работают на одной машине с 2 ядрами;
//  • «одновременно» — это не больше CONC открытых запросов в каждый момент; N — число полных сеансов за прогон;
//  • реальная бесплатная инфраструктура (Netlify Functions + Blobs) масштабируется иначе: там нет одного процесса,
//    зато есть месячный лимит кредитов — его считаем отдельно, в отчёте docs/SCALE.md.
//
// Запуск: tests/scale/load_api.sh   (уровни: LEVELS=100,1000,10000; аккаунтов не больше ACCOUNTS=1000)
import fs from 'node:fs';

const BASE = (process.env.HOSTED_URL || 'http://localhost:8893/').replace(/\/$/, '');
const LEVELS = (process.env.LEVELS || '100,1000,10000').split(',').map(Number);
const ACCOUNTS = +(process.env.ACCOUNTS || 1000);
const CONC = +(process.env.CONC || 200);
const SRV_PID = +(process.env.SRV_PID || 0);
const DELTA = process.env.DELTA !== '0';   // 0 — каждый запуск полный (как до оптимизации)
const ek = e => String(e || '').replace(/^W\//, '').replace(/"/g, '').slice(0, 16);
const OUT = process.env.OUT || new URL('./out_load.json', import.meta.url).pathname;

const pct = (a, p) => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y); return Math.round(s[Math.min(s.length - 1, Math.floor(p / 100 * s.length))]); };
// процессы сервера: сам SRV_PID и все его потомки (кластер Node — по процессу на ядро, wrangler → workerd)
const tree = () => { if (!SRV_PID) return []; const kids = new Map(); for (const d of fs.readdirSync('/proc')) { if (!/^\d+$/.test(d)) continue; try { const pp = +fs.readFileSync(`/proc/${d}/stat`, 'utf8').split(') ')[1].split(' ')[1]; (kids.get(pp) || kids.set(pp, []).get(pp)).push(+d); } catch {} }
  const out = [], st = [SRV_PID]; while (st.length) { const p = st.pop(); out.push(p); (kids.get(p) || []).forEach(c => st.push(c)); } return out; };
const cpuMs = () => { if (!SRV_PID) return null; let t = 0; for (const p of tree()) { try { const f = fs.readFileSync(`/proc/${p}/stat`, 'utf8').split(') ')[1].split(' '); t += (+f[11] + +f[12]) * 10; } catch {} } return t; };
const rss = () => { if (!SRV_PID) return null; let t = 0; for (const p of tree()) { try { t += +fs.readFileSync(`/proc/${p}/status`, 'utf8').match(/VmRSS:\s+(\d+)/)[1]; } catch {} } return Math.round(t / 1024); };
const ipOf = i => `10.${(i >> 16) & 255}.${(i >> 8) & 255}.${i & 255}`;

async function req(method, path, { body, cookie, ip, stats, kind }) {
  const h = { 'x-aia': '1', 'x-nf-client-connection-ip': ip, 'x-forwarded-for': ip, 'cf-connecting-ip': ip };   /* свой сервер берёт адрес из X-Forwarded-For (TRUST_PROXY=1), Worker — из CF-Connecting-IP */
  if (cookie) h.cookie = cookie; if (body !== undefined) h['content-type'] = 'application/json';
  const t0 = performance.now(); let status = 0, data = null, setCookie = null;
  try {
    const r = await fetch(BASE + '/api/' + path, { method, headers: h, body: body === undefined ? undefined : JSON.stringify(body) });
    status = r.status; setCookie = r.headers.get('set-cookie'); data = await r.json().catch(() => null);
  } catch (e) { status = -1; data = { error: String(e.cause?.code || e.message) }; }
  const ms = performance.now() - t0;
  if (stats) { const s = stats[kind] || (stats[kind] = { n: 0, err: 0, lat: [], codes: {} }); s.n++; s.lat.push(ms); s.codes[status] = (s.codes[status] || 0) + 1; if (status < 200 || status >= 300) s.err++; }
  return { status, data, setCookie, ms };
}

// пул: не больше CONC задач одновременно
async function pool(n, conc, fn) {
  let next = 0; const workers = Array.from({ length: Math.min(conc, n) }, async () => { while (next < n) { const i = next++; await fn(i); } });
  await Promise.all(workers);
}

async function createAccounts(k) {
  const stats = {}; const accounts = []; const t0 = performance.now(); const c0 = cpuMs();
  await pool(k, 8, async i => {
    const email = `load.${Date.now().toString(36)}.${i}@example.com`;
    const r = await req('POST', 'auth/signup', { body: { email, password: 'Kx7#mPq2vLr9!' + i, name: 'Load ' + i, remember: true }, ip: ipOf(60000 + i), stats, kind: 'POST auth/signup' });
    const m = r.setCookie && r.setCookie.match(/__Host-aia_s=([^;]+)/);
    if (m) accounts.push({ cookie: '__Host-aia_s=' + m[1], i, known: {} });
  });
  const wall = performance.now() - t0, cpu = cpuMs() != null ? cpuMs() - c0 : null;
  const s = stats['POST auth/signup'];
  return { accounts, report: { created: accounts.length, wall_s: +(wall / 1000).toFixed(1), per_s: +(accounts.length / (wall / 1000)).toFixed(1),
    p50: pct(s.lat, 50), p95: pct(s.lat, 95), errors: s.err, codes: s.codes, server_cpu_ms_per_signup: cpu != null ? Math.round(cpu / Math.max(1, accounts.length)) : null } };
}

// один сеанс ученика: запуск → 3 пакета изменений (как 3 урока) → чтение документа
async function session(vu, acc, stats) {
  const ip = ipOf(vu), cookie = acc.cookie;   /* имена документов как у настоящего ученика: по уроку, а не по сеансу */
  const L = n => `l${(vu * 3 + n) % 173}`;
  // повторный запуск, как у настоящего браузера: версии документов, которые уже есть на «устройстве», уходят на сервер
  const known = DELTA && acc.uid && Object.keys(acc.known).length ? acc.known : null;
  const b = known ? await req('POST', 'boot', { body: { docs: ['account', 'state', 'security'], list: ['work_', 'file_'], known, kuid: acc.uid }, cookie, ip, stats, kind: 'GET boot' })
                  : await req('GET', 'boot?docs=account,state,security&list=work_,file_', { cookie, ip, stats, kind: 'GET boot' });
  if (b.status !== 200 || !b.data || !b.data.user) return false;
  acc.uid = b.data.user.id; const docs = (b.data.list && b.data.list.docs) || [];
  docs.forEach(d => { if (d.same) stats.__reused = (stats.__reused || 0) + 1; else stats.__sent = (stats.__sent || 0) + 1; if (d.etag) acc.known[d.id] = ek(d.etag); });
  for (let lesson = 1; lesson <= 3; lesson++) {
    const ops = [
      { doc: `data/users/${b.data.user.id}/work_${L(lesson)}`, data: { notes: 'Заметка ' + lesson + ' '.repeat(200), updated: Date.now() } },
      { doc: `data/users/${b.data.user.id}/work_${L(lesson)}_practice`, data: { answer: 'ответ'.repeat(40), updated: Date.now() } },
      { doc: `data/users/${b.data.user.id}/quiz_${L(lesson)}`, data: { score: 3, at: Date.now() } }];
    const r = await req('POST', 'db/batch', { body: { ops }, cookie, ip, stats, kind: 'POST db/batch' });
    if (r.status !== 200) return false;
    (r.data.results || []).forEach((x, i) => { if (x && x.ok && x.etag) acc.known[ops[i].doc.split('/').pop()] = ek(x.etag); });
  }
  await req('GET', 'db?doc=' + encodeURIComponent(`data/users/${b.data.user.id}/work_${L(1)}`), { cookie, ip, stats, kind: 'GET db?doc' });
  return true;
}

async function level(n, accounts) {
  const stats = {}; let okN = 0; const c0 = cpuMs(); const t0 = performance.now(); let peakRss = rss() || 0;
  const mon = setInterval(() => { const r = rss(); if (r > peakRss) peakRss = r; }, 500);
  await pool(n, CONC, async vu => { if (await session(vu, accounts[vu % accounts.length], stats)) okN++; });
  clearInterval(mon);
  const wall = (performance.now() - t0) / 1000, cpu = cpuMs() != null ? cpuMs() - c0 : null;
  const reused = stats.__reused || 0, sent = stats.__sent || 0; delete stats.__reused; delete stats.__sent;
  const reqs = Object.values(stats).reduce((a, s) => a + s.n, 0), errs = Object.values(stats).reduce((a, s) => a + s.err, 0);
  const by = Object.fromEntries(Object.entries(stats).map(([k, s]) => [k, { n: s.n, err: s.err, p50: pct(s.lat, 50), p95: pct(s.lat, 95), p99: pct(s.lat, 99), codes: s.codes }]));
  return { virtual_users: n, max_open_requests: Math.min(CONC, n), sessions_ok: okN, requests: reqs, errors: errs, error_rate: +(errs / Math.max(1, reqs)).toFixed(4),
    wall_s: +wall.toFixed(1), req_per_s: Math.round(reqs / wall), sessions_per_s: +(okN / wall).toFixed(1),
    boot_docs_reused_from_device: reused, boot_docs_sent: sent, server_cpu_ms_per_request: cpu != null ? +(cpu / Math.max(1, reqs)).toFixed(2) : null, server_peak_rss_mb: peakRss || null, by_kind: by };
}

const R = { delta_boot: DELTA, note: 'Локальный сервер hosted/server/dev.mjs + эмулятор Netlify Blobs, одна машина (2 ядра). Не тест Netlify.', base: BASE, conc: CONC, levels: [] };
console.log('создаём аккаунты:', Math.min(ACCOUNTS, Math.max(...LEVELS)));
const { accounts, report } = await createAccounts(Math.min(ACCOUNTS, Math.max(...LEVELS)));
R.signup = report; console.log('регистрация', JSON.stringify(report));
if (!accounts.length) { console.log('FAIL нет аккаунтов'); process.exit(1); }
for (const n of LEVELS) {
  const r = await level(n, accounts); R.levels.push(r);
  console.log(`${r.error_rate <= 0.01 ? 'PASS' : 'FAIL'} ${n} виртуальных учеников: ${r.sessions_ok} сеансов, ${r.requests} запросов, ошибок ${r.errors}, ${r.req_per_s} запр/с,`,
    `boot p95 ${r.by_kind['GET boot']?.p95} мс, batch p95 ${r.by_kind['POST db/batch']?.p95} мс, CPU сервера ${r.server_cpu_ms_per_request} мс/запрос, память ${r.server_peak_rss_mb} МБ, документов при запуске: с устройства ${r.boot_docs_reused_from_device}, с сервера ${r.boot_docs_sent}`);
}
fs.writeFileSync(OUT, JSON.stringify(R, null, 1));
const bad = R.levels.some(l => l.error_rate > 0.01);
console.log(bad ? 'SOME FAILED' : 'ALL PASS'); process.exit(bad ? 1 : 0);
