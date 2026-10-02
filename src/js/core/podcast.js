/* =========================================================
   ПОДКАСТ-РЕЖИМ: диалог двух голосов по материалам урока с синхронным транскриптом
   (синтезированные голоса браузера; для записей живым голосом есть место загрузки)
   ========================================================= */
function podcastScript(L){ const B=lessonBlocks(L); const en=courseLang(L.course)==='en'; const S=[]; const H=0, E=1;
  const lead=B.find(b=>b.type==='lead'); S.push([H,en?`Hi! Today’s episode: “${lt(L)}”. Let’s get into it.`:`Привет! Сегодня в выпуске — «${lt(L)}». Давай разбираться.`]);
  if(lead) S.push([E,lead.text]);
  const qs=en?['So, what’s the key idea behind “%”?','And “%” — why does it matter in practice?','Tell me about “%”.','What about “%”?']:['Хорошо. А что главное в теме «%»?','А «%» — почему это важно на практике?','Расскажи про «%».','И последнее — «%»?'];
  B.filter(b=>b.type==='section').forEach((b,k)=>{ S.push([H,qs[k%qs.length].replace('%',b.h)]); splitSent(b.p).reduce((a,s,i)=>{ if(i%2===0) a.push(s); else a[a.length-1]+=' '+s; return a },[]).forEach(p=>S.push([E,p])) });
  const cs=B.find(b=>b.type==='case'); if(cs){ S.push([H,en?`Give me a real example.`:`Приведи реальный пример.`]); S.push([E,`${cs.title}. ${cs.before}`]); S.push([H,en?'And what did they change?':'И что изменили?']); S.push([E,`${cs.after} ${cs.result}`]) }
  const er=B.find(b=>b.type==='mistakes'); if(er){ S.push([H,en?'What mistakes do people make most often?':'Какие ошибки делают чаще всего?']); S.push([E,er.items.slice(0,3).join('. ')+'.']) }
  S.push([H,en?'Great. Next step — the check questions and the lab. See you there!':'Отлично. Дальше — вопросы на проверку и лабораторная. Увидимся там!']); return S }

