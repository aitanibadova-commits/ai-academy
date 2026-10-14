// Письма сайта: подтверждение почты и ссылка для сброса пароля. Отправляет сервис Resend (https://resend.com).
// Настройки — только в секретных переменных сайта на Netlify (в браузер не попадают):
//   RESEND_API_KEY — ключ API Resend (re_…);
//   MAIL_FROM      — отправитель, например «AI Academy <no-reply@ваш-домен.ru>» (домен должен быть подтверждён в Resend);
//   SITE_URL       — адрес сайта для ссылок в письмах (необязательно: по умолчанию — основной адрес сайта на Netlify).
// Без ключа письма не отправляются, и сайт работает как раньше: пароль сбрасывается ключом восстановления.
// MAIL_SINK=1 — только для локальной проверки: письма никуда не уходят, а кладутся в хранилище (их читают автотесты).
import * as S from './store.mjs';

export const mailEnabled = () => !!process.env.RESEND_API_KEY || process.env.MAIL_SINK === '1';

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

export async function sendMail({ to, subject, html, text, tag }) {
  if (process.env.MAIL_SINK === '1') { await S.set('outbox/' + to, { subject, html, text, tag, at: Date.now() }); return { ok: true }; }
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
