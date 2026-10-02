/* ---------- MediaPipeline (клиентская часть): пакет урока → сервер → импорт результата ---------- */
const MediaPipeline={
  pack(L){ const lg=lessonLang(L), c=mediaCfg(); return {format:'ai-academy-lesson-package',version:1,lessonId:L.id,title:lTitle(L),lang:lg,config:{voice:lg==='en'?c.voiceEn:c.voice,avatar:c.avatar,video:c.video},slides:lessonScript(L)} },
  async exportOne(L){ if(!mediaCfg()[lessonLang(L)==='en'?'voiceEn':'voice'].voiceId) toast($t('mediapipel.voice_id_ne')); await saveFile(`package-${L.id}-${lessonLang(L)}.json`,JSON.stringify(this.pack(L),null,1),'application/json') },
  async exportAll(){ const files=Object.values(LESSONS).filter(L=>L.course==='ai-foundations').map(L=>({name:`package-${L.id}-${lessonLang(L)}.json`,data:JSON.stringify(this.pack(L),null,1)}));
    files.push({name:'robot_master.png',data:await RoboHost.png()}); const src=$('#pipelineSrc')?.textContent, rd=$('#pipelineReadme')?.textContent; if(src) files.push({name:'media_pipeline.py',data:src}); if(rd) files.push({name:'README.md',data:rd});
    await saveFile(`ai-academy-media-packages-${today()}.zip`,await Zip.make(files),'application/zip') },
  /* импорт результата сборки: lesson.mp4, voice.mp3, subtitles.vtt, chapters.json, timings.json, poster.jpg, manifest.json */
  async importFiles(L,files){ const by=re=>[...files].find(f=>re.test(f.name)); const rep=[];
    const J=async f=>{ try{ return JSON.parse(await f.text()) }catch(e){ return null } };
    const chapters=by(/chapters.*\.json$/i)?await J(by(/chapters.*\.json$/i)):null, timings=by(/timings.*\.json$/i)?await J(by(/timings.*\.json$/i)):null, manifest=by(/manifest.*\.json$/i)?await J(by(/manifest.*\.json$/i)):null;
    const vtt=by(/\.(vtt|srt)$/i), transcript=vtt?parseSubs(await vtt.text()):[];
    const vid=by(/\.(mp4|webm)$/i); if(vid){ const r=await MediaStore.upload(L,'video',vid); await MediaStore.patchMeta(L,'video',{chapters:chapters||[],transcript,manifest:manifest?{provider:manifest.provider||manifest.voice?.provider,duration:manifest.duration}:null}); rep.push(`${$t('mediapipel.video')} ${r.where==='cloud'?$t('mediapipel.opublikovano_v_kurse'):r.where==='local'?$t('mediapipel.sohraneno_na_etom'):$t('mediapipel.podklyucheno_do_pereza')}`) }
    const voice=by(/voice.*\.(mp3|m4a|wav|ogg)$/i)||(!vid&&by(/\.(mp3|m4a|wav|ogg)$/i)); if(voice){ const ok=await MediaStore.putLocal(L.id,'voice',{blob:voice,name:voice.name,type:voice.type,size:voice.size,timings:timings||[]}); rep.push(`${$t('mediapipel.ozvuchka')} ${ok?$t('mediapipel.na_etom_ustroystve'):$t('mediapipel.do_perezagruzki')}${timings?'':$t('mediapipel.net_timings_json')}`) }
    const poster=by(/poster.*\.(jpe?g|png|webp)$/i); if(poster){ await MediaStore.putLocal(L.id,'poster',{blob:poster,name:poster.name,type:poster.type,size:poster.size}); rep.push($t('mediapipel.poster')) }
    if(!vid&&(chapters||transcript.length)){ await MediaStore.putLocal(L.id,'chapters',{blob:new Blob([JSON.stringify({chapters,transcript})],{type:'application/json'}),name:'chapters.json'}); rep.push($t('mediapipel.glavy_i_transkript')) }
    Deck.cache={}; return rep } };

