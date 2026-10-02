/* ---------- AI provider abstraction ----------
   interface AIProvider { id; label; complete({system, messages, onText, signal}) : Promise<string> }
   Подключение OpenAI / Anthropic API / Google / xAI / Mistral / Qwen = новый объект с тем же контрактом,
   зарегистрированный через AI.register(). На сервере провайдер вызывается из /api/ai (ключи не попадают в клиент). */
const AI=(()=>{
  const providers={}; let active='mock'; const listeners=new Set();
  const api={register(p){providers[p.id]=p}, use(id){active=id; listeners.forEach(f=>f())}, get current(){return providers[active]}, onChange(f){listeners.add(f)},
    async complete(opts){ try{ return await providers[active].complete(opts) }catch(e){ if(e&&e.code==='cancelled') throw e; if(active!=='mock'){ if(e&&e.code==='not_granted'){ api.denied=true; api.use('mock'); toast('Доступ к модели Claude не разрешён — наставник работает в режиме поиска по материалам') } else if(e&&e.code==='rate_limited'){ toast('Слишком много запросов к модели — подождите минуту') } return providers.mock.complete(opts) } throw e } }};
  return api;
})();
/* Mock: детерминированные учебные ответы — платформа работает без внешних ключей */
AI.register({id:'mock',label:'Демо-режим',async complete({system='',messages,onText}){
  const q=(messages[messages.length-1].content||'').toLowerCase();
  let out;
  if(system.includes('TUTOR')){
    const s=Store.get(); const lv=skillLevels(); const top=SKILLS.find(k=>lv[k]<2)||'AI Agents';
    out=q.includes('следующ')||q.includes('что дальше')?`Ты уверенно проходишь Prompt Engineering. Следующий логичный навык — ${top}. Начни с практики «${PRACTICE[16].title}»: она закрепит базу за 30 минут.`
      :q.includes('токен')?'Токен — кусок текста, с которым работает модель: часто это часть слова. В русском тексте токенов обычно больше, чем слов, поэтому длинные документы «съедают» контекст быстрее. Попробуй интерактивный счётчик в уроке «Tokens».'
      :q.includes('контекст')?'Контекстное окно — сколько текста модель видит одновременно: твой промпт, файлы и историю диалога. Если диалог длинный, старые детали могут выпадать — поэтому важное повторяют в новом сообщении или выносят в документ проекта.'
      :`Коротко по теме урока: сформулируй задачу, дай контекст и укажи формат результата. Если хочешь, дам мини-задание на 3 минуты — напиши «задание».${q.includes('задан')?'\n\nЗадание: перепиши промпт «напиши пост про кофе» так, чтобы в нём были роль, аудитория, ограничение по длине и формат.':''}`;
  } else if(system.includes('EVALUATE')){
    out=JSON.stringify({summary:'Результат рабочий: есть структура и конкретика. Не хватает измеримых критериев успеха и проверки допущений.',strengths:['Чёткая структура','Учтена аудитория'],improvements:['Добавьте метрики успеха','Укажите бюджет и сроки','Попросите модель перечислить риски']});
  } else if(system.includes('REVIEW')){
    const len=q.length; out=len<120?'Ответ слишком короткий, чтобы его применить. Добавьте конкретику: реальную задачу, данные, ограничения.':'Хорошая основа — видно реальную задачу.\n\n1. Сильная сторона: есть конкретика из вашей работы.\n2. Улучшение: добавьте формат результата и критерий «готово».\n3. Следующий шаг: попробуйте это в симуляторе и сравните два варианта.';
  } else if(system.includes('IMAGE')){
    out='Сгенерировано 4 варианта. Совет: добавьте освещение, ракурс и материал, чтобы серия была консистентной.';
  } else {
    const hasFormat=/формат|таблиц|списк|json/.test(q), hasCtx=q.length>120;
    out=`${hasCtx?'Понял задачу и контекст.':'Задача понятна, но контекста мало — ответ будет общим.'}\n\n1. Ключевой вывод: сфокусируйтесь на одном сегменте и одной метрике.\n2. Три шага: исследование аудитории → гипотезы → быстрый тест.\n3. Риски: слишком широкая аудитория, отсутствие базовой метрики.\n\n${hasFormat?'Формат соблюдён.':'Подсказка: укажите формат ответа — например, таблицу — и результат станет точнее.'}`;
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

