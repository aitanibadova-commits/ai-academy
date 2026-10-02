/* ---------- память: что AI знает обо мне ---------- */
function memoryFromAnswers(A){ const f=[]; const add=(t)=>t&&f.push({id:'o_'+hash(t).toString(36),text:t,src:'опрос',date:today()});
  add(A.role&&`Работает как: ${A.role}${A.industry?`, отрасль — ${A.industry}`:''}${A.team?`, команда: ${A.team.toLowerCase()}`:''}`);
  add(A.goals?.length&&`Цели: ${A.goals.join(', ').toLowerCase()}`); add(A.outcome&&`Хочет через 3 месяца: ${A.outcome.toLowerCase()}`); add(A.motivation&&`Мотивация: ${A.motivation.toLowerCase()}`);
  add(A.deadline&&A.deadline!=='Нет, учусь для себя'&&`Срок: ${A.deadline.toLowerCase()}`); add(A.tasks?.length&&`Больше всего времени занимают: ${A.tasks.join(', ').toLowerCase()}`);
  add(A.taskText&&`Первая задача для AI: ${A.taskText}`); add(A.stack?.length&&`Стек: ${A.stack.join(', ')}`); add(A.channels?.length&&`Каналы: ${A.channels.join(', ')}`); add(A.sales&&`Продажи: ${A.sales}`);
  add(A.sensitive==='Да, постоянно'&&'Постоянно работает с конфиденциальными данными — важна безопасность');
  add(A.exp&&`Опыт с AI: ${A.exp.toLowerCase()}${A.promptSkill?`, уверенность в промптах ${A.promptSkill}/5`:''}`); add(A.tools?.length&&`Пользовался: ${A.tools.join(', ')}`);
  add(A.code&&`Программирование: ${A.code.toLowerCase()}`); add(A.english&&`Английский: ${A.english.toLowerCase()}`);
  add(A.format?.length&&`Предпочитает: ${A.format.join(', ').toLowerCase()}; глубина — ${(A.depth||'баланс').toLowerCase()}`); add(A.practiceStyle&&`Лучше запоминает: ${A.practiceStyle.toLowerCase()}`);
  add(A.feedback&&`Обратная связь: ${A.feedback.toLowerCase()}`); add(A.time&&`Время: ${A.time}; дни: ${(A.days||[]).join(', ')}; ${String(A.when||'').toLowerCase()}; занятие ${A.session||''}`);
  add(A.obstacle&&A.obstacle!=='Ничего не мешает'&&`Обычно мешает: ${A.obstacle.toLowerCase()}`); return f }
function mergeMemory(old,fresh){ const keep=old.filter(m=>m.src!=='опрос'); const ids=new Set(keep.map(m=>m.id)); return [...fresh.filter(f=>!ids.has(f.id)),...keep] }
function memoryText(){ return (Store.get().memory||[]).slice(0,30).map(m=>'- '+m.text).join('\n') }

