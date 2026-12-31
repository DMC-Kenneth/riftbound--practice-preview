/* 文字選取修正：非輸入元素禁止瀏覽器選取/長按選單，輸入位照常 */
(()=>{const editable=t=>t&&t.closest&&t.closest('input,textarea,select,[contenteditable="true"]');
document.addEventListener('selectstart',e=>{if(!editable(e.target))e.preventDefault()});
document.addEventListener('contextmenu',e=>{if(!editable(e.target))e.preventDefault()});
document.addEventListener('dragstart',e=>{if(e.target&&e.target.tagName==='IMG')e.preventDefault()});})();
const pieces=$('#pieces'),hud=$('#hud'),canvas=$('#canvas')
let engineState='cold',engine,game,frame=null,selected=-1,drag=null,holdTimer,seq=0,portrait=false,lastSize=''
window.unpackForge=async()=>{let r=await fetch('kernel.bin');if(!r.ok)throw Error('Engine data unavailable');return new Response(r.body.pipeThrough(new DecompressionStream('gzip')),{headers:{'content-type':'application/wasm'}})}
window.royalReady=()=>{engineState='3d';canvas.classList.add('live');window.royalInput?.('live_rules');syncArenaLayout();sync3DState();if(battle.hidden||document.hidden)window.royalInput?.('hide')}
// Keep the game and touch targets alive if iOS releases the WebGL context.
canvas.addEventListener('webglcontextlost',()=>{
 canvas.classList.remove('live');engineState='plate';
 window.royalInput?.('hide')
});
function restoreArena(){
 if(battle.hidden)return;
 if(engineState==='3d')window.royalInput?.('show');
 royalMotionKit.sample('arena');
 resize();layoutPieces();syncArenaLayout();sync3DState()
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
  if(engineState==='3d')window.royalInput?.('hide');
  cancelDrag();royalMotionKit.end()
 }else restoreArena()
});
window.addEventListener('pageshow',restoreArena);
function init3D(){
 if(!pieces.parentNode.querySelector('.plate-light')){
  const light=document.createElement('i');light.className='plate-light';light.setAttribute('aria-hidden','true');pieces.parentNode.append(light)
 }
 if(engineState!=='cold'){if(engineState==='3d')window.royalInput?.('show');return}
 engineState='pending'
 const fail=e=>{console.warn('Using illustrated board',e);canvas.classList.remove('live');engineState='plate'}
 if(!window.DecompressionStream||!window.WebAssembly)return fail('Compatibility')
 let script=document.createElement('script');script.src='forge.js?rev=responsive5';script.onerror=fail;script.onload=async()=>{
 try{
 if(Engine.getMissingFeatures({threads:false}).length)throw Error('WebGL2 unavailable')
 engine=new Engine({executable:'forge',canvas,canvasResizePolicy:0,focusCanvas:false,ensureCrossOriginIsolationHeaders:false,fileSizes:{'forge.pck':1820852,'forge.wasm':32012415},onExit:fail,onAbort:fail})
 await Promise.all([engine.init('forge'),engine.preloadFile('forge.pck?rev=v20a','forge.pck')]);
 await engine.start({args:['--main-pack','forge.pck']})
 }catch(e){fail(e)}}
 document.body.append(script)
}
// Keep the browser coordinate space upright. The arena reflows, rather than
// rotating the entire touch surface when the iPhone changes direction.
function syncArenaLayout(){
 if(engineState!=='3d'||!window.royalInput)return
 let w=pieces.clientWidth,h=pieces.clientHeight
 if(w&&h)window.royalInput('layout',portrait?Math.min(1,w/h/(1280/600)):0)
}
function sync3DState(){if(game&&engineState==='3d')window.royalInput?.('state',game.turn,game.focus?game.focus.holder:-1,game.fields.filter(f=>f.controller===0).length,game.fields.filter(f=>f.controller===1).length)}
function resize(){
 if(battle.hidden)return
 let w=innerWidth,h=innerHeight,next=h>w
 const size=w+'x'+h
 if(size===lastSize)return
 lastSize=size
 let changed=next!==portrait
 portrait=next
 document.body.classList.toggle('portrait-match',portrait)
 root.style.setProperty('--safeL','env(safe-area-inset-left,0px)')
 root.style.setProperty('--safeR','env(safe-area-inset-right,0px)')
 root.style.setProperty('--safeT','env(safe-area-inset-top,0px)')
 root.style.setProperty('--safeB','env(safe-area-inset-bottom,0px)')
 for(let [k,v] of Object.entries({w:w+'px',h:h+'px',rot:'0deg',ah:Math.min(h*.96,w/1.77)+'px'}))root.style.setProperty('--'+k,v)
 if(drag)cancelDrag()
 if(game){
  // Complete in-flight visual transitions safely; the existing demo state and
  // pending turn actions remain intact across viewport changes.
  battle.querySelectorAll('.fly,.focus-trace,.laurel').forEach(n=>n.getAnimations().forEach(a=>a.cancel()));
  battle.querySelectorAll('.flight-path').forEach(n=>n.remove());
  royalMotionKit.end()
  if(changed){resetRuneBurns();paint()}else layoutPieces()
 }
 syncArenaLayout()
}
window.addEventListener('resize',resize)
window.visualViewport?.addEventListener('resize',resize)
window.addEventListener('orientationchange',()=>requestAnimationFrame(resize))
function pos(ev){let b=root.getBoundingClientRect();return {x:ev.clientX-b.left,y:ev.clientY-b.top}}
function center(n){let a=n.getBoundingClientRect();return pos({clientX:a.left+a.width/2,clientY:a.top+a.height/2})}
const wait=ms=>new Promise(r=>setTimeout(r,ms)),validFrame=w=>frame&&frame.contentWindow===w&&!battle.hidden;
const send=(n,a)=>{if(!game?.canAct&&!(n==='gear'&&game?.players[0].gear[a]?.reaction))return;
 const guard=window.guidedActions?.(game);
 if(guard&&!guard.allow(n,a)){notify(tr('請先完成目前的教學步驟。','Follow the current training step.'));return}
 closeSheet();selected=-1;frame?.contentWindow?.royalEngine?.action(n,a)};
const title=k=>k?.startsWith('token-')?({recruit:tr('侍從','Recruit'),sand:tr('沙兵','Sand Soldier'),sprite:tr('精靈','Sprite'),bird:tr('戰鷹','Bird'),mech:tr('機甲','Mech'),reflection:tr('映像','Reflection'),gold:tr('金幣','Gold')}[k.slice(6)]||k):k==='back'?tr('暗藏牌','Hidden card'):(DB[k]?titleOf(k):k);
const cardPic=k=>k==='back'?'<img src="art/back.jpg" alt="" draggable="false">':img(k);
/* 第三彈戰場卡圖（unlbf*）連巴龍巢穴／草叢都係直向存檔（卡面旋轉咗90度），
   其他彈戰場圖係橫向。戰場槽係橫向框，唔旋轉返就會成張打直。 */
