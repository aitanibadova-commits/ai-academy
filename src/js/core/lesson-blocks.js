/* ---------- Lesson content (LessonBlock[]) ---------- */
function lessonBlocks(L){
  const custom=Store.get().customLessons[L.id]; if(custom) return custom;
  if(isPro(L)) return proBlocks(L);
  if(lessonLang(L)==='en'){ const B=genericBlocksEn(L), SE=SCRIPTS_EN[L.id]; if(!SE) return B;
    /* английский сценарий есть — теория и вопросы из него вместо шаблона */
    const ti=B.findIndex(b=>b.type==='text'); if(ti>=0) B.splice(ti,1,...scriptBlocks(SE,EXTS_EN[L.id]));
    const qi=B.findIndex(b=>b.type==='quiz'); if(qi>=0&&SE.q&&SE.q.length) B.splice(qi,1,...quizBlocks(SE.q)); return B }
  const c=courseBy(L.course)||{models:['Claude'],title:''};
  const B=[];
  B.push({type:'videos',list:[],q:L.title+$t('lessoblock.neyroset')+(c.models[0]||'')});
  const special={
    'Что такое AI':[$t('lessoblock.iskusstvennyy_intellek'),$t('lessoblock.model_ne_znaet')],
    'Как работают LLM':[$t('lessoblock.bolshaya_yazykovaya_mo'),$t('lessoblock.prakticheskiy_vyvod_mo')],
    'Context Window':[$t('lessoblock.kontekstnoe_okno_obem'),$t('lessoblock.kogda_kontekst_perepol')],
    'Tokens':[$t('lessoblock.model_schitaet_ne'),$t('lessoblock.tokeny_opredelyayut_st')],
    'Limitations':[$t('lessoblock.glavnye_ogranicheniya_'),$t('lessoblock.pravilo_chem_vyshe')],
    'Prompt Engineering':[$t('lessoblock.horoshiy_prompt_otvech'),$t('lessoblock.nizhe_shablon_skopiruy')]
  };
  const paras=special[L.title]||[`${$t('lessoblock.v_etom_uroke')}${L.title}${$t('lessoblock.na_realnoy_rabochey')} ${c.models[0]}${$t('lessoblock.i_v_konce')}`,
    `${$t('lessoblock.klyuchevaya_ideya_rezu')}`];
  /* есть сценарий урока (SCRIPTS) — теория из него: вступление, разделы, пример, ошибки; иначе — короткий шаблон */
  const SC=SCRIPTS[L.id];
  if(SC) scriptBlocks(SC,EXTS[L.id]).forEach(b=>B.push(b));
  else B.push({type:'text',heading:L.title,paras});
  if(L.title==='Tokens') B.push({type:'interactive',widget:'tokens'});
  if(L.title==='Context Window') B.push({type:'interactive',widget:'context'});
  if(L.course==='prompt-engineering'&&!special[L.title]) B.push({type:'interactive',widget:'compare'});
  B.push({type:'prompt',title:$t('lessoblock.shablon_dlya_etogo'),text:`${$t('lessoblock.ty')} {{${$t('lessoblock.rol')}}}${$t('lessoblock.zadacha')} ${L.title.toLowerCase()} ${$t('lessoblock.dlya')} {{${$t('lessoblock.situaciya')}}}${$t('lessoblock.kontekst')} {{${$t('ai.kontekst')}}}${$t('lessoblock.format_spisok_iz')}`});
  if(c.cat==='dev'||c.cat==='analytics') B.push({type:'code',lang:c.cat==='dev'?'typescript':'sql',code:c.cat==='dev'?`${$t('lessoblock.zapros_k_ai')} = await ai.complete({\n  system: "${$t('lessoblock.ty_senior_razrabotchik')}",\n  messages: [{ role: "user", content: task }],\n});`:`${$t('lessoblock.vyruchka_po_kogortam')}'month', first_order) AS cohort,\n       COUNT(DISTINCT user_id) AS users,\n       SUM(revenue) AS revenue\nFROM orders_by_user\nGROUP BY 1\nORDER BY 1;`});
  if(SC&&SC.q&&SC.q.length) quizBlocks(SC.q).forEach(b=>B.push(b));
  else B.push({type:'quiz',q:`${$t('lessoblock.chto_silnee_vsego')}${L.title}»?`,opts:[$t('lessoblock.dlinnyy_prompt'),$t('lessoblock.chetkaya_zadacha_konte'),$t('lessoblock.vezhlivye_formulirovki'),$t('lessoblock.povtorit_zapros_neskol')],a:1});
  B.push({type:'checklist',title:$t('lessoblock.pered_sleduyuschim_uro'),items:[$t('lessoblock.posmotrel_primer_i'),$t('lessoblock.sohranil_shablon_promp'),$t('lessoblock.vypolnil_mini_zadanie')]});
  B.push(genericLab(L));
  if(L.idx===0) B.push({type:'download',files:[[$t('lessoblock.konspekt_uroka_pdf'),$t('lessoblock.240_kb')],[$t('lessoblock.shablony_promptov_md'),$t('lessoblock.12_kb')]]});
  return B;
}
/* теория из сценария урока: вступление, разделы, продолжение (+5 минут), пример, ошибки */
function scriptBlocks(SC,EX){ const B=[{type:'lead',text:SC.lead}]; [...SC.s,...(SC.sx||[])].forEach(([h,p])=>B.push({type:'section',h,p}));
  if(EX) extBlocks(EX).forEach(b=>B.push(b)); if(SC.cs) B.push({type:'case',...SC.cs}); if(SC.err&&SC.err.length) B.push({type:'mistakes',items:SC.err}); return B }
/* вопросы проверки урока: [[вопрос, [варианты], номер верного, пояснение], …] → блоки quiz */
const quizBlocks=Q=>Q.map(([q,opts,a,ex])=>({type:'quiz',q,opts,a,ex}));
const BLOCK_TYPES=['text','video','image','interactive','quiz','code','prompt','simulator','ai-task','assignment','download','checklist'];
/* продолжение урока (EXTS) в теории: разделы углубления, пошаговый разбор, вопросы и ответы — обычными разделами */
function extBlocks(E){ const B=[]; (E.s||[]).forEach(([h,p])=>B.push({type:'section',h,p}));
  if(E.walk){ B.push({type:'section',h:E.walk.title,p:E.walk.task}); E.walk.steps.forEach(([h,p],k)=>B.push({type:'section',h:`${k+1}. ${h}`,p})) }
  (E.faq||[]).forEach(([q,a])=>B.push({type:'section',h:q,p:a})); return B }
