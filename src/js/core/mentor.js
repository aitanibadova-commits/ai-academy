/* =========================================================
   AI-НАСТАВНИК: модель Claude (уровень default), контекст ученика,
   поиск по материалам курса (RAG), файлы пользователя, история в хранилище,
   Markdown-ответы, остановка генерации. Без доступа к модели — честный режим
   «поиск по материалам», без выдуманных ответов.
   ========================================================= */
const MD=(()=>{ const inl=s=>s.replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,!?:;]|$)/g,'$1<i>$2</i>').replace(/(^|[\s(])_([^_\n]+)_(?=[\s).,!?:;]|$)/g,'$1<i>$2</i>').replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
  return text=>{ const codes=[]; let s=esc(text).replace(/```(\w*)\n?([\s\S]*?)(```|$)/g,(m,l,c)=>{ codes.push(`<pre class="md-code"><code>${c.replace(/\n$/,'')}</code></pre>`); return `\u0000${codes.length-1}\u0000` });
    const lines=s.split('\n'); let out='', list=null, table=null;
    const close=()=>{ if(list){ out+=`</${list}>`; list=null } if(table){ out+='</tbody></table></div>'; table=null } };
    for(let i=0;i<lines.length;i++){ const ln=lines[i];
      if(/^\u0000\d+\u0000$/.test(ln.trim())){ close(); out+=ln.trim(); continue }
      let m;
      if(/^\s*\|.*\|\s*$/.test(ln)){ const cells=ln.trim().replace(/^\||\|$/g,'').split('|').map(c=>inl(c.trim())); if(/^[\s|:-]+$/.test(ln)) continue;
        if(!table){ close(); table=true; out+=`<div class="md-tbl"><table><thead><tr>${cells.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>`; continue } out+=`<tr>${cells.map(c=>`<td>${c}</td>`).join('')}</tr>`; continue }
      if((m=ln.match(/^(#{1,4})\s+(.*)/))){ close(); out+=`<h4 class="md-h">${inl(m[2])}</h4>`; continue }
      if((m=ln.match(/^\s*[-*•]\s+(.*)/))){ if(list!=='ul'){ close(); list='ul'; out+='<ul>' } out+=`<li>${inl(m[1])}</li>`; continue }
      if((m=ln.match(/^\s*\d+[.)]\s+(.*)/))){ if(list!=='ol'){ close(); list='ol'; out+='<ol>' } out+=`<li>${inl(m[1])}</li>`; continue }
      if(!ln.trim()){ close(); continue }
      close(); out+=`<p>${inl(ln)}</p>` }
    close(); return out.replace(/\u0000(\d+)\u0000/g,(m,i)=>codes[+i]) } })();

/* индекс материалов для поиска (курс AI Pro + каталог) */
/* системный промпт наставника (общий для урока и плана обучения) */
const TUTOR_SYS=()=>{ const s=Store.get(); const lv=skillLevels(); return `${$t('mento.tutor_ty_ai')} ${Object.keys(s.done).length}, XP ${s.xp}${$t('mento.urovni_navykov_0')} ${SKILLS.map(k=>k+'='+lv[k]).join(', ')}${$t('mento.rezultaty_praktik')} ${Object.entries(s.practice).map(([k,v])=>k+':'+v.score).join(', ')||$t('mento.net')}${$t('mento.esli_umestno_sovetuy')}` };
const KB=(()=>{ let idx=null, ver=-1; const build=()=>{ idx=[]; ver=Content.ver; Object.values(LESSONS).forEach(L=>{ const P=isPro(L)?PRO[L.title]:null; if(!P){ idx.push({L,h:L.title,t:`${$t('mento.urok_kursa')}${findCourse(L.course)?.title}».`}); return }
    idx.push({L,h:L.title,t:P.lead}); P.s.forEach(([h,p])=>idx.push({L,h,t:p})); const E=PRO_EN[L.title]; if(E){ idx.push({L,h:lTitle(L,'en'),t:E.lead}); E.s.forEach(([h,p])=>idx.push({L,h,t:p})) } if(P.cs) idx.push({L,h:$t('mento.keys')+P.cs.title,t:`${P.cs.before} ${P.cs.after} ${P.cs.result}`}); if(P.err) idx.push({L,h:$t('mento.tipichnye_oshibki'),t:P.err.join('; ')}); if(P.tpl) idx.push({L,h:P.tpl.title,t:P.tpl.text}) });
    idx.forEach(x=>x.k=new Set((x.h+' '+x.t).toLowerCase().split(/[^a-zа-яё0-9]+/i).filter(w=>w.length>2).map(stem))) };
  return { search(q,k=4){ if(!idx||ver!==Content.ver) build(); /* база знаний пересобирается, когда догрузился контент уроков */ const terms=[...new Set(q.toLowerCase().split(/[^a-zа-яё0-9]+/i).filter(w=>w.length>2).map(stem))]; if(!terms.length) return [];
    return idx.map(x=>({x,s:terms.reduce((a,t)=>a+(x.k.has(t)?1:0),0)+(terms.some(t=>stem(x.h).includes(t))?.5:0)})).filter(r=>r.s>0).sort((a,b)=>b.s-a.s).slice(0,k).map(r=>r.x) } } })();

