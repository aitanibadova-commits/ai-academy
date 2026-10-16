// Отправка писем через обычный ящик (SMTP: Gmail, Яндекс…) — бесплатный способ без своего домена. Локальный SMTP-сервер-заглушка
// (smtp-server) принимает письмо; проверяем вход по паролю приложения, отправителя, состав письма и честную ошибку. Запуск: node tests/t_smtp.mjs
import { createRequire } from 'node:module';
const req = createRequire(new URL('../hosted/package.json', import.meta.url));
const { SMTPServer } = req('smtp-server');
let got = null, auth = null;
const srv = new SMTPServer({ disabledCommands: ['STARTTLS'], authOptional: false, allowInsecureAuth: true,
  onAuth(a, s, cb) { auth = [a.username, a.password]; cb(null, { user: a.username }); },
  onData(stream, s, cb) { let d = ''; stream.on('data', c => d += c); stream.on('end', () => { got = { from: s.envelope.mailFrom.address, to: s.envelope.rcptTo.map(r => r.address), raw: d }; cb(); }); } });
await new Promise(r => srv.listen(2525, '127.0.0.1', r));
process.env.SMTP_HOST = '127.0.0.1'; process.env.SMTP_PORT = '2525'; process.env.SMTP_USER = 'school@gmail.com'; process.env.SMTP_PASS = 'abcd efgh ijkl mnop';
const M = await import(new URL('../hosted/server/mail.mjs', import.meta.url));
const m = M.letter({ title: 'Сброс пароля', lines: ['строка'], button: 'Кнопка', link: 'https://x.netlify.app/#/reset?t=abc', foot: 'низ' });
const r = await M.sendMail({ to: 'student@example.com', subject: 'Сброс пароля — AI Academy', ...m, tag: 'reset' });
const ok = (n, c, x) => console.log((c ? 'PASS ' : 'FAIL ') + n, c ? '' : x);
ok('mailEnabled() при SMTP_USER/SMTP_PASS', M.mailEnabled());
ok('письмо отправлено', r.ok, r);
ok('вход в ящик с паролем приложения без пробелов', auth && auth[0] === 'school@gmail.com' && auth[1] === 'abcdefghijklmnop', auth);
ok('отправитель — ящик школы, получатель — ученик', got && got.from === 'school@gmail.com' && got.to[0] === 'student@example.com', got && [got.from, got.to]);
ok('в письме есть тема, HTML и текстовая версия', got && /Subject: =\?UTF-8/i.test(got.raw) && /text\/html/.test(got.raw) && /text\/plain/.test(got.raw));
process.env.SMTP_PORT = '2526';
const r2 = await M.sendMail({ to: 'student@example.com', subject: 'x', html: 'x', text: 'x' });
ok('сервер почты недоступен — честная ошибка, без падения', !r2.ok && r2.error === 'send_failed', r2);
srv.close(); process.exit(0);
