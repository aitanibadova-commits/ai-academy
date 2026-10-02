/* ---------- Prompt scoring engine (эвристики, мгновенно, офлайн) ---------- */
function scorePrompt(p){
  const t=p.trim(), low=t.toLowerCase(), words=t.split(/\s+/).filter(Boolean).length;
  const has=(re)=>re.test(low);
  const c={
    structure: Math.min(100,(t.split('\n').filter(x=>x.trim()).length>=3?55:20)+(has(/(^|\n)\s*(\d+[.)]|-|•)/)?30:0)+(has(/:\s/)?15:0)),
    clarity: Math.min(100,(has(/(задача|сделай|создай|проанализируй|напиши|составь|оцени|сравни)/)?55:20)+(words>12?25:0)+(words<400?20:0)),
    context: Math.min(100,(has(/(контекст|продукт|компания|аудитори|клиент|рынок|мы |наш)/)?50:10)+(words>40?30:words>20?15:0)+(has(/\d/)?20:0)),
    constraints: Math.min(100,(has(/(не более|до \d|максимум|минимум|не использ|избегай|огранич|бюджет|срок)/)?70:10)+(has(/(тон|стиль)/)?30:0)),
    format: Math.min(100,(has(/(формат|таблиц|список|json|пункт|структур|markdown|заголов)/)?75:10)+(has(/(раздел|колонк|пример)/)?25:0)),
    specificity: Math.min(100,(has(/\d/)?35:0)+(has(/(ты —|ты -|выступи|роль|как эксперт|как опытн)/)?35:0)+(has(/(kpi|метрик|конверси|roi|ctr|цел)/)?30:10))
  };
  const w={structure:.15,clarity:.15,context:.2,constraints:.15,format:.2,specificity:.15};
  const total=t?Math.round(Object.keys(c).reduce((a,k)=>a+c[k]*w[k],0)):0;
  const tips=[];
  if(c.context<60) tips.push([$t('prompscore.kontekst'),$t('prompscore.opishite_produkt_audit')]);
  if(c.format<60) tips.push([$t('prompscore.format_vyvoda'),$t('prompscore.ukazhite_v_kakom')]);
  if(c.constraints<60) tips.push([$t('prompscore.ogranicheniya'),$t('prompscore.dobavte_ramki_obem')]);
  if(c.specificity<60) tips.push([$t('prompscore.konkretika'),$t('prompscore.zadayte_rol_i')]);
  if(c.structure<60) tips.push([$t('prompscore.struktura'),$t('prompscore.razbeyte_prompt_na')]);
  if(c.clarity<60) tips.push([$t('prompscore.yasnost'),$t('prompscore.nachnite_s_glagola')]);
  return {total,c,tips};
}
const CRIT_RU={structure:'Structure',clarity:'Clarity',context:'Context',constraints:'Constraints',format:'Output format',specificity:'Specificity'};

