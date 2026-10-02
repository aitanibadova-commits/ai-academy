/* ---------- программа: AI-методолог + детерминированная основа ---------- */
function templateProgram(A,plan){ const ind=A.industry||'', role=(A.role||'').toLowerCase(); const tasks=A.tasks||[];
  const courses=plan.courses.map(s=>courseBy(s).title);
  return {by:'template',summary:`${role?`${$t('progr.programma_dlya_roli')}${role}»${ind?` ${$t('progr.v_sfere')}${ind}»`:''}.`:$t('progr.bazovaya_programma_pro')} ${$t('progr.nachinaem_s_osnov')} ${tasks.slice(0,3).join(', ').toLowerCase()||$t('progr.rabochie_scenarii')}${$t('progr.itog')} ${String(A.outcome||$t('progr.rabochaya_ai_sistema')).toLowerCase()}.`,
    focus:[...(A.goals||[]).slice(0,3)],rhythm:`${A.time||$t('progr.30_minut_v')}, ${(A.days||[]).join(', ')||$t('progr.3_dnya_v')}, ${String(A.when||$t('progr.v_udobnoe_vremya')).toLowerCase()}${$t('progr.odno_zanyatie')} ${A.session||$t('progr.20_30_minut')}.`,
    projects:[{title:A.taskText?$t('progr.vash_pervyy_proekt'):$t('progr.proekt_po_vashey'),brief:A.taskText||`${$t('progr.avtomatizirovat_zadach')}${(tasks[0]||$t('progr.otchety')).toLowerCase()}»${ind?` ${$t('progr.v_sfere')}${ind}»`:''}${$t('progr.prompt_shablon_proverk')}`},{title:$t('cours.itogovyy_proekt'),brief:`${A.outcome||$t('progr.ai_sistema_dlya')}${$t('progr.dokument_s_processom')}`}],
    examples:(tasks.length?tasks:[$t('progr.otchety_2'),$t('progr.pisma_i_perepiska')]).slice(0,4).map(t=>({topic:t,example:`${t}${ind?` ${$t('progr.v_sfere')}${ind}»`:''}: ${role?`${$t('progr.rol')}${role}», `:''}${$t('progr.realnye_dannye_vashey')}`})),
    tips:[A.obstacle===$t('progr.brosayu_na_seredine')?$t('progr.kazhdoe_zanyatie_zakan'):$t('progr.nachinayte_zanyatie_s'),A.obstacle===$t('progr.net_svoih_zadach')?$t('progr.v_kazhdom_uroke'):$t('progr.raz_v_nedelyu'),A.sensitive===$t('progr.da_postoyanno')?$t('progr.pered_lyubym_zaprosom'):$t('progr.derzhite_lichnuyu_bibl')],
    firstWeek:`${$t('progr.proyti')} ${plan.weeks[0]?.items.length||5} ${$t('progr.shagov_pervoy_nedeli')} ${courses[0]}.`,courses};
}
/**
 * generateProgram(answers, plan) — персональная программа от «AI-методолога».
 * Всегда сначала строится детерминированная основа templateProgram(); если доступна настоящая модель,
 * она уточняет формулировки, но структура (недели, курсы) берётся из основы — без AI программа тоже есть.
 */
async function generateProgram(A,plan){ const base=templateProgram(A,plan); if(AI.current.id==='mock') return base;
  try{ const out=await Promise.race([AI.complete({tier:'default',system:'',messages:[{role:'user',content:`${$t('progr.program_ty_ai')} ${JSON.stringify(A)}
${$t('progr.kursy_i_poryadok')} ${plan.courses.map(s=>courseBy(s).title).join(' → ')}${$t('progr.nedel')} ${plan.weeks.length}${$t('progr.chasov_v_nedelyu')} ${plan.hours}${$t('progr.verni_tolko_json')}
{"summary": "${$t('progr.3_predlozheniya_dlya')}",
 "focus": ["${$t('progr.3_fokusnyh_navyka')}"],
 "rhythm": "${$t('progr.ritm_zanyatiy_s')}",
 "projects": [{"title":"…","brief":"${$t('progr.2_predlozheniya_na')}"},{"title":"…","brief":"…"}],
 "examples": [{"topic":"${$t('progr.tema_kursa')}","example":"${$t('progr.konkretnyy_primer_prim')}"}${$t('progr.4_sht')}
 "tips": ["${$t('progr.3_soveta_protiv')}"],
 "firstWeek": "${$t('progr.cel_pervoy_nedeli')}"}`}]}),new Promise((_,r)=>setTimeout(()=>r('timeout'),30000))]);
    const j=JSON.parse(String(out).replace(/```json|```/g,'').trim()); if(!j.summary) throw 0; return {...base,...j,by:'ai'} }catch(e){ return base } }

