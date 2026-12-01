// Поиск по сайту
test('searchAll находит курс по слову из названия', ()=>{ const r=searchAll('промпт'); const n=Array.isArray(r)?r.length:Object.values(r||{}).flat().length; ok(n>0,'результатов: '+n) });
test('searchAll: пустой и бессмысленный запрос не падают', ()=>{ searchAll(''); searchAll('zzzxxyy'); searchAll('<img src=x>'); ok(true) });
test('stem: формы одного слова сводятся к общей основе', ()=>{ eq(stem('промпты'),stem('промптов')) });
