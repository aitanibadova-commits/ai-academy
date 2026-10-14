/* ---------- PROMPT LIBRARY ---------- */
function promptCard(p){ const saved=Store.get().savedPrompts.includes(p.id);
  return `<article class="tile pcard"><div class="row between"><span class="xs muted">${p.cat} · ${p.model}</span><span class="xs muted">${p.uses} ${$t('promp.ispolzovaniy')}</span></div><b>${esc(p.title)}</b><p class="small t2">${esc(p.task)}</p><pre>${esc(p.text)}</pre>
  <div class="xs muted">${$t('promp.peremennye')} ${p.vars.map(v=>`<span class="var">{{${v}}}</span>`).join(' ')}</div>
  <div class="row" style="gap:6px;margin-top:4px"><button class="btn sm" data-copy="${esc(p.text)}">${$t('ui.copy')}</button><button class="btn sm ghost" data-act="savePrompt" data-id="${p.id}" aria-pressed="${saved}">${saved?'★ '+$t('ui.saved'):'☆ '+$t('ui.save')}</button><button class="btn sm ghost" data-act="customize" data-id="${p.id}">${$t('ui.customize')}</button><a class="btn sm ghost" href="#/simulator?p=${encodeURIComponent(p.text)}">${$t('ui.try_ai')}</a></div></article>` }
Pages.prompts=(q)=>{
  const cat=q.get('cat')||''; const s=(q.get('q')||'').toLowerCase(); const mine=q.get('saved')==='1';
  const list=PROMPTS.filter(p=>(!cat||p.cat===cat)&&(!s||(p.title+p.task).toLowerCase().includes(s))&&(!mine||Store.get().savedPrompts.includes(p.id)));
  return `<div class="wrap"><h1 class="h1">Prompt Library</h1><p class="lead" style="margin-top:10px">${PROMPTS.length} ${$t('promp.proverennyh_promptov_s')}</p>
  <div class="row" style="margin:var(--s5) 0 12px"><input class="input" id="pSearch" value="${esc(q.get('q')||'')}" placeholder="${$t('promp.nayti_prompt')}" style="max-width:360px" aria-label="${$t('promp.poisk_promptov')}"><button class="chip" data-go="#/prompts${mine?'':'?saved=1'}" aria-pressed="${mine}">${$t('promp.sohranennye')}${Store.get().savedPrompts.length})</button></div>
  <div class="chips scroll-x" style="flex-wrap:nowrap;margin-bottom:var(--s5)">${['',...Object.keys(PROMPT_CATS)].map(c=>`<button class="chip" style="flex:none" data-go="#/prompts${c?'?cat='+c:''}" aria-pressed="${cat===c}">${c||$t('tools.vse')}</button>`).join('')}</div>
  <p class="small muted" style="margin-bottom:12px">${$t('promp.naydeno')} ${list.length}</p>
  ${list.length?`<div class="grid g3">${list.map(promptCard).join('')}</div>`:`<div class="empty">${$t('promp.nichego_ne_nashlos')}</div>`}</div>${footer()}`;
};
Pages.prompts.after=()=>{ const i=$('#pSearch'); i.addEventListener('keydown',e=>{ if(e.key==='Enter') Router.go('#/prompts?q='+encodeURIComponent(i.value),true) }) };
function customizePrompt(id){ const p=PROMPTS.find(x=>x.id===id);
  openModal(`<h2 class="h3">${$t('ui.customize')}: ${esc(p.title)}</h2><p class="small muted" style="margin:6px 0 16px">${$t('promp.zapolnite_peremennye_p')}</p>${p.vars.map(v=>`<label class="label" for="v-${v}">${v}</label><input class="input" id="v-${v}" data-var="${v}" value="${esc(p.example[v]||'')}" style="margin-bottom:10px">`).join('')}
  <pre id="custOut" style="font-family:var(--f-code);font-size:12.5px;white-space:pre-wrap;background:var(--bg-2);border:1px solid var(--line);border-radius:12px;padding:12px;margin-top:8px"></pre>
  <div class="small t2" style="margin-top:8px"><b>${$t('promp.ozhidaemyy_rezultat')}</b> ${esc(p.result)}</div>
  <div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn ghost" data-act="close">${$t('tools.zakryt')}</button><button class="btn" id="custCopy">${$t('promp.kopirovat')}</button><button class="btn primary" id="custTry">Try with AI</button></div>`,$t('promp.nastroyka_prompta'));
  const build=()=>{ let t=p.text; $$('[data-var]').forEach(i=>t=t.split(`{{${i.dataset.var}}}`).join(i.value||`{{${i.dataset.var}}}`)); $('#custOut').textContent=t; return t };
  $$('[data-var]').forEach(i=>i.addEventListener('input',build)); build();
  $('#custCopy').onclick=()=>copyText(build()); $('#custTry').onclick=()=>{ const t=build(); closeAll(); Router.go('#/simulator?p='+encodeURIComponent(t)) } }

