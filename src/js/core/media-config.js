/* =========================================================
   v8 · ВИДЕОУРОКИ «ГОВОРЯЩИЙ РОБОТ С ЧЕЛОВЕЧЕСКИМ ГОЛОСОМ»
   Narr — живой сценарий по слайдам → SSML; RoboHost — фирменный робот-ведущий «Нова»;
   MEDIA_CONFIG — публичная конфигурация голоса и аватара (секретов в клиенте нет);
   MediaPipeline — экспорт пакета урока → серверная сборка (TTS + SadTalker/HeyGen + FFmpeg) → импорт результата.
   ========================================================= */
const MEDIA_CONFIG={
  voice:{provider:'elevenlabs',voiceId:'',model:'eleven_multilingual_v2',stability:.45,similarity:.8,style:.25,speakerBoost:true,clone:false,
    fallbacks:[{provider:'azure',voice:'ru-RU-DmitryNeural'},{provider:'google',voice:'ru-RU-Wavenet-D'},{provider:'polly',voice:'Maxim'}]},
  voiceEn:{provider:'elevenlabs',voiceId:'',model:'eleven_multilingual_v2',stability:.45,similarity:.8,style:.25,speakerBoost:true,clone:false,
    fallbacks:[{provider:'azure',voice:'en-US-AndrewNeural'},{provider:'google',voice:'en-US-Neural2-J'},{provider:'polly',voice:'Matthew'}]},
  avatar:{engine:'sadtalker',name:$t('mediaconfi.nova'),nameEn:'Nova',image:'robot_master.png',style:'friendly-modern',expressions:'moderate',heygenId:null,cinematic:false},
  video:{width:1920,height:1080,fps:25,background:'#0A0D1F'} };
const mediaCfg=()=>{ const o=Store.get().mediaCfg||{}; return {voice:{...MEDIA_CONFIG.voice,...(o.voice||{})},voiceEn:{...MEDIA_CONFIG.voiceEn,...(o.voiceEn||{})},avatar:{...MEDIA_CONFIG.avatar,...(o.avatar||{})},video:{...MEDIA_CONFIG.video,...(o.video||{})}} };