const portraitFieldArt=id=>/^unlbf/.test(id)||id==='baronpit'||id==='brushbf';
const area=(loc)=>loc==='base'?{x:portrait?50:53.5,y:portrait?71.5:82,w:portrait?96:32,h:portrait?17.2:28}:loc==='centre'?{x:50,y:50,w:96,h:30}:{x:(Number(loc)+.5)*100/Math.max(1,game?.fields.length||2),y:50,w:100/Math.max(1,game?.fields.length||2)-4,h:portrait?25:30};
const at=(a)=>'left:'+a.x+'%;top:'+a.y+'%;width:'+a.w+'%;height:'+a.h+'%';
const point=(x,y)=>{
 const board=pieces.getBoundingClientRect(),r=root.getBoundingClientRect();
 return {x:board.left-r.left+board.width*x/100,y:board.top-r.top+board.height*y/100}
};
let previous=null,starting=false;
let battleOpts=null;
function startBattle(opts=null){
 battleOpts=opts;
 if(opts&&opts.tutorial!=null){const yi=DECKS.findIndex(d=>d.id==='masteryi'),ga=DECKS.findIndex(d=>d.id==='garen');if(yi>=0)me=yi;if(ga>=0)foe=ga}
 const a=record(me),b=record(foe);
 if(!opts?.tutorial&&opts?.tutorial!==0&&!opts?.online&&[a,b].some(d=>!d||validateDeck(d).length||!deckInEnv(d,formatEnv))){notify(tr('請先完成牌組驗證','Complete deck validation first'));return}
 if(typeof corr!=='undefined')corr=null;
 {const prev=window.__statGame;if(prev&&prev.started&&!prev.finished&&!prev.abandoned)window.royalStats?.('game_abandon',prev.mode);
  window.__statGame={mode:opts?.online?'online':(opts&&opts.tutorial!=null?'tutorial':'ai'),started:false,finished:false,abandoned:false}}
 remembered.delete(pieces);remembered.delete(hud);
 window.royalAudio?.battle(true);cueTimers.clear();cancelOpeningHand();resetRuneBurns();++seq;frame?.remove();frame=null;game=previous=null;selected=-1;starting=true;closeSheet();lobby.hidden=true;document.body.classList.add('match');battle.hidden=false;lastSize='';resize();init3D();
 pieces.innerHTML='';hud.innerHTML='<div class="engine-loading"><b>'+tr('準備戰場','Preparing arena')+'</b><small>'+(opts?.online?tr('連線對戰載入中','Loading online duel'):tr('載入原版規則及 AI','Loading original rules and AI'))+'</small></div><div class="loading-exit">'+btn(tr('返回','Back'),'leave()')+'</div>';
 let f=document.createElement('iframe');f.className='ruleframe';f.title=tr('規則引擎選擇視窗','Rules engine decisions');f.setAttribute('aria-hidden','true');frame=f;f.src='runtime/index.html?rev=v20h';battle.append(f);
 const token=seq;setTimeout(()=>{if(seq===token&&starting)notify(tr('載入需時，請稍候或返回重試','Loading is taking longer; wait or retry'))},12000);
}
function leave(){
 royalMotionKit.end();
 {const g=window.__statGame;if(g&&g.started&&!g.finished&&!g.abandoned){g.abandoned=true;window.royalStats?.('game_abandon',g.mode)}window.__statGame=null}
 if(battleOpts?.online&&typeof netBattleLeft==='function')netBattleLeft();
 guideIdx=null;battle.querySelector('.guide-coach')?.remove();
 window.royalAudio?.battle(false);cueTimers.clear();cancelOpeningHand();resetRuneBurns();++seq;starting=false;frame?.remove();frame=null;cancelDrag();closeSheet();game=previous=null;selected=-1;battle.hidden=true;window.royalInput?.('hide');document.body.classList.remove('match','portrait-match');lastSize='';lobby.hidden=false;
 battle.querySelectorAll('.fly,.glowbox,.versusFlash,.battle-banner,.damage-pop,.impact,.flight-path,.focus-trace,.laurel').forEach(n=>n.remove());hud.innerHTML=pieces.innerHTML='';go('home')
}
window.royalRuntime={
 sound(w,name){if(validFrame(w))window.royalAudio?.play(name)},
 mulligan(w,data){return showOpeningHand(w,data)},
 finishMulligan(w,ids){return finishOpeningHand(w,ids)},
 ready(w){if(!validFrame(w))return;starting=false;{const g=window.__statGame;if(g&&!g.started){g.started=true;window.royalStats?.('game_start',g.mode)}}if(battleOpts&&battleOpts.online&&typeof netEngineReady==='function')netEngineReady(w);else if(battleOpts&&battleOpts.tutorial!=null)w.royalEngine.startTutorial(battleOpts.tutorial,{env:formatEnv,name:username,en,bypass:!!battleOpts.bypass});else w.royalEngine.start({me:record(me),foe:record(foe),env:formatEnv,difficulty:['easy','normal','hard'][diff],name:username,en})},
 state(w,g){if(!validFrame(w))return;const old=game,rects=new Map([...pieces.querySelectorAll('[data-uid]')].map(n=>[n.dataset.uid,n.getBoundingClientRect()]));collectRuneBurns(old,g);if(g.over&&!old?.over){window.royalAudio?.play(g.winner===0?"victory":"defeat");const sg=window.__statGame;if(sg&&sg.started&&!sg.finished){sg.finished=true;window.royalStats?.('game_finish',sg.mode)}}game=g;if(selected>=g.players[0].hand.length||old&&old.players[0].hand[selected]?.id!==g.players[0].hand[selected]?.id||!g.canAct)selected=-1;paint();sync3DState();animateUnits(old,g,rects);previous=old},
 prompt(w,on,kind){if(!validFrame(w))return;frame.classList.toggle('prompting',on);frame.dataset.promptKind=on?(kind||''):'';frame.setAttribute('aria-hidden',String(!on));if(on){cancelDrag();closeSheet()}if(window.guidePaint)guidePaint()},
 toast(w,msg){if(validFrame(w)&&!(battleOpts?.tutorial!=null&&!guideMini&&String(msg).startsWith('下一步：')))notify(msg)},
 exit(w){if(!validFrame(w))return;const wasTut=battleOpts&&battleOpts.tutorial!=null,wasOnline=battleOpts&&battleOpts.online;if(wasOnline&&typeof netAfterMatchToLobby==='function')netAfterMatchToLobby();leave();if(wasTut)go('learn');else if(wasOnline)go('online')},
 error(w,msg){if(validFrame(w)){console.error('Rule runtime:',msg);notify(tr('規則引擎遇到錯誤：','Rule engine error: ')+msg);if(!game){hud.innerHTML='<div class="engine-loading">'+tr('載入失敗，請重試','Could not load match. Retry.')+btn(tr('返回','Back'),'leave()')+'</div>'}}},
 async fx(w,kind,d){if(!validFrame(w))return;royalMotionKit.sample("arena");await effect(kind,d)}
};
// Reattach in-flight cues after the HUD is rebuilt by a rules snapshot.
const cueTimers=new Map();
const remembered=new WeakMap();
function updateMarkup(node,html){
 if(remembered.get(node)===html&&node.firstChild)return false;
 remembered.set(node,html);node.innerHTML=html;return true
}
function cue(key,element,frames,duration,start=false){
 if(start)cueTimers.set(key,{at:performance.now(),frames,duration});
 const cue=cueTimers.get(key);if(!cue||!element)return;
 const elapsed=performance.now()-cue.at;
 if(elapsed>=cue.duration){cueTimers.delete(key);return}
 if(cue.node===element)return;
 cue.node=element;
 element.animate(cue.frames,{duration:cue.duration,delay:-elapsed,easing:'cubic-bezier(.22,.73,.23,1)'})
}
function animateUnits(old,g,rects){
 if(!old)return;
 for(const [key,v] of cueTimers)if(performance.now()-v.at>v.duration)cueTimers.delete(key);
 const turn=old.turn!==g.turn||old.turnNo!==g.turnNo;
 cue('orb',hud.querySelector('.orb'),[{transform:'scale(.76)',filter:'brightness(2)'},{transform:'scale(1.13)',offset:.45},{transform:'scale(1)',filter:'brightness(1)'}],620,turn);
 if(turn)royalMotionKit.wave(g.turn?'turnFoe':'turnMe');
 const tags=hud.querySelectorAll('.who b');
 for(const pi of [1,0]){
  const player=g.players[pi],prior=old.players[pi];
  cue('score'+pi,tags[1-pi],[{color:'#fffffc',textShadow:'0 0 16px #ffc650',transform:'scale(1.32)'},{transform:'scale(1)'}],840,prior.score!==player.score);
  for(const u of player.units){
   const prev=prior.units.find(x=>x.uid===u.uid),el=pieces.querySelector('[data-uid="'+u.uid+'"]');
   if(!el)continue;
   const key='unit'+u.uid;
   if(prev&&prev.loc!==u.loc&&rects.has(String(u.uid))){
    const a=rects.get(String(u.uid)),b=el.getBoundingClientRect(),dx=a.left+a.width/2-b.left-b.width/2,dy=a.top+a.height/2-b.top-b.height/2;
    const pose=(x,y,s,r)=>({transform:'translate3d('+x+'px,'+y+'px,0) rotate('+r+'deg) scale('+s+')',zIndex:9});
    cue(key,el,[pose(dx,dy,1,0),{...pose(dx*.52,dy*.5-19,1.17,-4),offset:.44},{...pose(0,0,.96,0),offset:.86},{...pose(0,0,1,0),zIndex:4}],520,true)
   }else if(!prev)cue(key,el,[
     {opacity:0,transform:'translate3d(0,-16px,0) scale(1.32)',filter:'brightness(2)'},
     {opacity:1,transform:'translate3d(0,0,0) scale(.93)',offset:.72},
     {transform:'translate3d(0,0,0) scale(1)',filter:'brightness(1)'}],440,true);
   else cue(key,el);
   // Keep the same center while the resting box switches aspect ratio.
   const pivot=u.ready?'':'translate(-50%,-50%) ';
   const face=ready=>({transform:pivot+(ready?'rotate(0deg)':'rotate(90deg)'),filter:ready?'grayscale(0) brightness(1)':'grayscale(1) brightness(.74)'});
   cue('wake'+u.uid,el.querySelector('img'),[face(!u.ready),face(u.ready)],370,prev&&prev.ready!==u.ready)
  }
 }
 for(let i=0;i<g.fields.length;i++){
  const changed=old.fields[i]?.controller!==g.fields[i].controller;
  cue('claim'+i,pieces.querySelector('[data-field="'+i+'"] .ctrl'),[{transform:'scale(.64)',opacity:.2},{transform:'scale(1.23)',opacity:1,offset:.5},{transform:'scale(1)'}],650,changed)
 }
}
function menu(){let state=engineState==='3d'?'Godot 3D':engineState==='pending'?tr('3D 載入中','Loading 3D'):tr('相容模式','Compatibility mode');const on=battleOpts?.online;sheet(tr('對戰選單','Duel menu'),'<small>'+state+' · '+(on?tr('連線對戰・房號 ','Online duel · room ')+escapeText(on.code||''):tr('v1.4 原版規則引擎','v1.4 original rule engine'))+'</small>'+btn(tr('返回戰場','Resume'),'closeSheet()','gold')+(on?btn(tr('聊天','Chat'),'netChatSheet()')+(game&&!game.over?btn(tr('認輸','Concede'),'netConcede()'):''):'')+btn(tr('⚑ 半自動糾正（標記判錯/改局面）','⚑ Correction mode'),'correctOpen()')+btn(tr('音樂及音效','Music & sound'),'audioSettings(true)')+(on?'':btn(tr('重新對戰','Rematch'),'startBattle()'))+(on?btn(tr('離開房間','Leave room'),'netLeaveBattleRoom()'):btn(tr('離開對戰','Return home'),'leave()')))}
function showLog(){sheet(tr('戰況紀錄','Duel log'),game?.logs.map(s=>'<div class="logrow"><span>'+escapeText(s)+'</span></div>').join('')||'—')}
function zoom(k){
 if(!k||k==='back')return;
 if(k.startsWith('token-'))frame?.contentWindow?.royalEngine?.inspect('token',k.slice(6));
 else if(k.startsWith('l-'))frame?.contentWindow?.royalEngine?.inspect('legend',k.slice(2));
 else if(BFS[k])frame?.contentWindow?.royalEngine?.inspect('bf',k);
 else frame?.contentWindow?.royalEngine?.inspect('card',k)
}
function cardList(ids){return '<div class="cardgrid">'+ids.map(k=>btn(cardPic(k),`zoom('${k}')`,'',escapeText(title(k)))).join('')+'</div>'}
const domainColors={Fury:'#f05a65',Calm:'#55d99a',Mind:'#65baff',Body:'#f99a47',Chaos:'#ba8dff',Order:'#f7d362'};
// Each token corresponds to one real rune in the original rules snapshot.
const runeBurns=new Map();
let runeTail=[0,0];
const runeNode=id=>battle.querySelector('[data-rune="'+id+'"]');
function resetRuneBurns(){for(const item of runeBurns.values()){clearTimeout(item.timer);item.overlay.remove()}runeBurns.clear();runeTail=[0,0];battle.querySelectorAll('.rune-animating').forEach(n=>n.classList.remove('rune-animating'))}
// The overlay is independent of HUD repaints, so every individual burn completes even
// while an AI action, flight, prompt, or other render happens.
function collectRuneBurns(old,next){
 if(!old)return;
 const now=performance.now(),rect=root.getBoundingClientRect();
 for(const pi of [0,1]){
  const nextIds=new Map(next.players[pi].runes.map(r=>[r.id,r]));
  const changed=old.players[pi].runes.filter(r=>{const n=nextIds.get(r.id);return !n||r.ready&&!n.ready});
  for(const r of changed){
   const n=nextIds.get(r.id),node=runeNode(r.id);
   if(!node||runeBurns.has(r.id))continue;
   const box=node.getBoundingClientRect(),overlay=document.createElement('div');
   overlay.className='rune-burn '+(!n?'recycle':'');
   overlay.style.cssText='left:'+(box.left-rect.left)+'px;top:'+(box.top-rect.top)+'px;width:'+box.width+'px;height:'+box.height+'px;--domain:'+domainColors[r.domain];
   overlay.innerHTML='<div class="burn-core">'+runeSym(r.domain)+'</div><i class="burn-flame"></i>'+Array.from({length:6},(_,i)=>'<i class="burn-spark" style="--i:'+i+'"></i>').join('');
   const delay=Math.max(0,runeTail[pi]-now);runeTail[pi]=now+delay+210;
   overlay.style.setProperty('--delay',delay+'ms');battle.append(overlay);const soundSeq=seq;setTimeout(()=>{if(soundSeq===seq)window.royalAudio?.play(n?'rune':'recycle')},delay);
   const item={overlay,timer:null};runeBurns.set(r.id,item);
   item.timer=setTimeout(()=>{overlay.remove();if(runeBurns.get(r.id)===item){runeBurns.delete(r.id);runeNode(r.id)?.classList.remove('rune-animating')}},delay+560);
  }
 }
}
function runeRack(pi,onBoard=false){
 const player=game.players[pi],runes=player.runes,n=runes.filter(r=>r.ready).length,spent=runes.length-n;
 const name=tr(pi?'對手符文':'我的符文',pi?'Opponent runes':'My runes');
 const gold=player.gold||0,exh=player.goldExh||0;
 const label=name+' · '+n+' '+tr('可用','ready')+' / '+spent+' '+tr('已用','spent')+' · '+tr('金幣','Gold')+' '+gold+'/'+(gold+exh);
 const coins=(gold+exh)>0?`<span class="gold-rack" title="${tr('金幣（活躍／總數）','Gold (ready / total)')}"><i class="gold-coin ${gold?'':'spent'}">◆</i><b>${gold}/${gold+exh}</b></span>`:'';
 return `<button type="button" class="rune-rack ${onBoard?'portrait-rack '+(pi?'rival':'ally'):''}" onclick="resourceMenu(${pi})" aria-label="${label}"><span class="rune-info"><span>${tr('符文','Runes')}</span><b>${n}/${runes.length}</b><small>${spent} ${tr('已用','spent')}</small></span><span class="rune-slots">${runes.map(r=>`<span class="rune-stone ${r.ready?'ready':'spent'} ${runeBurns.has(r.id)?'rune-animating':''}" data-rune="${r.id}" style="--domain:${domainColors[r.domain]||'#bfc5cf'}" title="${domainName(r.domain)} · ${tr(r.ready?'可用':'已用',r.ready?'Ready':'Spent')}">${runeSym(r.domain)}</span>`).join('')||'<small class="no-runes">'+tr('未導引','None')+'</small>'}</span>${coins}</button>`
}
function resourceMenu(pi=0){let p=game.players[pi];sheet(tr(pi?'對手資源':'我的資源',pi?'Opponent resources':'My resources'),'<div class="resource-stats">'+[ [tr('主牌','Deck'),p.deck],[tr('符文堆','Rune deck'),p.runeDeck],[tr('活躍符文','Ready runes'),p.runes.filter(r=>r.ready).length+'/'+p.runes.length],[tr('經驗','XP'),p.xp],[tr('金幣（活躍／休眠）','Gold (ready / exhausted)'),p.gold+'/'+p.goldExh],[tr('額外能量','Extra energy'),p.energy],[tr('法術能量','Spell energy'),p.spellEnergy] ].map(([k,v])=>'<div><small>'+k+'</small><b>'+v+'</b></div>').join('')+'</div><div class="resource-runes">'+p.runes.map(r=>'<span style="--r:'+domainColors[r.domain]+'" class="'+(r.ready?'':'exhausted')+'">'+runeSym(r.domain)+' '+domainName(r.domain)+'</span>').join('')+'</div><p>'+tr('棄牌','Discard')+' · '+p.trash.length+'</p>'+cardList(p.trash.slice().reverse()))}
function actionMenu(){let p=game.players[0],h=game.players[0].hand;sheet(tr('可用行動','Actions'),(p.champion?btn(tr('打出指定英雄','Play champion')+' · '+escapeText(title(p.champion)),"send('champion')",'gold'):'')+(p.legendAbility?btn(tr('使用傳奇異能','Legend ability'),"send('legend')"):'')+(p.trash.includes('unl025')?btn(tr('不死軍團','Play from discard'),"send('undying')"):'')+(p.hiddenFlip||[]).map(h=>btn(tr('翻開暗藏','Flip hidden')+' · '+escapeText(title(h.id))+' · '+escapeText(title(game.fields[h.bf].id)),"send('flipHidden',{bf:"+h.bf+",id:'"+h.id+"'})",'gold')).join('')+p.units.filter(u=>u.ability).map(u=>btn(tr('異能','Ability')+' · '+escapeText(u.name),"send('unit',"+u.uid+")")).join('')+p.gear.map(g=>(g.equip?btn(tr('裝備','Equip')+' · '+escapeText(title(g.cardId)),"send('equip',"+g.idx+")"):'')+(g.ability?btn(tr('使用異能','Ability')+' · '+escapeText(title(g.cardId)),"send('gear',"+g.idx+")"):'')).join('')+'<h3>'+tr('手牌','Hand')+' · '+h.length+'</h3>'+h.map((c,i)=>btn(cardPic(c.id)+'<span>'+escapeText(title(c.id))+' · '+c.cost+(c.power?' + '+c.power:'')+'</span>',`handMenu(${i})`,'battle-listcard')).join(''))}
function handMenu(i){let c=game.players[0].hand[i];if(!c)return;sheet(escapeText(title(c.id)), '<div class="readcard">'+cardPic(c.id)+'<div class="stack"><p>'+escapeText(CARDS[c.id]?.text||DB[c.id]?.text||'')+'</p><p>'+tr('能量','Energy')+' '+c.cost+(c.power?' · '+tr('符能','Power')+' '+c.power:'')+'</p></div></div>'+guideChoices(game,c).map(o=>btn(escapeText(choiceLabel(o)),`playChoice(${i},'${o.choice}')`,'gold')).join('')+(c.choices.length?'':'<small>'+tr('現時沒有合法出牌位置或費用不足。','No legal play or insufficient resources right now.')+'</small>'))}
function choiceLabel(o){if(o.choice.startsWith('hide:'))return tr('暗藏','Hide')+' · '+title(game.fields[o.loc].id);if(o.loc==='centre')return tr('施放法術','Cast spell');if(o.loc==='base')return tr('打出到基地','Play to base');return tr('打出到','Play to ') + title(game.fields[o.loc].id)}
function playChoice(i,choice){const c=game?.players[0].hand[i];if(c&&c.choices.some(o=>o.choice===choice))send('play',{idx:i,id:c.id,choice})}
/* 裝備顯示：bridge 快照 gear.attached 係單位 uid（客人快照同樣保留），
   host 端直接由此列出每件已裝備裝備，唔使改引擎。 */
