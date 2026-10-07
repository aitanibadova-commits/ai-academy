// Учебная заглушка API модели для автотестов: отвечает потоком событий в том же формате, что настоящий API.
// Используется только локально (npm run dev с DEV_FAKE_AI=1); на Netlify не публикуется — функция её не импортирует.
import http from 'node:http';

function wav(sec) { const sr = 8000, n = Math.round(sr * sec), b = Buffer.alloc(44 + n * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(sr, 24); b.writeUInt32LE(sr * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) b.writeInt16LE(Math.round(Math.sin(i / sr * 2 * Math.PI * 440) * 3000), 44 + i * 2); return b; }
export async function startFakeAi(port = 0, key = 'dev-key') {
  const srv = http.createServer((req, res) => {
    let body = ''; req.on('data', c => body += c); req.on('end', () => {
      if (req.url.startsWith('/azure')) { // заглушка Azure Speech: SSML на входе, звук на выходе
        if (req.headers['ocp-apim-subscription-key'] !== (process.env.AZURE_SPEECH_KEY || 'dev-az') || !/<voice name="ru-RU-|<voice name="en-US-/.test(body)) { res.writeHead(401); res.end('{}'); return; }
        const text = body.replace(/<[^>]+>/g, ''); res.writeHead(200, { 'content-type': 'audio/wav' }); res.end(wav(Math.min(4, 0.3 + text.length * 0.012))); return;
      }
      if (req.url.startsWith('/tts/')) { // заглушка нейроголоса: короткий тон, длительность ~ длине текста
        if (req.headers['xi-api-key'] !== (process.env.ELEVENLABS_API_KEY || 'dev-tts')) { res.writeHead(401); res.end('{}'); return; }
        const text = (JSON.parse(body || '{}').text) || ''; res.writeHead(200, { 'content-type': 'audio/wav' }); res.end(wav(Math.min(4, 0.3 + text.length * 0.012))); return;
      }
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
