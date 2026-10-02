/* ---------- память: что AI знает обо мне ---------- */
function memoryFromAnswers(A){ const f=[]; const add=(t)=>t&&f.push({id:'o_'+hash(t).toString(36),text:t,src:$t('memor.opros'),date:today()});
  add(A.role&&`${$t('memor.rabotaet_kak')} ${A.role}${A.industry?`${$t('memor.otrasl')} ${A.industry}`:''}${A.team?`${$t('memor.komanda')} ${A.team.toLowerCase()}`:''}`);
  add(A.goals?.length&&`${$t('memor.celi')} ${A.goals.join(', ').toLowerCase()}`); add(A.outcome&&`${$t('memor.hochet_cherez_3')} ${A.outcome.toLowerCase()}`); add(A.motivation&&`${$t('memor.motivaciya')} ${A.motivation.toLowerCase()}`);
  add(A.deadline&&A.deadline!==$t('memor.net_uchus_dlya')&&`${$t('memor.srok')} ${A.deadline.toLowerCase()}`); add(A.tasks?.length&&`${$t('memor.bolshe_vsego_vremeni')} ${A.tasks.join(', ').toLowerCase()}`);
  add(A.taskText&&`${$t('memor.pervaya_zadacha_dlya')} ${A.taskText}`); add(A.stack?.length&&`${$t('memor.stek')} ${A.stack.join(', ')}`); add(A.channels?.length&&`${$t('memor.kanaly')} ${A.channels.join(', ')}`); add(A.sales&&`${$t('memor.prodazhi')} ${A.sales}`);
  add(A.sensitive===$t('progr.da_postoyanno')&&$t('memor.postoyanno_rabotaet_s'));
  add(A.exp&&`${$t('memor.opyt_s_ai')} ${A.exp.toLowerCase()}${A.promptSkill?`${$t('memor.uverennost_v_promptah')} ${A.promptSkill}/5`:''}`); add(A.tools?.length&&`${$t('memor.polzovalsya')} ${A.tools.join(', ')}`);
  add(A.code&&`${$t('memor.programmirovanie')} ${A.code.toLowerCase()}`); add(A.english&&`${$t('memor.angliyskiy')} ${A.english.toLowerCase()}`);
  add(A.format?.length&&`${$t('memor.predpochitaet')} ${A.format.join(', ').toLowerCase()}${$t('memor.glubina')} ${(A.depth||$t('memor.balans')).toLowerCase()}`); add(A.practiceStyle&&`${$t('memor.luchshe_zapominaet')} ${A.practiceStyle.toLowerCase()}`);
  add(A.feedback&&`${$t('memor.obratnaya_svyaz')} ${A.feedback.toLowerCase()}`); add(A.time&&`${$t('memor.vremya')} ${A.time}${$t('memor.dni')} ${(A.days||[]).join(', ')}; ${String(A.when||'').toLowerCase()}${$t('memor.zanyatie')} ${A.session||''}`);
  add(A.obstacle&&A.obstacle!==$t('memor.nichego_ne_meshaet')&&`${$t('memor.obychno_meshaet')} ${A.obstacle.toLowerCase()}`); return f }
function mergeMemory(old,fresh){ const keep=old.filter(m=>m.src!==$t('memor.opros')); const ids=new Set(keep.map(m=>m.id)); return [...fresh.filter(f=>!ids.has(f.id)),...keep] }
function memoryText(){ return (Store.get().memory||[]).slice(0,30).map(m=>'- '+m.text).join('\n') }