const attachedGear=(pi,uid)=>game.players[pi].gear.filter(g=>g.attached===uid);
const equipBonus=id=>CARDS[id]?.equip||0;
function equipStrip(pi,uid){const list=attachedGear(pi,uid);if(!list.length)return '';
 const shown=list.slice(0,4),extra=list.length-shown.length;
 return '<span class="equip-strip">'+shown.map(g=>'<i class="equip-thumb" data-equip-card="'+g.cardId+'" title="'+escapeText(title(g.cardId))+'">'+cardPic(g.cardId)+(equipBonus(g.cardId)?'<b>+'+equipBonus(g.cardId)+'</b>':'')+'</i>').join('')+(extra?'<i class="equip-more">+'+extra+'</i>':'')+'</span>'}
function equipRows(pi,uid){const list=attachedGear(pi,uid);if(!list.length)return '';
 return '<h3>'+tr('已裝備','Equipment')+' · '+list.length+'</h3>'+list.map(g=>btn(cardPic(g.cardId)+'<span class="equip-detail"><b>'+escapeText(title(g.cardId))+(equipBonus(g.cardId)?' · '+tr('戰力','Might')+' +'+equipBonus(g.cardId):'')+'</b><small>'+escapeText(CARDS[g.cardId]?.text||'')+'</small></span>',`closeSheet();zoom('${g.cardId}')`,'battle-listcard equip-row')).join('')}
