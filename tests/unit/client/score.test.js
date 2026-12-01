// Оценка промптов (офлайн-эвристики)
const num=r=>typeof r==='number'?r:(r&&(r.score??r.total??r.value));
test('scorePrompt возвращает число от 0 до 100', ()=>{ const r=num(scorePrompt('Привет')); ok(typeof r==='number'&&r>=0&&r<=100, JSON.stringify(scorePrompt('Привет')).slice(0,120)) });
test('структурированный промпт оценивается выше короткого', ()=>{
  const good='Ты — опытный маркетолог. Контекст: запускаем онлайн-курс для начинающих дизайнеров. Задача: напиши 3 варианта заголовка для лендинга. Формат: нумерованный список, до 60 символов каждый. Тон: дружелюбный. Пример: «Дизайн с нуля за 30 дней». Не используй слово «уникальный».';
  ok(num(scorePrompt(good))>num(scorePrompt('напиши заголовок')), num(scorePrompt(good))+' vs '+num(scorePrompt('напиши заголовок'))) });
test('scorePrompt не падает на пустой строке и пробелах', ()=>{ ok(scorePrompt('')!==undefined); ok(scorePrompt('   ')!==undefined) });
