/* 連線對戰（新版）：房間碼 + PeerJS/WebRTC，唔使帳號。
   主頁負責大廳（開房/入房/牌組/準備/聊天/好友）同 Peer 連線；
   戰場 iframe 入面嘅原版引擎負責規則：房主權威同步、客人遮蔽快照、
   決策彈窗轉發（見 dist/runtime/original.js 連線段 + bridge.js 接駁）。
   雙方要用同一版本：握手帶 ver/proto，唔同就提示並拒絕。 */
const NET_VER='v2.0h',NET_PROTO=2;
const NET_CODE_CHARS='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
function netNormalizeCode(raw){return String(raw||'').trim().toUpperCase().replace(/[\s-]/g,'')}
function netValidCode(code){return /^[A-Z0-9]{4,12}$/.test(netNormalizeCode(code))}
function netGenCode(rand){const r=rand||Math.random;let s='';for(let i=0;i<6;i++)s+=NET_CODE_CHARS[Math.floor(r()*NET_CODE_CHARS.length)];return s}
function netRoomPeerId(code){return 'riftbound-hk-room-'+netNormalizeCode(code).toLowerCase()}
function netVersionOk(msg){return !!msg&&msg.proto===NET_PROTO&&msg.ver===NET_VER}
function netVersionError(msg){
 if(netVersionOk(msg))return '';
 const theirs=msg&&msg.ver?String(msg.ver):'舊版（v1.3 或更早）';
 return '版本不符。你的版本為 '+NET_VER+'，對方的版本為 '+theirs+'。請雙方開啟同一版本的連結，再重新加入房間。'}
