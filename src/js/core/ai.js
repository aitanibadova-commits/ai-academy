/* ---------- AI provider abstraction ----------
   interface AIProvider { id; label; complete({system, messages, onText, signal}) : Promise<string> }
   Подключение OpenAI / Anthropic API / Google / xAI / Mistral / Qwen = новый объект с тем же контрактом,
   зарегистрированный через AI.register(). На сервере провайдер вызывается из /api/ai (ключи не попадают в клиент). */
const AI=(()=>{
  const providers={}; let active='mock'; const listeners=new Set();
  const api={register(p){providers[p.id]=p}, use(id){active=id; listeners.forEach(f=>f())}, get current(){return providers[active]}, onChange(f){listeners.add(f)},
    async complete(opts){ try{ return await providers[active].complete(opts) }catch(e){ if(e&&e.code==='cancelled') throw e; if(active!=='mock'){ if(e&&e.code==='not_granted'){ api.denied=true; api.use('mock'); toast($t('ai.dostup_k_modeli')) } else if(e&&e.code==='rate_limited'){ toast($t('ai.slishkom_mnogo_zaproso')) }
      /* свой хостинг: сервер объясняет, почему ответа нет (нет ключа, исчерпан лимит, нет связи) — говорим честно и отвечаем по материалам */
      else if(e&&e.msg){ if(e.code==='not_configured'){ api.denied=true; api.use('mock') } toast(e.msg) } return providers.mock.complete(opts) } throw e } }};
  return api;
})();
/* Mock: детерминированные учебные ответы — платформа работает без внешних ключей */
AI.register({id:'mock',label:$t('ai.demo_rezhim'),async complete({system='',messages,onText}){
  const q=(messages[messages.length-1].content||'').toLowerCase();
  let out;
  if(system.includes('TUTOR')){
    const s=Store.get(); const lv=skillLevels(); const top=SKILLS.find(k=>lv[k]<2)||'AI Agents';
    out=q.includes($t('ai.sleduyusch'))||q.includes($t('ai.chto_dalshe'))?`${$t('ai.ty_uverenno_prohodish')} ${top}${$t('ai.nachni_s_praktiki')}${PRACTICE[16].title}${$t('ai.ona_zakrepit_bazu')}`
      :q.includes($t('ai.token'))?$t('ai.token_kusok_teksta')
      :q.includes($t('ai.kontekst'))?$t('ai.kontekstnoe_okno_skolk')
      :`${$t('ai.korotko_po_teme')}${q.includes($t('ai.zadan'))?$t('ai.zadanie_perepishi_prom'):''}`;
  } else if(system.includes('EVALUATE')){
    out=JSON.stringify({summary:$t('ai.rezultat_rabochiy_est'),strengths:[$t('ai.chetkaya_struktura'),$t('ai.uchtena_auditoriya')],improvements:[$t('ai.dobavte_metriki_uspeha'),$t('ai.ukazhite_byudzhet_i'),$t('ai.poprosite_model_perech')]});
  } else if(system.includes('REVIEW')){
    const len=q.length; out=len<120?$t('ai.otvet_slishkom_korotki'):$t('ai.horoshaya_osnova_vidno');
  } else if(system.includes('IMAGE')){
    out=$t('ai.sgenerirovano_4_varian');
  } else {
    const hasFormat=/формат|таблиц|списк|json/.test(q), hasCtx=q.length>120;
    out=`${hasCtx?$t('ai.ponyal_zadachu_i'):$t('ai.zadacha_ponyatna_no')}${$t('ai.1_klyuchevoy_vyvod')}${hasFormat?$t('ai.format_soblyuden'):$t('ai.podskazka_ukazhite_for')}`;
  }
  let acc=''; const parts=out.split(/(\s+)/);
  for(const p of parts){ acc+=p; onText&&onText(acc); if(!REDUCED) await new Promise(r=>setTimeout(r,12)) }
  return out;
}});
/* Live: Claude через рантайм опубликованной страницы (capability "sample") */
(async()=>{ try{ if(!window.claude||!window.claude.use) return; const sample=await window.claude.use('sample'); if(!sample) return;
  AI.register({id:'claude',label:'Claude · live',async complete({system='',messages,onText,signal,tier}){
    const turns=messages.map((m,i)=>({role:m.role,content:i===0&&system?`${system}\n\n${m.content}`:m.content}));
    const r=await sample(turns,{onText:onText?({text})=>onText(text):undefined,signal,cache:false,modelTier:tier||'default'}); return r.text }});
  AI.use('claude'); } catch(e){ ErrorLog.add('ai',e,{warn:true}) } })();