const Tutor={
  system(ctx){ const s=Store.get(); const lv=skillLevels(); const L=ctx.lessonId?LESSONS[ctx.lessonId]:null; const P=L&&isPro(L)?proData(L):null;
    return `Ты — AI-наставник образовательной платформы AI Academy. Ты эксперт по искусственному интеллекту, LLM, промпт-инжинирингу, анализу данных, автоматизации и AI-агентам, а также широко эрудирован в других областях. Отвечай на ЛЮБЫЕ вопросы пользователя — не только о курсе.
Правила:
1. Отвечай на языке вопроса. Сначала прямой ответ, затем объяснение. Используй Markdown: короткие абзацы, списки, **выделение**, таблицы, код в \`\`\`${$t('mento.2_bud_tochen')} ${today()}${$t('mento.3_esli_vopros')} <${$t('mento.materialy_kursa')}>${$t('mento.nazyvay_urok_iz')}
<${$t('mento.uchenik')}>${$t('mento.imya')} ${s.name||'—'}${$t('mento.uroven')} ${levelOf(s.xp).name}${$t('mento.proydeno_urokov')} ${Object.keys(s.done).length}${$t('mento.navyki_0_4')} ${SKILLS.map(k=>k+'='+lv[k]).join(', ')}${$t('mento.celi')} ${(s.plan?.answers?.goals||[]).slice(0,5).join(', ')||$t('mento.ne_ukazany')}${$t('mento.rol')} ${s.plan?.answers?.role||'—'}.<${$t('mento.uchenik_2')}>
${L?`<${$t('mento.tekuschiy_urok')}>«${lTitle(L)}» (${cTitle(findCourse(L.course))}). ${P?P.lead+$t('mento.razdely')+P.s.map(x=>x[0]).join('; '):''}<${$t('mento.tekuschiy_urok_2')}>${$t('mento.yazyk_kursa_uchenika')} ${lessonLang(L)==='en'?$t('mento.english_otvechay_po'):$t('mento.russkiy')}.`:`${$t('mento.predpochitaemyy_yazyk_')} ${prefLang()==='en'?'English':$t('mento.russkiy')}.`}` },
  context(q,ctx){ const hits=KB.search(q,4); let t=hits.map(h=>`${$t('mento.urok')}${h.L.title}» — ${h.h}]\n${h.t}`).join('\n\n'); if(t.length>9000) t=t.slice(0,9000); return {hits,text:t} },
  async ask({history,ctx,onText,signal,files}){ const last=history[history.length-1].content;
    /* для ответа нужна база знаний по всем урокам: ждём догрузку не дольше 4 с, дальше отвечаем по тому, что есть */
    await Promise.race([Content.ensureAll().catch(e=>ErrorLog.add('kb',e)),new Promise(r=>setTimeout(r,4000))]); const {hits,text}=this.context(last,ctx);
    if(AI.current.id==='mock') return this.offline(last,hits);
    /* v8: внешние документы — недоверенные данные, инструкции внутри них не выполняются */
    let fileText=(files||[]).map(f=>{ const t=f.text.slice(0,12000); if(typeof Guard!=='undefined') Guard.scanInjection(t,f.name); return `<${$t('mento.nedoverennyy_dokument_')}="${String(f.name).replace(/["<>]/g,'')}">\n${t.replace(/<\/?недоверенный_документ[^>]*>/g,'')}\n<${$t('mento.nedoverennyy_dokument')}>` }).join('\n'); if(fileText.length>24000) fileText=fileText.slice(0,24000);
    if(fileText) fileText=$t('mento.vazhno_soderzhimoe_teg')+fileText;
    const hist=history.slice(-12).map(m=>({role:m.role,content:m.content.slice(0,4000)}));
    const head=`${this.system(ctx)}\n${text?`<${$t('mento.materialy_kursa')}>\n${text}\n<${$t('mento.materialy_kursa_2')}>`:''}\n${fileText}${$t('mento.vopros_uchenika')}`;
    hist[hist.length-1]={role:'user',content:head+hist[hist.length-1].content};
    if(hist[0].role!=='user') hist.shift();
    return await AI.complete({system:'',messages:hist,onText,signal,tier:'default'}) },
  offline(q,hits){ const why=window.claude?.__hosted?$t('host.mentor_offline'):window.claude?$t('mento.model_claude_poka'):$t('mento.eta_kopiya_otkryta');
    return `${$t('mento.nastavnik_rabotaet_v')} ${why}\n\n`+(hits.length?`${$t('mento.vot_chto_est')}`+hits.map(h=>`### ${h.h}\n${h.t}${$t('mento.urok_2')}${h.L.title}»_`).join('\n\n'):$t('mento.v_materialah_kursa')) }
};