function unitMenu(pi,uid){let u=game.players[pi].units.find(u=>u.uid===uid);if(!u)return;let k=u.token?'token-'+u.token:u.cardId;const gear=attachedGear(pi,uid);sheet(escapeText(u.name),'<div class="readcard">'+cardPic(k)+'<div class="stack"><p>'+tr('戰力','Might')+' '+u.might+' · '+(u.ready?tr('活躍','Ready'):tr('休眠','Exhausted'))+(u.damage?' · '+tr('受傷','Damage')+' '+u.damage:'')+(u.stunned?' · '+tr('暈眩','Stunned'):'')+(u.buffs?' · '+tr('增益','Buff')+' +'+u.buffs:'')+(u.defBonus?' · '+tr('防守時','When defending')+' +'+u.defBonus:'')+(u.atkBonus?' · '+tr('進攻時','When attacking')+' +'+u.atkBonus:'')+(gear.length?' · '+tr('裝備','Equipment')+' '+gear.length+(u.equip?' ('+tr('戰力','Might')+' +'+u.equip+')':''):'')+'</p>'+(CARDS[u.cardId]?.text?'<p>'+escapeText(CARDS[u.cardId].text)+'</p>':'')+btn(tr('卡牌詳情','Card details'),`closeSheet();zoom('${k}')`)+'</div></div>'+equipRows(pi,uid)+(pi===0&&game.canAct?(u.ready?btn(tr('選擇單位移動','Select to move'),`send('select',${uid})`,'gold'):'')+(u.ability?btn(tr('使用異能','Use ability'),`send('unit',${uid})`,'gold'):''):''))}
function zoneMenu(pi,loc){let p=game.players[pi],units=p.units.filter(u=>u.loc===loc);sheet(loc==='base'?tr('基地','Base'):title(game.fields[loc].id),units.map(u=>{const gear=attachedGear(pi,u.uid);return btn(cardPic(u.token?'token-'+u.token:u.cardId)+'<span>'+escapeText(u.name)+' · '+u.might+(u.ready?'':' · '+tr('休眠','Exhausted'))+(u.buffs?' · '+tr('增益','Buff')+' +'+u.buffs:'')+(gear.length?'<br><small>'+tr('裝備','Equipment')+'：'+gear.map(g=>escapeText(title(g.cardId))).join('、')+'</small>':'')+'</span>',`unitMenu(${pi},${u.uid})`,'battle-listcard')}).join('')+(loc==='base'?p.gear.map(g=>{const host=g.attached!=null?p.units.find(u=>u.uid===g.attached):null;return btn(cardPic(g.cardId)+'<span>'+escapeText(title(g.cardId))+(host?'<br><small>'+tr('已裝備於','Equipped on')+' '+escapeText(host.name)+'</small>':'')+'</span>',`gearMenu(${pi},${g.idx})`,'battle-listcard')}).join(''):cardList(p.hidden[loc].map(k=>k||'back'))+(pi===0&&game.canAct?(p.hiddenFlip||[]).filter(h=>h.bf===loc).map(h=>btn(tr('翻開暗藏','Flip hidden')+' · '+escapeText(title(h.id)),"send('flipHidden',{bf:"+h.bf+",id:'"+h.id+"'})",'gold')).join(''):''))||'<p>'+tr('空區域','Empty zone')+'</p>')}
function gearMenu(pi,i){let g=game.players[pi].gear[i];if(!g)return;const host=g.attached!=null?game.players[pi].units.find(u=>u.uid===g.attached):null;sheet(escapeText(title(g.cardId)),'<div class="readcard">'+cardPic(g.cardId)+'<div class="stack">'+(host?'<p>'+tr('已裝備於','Equipped on')+' '+escapeText(host.name)+(equipBonus(g.cardId)?' · '+tr('戰力','Might')+' +'+equipBonus(g.cardId):'')+'</p>':'')+(CARDS[g.cardId]?.text?'<p>'+escapeText(CARDS[g.cardId].text)+'</p>':'')+btn(tr('卡牌詳情','Card details'),`closeSheet();zoom('${g.cardId}')`)+'</div></div>'+((pi===0&&game.canAct)?(g.equip?btn(tr('裝備','Equip'),`send('equip',${i})`,'gold'):'')+(g.ability?btn(tr('使用異能','Use ability'),`send('gear',${i})`,'gold'):''):(pi===0&&g.reaction&&g.ready?btn(tr('反應：產生符能','Reaction: add power'),`send('gear',${i})`,'gold'):'')))}
function layoutPieces(){const w=pieces.clientWidth,h=pieces.clientHeight;if(!w||!h)return;
 /* 直向戰場圖：元素盒同正常橫向圖互換寬高再旋轉 -90 度，
    旋轉後嘅可見範圍同其他戰場一致（寬110%／高200%，橫向版113%／232%）。 */
 for(const el of pieces.querySelectorAll('.field.field-portrait')){const im=el.querySelector('img');if(!im)continue;
  const sw=el.clientWidth,sh=el.clientHeight;if(!sw||!sh)continue;
  im.style.width=(sh*(portrait?2:2.32))+'px';im.style.height=(sw*(portrait?1.1:1.13))+'px';
  im.style.left='50%';im.style.top='50%';im.style.transform='translate(-50%,-50%) rotate(-90deg)'}
 for(const p of pieces.querySelectorAll('.piece')){
 const exhausted=p.classList.contains('exhausted'),ch=Math.min(h*Number(p.dataset.h)/100,w*Number(p.dataset.mw)/100*(exhausted?1:782/560)),cw=ch*560/782,bw=exhausted?ch:cw,bh=exhausted?cw:ch;
 p.style.width=bw+'px';p.style.height=bh+'px';p.style.setProperty('--card-w',cw+'px');p.style.setProperty('--card-h',ch+'px');p.style.left=(w*Number(p.dataset.x)/100-bw/2)+'px';p.style.top=(h*Number(p.dataset.y)/100-bh/2)+'px';
}}
if(window.ResizeObserver)new ResizeObserver(()=>{layoutPieces();syncArenaLayout()}).observe(pieces);
function paint(){
 if(!game)return;const g=game,p=g.players[0],a=g.players[1],where=(x,y)=>`style="left:${x}%;top:${y}%"`,inset=(x,y,w,h)=>`<i class="inlay" style="${at({x,y,w,h})}"></i>`;
 const fig=(k,x,y,pi,opts={})=>{const gear=opts.uid!=null?attachedGear(pi,opts.uid):[];return `<button class="piece ${opts.flip?'hidden-flip':''} ${opts.ready===false?'exhausted':''} ${g.selection.includes(opts.uid)?'unit-picked':''}" data-card="${k}" data-owner="${pi}" data-kind="${opts.kind||'card'}" ${opts.uid!=null?'data-uid="'+opts.uid+'"':''} ${opts.idx!=null?'data-gear="'+opts.idx+'"':''} ${opts.bf!=null?'data-bf="'+opts.bf+'"':''} aria-label="${escapeText(title(k)+(opts.might!=null?' · '+opts.might:'')+(opts.ready===false?' · '+tr('休眠','Exhausted'):'')+(gear.length?' · '+tr('裝備','Equipment')+'：'+gear.map(v=>title(v.cardId)).join('、'):''))}" data-x="${x}" data-y="${y}" data-h="${opts.h|| (portrait?14:22)}" data-mw="${opts.mw||(portrait?15:9)}" style="--side:${pi?'var(--red)':'var(--t)'}">${cardPic(k)}${opts.might!=null?'<em>'+opts.might+'</em>':''}${opts.damage||opts.buffs||opts.atkBonus||opts.defBonus?'<span class="unit-marks">'+(opts.damage?'<i class="unit-damage">−'+opts.damage+'</i>':'')+(opts.buffs?'<i class="unit-buff">◆+'+opts.buffs+'</i>':'')+(opts.defBonus?'<i class="unit-def">🛡+'+opts.defBonus+'</i>':'')+(opts.atkBonus?'<i class="unit-atk">⚔+'+opts.atkBonus+'</i>':'')+'</span>':''}${opts.stunned?'<i class="unit-stun">✦</i>':''}${opts.uid!=null?equipStrip(pi,opts.uid):''}</button>`};
 const pile=(x,y,n,pi,kind,label)=>`<button class="stackbtn ${kind}" aria-label="${label} ${n}" data-pile="${pi}:${kind}" ${where(x,y)} onclick="resourceMenu(${pi})">${kind==='ash'?ico('decks'):'<img alt="" src="art/'+kind+'.jpg">'}<span>${n}</span></button>`;
 let board='<i class="seal"><img src="art/icon-192.png" alt=""></i>';
 const rows=(list,cx,y,width,pi,ht)=>{if(!list.length)return '';const step=Math.min(portrait?14:8.6,width/Math.max(1,list.length)),start=cx-(list.length-1)*step/2;return list.map((u,i)=>fig(u.token?'token-'+u.token:u.cardId,start+i*step,y,pi,{...u,h:ht,mw:Math.min(portrait?13:8.4,step*.98)})).join('')};
 for(let i=0;i<g.fields.length;i++){const f=g.fields[i],z=area(i);board+=`<button class="field ${portraitFieldArt(f.id)?'field-portrait ':''}${f.controller===0?'owned':f.controller===1?'enemy-owned':''} ${g.focus?.kind==='showdown'&&g.combat?.bf===i?'focus-field':''}" data-field="${i}" data-bf-id="${f.id}" style="${at(z)}" onclick="fieldTap(${i})">${img(f.id)}<span>${escapeText(title(f.id))}</span><small class="ctrl">${f.controller===0?tr('我方','You'):f.controller===1?(battleOpts?.online?tr('對方','Foe'):'AI'):tr('中立','Neutral')}</small></button>`;
  for(let pi of [1,0]){let q=g.players[pi],y=pi?44:56,units=q.units.filter(u=>u.loc===i);let hidden=q.hidden[i];let list=[...hidden.map(k=>({cardId:'back',ready:true,kind:'hidden',bf:i,flip:pi===0&&g.canAct&&(q.hiddenFlip||[]).some(h=>h.bf===i&&h.id===k)})),...units];board+=rows(list,z.x,y,z.w*.87,pi,portrait?11:13)}}
 for(const pi of [1,0]){let q=g.players[pi],x=v=>pi?100-v:v,y=portrait?(pi?10.3:89.7):(pi?18:82),by=portrait?(pi?28.5:71.5):(pi?21:79),bX=portrait?50:x(53.5),bw=portrait?96:32;
  if(portrait){board+=[10,30,50,70,90].map(v=>inset(x(v),y,17.6,17.7)).join('')+inset(50,by,96,17.2)}
  else board+=[7.7,19.2,30.7,53.5,80.8,92.3].map((v,n)=>inset(x(v),y,n===3?32:10.3,28)).join('');
  board+=pile(x(portrait?10:7.7),y,q.deck,pi,'back',tr('主牌','Deck'))+pile(x(portrait?70:80.8),y,q.runeDeck,pi,'rune',tr('符文堆','Rune deck'))+pile(x(portrait?90:92.3),y,q.trash.length,pi,'ash',tr('棄牌','Discard'));
  board+=fig('l-'+q.legend,x(portrait?30:19.2),y,pi,{kind:'legend',ready:q.legendReady,h:portrait?14:23});
  if(q.champion)board+=fig(q.champion,x(portrait?50:30.7),y,pi,{kind:'champion',h:portrait?14:23});
  const units=q.units.filter(u=>u.loc==='base'),gears=q.gear.filter(v=>!v.attached).map(v=>({...v,kind:'gear'}));
  board+=rows([...units,...gears],bX,by,bw*.88,pi,portrait?13:19);
  board+=`<button class="zonelabel" style="left:${portrait?13:bX}%;top:${by+(portrait?(pi?-7:7):(pi?-10:10))}%" onclick="zoneMenu(${pi},'base')">${tr('基地','Base')} · ${units.length}${q.gear.length?' / '+q.gear.length:''}</button>`
 }
 const guard=window.guidedActions?.(g),choices=selected>=0?guideChoices(g,p.hand[selected]):[];
 const spots=choices.filter((o,i)=>choices.findIndex(x=>x.loc===o.loc)===i);
 board+=spots.map(o=>`<button class="spot" data-drop="${o.loc}" style="${at(area(o.loc))}" onclick="dropAt('${o.loc}')"><span>${escapeText(choiceLabel(o))}</span></button>`).join('');
 if(!spots.length&&g.selection.length&&g.canAct)board+=g.move.filter(loc=>!guard||guard.allow('move',loc)).map(loc=>`<button class="spot" data-move="${loc}" style="${at(area(loc))}" onclick="moveAt('${loc}')"><span>${tr('移動到','Move to ')}${loc==='base'?tr('基地','Base'):escapeText(title(g.fields[loc].id))}</span></button>`).join('');
 pieces.classList.toggle('choosing',spots.length>0||g.selection.length>0);
 /* 移動選取時目的地 spot 蓋住成個戰場／基地，會擋住撳另一處單位加選（混合來源移動 144.3）；
    俾自己單位浮喺 spot 上面，撳單位=加選／取消，撳空位先係移動。 */
 pieces.classList.toggle('move-choosing',!spots.length&&g.selection.length>0&&!!g.canAct);
 if(updateMarkup(pieces,board))layoutPieces();
 const oppName=battleOpts?.online?escapeText(battleOpts.online.oppName||tr('對手','Opponent')):'AI';const who=(i,pi)=>`<button class="who" style="color:var(${pi?'--red':'--t'})" onclick="zoom('l-${g.players[pi].legend}')">${picture(i)}<span>${pi?oppName:escapeText(username)} · ${escapeText(nameOf(i))}<b>${g.players[pi].score} / ${g.victory}</b></span></button>`;
 const count=p.hand.length;
 const fan=p.hand.map((c,i)=>{let off=i-(count-1)/2;return `<button class="${i===selected?'picked ':''}${c.choices.length?'legal':''}" data-i="${i}" aria-label="${escapeText(title(c.id))}, ${c.cost} ${tr('能量','energy')}" style="--a:${off*2.7}deg;--dy:${Math.abs(off)*.36}cqh;--gap:min(-.35cqw,calc((54cqw - min(13.46cqh,7.88cqw) * ${count}) / ${Math.max(1,count-1)}));--pgap:min(-3px,calc((90cqw - var(--hand-h) * .716 * ${count}) / ${Math.max(1,count-1)}))">${img(c.id)}</button>`}).join('');
 const phase=g.over?tr('對局已結束','Match ended'):g.focus?(g.focus.kind==='showdown'?tr('法術對決','Showdown'):tr('反應窗口','Reaction')):g.turn===1?(battleOpts?.online?tr('對手回合','Opponent turn'):tr('AI 回合','AI turn')):g.phase==='main'?tr('你的主階段','Main phase'):({setup:tr('起手調度','Mulligan'),beginning:tr('起始階段','Beginning'),start:tr('回合開始','Turn start'),draw:tr('抽牌','Draw'),channel:tr('導引符文','Channel'),end:tr('結束階段','End phase')}[g.phase]||tr('結算中','Resolving'));
 updateMarkup(hud,`${portrait?runeRack(1,true)+runeRack(0,true):''}<div class="foehand" aria-label="${battleOpts?.online?escapeText(battleOpts.online.oppName||'Opponent'):'AI'} ${a.handCount}">${Array.from({length:Math.min(7,a.handCount)},(_,i)=>'<img src="art/back.jpg" alt="" style="--fan:'+(i-(Math.min(7,a.handCount)-1)/2)+'">').join('')}<b>${a.handCount}</b></div><div class="rail">${who(foe,1)}${portrait?'':runeRack(1)}<div class="turn"><div class="orb"><small>${tr('回合','Turn')}</small><span class="turn-number">${g.turnNo}</span></div><b>${phase}</b><small>XP ${p.xp} / ${a.xp}${g.focus?' · '+tr('焦點','Focus')+' '+(g.focus.holder===0?tr('你','You'):(battleOpts?.online?tr('對手','Opponent'):'AI'))+(g.focus.kind==='showdown'?' · '+g.focus.passes+'/2':''):''}</small></div>${portrait?'':runeRack(0)}${who(me,0)}</div>
 <div class="rail end"><div>${btn(ico('log'),'showLog()','icon',tr('戰況','Log'))}${btn(glyph('flag'),'correctOpen()','icon',tr('糾正模式','Correction mode'))}${btn(ico('gear'),'menu()','icon',tr('選單','Menu'))}</div><button class="feed" onclick="showLog()"><strong>${tr('戰況','Duel log')}</strong><span>${escapeText(g.logs[0]||'—')}</span></button>
 <div class="action">${btn(glyph('energy')+tr('資源','Resources'),'resourceMenu()')}${btn(glyph('blade')+tr('行動','Actions'),'actionMenu()')}${btn(selected>=0||g.selection.length?glyph('cancel')+tr('取消選擇','Cancel'):glyph('pass')+tr('結束回合','End turn'),selected>=0||g.selection.length?'unpick()':"send('end')",'gold')}</div></div>
 <div class="hand">${fan}</div>${selected>=0?'<div class="guide">'+(spots.length?tr('選擇發光位置，或再次輕觸卡牌查看可用行動','Tap a glowing zone or tap the card for actions'):tr('再次輕觸以查看卡牌及費用','Tap again to inspect'))+'</div>':g.selection.length?'<div class="guide">'+tr('點選發光位置移動','Tap a glowing zone to move')+'</div>':''}`);
 const buttons=hud.querySelectorAll('.action button');buttons[2].disabled=!g.canAct;
 if(window.guidePaint)guidePaint();
}
function fieldTap(i){if(game.selection.length&&game.move.includes(i))return moveAt(i);sheet(title(game.fields[i].id),btn(tr('戰場效果','Battlefield effect'),`closeSheet();zoom('${game.fields[i].id}')`)+btn(tr('對方單位','Opponent units'),`zoneMenu(1,${i})`)+btn(tr('我方單位','My units'),`zoneMenu(0,${i})`))}
function dropAt(loc){if(selected<0)return;let i=selected,c=game.players[0].hand[i],opts=guideChoices(game,c).filter(o=>String(o.loc)===String(loc));if(opts.length===1)playChoice(i,opts[0].choice);else if(opts.length>1)handMenu(i)}
function moveAt(loc){send('move',loc==='base'?'base':Number(loc))}
function unpick(){selected=-1;if(game.selection.length)send('clear');paint()}
function cancelDrag(){clearTimeout(holdTimer);if(drag?.raf)cancelAnimationFrame(drag.raf);drag?.hover?.classList.remove("hover");drag?.ghost?.remove();drag=null}
function tapCard(data){const {card:k,owner,uid,kind,gear}=data,pi=Number(owner);if(uid!=null){let u=game.players[pi].units.find(u=>String(u.uid)===uid);if(pi===0&&u?.ready&&game.canAct){selected=-1;send('select',u.uid)}else unitMenu(pi,Number(uid));return}
 if(pi===0&&game.canAct&&kind==='champion'){sheet(title(k),btn(tr('打出指定英雄','Play champion'),"send('champion')",'gold')+btn(tr('詳情','Details'),`closeSheet();zoom('${k}')`));return}
 if(pi===0&&game.canAct&&kind==='legend'){sheet(title(k),btn(tr('使用傳奇異能','Legend ability'),"send('legend')",'gold')+btn(tr('詳情','Details'),`closeSheet();zoom('${k}')`));return}
 if(kind==='gear')return gearMenu(pi,Number(gear));if(kind==='hidden')return zoneMenu(pi,Number(data.bf??0));zoom(k)
}
battle.addEventListener('pointerdown',e=>{if(!game||!e.isPrimary)return;let n=e.target.closest('[data-i],[data-card]');if(!n)return;e.preventDefault();battle.setPointerCapture(e.pointerId);let i=n.hasAttribute('data-i')?Number(n.dataset.i):-1,k=i<0?n.dataset.card:game.players[0].hand[i]?.id;drag={...pos(e),i,k,data:{...n.dataset},p:e.pointerId,ghost:null};const equipCard=e.target.closest?.('[data-equip-card]')?.dataset.equipCard;holdTimer=setTimeout(()=>{if(drag&&!drag.ghost){cancelDrag();zoom(equipCard||k)}},430)});
// Coalesce high-frequency touch events. Hit-test before writing transforms.
battle.addEventListener('pointermove',e=>{
 if(!drag||drag.p!==e.pointerId)return;
 const session=drag;
 if(!session.ghost){
  const p=pos(e);
  if(Math.hypot(p.x-session.x,p.y-session.y)<=8)return;
  clearTimeout(holdTimer);
  if(session.i<0||!game.canAct)return;
  selected=session.i;
  if(game.selection.length)frame.contentWindow.royalEngine.action('clear');
  if(drag!==session)return;
  paint();
  const el=document.createElement('div');el.className='ghost';el.innerHTML=img(session.k);
  el.style.visibility='hidden';battle.append(el);session.ghost=el
 }
 session.clientX=e.clientX;session.clientY=e.clientY;
 if(session.raf)return;
 session.raf=requestAnimationFrame(()=>{
  session.raf=0;if(drag!==session)return;
  const p=pos(session),target=document.elementFromPoint(session.clientX,session.clientY)?.closest('.spot');
  session.ghost.style.transform='translate3d('+p.x+'px,'+(p.y-16)+'px,0) translate(-50%,-50%)';
  session.ghost.style.visibility='visible';
  if(session.hover!==target){
   session.hover?.classList.remove('hover');target?.classList.add('hover');session.hover=target
  }
 })
});
battle.addEventListener('pointerup',e=>{if(!drag||drag.p!==e.pointerId)return;let {i,k,data,ghost}=drag;cancelDrag();if(i<0)return tapCard(data);if(ghost){let t=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-drop]');if(t)return dropAt(t.dataset.drop);return unpick()}if(selected===i||!game.canAct){handMenu(i);return}selected=i;if(game.selection.length)frame.contentWindow.royalEngine.action('clear');paint()});
battle.addEventListener('pointercancel',cancelDrag);
battle.addEventListener('click',e=>{if(e.detail!==0||!game)return;let n=e.target.closest('[data-i],[data-card]');if(!n)return;if(n.dataset.card)tapCard(n.dataset);else handMenu(+n.dataset.i)});
async function fly(k,a,b,draw=false){
 if(!a||!b||battle.hidden)return false;
 const token=seq,n=document.createElement('div');
 n.className='fly';n.style.height='23%';n.innerHTML=cardPic(k||'back');
 const p=draw?{x:root.clientWidth*.5,y:root.clientHeight*.47}:{x:(a.x+b.x)/2,y:Math.min(a.y,b.y)-18};
 const frames=royalMotionKit.flight(a,p,b,draw);
 battle.append(n);trail(a,p,b,draw);
 const an=n.animate(frames,{duration:draw?900:690,easing:'ease-in-out',fill:'forwards'});
 // Release the visual wait even if WebKit drops a completion callback.
 let guard;
 const timeout=new Promise(resolve=>{guard=setTimeout(()=>resolve(false),draw?1800:1500)});
 const landed=await Promise.race([an.finished.then(()=>true,()=>false),timeout]);
 clearTimeout(guard);
 n.remove();
 if(!landed||token!==seq||battle.hidden)return false;
 pulse(b.x,b.y,draw?'draw':'play');return true
}
function flash(loc,kind,enemyBase=false){
 let {x,y}=area(loc??'centre');
 if(enemyBase){x=100-x;y=100-y}
 royalMotionKit.wave(kind,x,y);
 const f=document.createElement('div');f.className='glowbox '+kind;f.style.left=x+'%';f.style.top=y+'%';
 // The rules engine replaces #pieces on each snapshot. Its parent is stable.
 pieces.parentNode.append(f);setTimeout(()=>f.remove(),730)
}
function glyph(id){
 const shapes={energy:'M12 2 21 12 12 22 3 12Z M14 6 9 13h4l-2 5',blade:'M4 20 8 16 M4 12 12 20 M8 12 17 3 21 3 21 7 12 16Z M3 3 7 3 10 6 6 10 3 7Z M14 18 20 12 M16 16 20 20',pass:'M4 12h15 M13 6l6 6-6 6 M4 5v14',flag:'M5 22V3 Q9 1 13 4 T21 4V15 Q17 17 13 14 T5 14',crown:'M3 6 8 11 12 3 16 11 21 6 18 17H6Z M7 21h10',focus:'M12 2 20 12 12 22 4 12Z M12 8 15 12 12 16 9 12Z M1 12h3m16 0h3',guard:'M12 2 21 6V12Q20 18 12 22Q4 18 3 12V6Z M12 6V17 M7 10H17',up:'M12 21V4M5 11 12 4 19 11M5 18 12 11 19 18',down:'M12 3V20M5 13 12 20 19 13M5 6 12 13 19 6',star:'M12 1 15 9 23 12 15 15 12 23 9 15 1 12 9 9Z',cancel:'M5 5 19 19M5 19 19 5'};
 return '<svg class="engraved" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+(shapes[id]||shapes.star)+'"/></svg>'
}
function pulse(x,y,kind){

 const e=document.createElement('i');e.className='impact '+kind;e.style.left=x+'px';e.style.top=y+'px';
 for(let i=0;i<10;i++){let ray=document.createElement('i');ray.style.setProperty('--angle',i*36+'deg');e.append(ray)}
 battle.append(e);setTimeout(()=>e.remove(),780)
}
function trail(a,p,b,draw){
 const path=document.createElementNS('http://www.w3.org/2000/svg','svg');
 path.setAttribute('class','flight-path');path.setAttribute('width','100%');path.setAttribute('height','100%');
 const q=document.createElementNS(path.namespaceURI,'path');
 q.setAttribute('d','M '+a.x+' '+a.y+' Q '+(2*p.x-(a.x+b.x)/2)+' '+(2*p.y-(a.y+b.y)/2)+' '+b.x+' '+b.y);
 q.setAttribute('pathLength',1);path.append(q);battle.append(path);
 q.animate([{strokeDashoffset:1,opacity:0},{strokeDashoffset:.4,opacity:1,offset:.46},{strokeDashoffset:-.05,opacity:.8,offset:.83},{strokeDashoffset:-1,opacity:0}],{duration:draw?930:730,fill:'forwards'}).finished.then(()=>path.remove(),()=>path.remove())
}
function banner(msg,kind='',symbol=''){
 const f=document.createElement('div');f.className='battle-banner '+kind;
 const id=({'⚔':'blade','◇':'focus','⛨':'guard','✦':'crown','♛':'crown','◆':'energy','↓':'down','↑':'up'})[symbol]||'star';
 f.innerHTML='<span class="flow-icon">'+glyph(id)+'</span>';
 const label=document.createElement('span');label.textContent=msg;f.append(label);
 const old=battle.querySelectorAll('.battle-banner');
 for(const o of old)o.remove();
 battle.append(f);setTimeout(()=>f.remove(),1190);
 if(id==='up'||id==='down'){
  const n=document.createElement('div');n.className='focus-trace';n.innerHTML=glyph('focus');battle.append(n);
  const from=id==='up'?73:27;
  const at=y=>'translate3d(-50%,calc('+y+'px - 50%),0)';
  const h=battle.clientHeight;
  n.animate([{transform:at(h*from/100),opacity:0},{opacity:1,offset:.18},{opacity:1,offset:.72},{transform:at(h*(100-from)/100),opacity:0}],{duration:830,easing:'ease-in-out'}).finished.then(()=>n.remove(),()=>n.remove())
 }
}
function locate(q,fallback){let n=battle.querySelector(q);return n?center(n):fallback}
async function effect(kind,d){if(kind==='versus'){let fx=document.createElement('div');fx.className='versusFlash';fx.innerHTML=img(leg(me))+'<b>VS</b>'+img(leg(foe));battle.append(fx);await wait(1100);fx.remove();return}
 if(kind==='draw'){window.royalAudio?.play('draw');const token=seq;await wait(30);if(token!==seq||battle.hidden)return;return fly(d.id||'back',locate('[data-pile="'+d.pi+':back"]',point(d.pi?92:8,d.pi?18:82)),locate(d.pi?'.foehand':'.hand [data-i="'+d.idx+'"]',point(50,d.pi?0:100)),true)}
 if(kind==='play'){window.royalAudio?.play(d.kind==='spell'?'spell':d.kind==='gear'?'gear':'summon');let z=area(d.kind==='spell'?'centre':d.loc??'base'),source=d.pi?'.foehand':'.hand';let b=point(d.pi&&d.loc==='base'?100-z.x:z.x,d.pi&&d.loc==='base'?100-z.y:z.y);if(await fly(d.id||'back',locate(source,point(50,d.pi?0:100)),b)){
   flash(d.loc??'centre',d.kind==='spell'?'spell':'play',d.pi===1&&d.loc==='base')
  }
  return
 }
 if(kind==='banner')return banner(d.msg);
 if(kind==='focus'){window.royalAudio?.play('focus');return banner(d.to===0?tr('焦點 → 你','Focus → You'):(battleOpts?.online?tr('焦點 → 對手','Focus → Opponent'):tr('焦點 → AI','Focus → AI')),'spell',d.to===0?'↓':'↑')}
 if(kind==='score'){
  const badge=hud.querySelectorAll('.who b')[1-d.pi];
  if(badge){const z=area(d.bf),a=point(z.x,z.y),b=center(badge),mark=document.createElement('span');
   mark.className='laurel';mark.innerHTML=glyph('crown');battle.append(mark);
   const at=(p,scale,opacity)=>({transform:'translate('+p.x+'px,'+p.y+'px) translate(-50%,-50%) scale('+scale+')',opacity});
   mark.animate([at(a,.4,0),{...at(a,1.28,1),offset:.24},{...at({x:(a.x+b.x)*.5,y:(a.y+b.y)*.5-31},1,1),offset:.65},at(b,.45,0)],{duration:970,easing:'ease-in-out'}).finished.then(()=>mark.remove(),()=>mark.remove())
  }
 }
 if(kind==='score'){flash(d.bf,'score');const z=area(d.bf),hit=point(z.x,z.y);pulse(hit.x,hit.y,'score');return banner((d.pi?(battleOpts?.online?escapeText(battleOpts.online.oppName||tr('對手','Opponent')):'AI'):tr('你','You'))+' +1','score','✦')}
 if(kind==='damage'){window.royalAudio?.play('hit');let n=pieces.querySelector('[data-uid="'+d.uid+'"]');if(n){let p=center(n),e=document.createElement('div');pulse(p.x,p.y,'damage');e.className='damage-pop';e.textContent='−'+d.amt;e.style.left=p.x+'px';e.style.top=p.y+'px';battle.append(e);setTimeout(()=>e.remove(),700)}return}
 if(kind==='event'){window.royalAudio?.play(({conquer:'conquer',hold:'hold',combat:'hit',showdown:'focus',skill:'skill',legend:'skill',champion:'summon'})[d.kind]||'skill');const labels={combat:tr('戰鬥','Combat'),showdown:tr('法術對決','Showdown'),conquer:tr('征服','Conquer'),hold:tr('據守','Hold'),skill:tr('技能發動','Ability'),legend:tr('傳奇異能','Legend'),champion:tr('英雄登場','Champion')};banner(labels[d.kind]||d.title||tr('效果結算','Resolving'),d.kind==='showdown'?'spell':'',({combat:'⚔',showdown:'◇',conquer:'✦',hold:'⛨',skill:'✧',legend:'♛',champion:'◆'})[d.kind]||'✧');flash('centre',d.kind==='showdown'?'spell':'play');await wait(530)}
}
