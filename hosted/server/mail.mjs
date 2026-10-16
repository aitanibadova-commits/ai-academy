// Письма сайта: подтверждение почты и ссылка для сброса пароля. Два способа отправки (настройки — только в секретных
// переменных сайта на Netlify, в браузер не попадают):
//   1) БЕСПЛАТНО, без своего домена — через обычный почтовый ящик Gmail (SMTP, «пароль приложения»; до ~500 писем в сутки):
//        SMTP_USER — адрес ящика (you@gmail.com) · SMTP_PASS — пароль приложения Google (16 букв, не обычный пароль!)
//        SMTP_HOST / SMTP_PORT — необязательно (по умолчанию smtp.gmail.com : 465); подойдёт и Яндекс, Mail.ru и др.
//   2) Resend (https://resend.com) — нужен свой домен: RESEND_API_KEY (re_…).
//   MAIL_FROM — имя и адрес отправителя (необязательно; для Gmail — «AI Academy <you@gmail.com>»);
//   SITE_URL  — адрес сайта для ссылок в письмах (необязательно: по умолчанию — основной адрес сайта на Netlify).
// Если ничего не задано, письма не отправляются, и сайт работает как раньше: пароль сбрасывается ключом восстановления.
// MAIL_SINK=1 — только для локальной проверки: письма никуда не уходят, а кладутся в хранилище (их читают автотесты).
import * as S from './store.mjs';

const smtpOn = () => !!(process.env.SMTP_USER && process.env.SMTP_PASS);
export const mailEnabled = () => smtpOn() || !!process.env.RESEND_API_KEY || process.env.MAIL_SINK === '1';

/* Адрес сайта для ссылок. Берём из настроек Netlify, а не из заголовка Host запроса: иначе злоумышленник мог бы
   подставить свой домен, и в письме ученику пришла бы ссылка на чужой сайт с его токеном. */
export function siteUrl(req, ctx) {
  const u = process.env.SITE_URL || (ctx && ctx.site && ctx.site.url) || process.env.URL;
  if (u) return String(u).replace(/\/+$/, '');
  if (process.env.MAIL_SINK === '1') return new URL(req.url).origin;
  return null;
}

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* Простое письмо: заголовок, текст, кнопка-ссылка и та же ссылка текстом (если кнопка не отображается). */
export function letter({ title, lines, button, link, foot }) {
  const html = `<!doctype html><html lang="ru"><body style="margin:0;background:#f4f3fb;font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#1b1838">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:28px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:16px;padding:32px 28px">
<tr><td style="font-size:15px;font-weight:700;color:#6d4cf6;padding-bottom:18px">AI Academy</td></tr>
<tr><td style="font-size:22px;font-weight:700;line-height:1.3;padding-bottom:14px">${esc(title)}</td></tr>
${lines.map(l => `<tr><td style="font-size:15px;line-height:1.6;color:#3a3660;padding-bottom:10px">${esc(l)}</td></tr>`).join('')}
<tr><td style="padding:16px 0 20px"><a href="${esc(link)}" style="display:inline-block;background:#6d4cf6;color:#ffffff;text-decoration:none;font-weight:600;font-size:15px;padding:13px 22px;border-radius:999px">${esc(button)}</a></td></tr>
<tr><td style="font-size:12.5px;line-height:1.5;color:#77738f;padding-bottom:6px">Если кнопка не открывается, скопируйте ссылку в браузер:</td></tr>
<tr><td style="font-size:12.5px;line-height:1.5;word-break:break-all;color:#6d4cf6;padding-bottom:18px">${esc(link)}</td></tr>
<tr><td style="font-size:12.5px;line-height:1.5;color:#77738f;border-top:1px solid #ecebf5;padding-top:14px">${esc(foot)}</td></tr>
</table></td></tr></table></body></html>`;
  const text = [title, '', ...lines, '', `${button}: ${link}`, '', foot].join('\n');
  return { html, text };
}

/* SMTP (Gmail и любой другой ящик): соединение шифруется — 465 сразу по TLS, 587 только с STARTTLS (без него не отправляем) */
let transport = null, tkey = '';
async function viaSmtp({ to, subject, html, text }) {
  const nm = (await import('nodemailer')).default;
  const port = +process.env.SMTP_PORT || 465;
  const key = [process.env.SMTP_HOST, port, process.env.SMTP_USER].join('|'); if (key !== tkey) { transport = null; tkey = key; }
  transport = transport || nm.createTransport({ host: process.env.SMTP_HOST || 'smtp.gmail.com', port, secure: port === 465, requireTLS: port === 587,
    auth: { user: process.env.SMTP_USER, pass: String(process.env.SMTP_PASS).replace(/\s+/g, '') },   /* пароль приложения Google показывают с пробелами — их убираем */
    connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000 });
  const from = process.env.MAIL_FROM || `AI Academy <${process.env.SMTP_USER}>`;
  try { await transport.sendMail({ from, to, subject, html, text }); return { ok: true }; }
  catch (e) { transport = null; console.error('mail: SMTP не отправил письмо —', e && (e.response || e.code || e.message)); return { ok: false, error: 'send_failed' }; }
}

export async function sendMail({ to, subject, html, text, tag }) {
  if (process.env.MAIL_SINK === '1') { await S.set('outbox/' + to, { subject, html, text, tag, at: Date.now() }); return { ok: true }; }
  if (smtpOn()) return viaSmtp({ to, subject, html, text });
  const key = process.env.RESEND_API_KEY; if (!key) return { ok: false, error: 'not_configured' };
  const from = process.env.MAIL_FROM || 'AI Academy <onboarding@resend.dev>';
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST', headers: { authorization: 'Bearer ' + key, 'content-type': 'application/json' },
      body: JSON.stringify({ from, to: [to], subject, html, text, tags: tag ? [{ name: 'type', value: tag }] : undefined }),
      signal: AbortSignal.timeout(10000) });
    if (!r.ok) { console.error('mail: Resend ответил', r.status, (await r.text()).slice(0, 300)); return { ok: false, error: 'send_failed' }; }
    return { ok: true };
  } catch (e) { console.error('mail: не удалось связаться с Resend', e && e.message); return { ok: false, error: 'send_failed' }; }
}
