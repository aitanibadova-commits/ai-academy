/* совместимость новых модулей с языковым слоем */
let CUR_LANG='ru';
const tx=(ru,en)=>CUR_LANG==='en'?en:ru;
const lt=L=>lTitle(L);
const ct=c=>cTitle(c);
