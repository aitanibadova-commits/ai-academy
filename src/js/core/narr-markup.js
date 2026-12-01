/* ---------- Narr: разметка сценария (*ударение*, // пауза, ~медленно~) → SSML и части для озвучки ---------- */
const Narr={ SPELL:/\b(API|LLM|CRM|SQL|HR|KPI|ROI|PDF|CSV|AI|GPT|TTS|SSML|ID|URL|B2B|B2C|IT|UI|UX|SEO|SMM|NDA|VAT|CEO|CFO|PII|RLHF|SFT|MCP)\b/g,
  plain:t=>String(t).replace(/\s*\/\/\s*/g,' ').replace(/\*([^*]+)\*/g,'$1').replace(/~([^~]+)~/g,'$1').replace(/\s{2,}/g,' ').trim(),
  parts(t){ const out=[]; String(t).split(/(?<=[.!?…»”])\s+|\s*\/\/\s*/).forEach((seg,i,arr)=>{ const raw=seg.trim(); if(!raw) return; out.push({text:this.plain(raw),slow:/~[^~]+~/.test(raw),pause:0}) });
    const pauses=[]; let acc=''; String(t).split(/(\/\/)/).forEach(x=>{ if(x==='//') pauses.push(this.plain(acc).length); else acc+=x }); let pos=0; out.forEach(p=>{ pos+=p.text.length+1; if(pauses.some(q=>Math.abs(q-pos)<=2)) p.pause=450 }); return out },
  xml:s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'),
  ssml(t,lg='ru'){ const x=this.xml(String(t))
      .replace(/\b(\d{1,2})\.(\d{1,2})\.(\d{4})\b/g,'<say-as interpret-as="date" format="dmy">$1.$2.$3</say-as>').replace(/(\d+(?:[.,]\d+)?)\s?%/g,'<say-as interpret-as="percentage">$1%</say-as>')
      .replace(/(^|[\s(«"])(\d{1,3}(?:[  ]\d{3})+|\d+)(?=[\s.,!?)»"]|$)/g,(m,a,n)=>`${a}<say-as interpret-as="cardinal">${n.replace(/[  ]/g,'')}</say-as>`).replace(this.SPELL,'<say-as interpret-as="characters">$1</say-as>').replace(/\*([^*]+)\*/g,'<emphasis level="strong">$1</emphasis>').replace(/~([^~]+)~/g,'<prosody rate="88%">$1</prosody>');
    const sents=x.split(/\s*\/\/\s*/).map(chunk=>chunk.split(/(?<=[.!?…»”])\s+/).filter(Boolean).map(s=>/\?\s*$/.test(s)?`<s><prosody pitch="+1st">${s}</prosody></s>`:`<s>${s}</s>`).join('<break time="250ms"/>')).join('<break time="450ms"/>');
    return `<speak xml:lang="${lg==='en'?'en-US':'ru-RU'}"><p>${sents}</p></speak>` } };
/* сценарий подключается к раскадровке: слайд говорит живым текстом, транскрипт = то, что произносит ведущий */
const _deckBuild8=Deck.build.bind(Deck);
Deck.build=function(L){ const key=L.id+':'+lessonLang(L)+':'+CUR_LANG; if(this.cache[key]) return this.cache[key]; const S=_deckBuild8(L); const N=(lessonLang(L)==='en'&&typeof NARR_EN!=='undefined'?NARR_EN:typeof NARR!=='undefined'?NARR:{})[L.title];
  /* сценарии озвучки хранятся по НАЗВАНИЮ урока, а одинаковые названия есть в разных курсах («Длинные документы»):
     озвучка pro-урока применяется только к самому pro-уроку, иначе урок другого курса мог бы получить чужой текст */
  if(N&&N.length===S.length&&(typeof isPro!=='function'||isPro(L))) S.forEach((s,i)=>{ s.narr=N[i]; s.say=Narr.plain(N[i]); s.parts=Narr.parts(N[i]) }); return this.cache[key]=S };
function lessonScript(L){ const lg=lessonLang(L); return Deck.build(L).map((s,i)=>({i,chapter:s.chapter,title:s.title,plain:s.say,ssml:Narr.ssml(s.narr||s.say,lg)})) }
Object.values(LESSONS).forEach(L=>{ if(L.course!=='ai-foundations') return; const cur=LESSON_MEDIA[L.id]||{}; Object.defineProperty(cur,'script',{get:()=>lessonScript(L),enumerable:false,configurable:true}); LESSON_MEDIA[L.id]=cur });

