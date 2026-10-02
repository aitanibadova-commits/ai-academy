/* ---------- Сигналы обучения ---------- */
Pages.signals=()=>{ const sig=Signals.compute(); const groups=[...new Set(sig.map(x=>x[0]))];
  const desc={'Активность':'Когда и как регулярно вы учитесь','Темп':'Скорость прохождения относительно плана','Понимание':'Насколько прочно закрепляются знания','Практика':'Сколько вы делаете руками','Формат':'Какие форматы вам ближе','Поддержка':'Как вы пользуетесь помощью AI'};
  return `<div class="wrap">${pageHead(backTo('#/mentor','AI-методолог'),'Сигналы обучения',`${sig.length} сигналов, по которым программа подстраивается под вас. Всё считается из ваших действий на платформе — без камер и без догадок.`)}
  <div class="sig-grid">${groups.map(g=>`<div class="panel pad sig-card"><h3>${g}</h3><p class="small muted" style="margin:-8px 0 14px">${desc[g]||''}</p>${sig.filter(x=>x[0]===g).map(x=>`<div class="sig-row"><span class="t2">${x[1]}</span><b>${esc(String(x[2]))}</b></div>`).join('')}</div>`).join('')}</div></div>${footer()}` };

