#!/usr/bin/env node
// Публикация AI Academy на Netlify одной командой:  node deploy.mjs   (или npm run deploy)
// Что делает сам:
//   1) ставит зависимости сервера (npm install);
//   2) входит в Netlify (откроется браузер — один раз на компьютер);
//   3) создаёт сайт (или берёт уже созданный в этой папке);
//   4) спрашивает ключ Anthropic API (ввод скрыт) и кладёт его в секретные переменные сайта — в браузер он не попадает;
//   5) публикует сайт и сервер, проверяет, что всё отвечает, и печатает адрес.
// Повторный запуск — просто обновляет сайт (ключ не спрашивает). Сменить ключ: node deploy.mjs --key
// Необязательно: --limit 150 (вопросов к модели на человека в день)
//                --site-limit 3000 (на весь сайт в день) · --model claude-sonnet-5 · --name my-academy (имя сайта)
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const CLI = ['-y', 'netlify-cli@27'];
const WIN = process.platform === 'win32';
const STATE = path.join(DIR, '.netlify', 'aia.json');
const args = process.argv.slice(2);
const flag = n => args.includes('--' + n);
const opt = n => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : undefined; };

const say = m => console.log('\n\x1b[1m' + m + '\x1b[0m');
const die = m => { console.error('\n\x1b[31m✖ ' + m + '\x1b[0m'); process.exit(1); };
const run = (cmd, a, o = {}) => spawnSync(cmd, a, { cwd: DIR, stdio: o.capture ? ['inherit', 'pipe', 'inherit'] : 'inherit', shell: WIN, encoding: 'utf8', env: { ...process.env, ...(o.env || {}) } });
const netlify = (a, o) => run('npx', [...CLI, ...a], o);
const readState = () => { try { return JSON.parse(fs.readFileSync(STATE, 'utf8')); } catch { return {}; } };
const writeState = s => { fs.mkdirSync(path.dirname(STATE), { recursive: true }); fs.writeFileSync(STATE, JSON.stringify(s, null, 2)); };

// скрытый ввод (символы не показываются и не попадают в историю терминала)
function askHidden(q) {
  return new Promise(res => {
    const { stdin, stdout } = process; stdout.write(q); let s = '';
    if (!stdin.isTTY) { let buf = ''; stdin.setEncoding('utf8'); stdin.on('data', d => { buf += d; const i = buf.indexOf('\n'); if (i >= 0) { stdin.pause(); res(buf.slice(0, i).trim()); } }); return; }
    stdin.setRawMode(true); stdin.resume(); stdin.setEncoding('utf8');
    const on = ch => {
      for (const c of ch) {
        if (c === '\r' || c === '\n') { stdin.setRawMode(false); stdin.pause(); stdin.off('data', on); stdout.write('\n'); return res(s.trim()); }
        if (c === '\u0003') { stdout.write('\n'); process.exit(130); }
        if (c === '\u007f' || c === '\b') { if (s) { s = s.slice(0, -1); stdout.write('\b \b'); } continue; }
        s += c; stdout.write('•');
      }
    };
    stdin.on('data', on);
  });
}
function ask(q) {
  return new Promise(res => { process.stdout.write(q); process.stdin.resume(); process.stdin.setEncoding('utf8'); process.stdin.once('data', d => { process.stdin.pause(); res(String(d).trim()); }); });
}

