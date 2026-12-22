const $=s=>document.querySelector(s), root=$('#root'),lobby=$('#lobby'),modal=$('#modal'),battle=$('#battle')
let page='home',en=false,level=3,me=0,foe=1,avatar=0,username='Player',diff=1,tid,editing=-1,mode='solo',drafts={},room='',backModal=null
const PROFILE_STORE='arcane-royal:profile:v1'
try{const savedProfile=JSON.parse(localStorage.getItem(PROFILE_STORE)||'null');if(savedProfile&&savedProfile.nameSet&&typeof savedProfile.username==='string'&&savedProfile.username.trim())username=savedProfile.username.trim().slice(0,16);if(savedProfile&&Number.isInteger(savedProfile.avatar))avatar=savedProfile.avatar}catch(e){}
function persistProfile(){try{localStorage.setItem(PROFILE_STORE,JSON.stringify({v:1,username,avatar,nameSet:true,savedAt:Date.now()}))}catch(e){}}
const tr=(a,b)=>en?b:a,escapeText=x=>String(x).replace(/[&<>"']/g,k=>'&#'+k.charCodeAt(0)+';')
const icons={
 home:'M3 10 12 3l9 7v11h-6v-7H9v7H3Z M12 7l2 2-2 2-2-2Z',
 play:'M3 3l5 1 12 14-2 2L4 8Z M21 3l-5 1-3 4m-4 5-5 5 2 2 5-5M15 20l5-5M4 15l5 5',
 decks:'M8 5h12v16H8Z M5 18H3V3h12 M14 9l3 4-3 4-3-4Z',
 learn:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14 M5 9l4 1 M15 10l4-1',
 online:'M4 16a9 9 0 0 1 0-8m16 8a9 9 0 0 0 0-8M7 14a5 5 0 0 1 0-4m10 4a5 5 0 0 0 0-4M12 9l3 3-3 3-3-3Z M12 15v6',
 close:'M5 5l14 14M5 19 19 5',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',edit:'M4 20l5-1L21 7l-4-4L5 15Z M14 6l4 4',gear:'M9 3l1-1h4l1 3 3 1 2-1 2 4-2 2v3l2 2-2 4-3-1-3 1-1 2h-3l-1-3-3-1-2 1-2-4 2-2v-3L2 8l2-3 3 1Z M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',log:'M4 5h16M4 12h16M4 19h16',draw:'M3 6v15h12M7 3h13v14H7Z M10 10h7m-3-3 3 3-3 3',refresh:'M20 6v5h-5 M4 18v-5h5 M20 11a8 8 0 0 0-15-3 M4 13a8 8 0 0 0 15 3'}
const ico=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
const btn=(txt,fn,cl='secondary',lab='')=>`<button class="${cl}" onclick="${fn}" ${lab?'aria-label="'+lab+'"':''}>${txt}</button>`
const art=k=>'art/'+k+'.webp',img=(k,cl='')=>`<img class="${cl}" draggable="false" src="${art(k)}" data-art-label="${escapeText(DB[k]?(en?DB[k].en:DB[k].zh):k)}" alt="">`,leg=i=>'l-'+(DECKS[i].legendId||DECKS[i].id),nameOf=i=>en?DECKS[i].champ:DECKS[i].zh.split('・')[0],titleOf=k=>en?DB[k].en:DB[k].zh
const picture=i=>`<span class="avatar">${img(leg(i))}</span>`
const options=()=>DECKS.map((_,i)=>i).filter(i=>DECKS[i].level<=level&&deckInEnv(record(i),formatEnv))
const decklist=i=>drafts[i]||DECKS[i].list
const toggle=(list,n,fn,cl='toggle')=>`<div class="${cl}">${list.map((v,i)=>btn(v,fn+'('+i+')',i==n?'active':'')).join('')}</div>`
const envNames=()=>en?['Set I','Set II','Set III']:['第一彈','第二彈','第三彈']
const envSubtitles=()=>en?['Origins + Proving Grounds','+ Spiritforged','+ Unleashed']:['起源＋試煉之地','＋鑄魂淬鍊','＋潛能怒放']
const formatBar=()=>toggle(envNames().map((name,i)=>'<span>'+name+'</span><small>'+envSubtitles()[i]+'</small>'),level-1,'setLevel','format')
const heading=(title,other='')=>`<div class="section"><h2>${title}</h2>${other}</div>`
const navs=['home','play','decks','learn','online'],navText=()=>en?['Home','Duel','Decks','Learn','Online']:['主頁','對戰','牌組','教學','連線']
function notify(s){let a=$('#toast');a.textContent=s;a.className='on';clearTimeout(tid);tid=setTimeout(()=>a.className='',2100)}
function closeSheet(){modal.hidden=true;modal.innerHTML='';backModal=null}
function sheet(title,html,back=null){
 backModal=back;modal.hidden=false;modal.innerHTML=`<section class="sheet" role="dialog" aria-modal="true"><div class="section"><h3>${title}</h3>${btn(ico('close'),'dismiss()','icon',tr('關閉','Close'))}</div><div class="stack">${html}</div></section>`
}
function dismiss(){let f=backModal;closeSheet();if(f)f()}
modal.onclick=e=>{if(e.target===modal)dismiss()}
document.addEventListener('keydown',e=>{if(e.key=='Escape')modal.hidden?(!battle.hidden?menu():go('home')):dismiss()})
function go(p){closeSheet();page=p;render()}
function setLevel(i){level=i+1;formatEnv=ENV_ORDER[i];let ids=options();if(!ids.includes(me))me=ids[0];if(!ids.includes(foe)||foe===me)foe=ids.find(x=>x!==me);render()}
function swap(d){let ids=options();me=ids[(ids.indexOf(me)+d+ids.length)%ids.length];if(me===foe)foe=ids.find(x=>x!==me);render()}
function locale(){en=!en;document.documentElement.lang=en?'en':'zh-Hant';render()}
function render(){
 lobby.className=page; lobby.dataset.set=String(level); root.dataset.set=String(level)
 lobby.innerHTML=`<header>${btn(picture(avatar)+'<b>'+escapeText(username)+ico('edit')+'</b>','profile()','profile')}${btn(en?'繁中':'EN','locale()','lang round',tr('英文','Traditional Chinese'))}${btn(ico('gear'),'settings()','round',tr('設定','Settings'))}</header>`+formatBar()+`<section class="page">${({home,play,decks:deckLibrary,learn:()=>learnPage(),online,edit,builder:buildPage})[page]()}</section><nav>${navs.map((p,i)=>btn(ico(p)+navText()[i],`go('${p}')`,(['edit','builder'].includes(page)?'decks':page)==p?'active':'')).join('')}</nav>`
 if(page==='builder')refreshCards()
 if(page=='home'){
 let el=$('.show'),x=0,y=0
 el.onpointerdown=e=>{x=e.clientX;y=e.clientY}
 el.onpointerup=e=>{if(Math.abs(e.clientX-x)>48&&Math.abs(e.clientY-y)<50){swap(e.clientX>x?-1:1)}}
 }
}
function home(){
 let d=DECKS[me],list=Object.keys(decklist(me)),other=list.find(k=>k!==d.hero&&k!=='jinxRebel'&&DB[k].type==='unit'&&decklist(me)[k])||d.hero
 return `<div class="title"><div class="brand"><img src="art/icon-192.png" alt="">RIFTBOUND</div><h1>${tr('符文戰場','Arcane Royal')}</h1></div>
 <div class="show"><div class="halo"></div>${Array.from({length:22},(_,i)=>`<i class="spark" style="--x:${i*37%100}%;--y:${i*23%100}%;--d:${1+i%4*.65}s"></i>`).join('')}
 ${btn(img(other)+img(d.hero)+img(leg(me)),'selectDeck(0)','showcase',tr('更換牌組','Change deck'))}${btn(ico('left'),'swap(-1)','swap left',tr('上一副','Previous'))}${btn(ico('right'),'swap(1)','swap right',tr('下一副','Next'))}</div>
 <button class="choice" onclick="selectDeck(0)"><span class="orn">${tr('出戰牌組','Active deck')}</span><strong>${escapeText(d.custom?d.name:nameOf(me)+(en?'':'・'+d.zh.split('・')[1]))}</strong></button>
 ${btn(ico('play')+tr('準備對戰','Prepare duel'),"go('play')",'gold')}<div class="footnote">${tr('v1.7 · 非官方・非牟利練習版','v1.7 · Unofficial, non-commercial practice')}</div>`
}
function profile(){sheet(tr('玩家資料','Player'),`<input id="nick" aria-label="Name" maxlength="16" value="${escapeText(username)}"><small>${tr('選擇傳奇頭像','Legend portrait')}</small><div class="avatars">${DECKS.map((d,i)=>btn(img(leg(i)),`selectAvatar(${i})`,'portrait '+(i===avatar?'chosen':''),nameOf(i))).join('')}</div>`+btn(tr('套用','Apply'),'saveProfile()','gold'))}
function selectAvatar(i){document.querySelectorAll('.portrait').forEach((e,j)=>e.classList.toggle('chosen',i==j))}
function saveProfile(){username=$('#nick').value.trim().slice(0,16)||'Player';const chosen=[...document.querySelectorAll('.portrait')].findIndex(e=>e.classList.contains('chosen'));if(chosen>=0)avatar=chosen;persistProfile();closeSheet();render()}
function settings(){sheet(tr('設定','Settings'),`<p>${tr('自組牌組儲存於此裝置。舊版牌組保留，可匯入副本；私人 Preview 的牌組請使用備份碼。','Custom decks save locally. Import copies of classic decks; use backup codes for private Preview decks.')}</p>`+btn(tr('音樂及音效','Music & sound'),'audioSettings(false)')+btn(tr('切換至英文','切換至繁中'),'closeSheet();locale()')+btn(tr('匯入舊版牌組','Import classic decks'),'importLegacyDecks(true)')+btn(tr('開啟原版 v1.3 beta','Open classic v1.3 beta'),'openClassic()')+btn(tr('重新載入','Reload'),'location.reload()')+`<small>Riftbound Practice v1.7 · ${tr('非官方非牟利練習作品，與 Riot Games 無關。','Unofficial non-commercial fan project. Not endorsed by Riot Games.')}<br>Godot Engine · <a style="color:var(--g)" target="_blank" href="license.txt">MIT License</a></small>`)}
function selectDeck(side){sheet(tr('選擇牌組','Choose deck'),options().map(i=>btn(picture(i)+`<span>${escapeText(deckTitle(i))}<small>${envNames()[DECKS[i].level-1]}${tr("起可用"," onward")}</small></span>`+'<span class="deck-check">'+(i===(side?foe:me)?'✓':'')+'</span>',`choose(${i},${side})`,'item deck-picker-item')).join(''))}
function choose(i,side){if(!options().includes(i)||validateDeck(record(i)).length)return notify(tr('請先完成牌組驗證','Complete deck validation first'));if(side)foe=i;else me=i;closeSheet();render()}
function difficulty(i){diff=i;render()}
function play(){return heading(tr('練習對戰','Practice duel'),'<small>'+tr('原版規則','Original rules')+'</small>')+`<div class="versus">${[me,foe].map((i,j)=>btn(img(leg(i))+`<span><small>${j?tr('AI 對手','AI opponent'):tr('你','You')}</small><b>${escapeText(deckTitle(i))}</b><small class="highlight">${tr('更換牌組','Change deck')}</small></span>`,`selectDeck(${j})`,'fighter')).join('')}<i>VS</i></div><div class="stack"><b>${tr('AI 難度','Difficulty')}</b>${toggle(en?['Easy','Normal','Hard']:['簡單','普通','困難'],diff,'difficulty')}<small>${tr('v1.7 · 原版規則引擎、卡效及 AI（已修正）。','v1.7 · original rules engine, card effects and AI with fixes.')}</small>${btn(ico('play')+tr('進入戰場','Enter arena'),'startBattle()','gold')}${btn(tr('隨機對手','Random opponent'),'randomFoe()')}</div>`}
function randomFoe(){let a=options().filter(i=>i!==foe&&i!==me);if(a.length)foe=a[Math.floor(Math.random()*a.length)];render()}
function decks(){return heading(tr('牌組庫','Decks'),'<small>'+options().length+tr(' 副預組',' presets')+'</small>')+`<div class="grid">${options().map(i=>btn(img(leg(i))+`<span><b>${nameOf(i)}</b><small>${tr(DECKS[i].style,DECKS[i].domains.join(' · '))}</small></span>`,`editing=${i};go('edit')`,'deck '+(me==i?'chosen':''))).join('')}</div>`}
function edit(){let d=DECKS[editing],list=decklist(editing),count=Object.values(list).reduce((a,b)=>a+b,0)
return heading(nameOf(editing),btn(ico('left')+tr('牌組','Decks'),"go('decks')",'icon'))+`<div class="row"><small>${tr('主牌','Main')} ${count}/40</small>${btn(tr('還原預組','Restore'),'delete drafts[editing];render()','icon')}</div><div class="cardgrid">${Object.keys(list).map(k=>btn(img(k)+'<b>×'+list[k]+'</b>',`inspect('${k}',true)`,'',titleOf(k))).join('')}</div><div class="stick">${btn(tr('選用牌組','Use this deck'),"useDeck()",'gold')}</div>`}
function useDeck(){if(Object.values(decklist(editing)).reduce((a,b)=>a+b,0)!==40)return notify(tr('請調整至 40 張','Adjust to 40 cards'));me=editing;go('home')}
function adjust(k,n){let list=drafts[editing]??={...DECKS[editing].list};list[k]=Math.max(k===DECKS[editing].hero?1:0,Math.min(3,list[k]+n));let pos=$('.page').scrollTop;render();$('.page').scrollTop=pos;inspect(k,true)}
function inspect(k,modify=false,back=null){
 let d=DB[k]||DECKS.find(d=>'l-'+d.id===k)
 sheet(escapeText(en?d.en:d.zh),`<div class="readcard">${img(k,'detail')}<div class="stack"><small>${d.code} · ${en?d.zh:d.en}</small><p>${escapeText(d.text||tr('無額外技能描述','No extra ability text'))}</p>${modify?`<div class="row">${btn('−',`adjust('${k}',-1)`)}<b style="text-align:center">${decklist(editing)[k]}</b>${btn('+',`adjust('${k}',1)`)}</div>`:''}</div></div>`,back)
}
function online(){return heading(tr('連線對戰','Online duel'))+`<div class="stack"><div style="padding:34px 0;text-align:center;color:var(--g)">${ico('online')}<h3 style="margin-top:12px">${tr('好友房間','Friendly room')}</h3></div><p>${tr('新版連線尚未移植；正式房間碼連線請使用保留嘅原版。下方僅供本機示範。','Online multiplayer is not ported yet. Open the classic version for actual room-code play; the demo below is local.')}</p>${btn(tr('開啟原版連線對戰','Open classic online play'),'openClassic()','gold')}${btn(tr('建立示範房間','Create demo room'),'demoRoom()','gold')}<input aria-label="Room code" id="code" placeholder="${tr('輸入示範房號','Demo room code')}" maxlength="12">${btn(tr('預覽加入房間','Preview joining'),'demoRoom(true)')}</div>`}
function demoRoom(join=false){room=join?$('#code').value.trim().toUpperCase():Math.random().toString(36).slice(2,8).toUpperCase();if(!/^[A-Z0-9]{4,12}$/.test(room))return notify(tr('請輸入 4–12 個英數字','Use 4–12 letters or digits'));sheet(tr('示範房間','Demo room'),'<h2 style="text-align:center">'+room+'</h2><p>'+tr('本機預覽・未連線','Local demo · Offline')+'</p>'+btn(tr('離開房間','Leave room'),'closeSheet()'))}
render()
