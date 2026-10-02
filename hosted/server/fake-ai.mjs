// Учебная заглушка API модели для автотестов: отвечает потоком событий в том же формате, что настоящий API.
// Используется только локально (npm run dev с DEV_FAKE_AI=1); на Netlify не публикуется — функция её не импортирует.
import http from 'node:http';

export async function startFakeAi(port = 0, key = 'dev-key') {
  const srv = http.createServer((req, res) => {
    let body = ''; req.on('data', c => body += c); req.on('end', () => {
      if (req.headers['x-api-key'] !== key) { res.writeHead(401); res.end('{"error":"bad key"}'); return; }
      const msgs = (JSON.parse(body || '{}').messages) || []; const last = msgs.length ? msgs[msgs.length - 1].content : '';
      res.writeHead(200, { 'content-type': 'text/event-stream' });
      const words = ('FAKE-MODEL ответ на: ' + String(last).slice(-60)).split(/(\s+)/); let i = 0;
      res.write('event: message_start\ndata: {"type":"message_start"}\n\n');
      const t = setInterval(() => {
        if (i >= words.length) { res.write('data: {"type":"message_stop"}\n\n'); res.end(); clearInterval(t); return; }
        res.write('data: ' + JSON.stringify({ type: 'content_block_delta', index: 0, delta: { type: 'text_delta', text: words[i++] } }) + '\n\n');
      }, 5);
    });
  });
  await new Promise(r => srv.listen(port, '127.0.0.1', r));
  return `http://127.0.0.1:${srv.address().port}/v1/messages`;
}

// запуск отдельно: node server/fake-ai.mjs 8897
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split(/[\\/]/).pop())) console.log(await startFakeAi(+process.argv[2] || 8897, process.env.ANTHROPIC_API_KEY || 'dev-key'));
