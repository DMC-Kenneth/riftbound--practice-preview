/* 文字選取修正：非輸入元素禁止瀏覽器選取/長按選單，輸入位照常 */
(()=>{const editable=t=>t&&t.closest&&t.closest('input,textarea,select,[contenteditable="true"]');
document.addEventListener('selectstart',e=>{if(!editable(e.target))e.preventDefault()});
document.addEventListener('contextmenu',e=>{if(!editable(e.target))e.preventDefault()});
document.addEventListener('dragstart',e=>{if(e.target&&e.target.tagName==='IMG')e.preventDefault()});})();
/* The v1.3 rule runtime owns all decisions. The host owns presentation only. */
(()=>{
'use strict';
/* original.js disables lsGet/lsSet (host owns deck persistence), which also
   silently killed tutorial progress saving: completion never persisted, so
   unlock/continue fell back to lesson 1. Restore storage for tutorial keys only. */
const TUT_STORE_KEYS=new Set([TUT_KEY]);
lsGet=k=>{if(!TUT_STORE_KEYS.has(k))return null;try{return localStorage.getItem(k)}catch(e){return null}};
lsSet=(k,v)=>{if(!TUT_STORE_KEYS.has(k))return false;try{localStorage.setItem(k,v);return true}catch(e){return false}};
tutLoadProgress();
const host=()=>parent.royalRuntime,copy=x=>JSON.parse(JSON.stringify(x)),text=x=>{const d=document.createElement('div');d.innerHTML=String(x||'');return d.textContent||''};
const codes=new Map();
for(const [id,c] of Object.entries(CARDS))codes.set(c.code.toLowerCase(),'../art/'+id+'.webp');
for(const [id,c] of Object.entries(LEGENDS))codes.set(c.code.toLowerCase(),'../art/l-'+id+'.webp');
for(const [id,c] of Object.entries(BFS))codes.set(c.code.toLowerCase(),'../art/'+id+'.webp');
for(const token of Object.keys(TOKEN_INFO))codes.set('token-'+token,'../art/token-'+token+'.webp');
codes.set('card-back','../art/back.jpg');codes.set('rune-back','../art/rune.jpg');
try{const sel=JSON.parse(localStorage.getItem('arcane-royal:art-variants')||'{}');
 for(const [id,c] of Object.entries(CARDS))if(sel[id])codes.set(c.code.toLowerCase(),'https://riftbound.chroniclecore.com/unified/'+sel[id]+'_tc.png');
 for(const [id,c] of Object.entries(LEGENDS))if(sel['l-'+id])codes.set(c.code.toLowerCase(),'https://riftbound.chroniclecore.com/unified/'+sel['l-'+id]+'_tc.png');
}catch(e){}
if(!codes.get('ogn-202')?.includes('chroniclecore'))codes.set('ogn-202','https://riftbound.chroniclecore.com/unified/OGN-202_tc.png');if(!codes.get('sfd-037')?.includes('chroniclecore'))codes.set('sfd-037','https://riftbound.chroniclecore.com/unified/SFD-037_tc.png');
cardSrc=code=>codes.get(String(code).toLowerCase())||CARD_PLACEHOLDER;
cropCardArt=code=>Promise.resolve(cardSrc(code));
const active=()=>!!(G&&view==='game'&&G.turn===0&&G.phase==='main'&&!G.over&&!busy&&!modalResolve&&(endTurnResolve||onlineGuest()));
function ability(u){return !!(hasFx(u,'viPump')||hasFx(u,'leeAscetic')||hasFx(u,'sett')||hasFx(u,'udyr')||u.cardId==='ogn111'||u.cardId==='unl160'||(typeof u.loc==='number'&&G.bfs[u.loc].id==='unlbf213')||(FULL_ACT[u.cardId]?.unit))}
function handOptions(id,idx){const p=P(0),c=CARDS[id],cost=cardCost(p,c),power=cardPowerCost(p,c),ok=active()&&canAffordCard(p,c)&&!p.cantPlay;let choices=[];
 if(ok){choices=c.type==='unit'?playLocOptions(0,c).filter(o=>o.ok).map(o=>({choice:'loc:'+o.loc,loc:o.loc,label:o.label})):[{choice:'play',loc:c.type==='gear'?'base':'centre',label:c.type==='gear'?'基地':'施放法術'}]}
 if(active()&&c.timing.includes('hidden'))G.bfs.forEach((b,i)=>{if(b.controller===0&&hiddenIds(p,i).length<(b.id==='ognbf278'?2:1))choices.push({choice:'hide:'+i,loc:i,label:'暗藏 · '+BFS[b.id].zh})})
 return {id,idx,cost,power,choices};
}
// IDs are presentation-only; the rules engine keeps the original rune objects.
const runeIds=new WeakMap();let runeIdSeq=0;
const runeId=r=>{if(!runeIds.has(r))runeIds.set(r,++runeIdSeq);return runeIds.get(r)};
function viewPlayer(p,pi){return {legend:p.legend.id,legendReady:p.legendReady,legendAbility:LEGEND_ACTIVE.includes(p.legend.id)||G.bfs.some(b=>b.id==='sfdbf208'&&b.controller===pi),champion:p.championZone,champReady:!!(p.championZone&&canAffordCard(p,CARDS[p.championZone])),score:p.score,deck:p.mainDeck.length,runeDeck:p.runeDeck.length,handCount:p.hand.length,hand:pi===0?p.hand.map(handOptions):[],runes:p.runes.map(r=>({id:runeId(r),domain:r.domain,ready:r.ready})),energy:p.energyPool||0,spellEnergy:p.energyPoolSpell||0,power:copy(p.powerPool||{}),xp:p.xp||0,gold:p.gold||0,goldExh:p.goldExh||0,trash:[...p.trash],hidden:G.bfs.map((_,i)=>pi===0?[...hiddenIds(p,i)]:hiddenIds(p,i).map(()=>null)),hiddenFlip:pi===0?flippableHidden(0).map(h=>({bf:h.bf,id:h.id})):[],units:p.units.map(u=>({uid:u.uid,cardId:u.cardId,token:u.token||null,name:unitName(u),loc:u.loc,ready:u.ready,might:currentMight(u),atkBonus:typeof u.loc==='number'?Math.max(0,might(u,'atk')-might(u)):0,defBonus:typeof u.loc==='number'?Math.max(0,might(u,'def')-might(u)):0,damage:u.damage||0,stunned:!!u.stunned,buffs:u.buffs||0,equip:u.equip||0,ability:ability(u)})),gear:p.gear.map((g,i)=>({cardId:g.cardId,idx:i,ready:g.ready,attached:g.attached||null,equip:isEquipment(CARDS[g.cardId]),reaction:!!SEAL_DOMAINS[g.cardId],ability:!!(fxOps(CARDS[g.cardId],'gear').length||(FULL_ACT[g.cardId]&&!FULL_ACT[g.cardId].unit)||['ogn040','ogn081','ogn120','ogn163','ogn204','ogn245'].includes(g.cardId))}))}}
let corrUndoStack=[];
function snapshot(){if(!G||view!=='game')return null;return {players:[viewPlayer(P(0),0),viewPlayer(P(1),1)],turn:G.turn,turnNo:G.turnNo,phase:G.phase,over:G.over,winner:G.winner,victory:G.victory,canAct:active(),busy,focus:G.focus?{holder:G.focus.holder,kind:G.focus.kind,passes:G.focus.passes}:null,combat:G.combat?{bf:G.combat.bf,attacker:G.combat.attacker}:null,fields:G.bfs.map(b=>({id:b.id,controller:b.controller})),selection:[...selectedUnits],move:moveDests(),logs:G.log.slice(0,160).map(text),undoDepth:corrUndoStack.length,undoSteps:corrUndoStack.map(x=>({label:x.label||'',kind:x.kind||'manual'})),tutorial:(typeof tutorial!=='undefined'&&tutorial)?(()=>{const lv=TUT_LEVELS[tutorial.idx],ch=TUT_CHAPTERS[lv.chapter],step=lv.steps[Math.min(tutorial.step,lv.steps.length-1)];return{idx:tutorial.idx,chapterIdx:lv.chapter,step:tutorial.step,steps:lv.steps.length,chapter:ch.title,lesson:lv.title,objective:lv.objective,text:step?step.text:'',hl:step?step.hl||'':'',done:tutDoneCount(),total:TUT_LEVELS.length,rank:tutRank()}})():null}}
let queued=false,started=false;function emit(){if(queued)return;queued=true;queueMicrotask(()=>{queued=false;
 /* bridge 覆蓋咗 render，原版 render 入面嘅 scheduleSnapshot 唔會行：
    房主每次狀態變化都要排快照俾客人，唔係客人會停喺 setup。 */
 if(typeof online!=='undefined'&&online&&online.role==='host'&&online.inMatch)scheduleSnapshot();
 try{if(tutorial&&!busy&&!modalResolve&&G?.phase==="main"&&view==="game"&&endTurnResolve&&!tutorial.done&&!tutorial.failing) tutCheck();const g=snapshot();if(g)host()?.state(window,g);else if(started&&view!=='game'&&(G?.over||view==='tutorial'))host()?.exit(window)}catch(e){host()?.error(window,e.message);console.error(e)}})}
const originalLog=log;log=function(msg){originalLog(msg);emit()};
render=emit;
function prompt(){const m=document.querySelector('#modal');const visible=!!(m.children.length||document.querySelector('#zoom').children.length);const h=m.innerHTML||'';const kind=h.includes('tut-rpg')||h.includes('開始本課')?'intro':h.includes('tutdone')?'done':h.includes('focusprompt')?'focus':'';host()?.prompt(window,visible,kind);emit()}
new MutationObserver(prompt).observe(document.querySelector('#modal'),{childList:true,subtree:true});
new MutationObserver(prompt).observe(document.querySelector('#zoom'),{childList:true,subtree:true});
const originalShow=showModal;showModal=html=>{originalShow(html);if(uiLang==='en')try{translateDom(document.querySelector('#modal'))}catch(e){};prompt()};
const oldAnswer=answer;answer=v=>{oldAnswer(v);prompt()};
showToast=msg=>host()?.toast(window,text(msg));auInit=()=>true;sfx=name=>host()?.sound(window,name);
const fx=(kind,data={})=>host()?.fx(window,kind,data);
showVsScreen=async info=>{await fx('versus',{first:info.firstIsMe})};
fxDrawFlight=(pi,id,idx)=>{if(view==='game'){emit();if(G?.phase==='setup')return;fx('draw',{pi,id:pi===0?id:null,idx})}};
fxPlayFlight=async(pi,c,o={})=>{await fx('play',{pi,id:o.back?null:c.id,loc:o.loc,kind:o.kind||c.type,fromZone:o.fromZone});return {el:null,rect:null}};
fxSpellToTrash=()=>{};
fxPhaseBanner=msg=>{emit();fx('banner',{msg})};
fxFocusPass=(from,to)=>{emit();fx('focus',{from,to})};
fxScoreFloat=(pi,bf)=>{emit();fx('score',{pi,bf})};
fxDamageNum=(uid,amt)=>{emit();fx('damage',{uid,amt})};
showPlayFx=()=>{};
playCutscene=async spec=>{emit();await fx('event',{kind:spec.kind,title:text(spec.title||spec.head||spec.kind),label:text(spec.sub||spec.text||'')})};
// Parent presents the full-arena fan. The engine still returns the selected
// indexes through ask(), applies actual draws, and waits before starting turns.
const originalAsk=ask;
ask=html=>{if(typeof online!=='undefined'&&online&&online.oppName)html=html.replaceAll('AI 對手',online.oppName).replaceAll('AI opponent',online.oppName);return html.includes('prep-screen pre-mull mullscreen')&&host()?.mulligan
 ?host().mulligan(window,{hand:[...P(0).hand],first:G.first===0})
 :html.includes('開始本課')&&typeof tutorial!=='undefined'&&tutorial
 ?originalAsk(tutRpgHtml(TUT_LEVELS[tutorial.idx],TUT_CHAPTERS[TUT_LEVELS[tutorial.idx].chapter]))
 :originalAsk(html)};
const originalRunTurns=runTurns;
runTurns=async()=>{emit();await host()?.finishMulligan?.(window,[...P(0).hand]);await originalRunTurns()};

/* Tutorial sequencing guard: showdown/focus is taught in chapter 4. Before
   that, auto-pass focus for the player with a coach note so early lessons
   end at their task instead of forcing an unexplained showdown. */
// The lesson timer can advance between board renders. Publish each new
// step immediately so the touch guard always follows the active task.
const checkLesson=tutCheck;
tutCheck=function(){
 const step=tutorial?.step;
 checkLesson();
 if(tutorial&&tutorial.step!==step)emit()
};
const originalShowdownAction=showdownAction;
showdownAction=async function(pi,bf,passes){
 if(typeof tutorial!=='undefined'&&tutorial&&pi===0&&TUT_LEVELS[tutorial.idx].chapter<3){
  showToast('第四章將介紹法術對決。本課會自動傳遞焦點。');return false}
 return originalShowdownAction(pi,bf,passes)};
/* RPG dialogue intro: Yi/Garen lines one at a time, tap to continue,
   quest card at the end. Replaces wall-of-text lesson intro. */
let tutDlg=null,tutDlgTimer=null;
// A practice partner asks one question per lesson. Keep the engine's
// explanations, with short pages and explicit speaker ownership.
const partnerQuestions={
 "setup": "手上有兩張高費用的牌，應該保留還是更換？",
 "turnflow": "普羅已經恢復活躍，還有哪些變化？",
 "runes": "同一枚符文，休眠與回收有甚麼分別？",
 "enter": "剛打出的普羅為何無法移動？",
 "playunit": "有辦法讓剛進場的單位立即移動嗎？",
 "conquer": "左方的戰場無人駐守，可以直接得分嗎？",
 "hold": "如果我不進攻，你如何繼續得分？",
 "combat": "多個單位一同進攻時，如何分配傷害？",
 "defend": "我的大膽普羅進攻時，你的普羅能守住嗎？",
 "buff": "如何在本回合提高御水者的戰力？",
 "focus": "雙方都在戰場上，誰先行動？",
 "showdown": "雙方戰力同為 4，如何讓御水者存活？",
 "bothpass": "你傳遞焦點後，如果我打出一張牌，接下來由誰行動？",
 "hiddenflip": "「暗巷酒館」有一張面朝下的牌，何時可以使用？",
 "counter": "如果我用「袖劍」消滅你的普羅，你會如何回應？",
 "timing": "使用「冥想」時，可以抽多少張牌？",
 "keywords": "從一個戰場前往另一個戰場，一定要先回基地嗎？",
 "equip": "如何讓御水者使用這件武器？",
 "finalpoint": "你已有 7 分，再征服一個戰場便能獲勝嗎？",
 "burn": "抽走最後一張牌時，會立即觸發燃盡嗎？",
 "fullgame": "這次我會全力以赴。你準備好接受挑戰了嗎？"
};
function tutDlgLines(lv,ch){
 const lines=[];
 function add(who,content){
  let s=text(content).replace(/\s+/g,' ').trim().replace(/^「(.*)」$/,'$1')
;
  while(s.length>54){
   const stop=s.slice(0,Math.min(54,s.length-12)).search(/[。！？；，、](?!.*[。！？；，、])/);
   const cut=stop>=22?stop+1:52;
   lines.push({who,t:s.slice(0,cut)});s=s.slice(cut).trim()
  }
  if(s)lines.push({who,t:s})
 }
 if(lv.yi)add('yi',lv.yi);
 add('garen',partnerQuestions[lv.id]||lv.sub);
 lv.intro.forEach(p=>add('yi',p));
 return lines
}
function tutDlgRender(){
 const el=document.querySelector('.tut-rpg');if(!el||!tutDlg)return;
 const {lines,i,lv,ch}=tutDlg,quest=i>=lines.length;
 const line=quest?null:lines[i];
 const who=quest?'yi':line.who;
 el.dataset.index=i;el.dataset.pages=lines.length;el.dataset.lesson=lv.flatIdx;
 const A=window.TUT_ART||{};
 el.innerHTML=`<img class="tut-vn-bg" src="${A.dojo||''}" alt="">
 <img class="tut-vn-char yi ${who==='yi'?'speaking':'dim'}" src="${A.yi||''}" alt="">
 <img class="tut-vn-char garen ${who==='garen'?'speaking':'dim'}" src="${A.garen||''}" alt="">
 <div class="tut-vn-head"><span>${ch.title}</span><b>${lv.title}</b><small>${lv.sub}</small></div>
 ${quest?`<div class="tut-quest"><span>任務</span><b>${lv.objective}</b></div>`:''}
 <div class="tut-rpg-box" onclick="tutDlgNext()" role="button" aria-label="繼續對話">
  <div class="tut-rpg-name ${who}">${who==='garen'?'陪練蓋倫':'易大師'}</div>
  <p class="tut-rpg-text"></p>
  <div class="tut-rpg-foot"><span>${quest?'準備完成後即可開始。':(i+1)+' / '+lines.length}</span><span class="tut-rpg-next">${quest?'':'輕觸以繼續 ▼'}</span></div>
 </div>
 <button hidden class="prev-line" onclick="tutDlgPrev()">上一句</button><div class="tut-vn-acts">${quest?`<button class="primary" onclick="answer('go')">開始本課</button>`:`<button onclick="tutDlgSkip()">跳過對話</button>`}
 <button onclick="answer('list')">返回章節列表</button></div>`;
 const txt=el.querySelector('.tut-rpg-text');
 const full=quest?'請依照畫面上標示的位置，逐步完成任務。':line.t;
 clearInterval(tutDlgTimer);let n=0;tutDlg.typing=true;tutDlg.full=full;
 tutDlgTimer=setInterval(()=>{n+=2;txt.textContent=full.slice(0,n);
  if(n>=full.length){clearInterval(tutDlgTimer);tutDlg.typing=false}},24);
 txt.textContent=''}
window.tutDlgNext=function(){if(!tutDlg)return;
 if(tutDlg.typing){clearInterval(tutDlgTimer);tutDlg.typing=false;
  const txt=document.querySelector('.tut-rpg-text');if(txt)txt.textContent=tutDlg.full;return}
 if(tutDlg.i<tutDlg.lines.length){tutDlg.i++;tutDlgRender()}};
window.tutDlgPrev=function(){if(tutDlg&&tutDlg.i>0){tutDlg.i--;tutDlgRender()}};
window.tutDlgSkip=function(){if(!tutDlg)return;tutDlg.i=tutDlg.lines.length;tutDlgRender()};
function tutRpgHtml(lv,ch){
 tutDlg={lines:tutDlgLines(lv,ch),i:0,lv,ch};
 queueMicrotask(tutDlgRender);
 return `<div class="tut-rpg"></div>`}

/* ===== 連線對戰接駁（新版主頁揸 Peer 連線，呢度揸引擎狀態） =====
   主頁 dist/online.js 負責大廳同 WebRTC；訊息經 send callback 出去，
   入嚟嘅訊息由 royalEngine.onlineMsg 餵返原版 onOnlineMsg 狀態機：
   房主權威、客人遮蔽快照、遠端彈窗、intent、重連、認輸全部沿用舊版。 */
/* 官方預組原裝含禁卡：主頁驗證有例外，引擎冇。喺 bridge 對齊：
   official 牌組只豁免禁卡錯誤，其他合法性照驗。
   （主頁收客人牌組時會核對係咪真・原裝預組，唔係就剝走 official。） */
const originalValidateDeck=validateDeck;
validateDeck=d=>{const errs=originalValidateDeck(d);
 return d&&d.official?errs.filter(e=>!e.includes('禁卡')):errs};
function netFakeConn(send){return{send:msg=>{try{send(msg)}catch(e){}},close(){}}}
function netSetupCommon(opts){
 started=true;formatEnv=opts.env||formatEnv;uiLang=opts.en?'en':'zh';
 document.documentElement.lang=opts.en?'en':'zh-Hant';
 social.nickname=opts.name||social.nickname;animSpeed='normal';view='online'}
function netGuestPrompt(msg){
 /* 客人調度：用新版全屏起手 UI，唔用舊彈窗 */
 if(String(msg.html||'').includes('mullscreen')&&host()?.mulligan&&G&&P(0)){
  const id=msg.id;
  host().mulligan(window,{hand:[...P(0).hand],first:G.first===0})
   .then(ids=>{onlineSend({t:'answer',id,value:ids});
    const t=setInterval(()=>{if(!G||G.phase!=='setup'){clearInterval(t);
     if(G)host()?.finishMulligan?.(window,[...P(0).hand])}},250);
    setTimeout(()=>clearInterval(t),60000)});
  return true}
 return false}
function netFixPromptImgs(html){
 /* sanitizeRemoteHtml 會剝走 img src（只准 assets/）；原圖係 ../art/，
    渲染後按次序補返本機卡圖路徑，唔執行對方任何程式碼。 */
 const srcs=[...String(html||'').matchAll(/<img[^>]+src="(\.\.\/art\/[a-z0-9\-./]+)"/gi)].map(m=>m[1]);
 if(!srcs.length)return;
 const imgs=document.querySelectorAll('#modal img');
 imgs.forEach((im,i)=>{if(srcs[i]&&!im.getAttribute('src'))im.src=srcs[i]})}

window.royalEngine={
 start(opts){if(started)return;started=true;corrUndoStack=[];formatEnv=opts.env;difficulty=opts.difficulty;uiLang=opts.en?'en':'zh';document.documentElement.lang=opts.en?'en':'zh-Hant';social.nickname=opts.name;animSpeed='normal';deckPool=[copy(opts.me),copy(opts.foe)];playerDeckIdx=0;aiDeckIdx=1;startGame().catch(e=>{console.error(e);host()?.error(window,e.message)})},
 inspect(kind,id){window.showZoom(kind,id);prompt()},
 startOnlineHost(opts){if(started)return;netSetupCommon(opts);
  deckPool=[copy(opts.myDeck),copy(opts.guestDeck)];playerDeckIdx=0;aiDeckIdx=1;
  online={role:'host',code:opts.code,peer:null,conn:netFakeConn(opts.send),
   connected:true,oppName:opts.oppName||'朋友',env:formatEnv,
   hostDeck:copy(opts.myDeck),guestDeck:copy(opts.guestDeck),guestEnv:formatEnv,
   hostReady:true,guestReady:true,inMatch:false,preMatch:false,
   pendingPrompts:new Map(),promptSeq:0,lastSnapJson:'',snapTimer:null,error:''};
  emit()},
 beginOnlineMatch(){if(!online||online.role!=='host'||online.inMatch)return;
  Promise.resolve(window.startOnlineMatch()).catch(e=>{console.error(e);host()?.error(window,e.message)})},
 startOnlineGuest(opts){if(started)return;netSetupCommon(opts);
  deckPool=[copy(opts.myDeck),copy(opts.myDeck)];playerDeckIdx=0;aiDeckIdx=1;
  online={role:'guest',code:opts.code,peer:null,conn:netFakeConn(opts.send),
   connected:true,oppName:opts.oppName||'房主',env:formatEnv,
   hostDeckName:opts.hostDeck?opts.hostDeck.name:'',
   hostLegend:opts.hostDeck?opts.hostDeck.legend:'',
   hostSide:opts.hostDeck?opts.hostDeck.side||0:0,
   hostReady:true,myReady:true,inMatch:true,remotePromptId:null,
   localPrompt:false,error:''};
  emit()},
 onlineMsg(msg){if(!online||!msg)return;
  if(online.role==='guest'&&msg.t==='prompt'&&netGuestPrompt(msg))return;
  onOnlineMsg(msg,online.conn);
  if(online.role==='guest'&&msg.t==='prompt')netFixPromptImgs(msg.html);
  emit()},
 netDrop(){if(online){online.connected=false;emit()}},
 concede(){if(online&&online.inMatch)Promise.resolve(window.concedeOnline()).catch(()=>{})},
 /* 半自動糾正模式：玩家手動推翻判斷、改局面繼續打。
    只喺玩家主階段、無結算/彈窗時先俾改（避免同 async 結算打架）；
    連線同教學只記錄唔改局面。所有修正寫入 log 標明【手動糾正】，
    唔觸發亡語/征服/打出等觸發——純局面覆寫，俾玩家跟住正確局面打落去。 */
 correct(op){
  const no=msg=>({ok:false,msg});
  if(!G||view!=='game')return no('尚未進入對戰，無法修改局面');
  if(typeof online!=='undefined'&&online&&online.inMatch)return no('連線模式只記錄糾正，不修改雙方局面');
  if(typeof tutorial!=='undefined'&&tutorial)return no('教學模式只記錄糾正，不修改局面');
  if(G.over)return no('對局已結束');
  if(busy||modalResolve||G.focus||G.combat)return no('正在結算或進行對決，請在結束後修改。目前仍可標記問題。');
  if(!(G.turn===0&&G.phase==='main'&&endTurnResolve))return no('僅可在己方主階段手動修正，仍可隨時標記問題');
  if(op.kind==='undo'||op.kind==='undoAll'||op.kind==='undoTo'){
   if(op.kind==='undoTo'&&!(Number.isInteger(op.index)&&op.index>=0&&op.index<corrUndoStack.length))return no('無法選擇該步驟');
   if(!corrUndoStack.length)return no('沒有可回退的步驟');
   const snap=op.kind==='undoAll'?corrUndoStack[0]:op.kind==='undoTo'?corrUndoStack[op.index]:corrUndoStack[corrUndoStack.length-1];
   const undone=op.kind==='undoAll'?corrUndoStack.length:op.kind==='undoTo'?corrUndoStack.length-op.index:1;
   const manualUndone=corrUndoStack.slice(corrUndoStack.length-undone).filter(x=>x.kind==='manual').length;
   corrUndoStack=corrUndoStack.slice(0,corrUndoStack.length-undone);
   /* 原地還原，唔可以換 G 物件：回合迴圈用 G!==game 判斷對局係咪已被取代，
      換咗物件會令迴圈以為開咗新局而停，遊戲就凍結。遞迴合併保留物件身份，
      takeTurn 拎住嘅 player 引用都唔會變舊。 */
   const restore=(t,src)=>{
    if(src instanceof Set){t.clear();src.forEach(v=>t.add(v));return t}
    if(Array.isArray(src)){t.length=src.length;
     src.forEach((v,i)=>{t[i]=(v&&typeof v==='object'&&t[i]&&typeof t[i]==='object'&&Array.isArray(v)===Array.isArray(t[i])&&!(v instanceof Set))?restore(t[i],v):structuredClone(v)});return t}
    for(const k of Object.keys(t))if(!(k in src))delete t[k];
    for(const k of Object.keys(src)){const v=src[k];
     t[k]=(v&&typeof v==='object'&&t[k]&&typeof t[k]==='object'&&Array.isArray(v)===Array.isArray(t[k]))?restore(t[k],v):structuredClone(v)}
    return t};
   restore(G,snap.g);uidSeq=snap.uidSeq;selectedUnits.clear();targetMode=null;
   const msg='已回退'+undone+'步'+(snap.label?'（'+snap.label+'）':'');
   log('【手動糾正】'+msg+'（剩 '+corrUndoStack.length+' 步可回退）。');
   render();emit();
   return {ok:true,msg,undoDepth:corrUndoStack.length,manualUndone,undoneKind:op.kind==='undoAll'?'all':(snap.kind||'manual')};
  }
  const corrSnap={g:structuredClone(G),uidSeq,kind:'manual',label:''};
  const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
  const locName=loc=>loc==='base'?'基地':'戰場'+(loc+1)+'（'+BFS[G.bfs[loc].id].zh+'）';
  const fixControl=()=>{G.bfs.forEach((bf,i)=>{const a=bfUnits(i,0).length,b=bfUnits(i,1).length;
   bf.controller=a&&!b?0:b&&!a?1:(a&&b?bf.controller:null)})};
  let msg='';
  const u=op.uid!=null?unitByUid(op.uid):null;
  const p=op.pi!=null?P(op.pi):null;
  switch(op.kind){
   case 'damage':if(!u)return no('找不到單位');u.damage=clamp((u.damage||0)+(op.delta||0),0,99);
    msg='「'+unitName(u)+'」傷害改為 '+u.damage;break;
   case 'buff':if(!u)return no('找不到單位');u.buffs=clamp((u.buffs||0)+(op.delta||0),0,99);
    msg='「'+unitName(u)+'」增益改為 +'+u.buffs+'（戰力 '+might(u)+'）';break;
   case 'ready':if(!u)return no('找不到單位');u.ready=!u.ready;
    msg='「'+unitName(u)+'」改為'+(u.ready?'活躍':'休眠');break;
   case 'stun':if(!u)return no('找不到單位');u.stunned=!u.stunned;
    msg='「'+unitName(u)+'」'+(u.stunned?'加上暈眩':'解除暈眩');break;
   case 'move':if(!u)return no('找不到單位');
    if(!(op.loc==='base'||(Number.isInteger(op.loc)&&G.bfs[op.loc])))return no('位置不合法');
    u.loc=op.loc;fixControl();
    msg='「'+unitName(u)+'」移動到'+locName(op.loc)+'（不計算征服/據守觸發）';break;
   case 'kill':{if(!u)return no('找不到單位');const owner=P(u.owner);
    owner.units.splice(owner.units.indexOf(u),1);
    owner.gear.forEach(g=>{if(g.attached===u.uid)detachGear(g)});
    if(!u.token)owner.trash.push(u.cardId);fixControl();
    msg='「'+unitName(u)+'」被手動消滅（不會觸發亡語）';break}
   case 'bounce':{if(!u)return no('找不到單位');const owner=P(u.owner);
    owner.units.splice(owner.units.indexOf(u),1);
    owner.gear.forEach(g=>{if(g.attached===u.uid)detachGear(g)});
    if(!u.token)owner.hand.push(u.cardId);fixControl();
    msg='「'+unitName(u)+'」'+(u.token?'被手動移除':'手動收回手牌');break}
   case 'score':if(!p)return no('找不到玩家');p.score=clamp(p.score+(op.delta||0),0,99);
    msg=whoOf(p)+'分數改為 '+p.score;break;
   case 'draw':if(!p)return no('找不到玩家');if(!drawCard(p,true))return no('無法抽牌');
    msg=whoOf(p)+'手動抽1張牌';break;
   case 'discard':{if(!p||!p.hand.length)return no('沒有手牌可棄');
    const idx=op.pi===0?op.idx:Math.floor(Math.random()*p.hand.length);
    if(idx<0||idx>=p.hand.length)return no('手牌位置不合法');
    const id=p.hand.splice(idx,1)[0];p.trash.push(id);
    msg=whoOf(p)+'手動棄掉「'+CARDS[id].zh+'」';break}
   case 'energy':if(!p)return no('找不到玩家');p.energyPool=clamp((p.energyPool||0)+(op.delta||0),0,99);
    msg=whoOf(p)+'額外能量改為 '+p.energyPool;break;
   case 'xp':if(!p)return no('找不到玩家');p.xp=clamp((p.xp||0)+(op.delta||0),0,999);
    msg=whoOf(p)+'經驗改為 '+p.xp;break;
   case 'gold':if(!p)return no('找不到玩家');p.gold=clamp((p.gold||0)+(op.delta||0),0,99);
    msg=whoOf(p)+'活躍金幣改為 '+p.gold;break;
   case 'runeReady':{if(!p)return no('找不到玩家');const r=p.runes.find(r=>!r.ready);
    if(!r)return no('沒有休眠符文');r.ready=true;msg=whoOf(p)+'手動活躍1張符文';break}
   case 'runeExhaust':{if(!p)return no('找不到玩家');const r=p.runes.find(r=>r.ready);
    if(!r)return no('沒有活躍符文');r.ready=false;msg=whoOf(p)+'手動休眠1張符文';break}
   case 'channel':if(!p)return no('找不到玩家');if(!channel(p,1,false))return no('符文堆已空');
    msg=whoOf(p)+'手動導引1張符文（活躍）';break;
   case 'recycleRune':{if(!p||!p.runes.length)return no('沒有符文可回收');
    const r=p.runes.pop();p.runeDeck.push(r.domain);
    msg=whoOf(p)+'手動回收1張符文';break}
   case 'legendReady':if(!p)return no('找不到玩家');p.legendReady=!p.legendReady;
    msg=whoOf(p)+'傳奇改為'+(p.legendReady?'活躍':'休眠');break;
   case 'revive':{if(!p)return no('找不到玩家');const card=CARDS[op.cardId];
    if(!card||card.type!=='unit')return no('只可以復活單位卡');
    const ti=p.trash.indexOf(op.cardId);if(ti<0)return no('棄牌區沒有這張卡');
    if(!(op.loc==='base'||(Number.isInteger(op.loc)&&G.bfs[op.loc])))return no('位置不合法');
    p.trash.splice(ti,1);
    p.units.push({uid:uidSeq++,cardId:op.cardId,owner:op.pi,loc:op.loc,ready:!!op.ready,
     damage:0,buffs:0,temp:0,equip:0,stunned:false,temporary:card.fx.includes('temporary')});
    fixControl();
    msg='「'+card.zh+'」由棄牌區手動復活到'+locName(op.loc)+'（不會觸發打出效果）';break}
   case 'trashToHand':{if(!p)return no('找不到玩家');
    const ti=p.trash.indexOf(op.cardId);if(ti<0)return no('棄牌區沒有這張卡');
    p.trash.splice(ti,1);p.hand.push(op.cardId);
    msg=whoOf(p)+'將「'+CARDS[op.cardId].zh+'」由棄牌區手動取回手牌';break}
   default:return no('未知修正操作');
  }
  corrSnap.label=msg;corrUndoStack.push(corrSnap);if(corrUndoStack.length>50)corrUndoStack.shift();
  log('【手動糾正】'+msg+'。');
  if(op.kind==='score')checkWin();
  render();emit();
  return {ok:true,msg,undoDepth:corrUndoStack.length};
 },
 startTutorial(idx,opts={}){if(started)return;started=true;formatEnv=opts.env||formatEnv;difficulty='easy';uiLang=opts.en?'en':'zh';document.documentElement.lang=opts.en?'en':'zh-Hant';social.nickname=opts.name||social.nickname;animSpeed='normal';if(!tutUnlocked(idx)){started=false;host()?.exit(window);return}Promise.resolve(window.startTutorial(idx)).catch(e=>{console.error(e);host()?.error(window,e.message)})},
 action(name,arg){if(!active())return;
  const undoSnap=['play','move','end','legend','champion','unit','equip','gear','undying','flipHidden'].includes(name)&&!(typeof online!=='undefined'&&online&&online.inMatch)&&!(typeof tutorial!=='undefined'&&tutorial)
   ?{g:structuredClone(G),uidSeq,kind:'action',label:{play:'打出卡牌',move:'移動單位',end:'結束回合',legend:'傳奇異能',champion:'打出冠軍',unit:'單位異能',equip:'裝備',gear:'裝備異能',undying:'不滅',flipHidden:'翻開暗藏'}[name]||name,logLen:G.log.length}:null;
  let result;switch(name){
   case 'play':{if(P(0).hand[arg.idx]!==arg.id)return;const h=handOptions(P(0).hand[arg.idx],arg.idx);if(h.id!==arg.id||!h.choices.some(c=>c.choice===arg.choice))return;handSel={idx:arg.idx,id:h.id};result=window.handSelConfirm(arg.choice);break}
   case 'select':clearHandSel();window.toggleUnit(arg);break;
   case 'clear':selectedUnits.clear();render();break;
   case 'move':if(moveDests().includes(arg))result=window.moveSelected(arg);break;
   case 'end':result=window.endTurn();break;
   case 'legend':result=window.useLegend();break;
   case 'champion':result=window.playChampion();break;
   case 'unit':result=window.unitAbility(arg);break;
   case 'equip':result=window.equip(arg);break;
   case 'gear':result=window.gearAbility(arg);break;
   case 'undying':result=window.playUndying();break;
   case 'flipHidden':{const bf=Number(arg&&arg.bf),id=String(arg&&arg.id||'');
    if(!flippableHidden(0).some(h=>h.bf===bf&&h.id===id))return;
    if(onlineGuest()){onlineSend({t:'intent',act:'flipHidden',bf,id});break}
    busy=true;result=Promise.resolve(playHidden(0,bf,id)).finally(()=>{busy=false;render()});break}
  }
  Promise.resolve(result).then(()=>{
   if(undoSnap&&G&&G.log.length!==undoSnap.logLen){const lines=G.log.slice(0,G.log.length-undoSnap.logLen).slice().reverse().map(x=>String(x).replace(/<[^>]*>/g,''));if(lines.length)undoSnap.label=lines.join('；');corrUndoStack.push(undoSnap);if(corrUndoStack.length>50)corrUndoStack.shift();emit()}
  }).catch(e=>{console.error(e);host()?.error(window,e.message)});emit();
 }
};
let lastTutStep=-1;setInterval(()=>{const st=(typeof tutorial!=='undefined'&&tutorial)?tutorial.idx*100+tutorial.step:-1;if(st!==lastTutStep){lastTutStep=st;emit()}},300);
/* 揀牌畫面長按放大（副牌換牌/目標選擇/法術對決/反應窗口）：
   長按 380ms 放大成張卡睇技能，放開回復；短撳照舊選擇。 */
(()=>{let timer=null,zoomEl=null,fired=false;
 const clear=()=>{clearTimeout(timer);timer=null;zoomEl?.remove();zoomEl=null};
 document.addEventListener('pointerdown',ev=>{
  const n=ev.target.closest&&ev.target.closest('#modal .pickcard,#modal .prep-card,#modal .prep-hand-card,#modal .prep-champ-options button');
  if(!n)return;const im=n.querySelector('img');if(!im||!im.getAttribute('src'))return;
  fired=false;
  timer=setTimeout(()=>{fired=true;zoomEl=document.createElement('div');
   zoomEl.className='hold-zoom';
   zoomEl.innerHTML='<img src="'+im.getAttribute('src')+'" alt=""><span>'+(im.alt||'')+'</span>';
   document.body.append(zoomEl)},380)});
 ['pointerup','pointercancel'].forEach(t=>document.addEventListener(t,clear));
 document.addEventListener('contextmenu',ev=>{
  if(ev.target.closest&&ev.target.closest('#modal .pickcard,#modal .prep-card,#modal .prep-hand-card'))ev.preventDefault()});
 document.addEventListener('click',ev=>{
  if(fired){fired=false;ev.preventDefault();ev.stopPropagation()}},true);
})();
host()?.ready(window);
})();