function netCleanName(v,fb){const s=String(v||'').replace(/[<>&"']/g,'').trim().slice(0,16);return s||fb||''}
const LOBBY_WS='wss://riftbound-lobby.riftbound-hk.workers.dev/lobby';
function lobbyVerFor(pathname){return NET_VER+(String(pathname||'').includes('--practice-preview')?'-preview':'')}
function lobbyQueueKey(ver,env){return ver+'|'+env}
function lobbyWaitText(sec){sec=Math.max(0,Math.floor(sec));return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')}
function netSerializeMsg(msg){
 const json=JSON.stringify(msg);
 if(json.length>900000)throw Error('message too large');
 return JSON.parse(json)}
if(typeof module!=='undefined'&&module.exports){
 module.exports={NET_VER,NET_PROTO,netNormalizeCode,netValidCode,netGenCode,
  netRoomPeerId,netVersionOk,netVersionError,netCleanName,netSerializeMsg,
  LOBBY_WS,lobbyVerFor,lobbyQueueKey,lobbyWaitText};
}
if(typeof document!=='undefined'){

let NET=null,netMode='host',netChatUnread=0;
const NET_FRIENDS_KEY='arcane-royal:friends:v1';
function netLoadFriends(){
 try{const raw=JSON.parse(localStorage.getItem(NET_FRIENDS_KEY)||'null');
  if(Array.isArray(raw))return raw.filter(f=>f&&f.name).map(f=>({name:String(f.name).slice(0,16)}))}catch(e){}
 /* 舊版好友名單（legacy social）搬名過嚟，好友碼喺新版唔再用 */
 try{const old=JSON.parse(localStorage.getItem('fu-wen-zhan-chang-lian-xi:social:v1')||'null');
  if(old&&Array.isArray(old.friends))return old.friends.filter(f=>f&&f.name)
   .map(f=>({name:String(f.name).slice(0,16)}))}catch(e){}
 return []}
let netFriends=netLoadFriends();
function netSaveFriends(){try{localStorage.setItem(NET_FRIENDS_KEY,JSON.stringify(netFriends))}catch(e){}}
const netEnvName=env=>envNames()[Math.max(0,ENV_ORDER.indexOf(env||formatEnv))];
const netSideCount=d=>Object.values((d&&d.side)||{}).reduce((a,b)=>a+b,0);
const netDeckMeta=d=>d?{name:String(d.name||'').slice(0,60),legend:d.legend,
 champion:d.champion,side:netSideCount(d)}:null;
function netDeckKey(d){
 const sort=o=>Object.keys(o||{}).sort().map(k=>k+':'+o[k]).join(',');
 return [d.legend,d.champion,sort(d.cards),sort(d.side),
  [...(d.bfs||[])].sort().join(','),sort(d.runes)].join('|')}
function netIsExactOfficial(deck){
 if(!deck||!deck.official)return false;
 const key=netDeckKey(deck);
 return DECKS.some((d,i)=>{const r=record(i);
  return r.official&&netDeckKey(r)===key})}
function netLegendZh(id){const d=DECKS.find(x=>(x.legendId||x.id)===id);return d?d.zh.split('・')[0]:''}
function netFoeIndex(legendId){
 let i=DECKS.findIndex(d=>(d.legendId||d.id)===legendId&&d.level<=level);
 if(i<0)i=DECKS.findIndex(d=>(d.legendId||d.id)===legendId);
 return i>=0?i:(me===0?1:0)}
function netPeerOpts(){
 const base={debug:0}; /* PeerJS 預設 ICE（STUN+TURN），唔好覆蓋 */
 if(window.__riftPeerOpts)Object.assign(base,window.__riftPeerOpts);
 return base}
function netSend(msg){
 if(!NET||!NET.conn||!NET.connected)return false;
 try{NET.conn.send(netSerializeMsg(msg));return true}catch(e){return false}}
function netSystemChat(text){
 if(!NET)return;NET.chat.push({system:true,text,ts:Date.now()});
 if(NET.chat.length>200)NET.chat.splice(0,NET.chat.length-200);
 netRenderChat()}
function netPushChat(m){
 if(!NET)return;NET.chat.push(m);
 if(NET.chat.length>200)NET.chat.splice(0,NET.chat.length-200);
 if(!m.me&&!m.system&&battle.hidden===false)netChatUnread++;
 netRenderChat()}
function netChatHtml(){
 if(!NET||!NET.chat.length)return '<div class="netchatmsg sys">'+tr('尚無訊息，歡迎留言','No messages yet')+'</div>';
 return NET.chat.map(m=>m.system
  ?'<div class="netchatmsg sys">'+escapeText(m.text)+'</div>'
  :'<div class="netchatmsg '+(m.me?'me':'')+'"><b>'+escapeText(m.name||'')+'</b> '+escapeText(m.text)+'</div>').join('')}
function netRenderChat(){
 document.querySelectorAll('.netchatlist').forEach(el=>{
  el.innerHTML=netChatHtml();el.scrollTop=el.scrollHeight})}
function netRefresh(){
 if(page==='online'&&lobby.hidden===false)render();
 netRenderChat()}
function netCleanup(sendLeave){
 if(!NET)return;
 if(sendLeave)netSend({t:'leave'});
 try{NET.conn&&NET.conn.close()}catch(e){}
 try{NET.peer&&NET.peer.destroy()}catch(e){}
 NET=null;netChatUnread=0}
function netNewState(role,code){
 return {role,code,peer:null,conn:null,connected:false,oppName:'',
  oppDeck:null,oppMeta:null,oppEnv:null,myReady:false,oppReady:false,
  inMatch:false,engineReady:false,guestReady:false,beginSent:false,
  keepRoom:false,error:'',chat:[],pending:[]}}
function netOnDrop(conn){
 if(!NET||NET.conn!==conn||!NET.connected)return;
 NET.connected=false;NET.oppReady=false;NET.guestReady=false;
 const who=NET.oppName||tr('對手','Opponent');
 netSystemChat('⚠ '+tr('與','Disconnected from ')+who+tr('的連線已中斷','')+
  (NET.inMatch?tr('，對局暫停，等待對手使用相同房號重新加入',' — match paused, rejoin with the same room code'):''));
 notify('⚠ '+tr('與','Disconnected from ')+who+tr('的連線已中斷',''));
 frame?.contentWindow?.royalEngine?.netDrop?.();
 netRefresh()}
function netWireConn(conn){
 conn.on('data',msg=>{try{netOnMsg(msg,conn)}catch(e){console.error(e)}});
 conn.on('close',()=>netOnDrop(conn));
 conn.on('error',()=>netOnDrop(conn))}
function netHelloMsg(){
 return {t:'hello',ver:NET_VER,proto:NET_PROTO,name:username,
  env:formatEnv,deck:record(me),reconnect:!!(NET&&NET.inMatch)}}
function netLobbyMsg(type){
 const d=record(me);
 return {t:type||'lobby',ver:NET_VER,proto:NET_PROTO,hostName:username,
  env:formatEnv,hostDeck:netDeckMeta(d),hostReady:!!(NET&&NET.myReady),
  guestReady:!!(NET&&NET.oppReady),guestName:NET?NET.oppName:'',
  guestDeck:NET?netDeckMeta(NET.oppDeck):null,guestEnv:NET?NET.oppEnv:null,
  inMatch:!!(NET&&NET.inMatch)}}
function netBroadcastLobby(){
 if(NET&&NET.role==='host'){netSend(netLobbyMsg());netRefresh()}}
function netApplyLobby(msg){
 NET.oppName=netCleanName(msg.hostName,tr('房主','Host'));
 NET.oppMeta=msg.hostDeck||null;NET.oppEnv=msg.env||null;
 NET.oppReady=!!msg.hostReady;
 if(msg.guestName&&netCleanName(msg.guestName)!==username){}
 foe=netFoeIndex(NET.oppMeta&&NET.oppMeta.legend)}

/* --- 開房 / 入房 --- */
function netCreateRoom(inviteName){
 if(typeof Peer==='undefined'){notify(tr('無法載入連線模組，請檢查網絡後再試','Online module failed to load'));return}
 if(validateDeck(record(me)).length){notify(tr('請先完成牌組驗證','Complete deck validation first'));return}
 netCleanup(true);
 const code=inviteName&&typeof inviteName==='object'&&inviteName.code?inviteName.code:netGenCode();
 const autoStart=!!(inviteName&&typeof inviteName==='object'&&inviteName.autoStart); if(inviteName&&typeof inviteName==='object')inviteName=inviteName.invite;
 NET=netNewState('host',code);NET.autoStart=autoStart;if(autoStart)NET.myReady=true;
 const peer=new Peer(netRoomPeerId(code),netPeerOpts());NET.peer=peer;
 peer.on('open',()=>{
  notify(tr('房間開好，房號 ','Room ready: ')+code);
  if(inviteName)netCopyCode(inviteName);
  netRefresh()});
 peer.on('connection',conn=>{
  if(!NET||NET.peer!==peer)return;
  if(NET.conn&&NET.conn!==conn){try{NET.conn.close()}catch(e){}}
  NET.conn=conn;netWireConn(conn);
  conn.on('open',()=>{if(NET&&NET.conn===conn){NET.connected=true;netRefresh()}})});
 peer.on('error',err=>{
  if(!NET||NET.peer!==peer)return;
  if(err&&err.type==='unavailable-id'){netCleanup(false);netCreateRoom(inviteName);return}
  NET.error=tr('開房失敗：','Could not create room: ')+(err&&err.type?err.type:tr('網絡錯誤','network error'))+tr('，請再試','');
  notify(NET.error);netRefresh()});
 page='online';render()}
function netJoinRoom(codeRaw,opts){
 if(typeof Peer==='undefined'){notify(tr('無法載入連線模組，請檢查網絡後再試','Online module failed to load'));return}
 const code=netNormalizeCode(codeRaw);
 if(!netValidCode(code)){notify(tr('請輸入房號','Enter a room code'));return}
 if(validateDeck(record(me)).length){notify(tr('請先完成牌組驗證','Complete deck validation first'));return}
 const keep=NET&&NET.role==='guest'&&NET.code===code&&NET.inMatch?NET:null;
 const chat=keep?keep.chat:[];
 netCleanup(false);
 NET=netNewState('guest',code);NET.chat=chat;NET.inMatch=!!keep;NET.autoStart=!!(opts&&opts.autoStart);NET.joinRetries=(opts&&opts.retries)||0;
 const peer=new Peer(netPeerOpts());NET.peer=peer;
 peer.on('open',()=>{
  if(!NET||NET.peer!==peer)return;
  const conn=peer.connect(netRoomPeerId(code),{reliable:true});
  NET.conn=conn;netWireConn(conn);
  conn.on('open',()=>{
   if(!NET||NET.conn!==conn)return;
   NET.connected=true;netSend(netHelloMsg());netRefresh()})});
 peer.on('error',err=>{
  if(!NET||NET.peer!==peer)return;
  if(NET.autoStart&&err&&err.type==='peer-unavailable'&&NET.joinRetries<6){
   const r=NET.joinRetries+1;setTimeout(()=>{if(NET&&NET.autoStart&&!NET.connected)netJoinRoom(code,{autoStart:true,retries:r})},1500);
   NET.error=tr('配對成功，正在連接對手…','Matched, connecting…');netRefresh();return}
  NET.error=err&&err.type==='peer-unavailable'
   ?tr('找不到此房間。請確認房號正確，且房主仍在房間內','Room not found — check the code, or the host may have left')
   :tr('連線失敗：','Connection failed: ')+(err&&err.type?err.type:tr('網絡錯誤','network error'))+tr('，請再試','');
  NET.connected=false;notify(NET.error);netRefresh()});
 page='online';render()}
function netLeaveRoom(){
 netCleanup(true);page='online';render();notify(tr('已離開房間','Left the room'))}
function netCopyCode(inviteName){
 const code=NET?NET.code:'';
 const done=()=>notify(tr('房號 ','Room code ')+code+tr(' 已複製',' copied')+
  (inviteName?tr('，傳給',' — send it to ')+inviteName:tr('，傳給朋友入房','')));
 if(navigator.clipboard&&navigator.clipboard.writeText)
  navigator.clipboard.writeText(code).then(done,()=>notify(code));
 else notify(code)}
function netToggleReady(){
 if(!NET||NET.inMatch)return;
 NET.myReady=!NET.myReady;
 if(NET.role==='host')netBroadcastLobby();
 else netSend({t:'ready',ready:NET.myReady});
 netRefresh()}
function netDeckChanged(){
 if(!NET||NET.inMatch)return;
 NET.myReady=false;
 if(NET.role==='host')netBroadcastLobby();
 else if(NET.connected)netSend(netHelloMsg());
 netRefresh()}
function netEnvChanged(){
 if(!NET||NET.inMatch)return;
 NET.myReady=false;
 if(NET.role==='host'){NET.oppReady=false;netBroadcastLobby()}
 else if(NET.connected)netSend(netHelloMsg());
 netRefresh()}

/* --- 開始對戰 --- */
function netStartMatch(){
 if(!NET||NET.role!=='host'||NET.inMatch)return;
 if(!NET.connected||!NET.oppDeck){notify(tr('請等待好友加入房間','Wait for your friend to join'));return}
 if(NET.oppEnv!==formatEnv){
  notify(tr('環境不同：你是','Format mismatch: you are ')+netEnvName()+
   tr('，朋友是',', friend is ')+netEnvName(NET.oppEnv)+tr('，請選擇相同的環境後再開始',''));return}
 if(!NET.myReady||!NET.oppReady){notify(tr('雙方都選擇「準備好」後即可開始','Both players must be ready'));return}
 const errs=validateDeck(NET.oppDeck);
 if(errs.length){notify(tr('朋友牌組不合法：','Friend deck is illegal: ')+errs[0]);return}
 NET.inMatch=true;NET.engineReady=false;NET.guestReady=false;NET.beginSent=false;
 foe=netFoeIndex(NET.oppDeck.legend);
 netSend({t:'enter',ver:NET_VER,proto:NET_PROTO,env:formatEnv,
  hostName:username,hostDeck:netDeckMeta(record(me))});
 startBattle({online:{role:'host',code:NET.code,oppName:NET.oppName,
  oppLegend:NET.oppDeck.legend}}) }
function netEnterGuestBattle(msg){
 if(!NET)return;
 NET.inMatch=true;NET.engineReady=false;
 if(msg&&msg.hostDeck)NET.oppMeta=msg.hostDeck;
 if(msg&&msg.hostName)NET.oppName=netCleanName(msg.hostName,NET.oppName);
 foe=netFoeIndex(NET.oppMeta&&NET.oppMeta.legend);
 if(battle.hidden)
  startBattle({online:{role:'guest',code:NET.code,oppName:NET.oppName,
   oppLegend:NET.oppMeta&&NET.oppMeta.legend}})}
function netEngineReady(w){
 if(!NET||!battleOpts||!battleOpts.online)return;
 NET.engineReady=true;
 const eng=w.royalEngine;
 if(NET.role==='guest'){
  eng.startOnlineGuest({code:NET.code,name:username,env:formatEnv,en,
   oppName:NET.oppName,hostDeck:NET.oppMeta,myDeck:record(me),
   send:m=>netSend(m)});
  netSend({t:'guest-ready'});
  const q=NET.pending;NET.pending=[];
  q.forEach(m=>eng.onlineMsg(m));
 }else{
  eng.startOnlineHost({code:NET.code,name:username,env:formatEnv,en,
   oppName:NET.oppName,myDeck:record(me),guestDeck:NET.oppDeck,
   send:m=>netSend(m)});
  netMaybeBegin()}}
function netMaybeBegin(){
 if(!NET||NET.role!=='host'||!NET.inMatch||NET.beginSent)return;
 if(!NET.engineReady||!NET.guestReady)return;
 NET.beginSent=true;
 frame?.contentWindow?.royalEngine?.beginOnlineMatch?.()}
/* 戰場離開（對局完返大廳 / 中途離開房間） */
function netBattleLeft(){
 if(!NET)return;
 NET.engineReady=false;
 if(NET.keepRoom){
  NET.keepRoom=false;NET.inMatch=false;NET.myReady=false;NET.oppReady=false;
  NET.beginSent=false;NET.guestReady=false;
  if(NET.role==='host')netBroadcastLobby();
 }else if(NET.inMatch){
  netCleanup(true)}}
function netAfterMatchToLobby(){
 if(NET)NET.keepRoom=true}
function netConcede(){
 closeSheet();
 frame?.contentWindow?.royalEngine?.concede?.()}
function netLeaveBattleRoom(){
 /* 中途離開：通知對方並拆房，返連線頁 */
 closeSheet();
 if(NET)NET.keepRoom=false;
 leave();go('online')}

/* --- 訊息路由 --- */
function netForwardToEngine(msg){
 if(NET&&NET.engineReady&&frame&&frame.contentWindow&&frame.contentWindow.royalEngine)
  frame.contentWindow.royalEngine.onlineMsg(msg);
 else if(NET)NET.pending.push(msg)}
function netOnMsg(msg,conn){
 if(!NET||!msg||typeof msg!=='object')return;
 if(msg.t==='chat'){
  netPushChat({name:NET.oppName||tr('對手','Opponent'),
   text:String(msg.text||'').slice(0,500),ts:msg.ts||Date.now()});
  if(!battle.hidden)notify((NET.oppName||'')+'：'+String(msg.text||'').slice(0,40));
  return}
 if(NET.role==='host'){
  if(msg.t==='hello'){
   NET.connected=true; /* 收到 data 即係 channel 已開，唔好等 open event */
   const verr=netVersionError(msg);
   if(verr){netSend({t:'error',msg:verr});notify(verr);return}
   NET.oppName=netCleanName(msg.name,tr('朋友','Friend'));
   NET.connected=true;NET.oppEnv=msg.env;
   if(msg.env!==formatEnv){
    NET.oppDeck=null;NET.oppReady=false;
    netSend({t:'error',msg:tr('環境不同：房主是','Format mismatch: host is ')+
     netEnvName()+tr('，你是',', you are ')+netEnvName(msg.env)+
     tr('。請在上方選擇相同的環境。','. Switch format above to match.')});
    netBroadcastLobby();return}
   const deck=msg.deck;
   if(!deck||typeof deck!=='object'||!LEGENDS[deck.legend]){
    netSend({t:'error',msg:tr('牌組資料有誤，請改用另一副牌組並重新加入','Deck data invalid — pick another deck')});return}
   if(deck.official&&!netIsExactOfficial(deck))deck.official=false;
   const errs=validateDeck(deck);
   if(errs.length){NET.oppDeck=null;NET.oppReady=false;
    netSend({t:'error',msg:tr('你的牌組不合法：','Your deck is illegal: ')+errs.join('；')});
    netBroadcastLobby();return}
   const wasInMatch=NET.inMatch;
   NET.oppDeck=deck;NET.oppMeta=netDeckMeta(deck);
   if(!wasInMatch)NET.oppReady=false;
   netSend(netLobbyMsg('welcome'));
   if(wasInMatch){
    netSystemChat(NET.oppName+tr('重新連線，對局繼續',' reconnected'));
    netForwardToEngine(msg);
   }else{
    netSystemChat(NET.oppName+tr('加入房間（',' joined (')+deck.name+'）');
    netBroadcastLobby()}
   netRefresh();return}
  if(msg.t==='ready'){NET.oppReady=!!msg.ready;netBroadcastLobby();if(NET.autoStart&&NET.myReady&&NET.oppReady&&NET.oppDeck)netStartMatch();return}
  if(msg.t==='guest-ready'){NET.guestReady=true;netMaybeBegin();return}
  if(msg.t==='answer'||msg.t==='intent'){netForwardToEngine(msg);return}
  if(msg.t==='leave'){
   NET.connected=false;NET.oppReady=false;NET.guestReady=false;
   netSystemChat((NET.oppName||tr('朋友','Friend'))+tr('已離開房間',' left the room')+
    (NET.inMatch?tr('，對局暫停，等待對手使用相同房號重新加入',' — match paused'):''));
   notify((NET.oppName||tr('朋友','Friend'))+tr('已離開房間',' left'));
   frame?.contentWindow?.royalEngine?.netDrop?.();
   netRefresh();return}
  return}
 /* guest */
 if(msg.t==='welcome'||msg.t==='lobby'){
  const verr=netVersionError(msg);
  if(verr){NET.error=verr;notify(verr);netCleanup(false);page='online';render();return}
  const first=!NET.oppName;
  netApplyLobby(msg);NET.connected=true;NET.error='';
  if(msg.t==='welcome'&&NET.autoStart&&!NET.inMatch){NET.myReady=true;netSend({t:'ready',ready:true})}
  if(msg.t==='welcome'&&first&&!NET.inMatch)
   netSystemChat(tr('已加入','Joined ')+NET.oppName+tr('的房間（',' room (')+netEnvName()+')');
  netRefresh();return}
 if(msg.t==='error'){NET.error=String(msg.msg||tr('加入失敗','Join failed'));
  notify(NET.error);netRefresh();return}
 if(msg.t==='enter'){
  const verr=netVersionError(msg);
  if(verr){NET.error=verr;notify(verr);return}
  netEnterGuestBattle(msg);return}
 if(msg.t==='vs'||msg.t==='start'||msg.t==='snapshot'||msg.t==='prompt'||
    msg.t==='playfx'||msg.t==='toast'||msg.t==='gameover'){
  if(battle.hidden&&(msg.t==='vs'||msg.t==='start'))netEnterGuestBattle(null);
  if(msg.t==='gameover')NET.inMatch=false;
  netForwardToEngine(msg);return}
 if(msg.t==='leave'){
  NET.connected=false;
  netSystemChat((NET.oppName||tr('房主','Host'))+tr('已離開房間',' left the room'));
  notify((NET.oppName||tr('房主','Host'))+tr('已離開房間',' left'));
  frame?.contentWindow?.royalEngine?.netDrop?.();
  netRefresh();return}}

/* --- 聊天 / 好友 --- */
function netSendChat(fromBattle){
 const el=document.querySelector(fromBattle?'#netbattlechatinput':'#netlobbychatinput');
 const text=el?el.value.trim().slice(0,500):'';
 if(!text)return;
 if(el)el.value='';
 if(!NET||!NET.connected){notify(tr('尚未連線，無法傳送訊息','Not connected'));return}
 netPushChat({name:username,text,ts:Date.now(),me:true});
 netSend({t:'chat',text,ts:Date.now()})}
function netChatSheet(){
 netChatUnread=0;
 sheet(tr('聊天','Chat'),
  '<div class="netchatlist battle"></div>'+
  '<div class="netchatrow"><input id="netbattlechatinput" maxlength="500" placeholder="'+
  tr('輸入訊息…','Say something…')+'" onkeydown="if(event.key===\'Enter\')netSendChat(true)">'+
  btn(tr('傳送','Send'),'netSendChat(true)','gold')+'</div>');
 netRenderChat();
 const el=document.querySelector('#netbattlechatinput');if(el)el.focus()}
function netAddFriend(name){
 const n=netCleanName(name,'');
 if(!n){notify(tr('請輸入朋友名稱','Enter a friend name'));return}
 if(netFriends.some(f=>f.name===n)){notify(tr('對方已在好友名單中','Already added'));return}
 netFriends.push({name:n});netSaveFriends();
 notify(tr('已加朋友 ','Added ')+n);netRefresh()}
function netRemoveFriend(i){
 netFriends.splice(i,1);netSaveFriends();netRefresh()}
function netInviteFriend(i){
 const f=netFriends[i];if(f)netCreateRoom(f.name)}
function netSaveOpponent(){
 if(NET&&NET.oppName)netAddFriend(NET.oppName)}

/* --- 連線頁 UI --- */
function netSetMode(m){netMode=m;render()}
function netDeckRow(){
 const d=record(me),l=DECKS[me];
 return btn(picture(me)+'<span>'+escapeText(deckTitle(me))+
  '<small>'+escapeText(nameOf(me))+'・'+tr('指定英雄','Champion')+' '+
  escapeText(DB[d.champion]?(en?DB[d.champion].en:DB[d.champion].zh):'')+
  '・'+tr('副牌','Side')+' '+netSideCount(d)+' '+tr('張','')+'</small></span>'+
  '<span class="deck-check">›</span>','selectDeck(0)','item deck-picker-item')}
function netFighterCard(who,name,meta,ready,connected){
 const legend=meta&&meta.legend;
 const pic=legend?'<span class="avatar">'+img('l-'+legend)+'</span>':
  '<span class="avatar netempty">?</span>';
 return '<div class="netfighter">'+pic+'<span><small>'+who+'</small><b>'+
  escapeText(name||tr('等朋友加入…','Waiting…'))+'</b><small>'+
  (meta?escapeText(meta.name||'')+'・'+escapeText(netLegendZh(legend))+
   '・'+tr('副牌','Side')+' '+(meta.side||0)+' '+tr('張',''):tr('未入房','Not joined'))+
  '</small><small class="'+(ready?'netready':'')+'">'+
  (connected?(ready?'✓ '+tr('已準備','Ready'):tr('未準備','Not ready')):tr('未連線','Offline'))+
  '</small></span></div>'}
function netFriendsHtml(){
 return '<div class="netcard"><h3>'+tr('好友','Friends')+'</h3>'+
  (netFriends.length?netFriends.map((f,i)=>
   '<div class="netfriend"><span class="avatar netempty">'+escapeText(f.name[0]||'?')+'</span>'+
   '<b>'+escapeText(f.name)+'</b>'+
   btn(tr('邀請開房','Invite'),'netInviteFriend('+i+')','secondary netmini')+
   btn('✕','netRemoveFriend('+i+')','icon',tr('刪除好友','Remove friend'))+'</div>').join('')
   :'<p><small>'+tr('尚未加入好友。加入後選擇「邀請開房」，即可建立房間並自動複製房號。','No friends yet. Invite creates a room and copies the code.')+'</small></p>')+
  '<div class="netchatrow"><input id="netfriendinput" maxlength="16" placeholder="'+
  tr('朋友名稱（自己記認）','Friend name')+'">'+
  btn(tr('加朋友','Add'),'netAddFriend(document.querySelector(\'#netfriendinput\').value)','secondary')+'</div></div>'}
function onlinePage(){
 const head=heading(tr('連線對戰','Online duel'),
  '<small>'+NET_VER+'</small>');
 if(!NET){
  return head+'<div class="stack">'+
   '<div class="toggle">'+
   btn(tr('開房','Create'),'netSetMode(\'host\')',netMode==='host'?'active':'')+
   btn(tr('入房','Join'),'netSetMode(\'join\')',netMode==='join'?'active':'')+'</div>'+
   '<div class="netcard"><h3>'+tr('我的牌組','My deck')+'</h3>'+netDeckRow()+
   '<p><small>'+tr('雙方須使用相同版本，並在上方選擇相同環境。將房號傳給好友即可對戰，無須註冊帳戶。','Pick format above — both sides must match. No account needed; both players need the same version.')+'</small></p>'+
   (netMode==='join'
    ?'<input id="netroominput" class="netcodeinput" maxlength="12" autocomplete="off" placeholder="'+tr('輸入房號','Room code')+'" aria-label="'+tr('房號','Room code')+'">'+
     btn(tr('入房對戰','Join room'),'netJoinRoom(document.querySelector(\'#netroominput\').value)','gold')
    :btn(tr('建立房間並取得房號','Create room'),'netCreateRoom()','gold'))+
   '</div>'+netFriendsHtml()+'</div>'}
 const isHost=NET.role==='host';
 const envMismatch=NET.oppEnv&&NET.oppEnv!==formatEnv;
 const myMeta=netDeckMeta(record(me));
 const oppMeta=isHost?netDeckMeta(NET.oppDeck):NET.oppMeta;
 const canStart=isHost&&NET.connected&&NET.oppDeck&&NET.myReady&&NET.oppReady&&!envMismatch&&!NET.inMatch;
 return head+'<div class="stack">'+
  '<div class="netcard netroomcard"><small>'+(isHost?tr('我建立的房間・房號','My room · code'):tr('正在加入的房間・房號','Joined room · code'))+'</small>'+
  '<div class="netroomcode">'+escapeText(NET.code)+'</div>'+
  btn(tr('複製房號','Copy code'),'netCopyCode()','secondary')+
  '<p><span class="netbadge '+(NET.connected?'on':'')+'">'+
  (NET.connected?'✓ '+tr('已連線','Connected'):tr('未連線／已斷線','Offline'))+'</span></p>'+
  (NET.error?'<p class="neterror">'+escapeText(NET.error)+'</p>':'')+
  (envMismatch?'<p class="neterror">⚠ '+tr('請先統一雙方的環境（你目前選擇','Format mismatch (you are ')+netEnvName()+tr('）',')')+'</p>':'')+
  '</div>'+
  '<div class="netcard"><h3>'+tr('雙方','Players')+'</h3>'+
  netFighterCard(tr('你','You')+'（'+(isHost?tr('房主','Host'):tr('客人','Guest'))+'）',username,myMeta,NET.myReady,true)+
  netFighterCard(isHost?tr('客人','Guest'):tr('房主','Host'),NET.oppName,oppMeta,NET.oppReady,NET.connected)+
  '<h3>'+tr('我的牌組','My deck')+'</h3>'+netDeckRow()+
  btn(NET.myReady?tr('取消準備','Cancel ready'):tr('準備好','Ready'),'netToggleReady()',NET.myReady?'secondary':'gold')+
  (isHost
   ?'<button class="gold" '+(canStart?'':'disabled')+' onclick="netStartMatch()">'+tr('開始對戰','Start duel')+'</button>'
   :btn(tr('重新加入（更新牌組／環境）','Rejoin (update deck/format)'),'netSend(netHelloMsg());notify(\''+tr('已更新','Updated')+'\')','secondary')+
    (NET.connected?'':btn(tr('重新連線','Reconnect'),'netJoinRoom(\''+NET.code+'\')','gold')))+
  (NET.oppName&&!netFriends.some(f=>f.name===NET.oppName)
   ?btn(tr('加為好友','Add opponent as friend'),'netSaveOpponent()','secondary'):'')+
  btn(tr('離開房間','Leave room'),'netLeaveRoom()','secondary')+
  '<p><small>'+(isHost
   ?tr('好友加入後，請雙方選擇「準備好」，再由房主選擇「開始對戰」。連線中斷時，可使用相同房號重新加入。','Both tap Ready, then Start. Rejoining with the same code resumes a match.')
   :tr('選好牌組及環境後，請選擇「準備好」，等待房主開始對戰。連線中斷時，可使用相同房號重新加入。','Pick deck/format, tap Ready, host starts. Rejoin with the same code to resume.'))+'</small></p></div>'+
  '<div class="netcard"><h3>'+tr('大廳聊天','Lobby chat')+'</h3>'+
  '<div class="netchatlist"></div>'+
  '<div class="netchatrow"><input id="netlobbychatinput" maxlength="500" placeholder="'+
  tr('輸入訊息…','Say something…')+'" onkeydown="if(event.key===\'Enter\')netSendChat(false)">'+
  btn(tr('傳送','Send'),'netSendChat(false)','gold')+'</div></div>'+
  netFriendsHtml()+'</div>'}

/* inline onclick 需要全域函數（block scope 唔好靠 annex B） */
Object.assign(window,{onlinePage,netSetMode,netCreateRoom,netJoinRoom,
 netLeaveRoom,netCopyCode,netToggleReady,netStartMatch,netSendChat,
 netChatSheet,netConcede,netLeaveBattleRoom,netAddFriend,netRemoveFriend,
 netInviteFriend,netSaveOpponent,netDeckChanged,netEnvChanged,
 netEngineReady,netBattleLeft,netAfterMatchToLobby,
 netState:()=>NET,netFriendsList:()=>netFriends});

/* --- 在線人數 + 隨機配對（Cloudflare lobby） --- */
let LOBBY={ws:null,online:null,queues:{},waiting:false,waitSince:0,
 reconnectMs:1000,pingTimer:null,waitTimer:null,requeue:false,
 mode:'ws',welcomed:false,pollTimer:null,
 sid:'s'+Math.random().toString(36).slice(2,10)+Date.now().toString(36)};
const LOBBY_HTTP=LOBBY_WS.replace('wss://','https://').replace(/\/lobby$/,'');
const lobbyVer=()=>lobbyVerFor(location.pathname);
function lobbySend(o){
 if(LOBBY.mode==='poll'){
  const action=o.t==='queue'?'queue':o.t==='cancel'?'cancel':'hello';
  lobbyPoll(action);return true}
 if(LOBBY.ws&&LOBBY.ws.readyState===1){LOBBY.ws.send(JSON.stringify(o));return true}return false}
function lobbyDiag(code){
 try{fetch(LOBBY_HTTP+'/diag',{method:'POST',keepalive:true,
  headers:{'Content-Type':'text/plain'},
  body:JSON.stringify({code,opened:LOBBY.welcomed,ver:lobbyVer(),
   ua:navigator.userAgent})}).catch(()=>{})}catch(e){}}
function lobbyHandleMsg(msg){
  if(msg.t==='welcome'||msg.t==='presence'||msg.t==='queued'){
   LOBBY.welcomed=true;
   if(typeof msg.online==='number')LOBBY.online=msg.online;
   if(msg.queues)LOBBY.queues=msg.queues;
   lobbyPaint();
   if((page==='play'||page==='online')&&lobby.hidden===false&&!LOBBY.waiting&&msg.t!=='presence')render();
  }else if(msg.t==='matched'){
   LOBBY.waiting=false;clearInterval(LOBBY.waitTimer);
   notify('🎉 '+tr('配對成功！對手是 ','Matched! Opponent: ')+(msg.oppName||''));
   if(validateDeck(record(me)).length){notify(tr('牌組不合法，配對取消','Deck illegal, match cancelled'));return}
   if(msg.role==='host')netCreateRoom({code:msg.code,autoStart:true});
   else setTimeout(()=>netJoinRoom(msg.code,{autoStart:true}),700);
  }else if(msg.t==='cancelled'){
   if(typeof msg.online==='number'){LOBBY.online=msg.online;LOBBY.queues=msg.queues||{}}
   LOBBY.waiting=false;clearInterval(LOBBY.waitTimer);lobbyPaint();
   if(page==='play')render();
  }else if(msg.t==='error'){
   if(LOBBY.waiting){LOBBY.waiting=false;clearInterval(LOBBY.waitTimer);if(page==='play')render()}
  }
}
function lobbyPoll(action){
 const act=action||(LOBBY.waiting?'queue':'hello');
 fetch(LOBBY_HTTP+'/poll',{method:'POST',
  headers:{'Content-Type':'application/json'},
  body:JSON.stringify({sid:LOBBY.sid,name:username,ver:lobbyVer(),
   env:formatEnv,action:act})})
  .then(r=>r.json()).then(msg=>lobbyHandleMsg(msg))
  .catch(()=>{LOBBY.online=null;lobbyPaint()});
}
function lobbyStartPoll(){
 if(LOBBY.mode==='poll')return;
 LOBBY.mode='poll';
 if(LOBBY.ws){try{LOBBY.ws.close()}catch(e){}LOBBY.ws=null}
 lobbyPoll(LOBBY.waiting?'queue':'hello');
 clearInterval(LOBBY.pollTimer);
 LOBBY.pollTimer=setInterval(()=>{if(!document.hidden)lobbyPoll()},3000);
}
function lobbyPaint(){
 document.querySelectorAll('[data-online-count]').forEach(el=>{
  el.textContent=LOBBY.online==null?'—':String(LOBBY.online)});
 document.querySelectorAll('[data-lobby-dot]').forEach(el=>{
  el.className='lobbydot'+(LOBBY.online==null?'':' on')});
 const q=LOBBY.queues[lobbyQueueKey(lobbyVer(),formatEnv)]||0;
 document.querySelectorAll('[data-queue-count]').forEach(el=>{el.textContent=String(q)});
}
function lobbyConnect(){
 if(LOBBY.mode==='poll'){lobbyPoll();return}
 if(LOBBY.ws&&(LOBBY.ws.readyState===0||LOBBY.ws.readyState===1))return;
 let ws;try{ws=new WebSocket(LOBBY_WS)}catch(e){lobbyStartPoll();return}
 LOBBY.ws=ws;LOBBY.welcomed=false;
 setTimeout(()=>{if(LOBBY.ws===ws&&!LOBBY.welcomed){lobbyDiag('timeout');lobbyStartPoll()}},4000);
 ws.onopen=()=>{
  LOBBY.reconnectMs=1000;
  lobbySend({t:'hello',name:username,ver:lobbyVer(),env:formatEnv});
  clearInterval(LOBBY.pingTimer);
  LOBBY.pingTimer=setInterval(()=>{if(ws.readyState===1)ws.send('ping')},25000);
  if(LOBBY.requeue){LOBBY.requeue=false;lobbyQueue(true)}
 };
 ws.onmessage=ev=>{
  if(ev.data==='pong')return;
  let msg;try{msg=JSON.parse(ev.data)}catch(e){return}
  lobbyHandleMsg(msg);
 };
 ws.onclose=ev=>{
  clearInterval(LOBBY.pingTimer);
  if(LOBBY.ws===ws)LOBBY.ws=null;
  if(LOBBY.mode==='poll')return;
  if(!LOBBY.welcomed){lobbyDiag(ev.code);lobbyStartPoll();return}
  LOBBY.online=null;lobbyPaint();
  if(LOBBY.waiting){LOBBY.requeue=true}
  lobbyScheduleReconnect();
 };
 ws.onerror=()=>{try{ws.close()}catch(e){}};
}
function lobbyScheduleReconnect(){
 setTimeout(lobbyConnect,LOBBY.reconnectMs);
 LOBBY.reconnectMs=Math.min(30000,LOBBY.reconnectMs*2);
}
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&(!LOBBY.ws||LOBBY.ws.readyState>1))lobbyConnect();
});
function lobbyQueue(isRequeue){
 if(NET&&(NET.inMatch||NET.connected)){notify(tr('請先離開目前的房間','Leave the current room first'));return}
 if(validateDeck(record(me)).length){notify(tr('請先完成牌組驗證','Complete deck validation first'));return}
 if(!lobbySend({t:'queue',name:username,env:formatEnv})){
  notify(tr('暫時無法連接配對服務，請稍後再試','Matchmaking unavailable, try later'));return}
 if(!isRequeue||!LOBBY.waitSince)LOBBY.waitSince=Date.now();
 LOBBY.waiting=true;
 clearInterval(LOBBY.waitTimer);
 LOBBY.waitTimer=setInterval(()=>{
  const el=document.querySelector('#lobbywaittime');
  if(el)el.textContent=lobbyWaitText((Date.now()-LOBBY.waitSince)/1000);
 },1000);
 if(page==='play')render();
}
function lobbyCancel(){
 LOBBY.requeue=false;
 lobbySend({t:'cancel'});
 LOBBY.waiting=false;clearInterval(LOBBY.waitTimer);
 if(page==='play')render();
}
function lobbyEnvChanged(){
 lobbySend({t:'env',env:formatEnv});
 if(LOBBY.waiting){lobbyCancel();notify(tr('已切換環境，配對已取消','Format changed, queue cancelled'))}
 lobbyPaint();
}
function lobbyNameChanged(){lobbySend({t:'hello',name:username,ver:lobbyVer(),env:formatEnv})}
function lobbyPillHtml(){
 return '<span class="lobbypill" aria-label="'+tr('在線玩家','Players online')+'">'+
  '<span data-lobby-dot class="lobbydot'+(LOBBY.online==null?'':' on')+'"></span>'+
  ico('online')+'<b data-online-count>'+(LOBBY.online==null?'—':LOBBY.online)+'</b></span>';
}
function lobbyPlayHtml(){
 const q=LOBBY.queues[lobbyQueueKey(lobbyVer(),formatEnv)]||0;
 const head='<div class="netcard lobbycard"><h3>'+tr('隨機對戰','Random match')+'</h3>'+
  '<p><span data-lobby-dot class="lobbydot'+(LOBBY.online==null?'':' on')+'"></span> '+
  tr('在線玩家','Players online')+' <b data-online-count>'+(LOBBY.online==null?'—':LOBBY.online)+'</b>'+
  '・'+netEnvName()+tr('等候中',' queue')+' <b data-queue-count>'+q+'</b></p>';
 if(LOBBY.waiting)
  return head+'<p class="lobbywaiting">⏳ '+tr('等候配對中','Searching')+
   ' <b id="lobbywaittime">'+lobbyWaitText((Date.now()-LOBBY.waitSince)/1000)+'</b></p>'+
   btn(tr('取消配對','Cancel'),"lobbyCancel()",'secondary')+'</div>';
 if(LOBBY.online==null)
  return head+'<button class="secondary" disabled>'+tr('配對服務暫時不可用','Matchmaking unavailable')+'</button></div>';
 return head+btn(ico('online')+tr('隨機配對','Find match'),"lobbyQueue()",'gold')+
  '<p><small>'+tr('系統會在使用相同環境及版本的玩家中隨機配對。配對成功後即可開始對戰。','Matched with a random player in the same format and version.')+'</small></p></div>';
}
Object.assign(window,{lobbyQueue,lobbyCancel,lobbyEnvChanged,lobbyNameChanged,
 lobbyPillHtml,lobbyPlayHtml,lobbyState:()=>LOBBY});
render();lobbyConnect();
}