async function main() {
  const [maj, min] = process.versions.node.split('.').map(Number);
  if (maj < 18 || (maj === 18 && min < 18)) die(`Нужен Node.js 18.18 или новее (сейчас ${process.versions.node}). Скачать: https://nodejs.org`);
  if (!fs.existsSync(path.join(DIR, 'site', 'index.html'))) die('Нет папки site/ — соберите сайт: python3 tools/build.py (в папке проекта).');

  say('1/5 · Зависимости сервера');
  if (!fs.existsSync(path.join(DIR, 'node_modules', '@netlify', 'blobs'))) { if (run('npm', ['install', '--no-audit', '--no-fund']).status !== 0) die('npm install не удался — проверьте интернет и запустите снова.'); }
  else console.log('уже установлены');

  say('2/5 · Вход в Netlify');
  let st = netlify(['status', '--json'], { capture: true });
  if (st.status !== 0 || !/"email"/.test(st.stdout || '')) {
    console.log('Откроется браузер — войдите или зарегистрируйтесь (бесплатно), затем вернитесь сюда.');
    if (netlify(['login']).status !== 0) die('Вход в Netlify не завершён. Запустите снова.');
  } else console.log('уже выполнен');

  say('3/5 · Сайт');
  const state = readState();
  const linked = fs.existsSync(path.join(DIR, '.netlify', 'state.json')) && JSON.parse(fs.readFileSync(path.join(DIR, '.netlify', 'state.json'), 'utf8')).siteId;
  if (!linked) {
    const name = opt('name') || 'ai-academy-' + Math.random().toString(36).slice(2, 8);
    console.log('Создаю сайт «' + name + '» (если Netlify спросит команду — выберите свою).');
    if (netlify(['sites:create', '--name', name]).status !== 0) die('Не удалось создать сайт. Если имя занято — запустите с другим: node deploy.mjs --name моё-имя');
  } else console.log('используется уже созданный сайт');

  say('4/5 · Ключ модели и настройки');
  if (!state.keySet || flag('key')) {
    console.log('Ключ Anthropic API: https://console.anthropic.com → API Keys → Create Key.\nОн хранится только в секретных настройках сайта на Netlify — в страницу и браузеры учеников не попадает.\nНажмите Enter, чтобы пропустить: сайт заработает, а наставник будет отвечать по материалам уроков.');
    const key = await askHidden('Ключ (sk-ant-…): ');
    if (key) {
      if (!/^sk-ant-/.test(key)) console.log('Похоже, это не ключ Anthropic (обычно начинается с sk-ant-) — сохраняю как есть.');
      // секретная переменная (значение потом не прочитать даже в панели); на тарифах без «секретов» — обычная, она тоже видна только владельцу
      const secret = netlify(['env:set', 'ANTHROPIC_API_KEY', key, '--secret', '--context', 'production', 'deploy-preview', 'branch-deploy', '--force'], { capture: true });
      if (secret.status !== 0 && netlify(['env:set', 'ANTHROPIC_API_KEY', key, '--force'], { capture: true }).status !== 0) die('Не удалось сохранить ключ в настройках сайта.');
      state.keySet = true; console.log('ключ сохранён');
    } else console.log('пропущено — добавить позже: node deploy.mjs --key');
  } else console.log('ключ уже задан (сменить: node deploy.mjs --key)');
  /* письма (подтверждение почты, сброс пароля по ссылке): node deploy.mjs --mail
     1 — бесплатно через свой ящик Gmail (пароль приложения), 2 — Resend (нужен свой домен) */
  if (flag('mail')) {
    const setSecret = (k, v) => { const r = netlify(['env:set', k, v, '--secret', '--context', 'production', 'deploy-preview', 'branch-deploy', '--force'], { capture: true });
      if (r.status !== 0 && netlify(['env:set', k, v, '--force'], { capture: true }).status !== 0) die('Не удалось сохранить ' + k); };
    const setVar = (k, v) => { if (v && netlify(['env:set', k, v, '--force'], { capture: true }).status !== 0) die('Не удалось сохранить ' + k); };
    const how = (await ask('Как отправлять письма? 1 — через ящик Gmail (бесплатно, без домена), 2 — через Resend (нужен домен) [1]: ')).trim() || '1';
    if (how === '1') {
      console.log('Нужен «пароль приложения» Google: myaccount.google.com → Безопасность → двухэтапная аутентификация (включить) →\nmyaccount.google.com/apppasswords → создать (название, например, AI Academy) → скопировать 16 букв.');
      const user = (await ask('Адрес ящика Gmail: ')).trim();
      const pass = await askHidden('Пароль приложения (16 букв, ввод скрыт): ');
      if (user && pass) { setVar('SMTP_USER', user); setSecret('SMTP_PASS', pass); setVar('MAIL_FROM', `AI Academy <${user}>`); console.log('письма через Gmail настроены'); } else console.log('пропущено');
    } else {
      console.log('Нужны: подтверждённый домен в resend.com → Domains и ключ из resend.com → API Keys.');
      const rk = await askHidden('Ключ Resend (re_…): ');
      if (rk) { if (!/^re_/.test(rk)) console.log('Похоже, это не ключ Resend (обычно начинается с re_) — сохраняю как есть.');
        setSecret('RESEND_API_KEY', rk); setVar('MAIL_FROM', (await ask('Отправитель (например: AI Academy <no-reply@ваш-домен.ru>): ')).trim()); console.log('письма через Resend настроены'); }
      else console.log('пропущено');
    }
    setVar('SITE_URL', (await ask('Адрес сайта для ссылок в письмах (Enter — основной адрес на Netlify): ')).trim().replace(/\/+$/, ''));
  }
  const envs = { AI_DAILY_LIMIT: opt('limit'), AI_SITE_DAILY_LIMIT: opt('site-limit'), AIA_MODEL: opt('model') };
  for (const [k, v] of Object.entries(envs)) if (v) { if (netlify(['env:set', k, v, '--force'], { capture: true }).status !== 0) die('Не удалось сохранить ' + k); console.log(k + ' = ' + v); }
  writeState(state);

  say('5/5 · Публикация');
  const dep = netlify(['deploy', '--prod', '--no-build', '--dir', 'site', '--functions', 'netlify/functions', '--json', '--message', 'ai-academy'], { capture: true });
  if (dep.status !== 0) { console.log(dep.stdout || ''); die('Публикация не удалась (подробности выше). Запустите снова — повтор безопасен.'); }
  let url = ''; try { const j = JSON.parse(dep.stdout.slice(dep.stdout.indexOf('{'))); url = j.url || j.deploy_url || ''; } catch { url = ((dep.stdout || '').match(/https:\/\/[^\s"]+\.netlify\.app/) || [''])[0]; }

  if (url) {
    process.stdout.write('Проверяю сайт… ');
    let ok = null;
    for (let i = 0; i < 10 && !ok; i++) { try { const r = await fetch(url + '/api/status', { cache: 'no-store' }); if (r.ok) ok = await r.json(); } catch {} if (!ok) await new Promise(r => setTimeout(r, 2000)); }
    if (!ok) console.log('сервер пока не ответил — откройте адрес через минуту.');
    else console.log('сервер работает' + (ok.ai ? ', модель подключена.' : ', модель не подключена (нет ключа) — ответы по материалам уроков.'));
    say('Готово! Сайт: ' + url);
    console.log('Обновить после изменений: node deploy.mjs · Свой домен: app.netlify.com → сайт → Domain management.');
  } else say('Готово. Адрес сайта — в app.netlify.com (раздел Sites).');
}
main().catch(e => die(e && e.message || String(e)));
