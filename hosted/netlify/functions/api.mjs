// Единая серверная функция Netlify для всего API сайта.
import { handle } from '../../server/app.mjs';
export default (req, context) => handle(req, context);   // context.site.url — адрес сайта для ссылок в письмах
export const config = { path: '/api/*' };
