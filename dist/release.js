/* GitHub Pages release integration. The original v1.3 loader and its storage
   are preserved verbatim in legacy.html; import copies, never modify old keys. */
const CLASSIC_KEYS=['fu-wen-zhan-chang-lian-xi:my-decks:v1','riftbound-practice:user-decks','riftbound:userDecks','fu-wen-zhan-chang-lian-xi:userDecks'];
function openClassic(){location.assign(new URL('../legacy.html',document.baseURI).href)}
function classicPayload(raw){
 try{const r=typeof raw==='string'?JSON.parse(raw):raw;
  return Array.isArray(r)?{decks:r,savedAt:0}:Array.isArray(r?.decks)?r:null;
 }catch(e){return null}
}
function classicLocal(){
 for(const key of CLASSIC_KEYS){try{let r=classicPayload(localStorage.getItem(key));if(r)return r}catch(e){}}
 return null;
}
function classicIDB(){
 return new Promise(resolve=>{
  let done=false,db=null;
  const finish=r=>{if(done)return;done=true;clearTimeout(timer);db?.close();resolve(r)};
  const timer=setTimeout(()=>finish(null),1800);
  try{
   const req=indexedDB.open('fu-wen-zhan-chang-lian-xi',1);
   // Do not create or upgrade the classic database during an import.
   req.onupgradeneeded=()=>{try{req.transaction.abort()}catch(e){};finish(null)};
   req.onerror=req.onblocked=()=>finish(null);
   req.onsuccess=()=>{db=req.result;if(done){db.close();return}
    try{const r=db.transaction('kv','readonly').objectStore('kv').get(CLASSIC_KEYS[0]);r.onsuccess=()=>finish(classicPayload(r.result));r.onerror=()=>finish(null)}
    catch(e){finish(null)}
   };
  }catch(e){finish(null)}
 });
}
function mergeClassicCopies(payload,existing){
 const ids=new Set(existing.map(d=>d.id)),out=[];
 for(const raw of payload?.decks||[]){
  const d=sanitizeDeck(raw);if(!d||ids.has(d.id))continue;
  ids.add(d.id);out.push(d)
 }
 return out;
}
async function importLegacyDecks(manual=false){
 if(!manual){try{if(localStorage.getItem(PREVIEW_STORE))return}catch(e){return}}
 const ls=classicLocal(),idb=await classicIDB();
 const selected=ls&&idb?(Number(idb.savedAt||0)>Number(ls.savedAt||0)?idb:ls):ls||idb;
 // Recheck after async read so a just-created deck is not overwritten.
 if(!manual){try{if(localStorage.getItem(PREVIEW_STORE))return}catch(e){return}}
 const added=mergeClassicCopies(selected,myDecks);
 if(!added.length){if(manual)notify(tr('冇需要匯入嘅舊版牌組；可使用備份碼。','No new classic decks; you can use a backup code.'));return}
 myDecks.push(...added);persistCustom();
 if(page==='home'||page==='decks'||manual){if(manual)go('decks');else render()}
 notify(storageOK?tr('已匯入 '+added.length+' 副舊版牌組（原版保留）','Imported '+added.length+' classic deck copies'):tr('儲存受限，請匯出備份碼','Storage limited; export a backup code'));
}
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 const script=new URL('../sw.js',document.baseURI),scope=new URL('../',document.baseURI);
 navigator.serviceWorker.register(script.href,{scope:scope.href}).catch(()=>{});
}
importLegacyDecks();
