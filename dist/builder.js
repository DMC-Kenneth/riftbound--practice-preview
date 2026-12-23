// Independent preview storage. Import/export uses the original v1 deck schema.
const PREVIEW_STORE='arcane-royal:my-decks:v1'
const presetCount=DECKS.length
let myDecks=[],draft=null,editId=null,buildZone='main',buildScope='pool',buildType='',buildQuery='',storageOK=true,setupOpen=true
const BUILD_GRID_KEY='arcane-royal:builder-grid'
let buildGrid='large'
try{if(localStorage.getItem(BUILD_GRID_KEY)==='small')buildGrid='small'}catch(e){}
function setBuildGrid(v){buildGrid=v==='small'?'small':'large';try{localStorage.setItem(BUILD_GRID_KEY,buildGrid)}catch(e){}preserveBuilder()}
const clone=d=>JSON.parse(JSON.stringify(d))
const sum=o=>Object.values(o||{}).reduce((a,b)=>a+b,0)
const domainName=k=>en?k:DOM[k]
const deckTitle=i=>DECKS[i].custom?DECKS[i].name:nameOf(i)
function record(i){
 const d=DECKS[i]
 return d.custom?clone(myDecks.find(x=>x.id===d.id)):
 {name:d.name,legend:d.id,champion:d.hero,cards:clone(d.list),side:clone(d.side||{}),bfs:[...d.fields],runes:Object.fromEntries(d.domains.map(k=>[k,6])),note:d.official?'官方 Champion Deck 原裝預組（無副牌）；含禁卡時跟官方預組例外，原裝使用先有效，改牌即跟返禁卡表。':'',official:!!d.official,src:null}
}
// Derive preset labels from all actual cards, champion, legend and battlefields.
for(let i=0;i<presetCount;i++)DECKS[i].level=ENV_ORDER.indexOf(deckMinEnv(record(i)))+1
function syncCustom(){
 // Keep the immutable preset indices and append custom records.
 DECKS.splice(presetCount)
 for(const d of myDecks){
  const l=LEGENDS[d.legend]
  DECKS.push({...l,id:d.id,legendId:d.legend,name:d.name,level:ENV_ORDER.indexOf(deckMinEnv(d))+1,hero:d.champion,list:d.cards,fields:d.bfs,runes:d.runes,side:d.side,custom:true})
 }
}
function deckPayload(){return JSON.stringify({v:1,env:formatEnv,decks:myDecks,savedAt:Date.now()})}
function idbDecks(mode,value){
 return new Promise(resolve=>{
  if(typeof indexedDB==='undefined')return resolve(null)
  let done=false;const finish=r=>{if(!done){done=true;resolve(r)}}
  try{
   const req=indexedDB.open('arcane-royal',1)
   req.onupgradeneeded=()=>{try{req.result.createObjectStore('kv')}catch(e){}}
   req.onerror=req.onblocked=()=>finish(null)
   req.onsuccess=()=>{const db=req.result;try{
     const store=db.transaction('kv',mode).objectStore('kv')
     const op=mode==='readwrite'?store.put(value,PREVIEW_STORE):store.get(PREVIEW_STORE)
     op.onsuccess=()=>{finish(op.result??null);db.close()}
     op.onerror=()=>{finish(null);db.close()}
    }catch(e){finish(null);db.close()}}
  }catch(e){finish(null)}
 })
}
async function restoreDecksFromIDB(){
 const raw=await idbDecks('readonly');if(!raw)return
 try{
  const parsed=typeof raw==='string'?JSON.parse(raw):raw
  const ids=new Set(myDecks.map(d=>d.id));let added=0
  for(const d of (parsed?.decks||[]).map(sanitizeDeck).filter(Boolean))
   if(!ids.has(d.id)){ids.add(d.id);myDecks.push(d);added++}
  if(added){persistCustom();if(typeof render==='function')render()}
 }catch(e){}
}
function readCustom(){
 let hadLocal=false
 try{
  const raw=JSON.parse(localStorage.getItem(PREVIEW_STORE)||'null')
  if(raw?.decks){myDecks=raw.decks.map(sanitizeDeck).filter(Boolean);hadLocal=true}
 }catch(e){storageOK=false}
 syncCustom()
 // Mirror existing decks to IndexedDB; restore from it if localStorage was cleared/evicted.
 if(hadLocal)idbDecks('readwrite',deckPayload());else restoreDecksFromIDB()
 try{navigator.storage?.persist?.()}catch(e){}
}
function persistCustom(){
 const payload=deckPayload()
 try{localStorage.setItem(PREVIEW_STORE,payload);storageOK=true}
 catch(e){storageOK=false}
 idbDecks('readwrite',payload)
 syncCustom()
}
function deckTile(i){
 const d=DECKS[i]
 return btn(img(leg(i))+`<span><b>${escapeText(deckTitle(i))}</b><small>${d.custom?sum(d.list)+tr(' 張主牌',' main cards'):tr(d.style,d.domains.join(' · '))}</small></span>`,'openBuilder('+i+')','deck '+(me===i?'chosen':''))
}
function deckLibrary(){
 const ids=options(),mine=ids.filter(i=>DECKS[i].custom),all=DECKS.filter(d=>d.custom).length
 return heading(tr('牌組庫','Decks'))+`<div class="library-actions">${btn('+ '+tr('新建自組牌組','Create deck'),'openBuilder()','gold')}${btn(tr('匯入／備份','Import / backup'),'backupSheet()')}</div>
 <div class="collection-label"><b>${tr('我的牌組','My decks')}</b><small>${mine.length}/${all}</small></div>
 ${mine.length?'<div class="grid">'+mine.map(deckTile).join('')+'</div>':'<div class="empty-decks">'+tr(all?'沒有符合此環境嘅自組牌組':'尚未建立牌組。由零開始或複製預組。',all?'No custom decks in this format.':'Create a deck or copy a preset.')+'</div>'}
 <div class="collection-label"><b>${tr('預組牌組','Presets')}</b><small>${ids.length-mine.length}</small></div>
 ${ENV_ORDER.slice(0,level).map((e,j)=>{const group=ids.filter(i=>!DECKS[i].custom&&DECKS[i].level===j+1);return group.length?`<div class="preset-label"><b>${envNames()[j]}${tr('起可用',' onward')}</b><small>${group.length}</small></div><div class="grid">${group.map(deckTile).join('')}</div>`:''}).join('')}`
}
function openBuilder(i){
 editId=i!==undefined&&DECKS[i].custom?DECKS[i].id:null
 draft=i===undefined?{name:tr('我的新牌組','My new deck'),legend:'jinx',champion:'jinxDemo',cards:{jinxDemo:1},side:{},bfs:['zaun','targon','void'],runes:{Fury:6,Chaos:6},note:'',src:null}:record(i)
 if(!editId){delete draft.id;delete draft.custom;delete draft.official;if(i!==undefined)draft.name+=tr('（自組）',' (custom)')}
 buildZone='main';buildScope='pool';buildType='';buildQuery='';setupOpen=false;go('builder')
}
function preserveBuilder(){
 let s=$('.builder-scroll'),y=s?.scrollTop||0
 render();s=$('.builder-scroll');if(s)s.scrollTop=y
}
function buildPage(){
 const l=LEGENDS[draft.legend],card=CARDS[draft.champion],n=sum(draft.cards),side=sum(draft.side)
 return `<div class="builder-top">${heading(tr(editId?'編輯牌組':'自組牌組',editId?'Edit deck':'Deck builder'),btn(ico('left')+tr('返回','Back'),"go('decks')",'icon'))}
 <input id="deck-name" class="deck-name" aria-label="${tr('牌組名','Deck name')}" maxlength="60" value="${escapeText(draft.name)}" oninput="draft.name=this.value">
 <button class="setup-toggle" onclick="setupOpen=!setupOpen;preserveBuilder()"><span>${tr('牌組設定','Deck setup')} · ${escapeText(en?l.champ:l.zh.split('・')[0])} · ${sum(draft.runes)}/12 · ${draft.bfs.length}/3</span><b>${setupOpen?"⌃":"⌄"}</b></button><div class="builder-picks" ${setupOpen?"":"hidden"}>
 ${btn(img('l-'+l.id)+`<span><small>${tr('傳奇','Legend')}</small><b>${escapeText(l.zh.split('・')[0])}</b><small>${l.domains.map(domainName).join(' / ')}</small></span>`,'pickLegend()','buildpick')}
 ${btn((card?img(card.id):'<span class="blank-card">?</span>')+`<span><small>${tr('指定英雄','Champion')}</small><b>${card?escapeText(titleOf(card.id)):tr('選擇英雄','Choose')}</b></span>`,'pickChampion()','buildpick')}
 </div>${variantPickerHtml('l-'+l.id)}${card?variantPickerHtml(card.id):''}<div class="builder-config" ${setupOpen?"":"hidden"}>${btn(tr('符文','Runes')+' <b>'+sum(draft.runes)+'/12</b>','pickRunes()')}${btn(tr('戰場','Battlefields')+' <b>'+draft.bfs.length+'/3</b>','pickFields()')}</div>
 <div class="builder-tabs">${btn(tr('主牌','Main')+' <b id="main-count">'+n+'/40</b>',"setBuildZone('main')",buildZone==='main'?'active':'')}${btn(tr('副牌','Side')+' <b id="side-count">'+side+'/10</b>',"setBuildZone('side')",buildZone==='side'?'active':'')}</div>
 <div class="builder-search"><input id="card-query" aria-label="${tr('搜尋卡牌','Search cards')}" placeholder="${tr('搜尋卡名／編號','Name or card code')}" value="${escapeText(buildQuery)}" oninput="buildQuery=this.value;refreshCards()"><select aria-label="${tr('卡牌類型','Card type')}" onchange="buildType=this.value;refreshCards()">${[['',tr('全部','All')],['unit',tr('單位','Unit')],['spell',tr('法術','Spell')],['gear',tr('裝備','Gear')]].map(([k,t])=>'<option value="'+k+'" '+(k===buildType?'selected':'')+'>'+t+'</option>').join('')}</select></div>
 <div class="builder-view">${btn(tr('卡牌庫','Card pool'),"setBuildScope('pool')",buildScope==='pool'?'active':'')}${btn(tr('已加入','In deck'),"setBuildScope('chosen')",buildScope==='chosen'?'active':'')}${btn(buildGrid==='large'?tr('⊟ 縮細','⊟ Small'):tr('⊞ 放大','⊞ Large'),"setBuildGrid(buildGrid==='large'?'small':'large')",'grid-toggle')}<small id="card-result"></small></div></div>
 <div class="builder-scroll"><div id="buildercards" class="builder-cards grid-${buildGrid}"></div></div>
 <footer class="builder-footer"><div id="build-status"></div><div class="builder-save">${btn(tr('更多','More'),'builderMore()')}${btn(tr('儲存牌組','Save deck'),'saveDraft(false)','gold')}${btn(tr('儲存並選用','Save & use'),'saveDraft(true)','gold')}</div></footer>`
}
function setBuildZone(v){buildZone=v;preserveBuilder()}
function setBuildScope(v){buildScope=v;preserveBuilder()}
function draftMap(){return buildZone==='side'?draft.side:draft.cards}
function buildCards(){
 let l=LEGENDS[draft.legend],q=buildQuery.trim().toLowerCase(),m=draftMap()
 return Object.values(CARDS).filter(c=>buildScope==='chosen'?m[c.id]>0:inEnvCard(c)&&c.domains.every(k=>l.domains.includes(k)))
 .filter(c=>!buildType||c.type===buildType).filter(c=>!q||[c.zh,c.en,c.code].some(s=>s.toLowerCase().includes(q)))
 .sort((a,b)=>a.energy-b.energy||a.code.localeCompare(b.code))
}
function addAllowed(c){
 const l=LEGENDS[draft.legend],n=(draft.cards[c.id]||0)+(draft.side[c.id]||0)
 if(n>=(c.fx.includes('unique1')?1:3)||buildZone==='side'&&sum(draft.side)>=10)return false
 if(!inEnvCard(c)||isBannedCard(c)||!c.domains.every(k=>l.domains.includes(k)))return false
 if(c.fx.includes('signature')){
  const total=[draft.cards,draft.side].reduce((acc,o)=>acc+Object.entries(o).reduce((s,[k,n])=>s+(CARDS[k].fx.includes('signature')?n:0),0),0)
  return c.tags.includes(l.champ)&&total<3
 }
 return true
}
function refreshCards(){
 if(!$('#buildercards'))return
 let a=buildCards(),m=draftMap(),l=LEGENDS[draft.legend]
 $('#card-result').textContent=a.length+tr(' 張',' cards')
 $('#buildercards').innerHTML=a.map(c=>{
 const n=m[c.id]||0,min=buildZone==='main'&&c.id===draft.champion?1:0
 return `<article class="buildcard"><button class="buildart" aria-label="${escapeText(titleOf(c.id))}" onclick="inspect('${c.id}')"><img src="${art(c.id)}" alt="" loading="lazy" decoding="async">${n?'<b>×'+n+'</b>':''}</button><div class="buildcard-name" title="${escapeText(titleOf(c.id))}">${escapeText(titleOf(c.id))}</div><small>${c.energy}${tr(' 費',' cost')} · ${c.code}</small><div class="quantity"><button aria-label="${tr('減少','Remove')} ${escapeText(titleOf(c.id))}" ${n<=min?'disabled':''} onclick="buildAdjust('${c.id}',-1)">−</button><b>${n}</b><button aria-label="${tr('加入','Add')} ${escapeText(titleOf(c.id))}" ${addAllowed(c)?'':'disabled'} onclick="buildAdjust('${c.id}',1)">+</button></div>${isBannedCard(c)?'<small class="ban">'+tr('禁卡','Banned')+'</small>':''}</article>`
 }).join('')||'<p class="empty-decks">'+tr('沒有符合嘅卡牌','No matching cards')+'</p>'
 refreshStatus()
}
function refreshStatus(){
 const el=$('#build-status');if(!el)return
 const errs=validateDeck(draft),n=sum(draft.cards),s=sum(draft.side)
 if($('#main-count'))$('#main-count').textContent=n+'/40';if($('#side-count'))$('#side-count').textContent=s+'/10'
 el.innerHTML=`<button class="valid-status ${errs.length?'invalid':'valid'}" onclick="validationSheet()"><span>${errs.length?tr('未完成','Incomplete'):tr('合法牌組','Legal deck')}</span><small>${tr('主','Main')} ${n}/40 · ${tr('副','Side')} ${s}/10 · ${tr('符文','Runes')} ${sum(draft.runes)}/12 · ${tr('戰場','Fields')} ${draft.bfs.length}/3</small><span>›</span></button>`
}
function validationSheet(){
 const errs=validateDeck(draft);sheet(tr('組牌驗證','Deck validation'),errs.length?errs.map(e=>'<p>'+escapeText(e)+'</p>').join(''):'<p>'+tr('所有原版組牌驗證已通過。','All original deck checks passed.')+'</p>')
}
function buildAdjust(k,delta){
 const m=draftMap(),n=m[k]||0
 if(delta>0&&!addAllowed(CARDS[k]))return
 if(delta<0&&n<=(buildZone==='main'&&k===draft.champion?1:0))return
 if(n+delta>0)m[k]=n+delta;else delete m[k]
 const y=$('.builder-scroll').scrollTop;refreshCards();$('.builder-scroll').scrollTop=y
}
function pickLegend(){
 sheet(tr('選擇傳奇','Choose legend'),variantPickerHtml('l-'+draft.legend)+'<div class="builder-select-grid">'+Object.values(LEGENDS).filter(l=>inEnvLegend(l)).map(l=>btn(img('l-'+l.id)+'<small>'+escapeText(en?l.en:l.zh)+'</small>',"setBuildLegend('"+l.id+"')",'select-card '+(draft.legend===l.id?'current':''))).join('')+'</div>')
}
function setBuildLegend(id){
 if(id!==draft.legend){
 draft.legend=id;draft.champion=null;draft.runes=Object.fromEntries(LEGENDS[id].domains.map(k=>[k,6]))
 notify(tr('原有卡表保留，請移除不符流派嘅卡牌。','Existing cards kept. Remove incompatible cards.'))
 }
 closeSheet();preserveBuilder()
}
function pickChampion(){
 let l=LEGENDS[draft.legend],a=Object.values(CARDS).filter(c=>c.type==='unit'&&inEnvCard(c)&&!isBannedCard(c)&&c.tags.includes(l.champ)&&c.domains.every(k=>l.domains.includes(k)))
 sheet(tr('選擇指定英雄','Choose champion'),(draft.champion?variantPickerHtml(draft.champion):'')+'<div class="builder-select-grid">'+a.map(c=>btn(img(c.id)+'<small>'+escapeText(titleOf(c.id))+'</small>',"setBuildChampion('"+c.id+"')",'select-card '+(draft.champion===c.id?'current':''))).join('')+'</div>')
}
function setBuildChampion(k){
 if(!draft.cards[k]&&(draft.side[k]||0)>=3){draft.side[k]--;if(!draft.side[k])delete draft.side[k]}
 draft.champion=k;draft.cards[k]=draft.cards[k]||1;closeSheet();preserveBuilder()
}
function pickRunes(){
 let l=LEGENDS[draft.legend]
 sheet(tr('符文','Runes')+' '+sum(draft.runes)+'/12',l.domains.map(k=>`<div class="config-row"><b>${domainName(k)}</b><div class="quantity"><button onclick="adjustRune('${k}',-1)">−</button><b>${draft.runes[k]||0}</b><button onclick="adjustRune('${k}',1)">+</button></div></div>`).join('')+btn(tr('完成','Done'),'closeSheet();preserveBuilder()','gold'))
}
function adjustRune(k,d){draft.runes[k]=Math.max(0,Math.min(12,(draft.runes[k]||0)+d));pickRunes()}
function pickFields(){
 const a=Object.entries(BFS).filter(([id,c])=>inEnvBF(c)&&id!=='baronpit'&&id!=='brushbf')
 sheet(tr('戰場','Battlefields')+' '+draft.bfs.length+'/3','<div class="builder-select-grid fields">'+a.map(([id,c])=>`<button class="select-card ${draft.bfs.includes(id)?'current':''}" ${isBannedBF(c)?'disabled':''} onclick="toggleField('${id}')">${img(id)}<small>${escapeText(titleOf(id))}</small></button>`).join('')+'</div>'+btn(tr('完成','Done'),'closeSheet();preserveBuilder()','gold'))
}
function toggleField(k){
 if(draft.bfs.includes(k))draft.bfs=draft.bfs.filter(x=>x!==k)
 else if(draft.bfs.length<3)draft.bfs.push(k)
 else return notify(tr('請先取消一個戰場','Remove a battlefield first'))
 pickFields()
}
function saveDraft(use){
 if(!draft.name.trim())return notify(tr('請輸入牌組名稱','Enter a deck name'))
 if(validateDeck(draft).length)return validationSheet()
 const d={...clone(draft),id:editId||newDeckId(),custom:true,updatedAt:Date.now()}
 let i=myDecks.findIndex(x=>x.id===d.id);if(i<0)myDecks.push(d);else myDecks[i]=d
 persistCustom();i=DECKS.findIndex(x=>x.id===d.id)
 if(use)me=i
 go(use?'home':'decks');notify(storageOK?tr('已儲存自組牌組','Custom deck saved'):tr('儲存受限，請匯出備份碼','Storage unavailable. Export a backup.'))
}
function backupSheet(){
 sheet(tr('匯入／備份','Import / backup'),`<p>${tr('可貼上原版牌組碼或全部牌組備份碼。新版獨立儲存，匯入會新增副本，原本資料不受影響。','Paste an original deck or backup code. New version storage is separate and imports create copies.')}</p><textarea id="import-code" rows="4" aria-label="${tr('牌組碼','Deck code')}" placeholder="${tr('貼上牌組碼','Paste code')}"></textarea>${btn(tr('匯入牌組','Import decks'),'importCodes()','gold')}${btn(tr('匯出全部自組牌組','Export all custom decks'),'exportCodes()')}`)
}
function importCodes(){
 let raw=parseDeckCode($('#import-code').value),list=Array.isArray(raw)?raw:raw&&Array.isArray(raw.decks)?raw.decks:raw?[raw]:[]
 const added=[];for(const r of list){
 let d=sanitizeDeck(r);if(!d)continue
 const existing=myDecks.find(x=>x.id===d.id);if(existing){if(JSON.stringify(existing)===JSON.stringify(d))continue;d.id=newDeckId()}
 d.updatedAt=Date.now();added.push(d);myDecks.push(d)
 }
 if(!added.length)return notify(tr('沒有可匯入嘅新牌組','No new valid deck records'))
 persistCustom();level=Math.max(level,...added.map(d=>ENV_ORDER.indexOf(deckMinEnv(d))+1));formatEnv=ENV_ORDER[level-1]
 go('decks');notify(tr('已匯入 ','Imported ')+added.length+tr(' 副牌組',' decks')+(storageOK?'':tr('（儲存受限）',' (storage unavailable)')))
}
function showCode(value){
 const code=deckCode(value)
 sheet(tr('牌組備份碼','Deck backup code'),`<textarea id="export-code" rows="6" readonly onclick="this.select()">${code}</textarea>`+btn(tr('複製','Copy'),'copyCode()','gold'))
}
async function copyCode(){try{await navigator.clipboard.writeText($('#export-code').value);notify(tr('已複製','Copied'))}catch(e){$('#export-code').select();notify(tr('請手動複製','Copy the selected code'))}}
function builderMore(){
 sheet(tr('牌組選項','Deck options'),btn(tr('匯出牌組碼','Export deck code'),'exportDraft()')+(editId?btn(tr('另存副本','Save as copy'),"editId=null;draft.name+=tr('（副本）',' (copy)');closeSheet();preserveBuilder()")+btn(tr('移除牌組','Remove deck'),'confirmRemove()'):''))
}
function confirmRemove(){sheet(tr('移除自組牌組','Remove custom deck'),'<p>'+tr('只會移除呢個 Preview 內嘅牌組。原有遊戲資料不受影響。','Only this preview copy will be removed. The original game data stays untouched.')+'</p>'+btn(tr('取消','Cancel'),'closeSheet()')+btn(tr('確定移除','Remove'),'removeCustom()','gold'))}
function removeCustom(){
 const active=DECKS[me]?.id,opponent=DECKS[foe]?.id
 myDecks=myDecks.filter(d=>d.id!==editId);persistCustom()
 me=Math.max(0,DECKS.findIndex(d=>d.id===active));foe=DECKS.findIndex(d=>d.id===opponent);if(foe<0)foe=me===0?1:0
 go('decks')
}
function exportDraft(){showCode(draft)}
function exportCodes(){if(!myDecks.length)return notify(tr('未有自組牌組','No custom decks'));showCode({app:'riftbound-practice',v:1,env:formatEnv,decks:myDecks})}
readCustom()
