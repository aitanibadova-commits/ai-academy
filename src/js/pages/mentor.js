/* ---------- AI-методолог: чат на всю ширину ---------- */
Pages.mentor=()=>{ const ad=adaptations(); const moods=['😣','😕','😐','🙂','😄']; const last=(Store.get().moods||[]).slice(-1)[0];
  return `<div class="wrap">${pageHead(backTo('#/dashboard','My AI Journey'),'AI-методолог','Отдельный агент про ваш путь: стратегия, темп, мотивация. Видит ваши сигналы обучения и может перестроить план.',`<a class="btn" href="#/signals">Сигналы обучения</a><a class="btn" href="#/account?tab=memory">Что AI знает обо мне</a>`)}
  <div class="mentor-strip">
    <div class="panel pad"><b>Как вы сейчас?</b><p class="small t2" style="margin-top:6px">Вместо угадывания эмоций — честный вопрос. Влияет на нагрузку.</p><div class="row" style="margin-top:16px;gap:10px">${moods.map((m,k)=>`<button class="mood" data-act="mood" data-v="${k+1}" aria-label="Самочувствие ${k+1} из 5" ${last&&last.v===k+1&&last.date===today()?'style="border-color:var(--c2);background:color-mix(in srgb,var(--c2) 20%,transparent)"':''}>${m}</button>`).join('')}</div></div>
    ${ad.length?ad.slice(0,2).map(a=>`<div class="panel pad"><span class="badge iris">Предложение</span><b style="display:block;margin-top:12px">${esc(a.title)}</b><p class="small t2" style="margin:6px 0 14px">Потому что ${esc(a.why)}.</p><button class="btn primary sm" data-act="adapt" data-a="${a.act}" data-t="${esc(a.title)}" data-w="${esc(a.why)}">Применить</button></div>`).join('')
      :`<div class="panel pad"><span class="badge ok">Всё по плану</span><p class="small t2" style="margin-top:12px">Сейчас программе не нужны изменения. Обсудите стратегию, темп или мотивацию в чате ниже.</p></div>`}
  </div>
  <div class="panel mentor-chat" id="mentorHost"></div></div>${footer()}` };
Pages.mentor.after=()=>{ mountChat($('#mentorHost'),{key:'mentor',role:'mentor',greet:`Я ваш AI-методолог. Помогу выстроить путь, вернуть мотивацию и подобрать темп. С чего начнём — как идёт обучение сейчас?`}) };

