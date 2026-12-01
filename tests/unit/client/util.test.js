// Базовые помощники: экранирование, адреса медиа, дата
test('esc экранирует все опасные символы HTML', ()=>{ eq(esc(`<a href="x" onclick='y'>&</a>`), '&lt;a href=&quot;x&quot; onclick=&#39;y&#39;&gt;&amp;&lt;/a&gt;') });
test('esc: null/undefined/числа/объекты не падают', ()=>{ eq(esc(null),''); eq(esc(undefined),''); eq(esc(0),'0'); eq(esc({}),'[object Object]') });
test('today — дата в формате ГГГГ-ММ-ДД', ()=>{ ok(/^\d{4}-\d{2}-\d{2}$/.test(today())) });
test('mediaURL: без внешнего адреса — как есть; с AIA_MEDIA_BASE — только для media/', ()=>{
  const was=window.AIA_MEDIA_BASE; try{ window.AIA_MEDIA_BASE=''; eq(mediaURL('media/voice/a.mp3'),'media/voice/a.mp3');
    window.AIA_MEDIA_BASE='https://cdn.example/x'; eq(mediaURL('media/voice/a.mp3'),'https://cdn.example/x/media/voice/a.mp3'); eq(mediaURL('js/app.js'),'js/app.js') } finally{ window.AIA_MEDIA_BASE=was } });
