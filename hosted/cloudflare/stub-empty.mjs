// Заглушка для пакетов, которые на Cloudflare не нужны и не работают:
//   @netlify/blobs — хранилище здесь D1;  nodemailer — SMTP-сокеты Workers не поддерживают, письма идут через RESEND_API_KEY.
export const getStore = () => { throw new Error('Netlify Blobs недоступен на Cloudflare'); };
export default { createTransport() { throw new Error('SMTP недоступен на Cloudflare — задайте RESEND_API_KEY'); } };
