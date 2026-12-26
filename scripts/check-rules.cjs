const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const src=fs.readFileSync('dist/runtime/original.js','utf8');
const section=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i+1);assert(i>=0&&j>i,a);return src.slice(i,j)};
const functions=[
 section('function moveDestsFor(', 'function moveDests()'),
 section('function cleanupBattlefieldControl(', 'async function dealDamage('),
 section('async function moveUnits(', 'function playableInShowdown('),
 section('async function conquer(pi,bf)', 'async function brushSwapBack('),
 section('function gainPoint(', 'function endMatch('),
 section('function channel(', 'function cardCost('),
 section('function applyMulligan(', '/* ===== 副牌換牌'),
 section('function sbDec(', 'function sbRowHtml('),
 section('async function aiMove(', 'async function aiShowdown('),
 section('async function moveTriggers(', 'async function attackDefendTriggers('),
].join('\n');
function setup(score=4,owner=null){
 const unit=(uid,loc,pi=0)=>({uid,loc,owner:pi,ready:true,cardId:'token',token:'recruit'});
 const player=(pi)=>({units:[],score:pi===0?score:4,gear:[],hidden:{},trash:[],isAI:pi===1,scoredBF:new Set([0]),conqueredThisTurn:new Set(),turnsTaken:5,hand:['a','b','c','d'],mainDeck:['e','f','g','h'],runes:[],runeDeck:[],powerPool:{},gold:0,energyPool:0,spentPowerThisTurn:0,legend:{id:'viktor'}});
 const players=[player(0),player(1)],G={players,bfs:[{id:'warcamp',controller:0},{id:'startipped',controller:owner}],phase:'main',turn:0,turnNo:5,victory:8,over:false,focus:null,combat:null,pendingConquer:[]};
 players[0].units.push(unit(1,0),unit(2,'base'));
 const P=pi=>players[pi],opp=pi=>1-pi,allUnits=()=>players.flatMap(p=>p.units),bfUnits=(b,i)=>allUnits().filter(u=>u.loc===b&&(i===undefined||u.owner===i));
 const logs=[],seen=[],effects=[],moves=[];
 const ctx={G,P,opp,allUnits,bfUnits,bfIdxs:()=>G.bfs.map((_,i)=>i),unitByUid:id=>allUnits().find(u=>u.uid===id),unit,players,hiddenIds:(p,b)=>p.hidden[b]||[],BFS:{warcamp:{zh:'特菲利安軍營'},startipped:{zh:'星芒峰'},ognbf277:{zh:'暗巷酒館'}},whoOf:p=>p.isAI?'AI':'你',render(){},log:x=>logs.push(x),fxPhaseBanner(){},fxFocusPass(){},animSleep:async()=>{},flushPendingTriggers:async()=>{},fxScoreFloat(){},playCutscene:async()=>{},csFig:()=>({}),conquerTriggers:async(pi,bf)=>effects.push([pi,bf]),endMatch:w=>{G.over=true;G.winner=w},unitName:()=> '侍從',tokenImg:()=>'',TOKEN_INFO:{recruit:{}},CARDS:{a:{zh:'A',type:'unit',tags:['Viktor']},b:{zh:'B',type:'spell',tags:[]},c:{zh:'C',type:'unit',tags:['Viktor']},d:{zh:'D',type:'unit',tags:[]}},LEGENDS:{viktor:{champ:'Viktor'}},fxRect:()=>({}),unitEl:()=>null,fxFly(){},hasFx:()=>false,execOps:async()=>{},fxOps:()=>[],spawnToken:(pi,kind,loc)=>effects.push(['spawn',kind,loc]),tempMight:async(pi,u,amt)=>effects.push(['temp',u.uid,amt]),gainPoint:()=>{},discardCards:async()=>{},addGold:()=>{},gainXP:()=>{},lookTop:async()=>[],onRecycle:async()=>{},chooseUnit:async()=>null,chooseGear:async()=>null,chooseCardId:async()=>null,chooseBFIdx:async()=>null,askYes:async()=>false,canPay:()=>false,pay:async()=>{},stunUnit:async()=>{},dealDamage:async()=>{},moveUnitTo:async()=>false,readyUnit:async()=>{},buffUnit:async()=>{},hasGanking:u=>u.gank||false,might:u=>u.might||1,drawCard:p=>p.hand.push(p.mainDeck.pop()),askYes:async()=>false,difficulty:'hard',
 showdownAction:async(i,b,pass)=>{assert.equal(G.focus.holder,i);seen.push([i,b,pass]);return false},combat:async()=>assert.fail('Unexpected combat')};
 vm.createContext(ctx);vm.runInContext(functions,ctx);
 return {ctx,G,players,logs,seen,effects,moves,unit,run:code=>vm.runInContext(code,ctx)}
}
(async()=>{
 // Exact reported round: previous control stale, field empty, already held other field.
 let t=setup(4,0); t.players[0].hidden[1]=['b'];
 await t.run('moveUnits(0,[P(0).units[1]],1)');
 assert.deepEqual(t.seen,[[0,1,0],[1,1,1]]);
 assert.equal(t.players[0].score,5);assert.equal(t.G.bfs[1].controller,0);assert.deepEqual(t.effects,[[0,1]]);assert.deepEqual(t.players[0].trash,['b']);assert(t.logs.some(x=>x.includes('征服星芒峰')));
 // Re-enter after leaving same turn: showdown, no duplicate score or triggers.
 t.players[0].units[1].ready=true;await t.run('moveUnits(0,[P(0).units[1]],"base")');
 assert.equal(t.G.bfs[1].controller,null);
 t.players[0].units[1].ready=true;await t.run('moveUnits(0,[P(0).units[1]],1)');
 assert.equal(t.players[0].score,5);assert.equal(t.effects.length,1);assert.equal(t.seen.length,4);assert.equal(t.G.bfs[1].controller,0);
 console.log('PASS round-5 Star-Tipped Peak: vacant control, hidden cleanup, actual move/focus/score, same-turn reconquest');
 // New turn = fresh score permission; moving to own occupied field is not showdown.
 t.players[0].units[1].ready=true;await t.run('moveUnits(0,[P(0).units[1]],"base")');t.players[0].scoredBF.clear();t.players[0].conqueredThisTurn.clear();
 t.players[0].units[1].ready=true;await t.run('moveUnits(0,[P(0).units[1]],1)');assert.equal(t.players[0].score,6);
 t.players[0].units.push(t.unit(3,'base'));await t.run('moveUnits(0,[P(0).units[2]],1)');assert.equal(t.seen.length,6);assert.equal(t.players[0].score,6);
 console.log('PASS next turn reconquest and same-owner reinforcement');
 // Single final-point conquest draws instead; having scored other field allows 8th.
 t=setup(7);t.players[0].scoredBF.clear();let h=t.players[0].hand.length;
 await t.run('moveUnits(0,[P(0).units[1]],1)');assert.equal(t.players[0].score,7);assert.equal(t.players[0].hand.length,h+1);assert.equal(t.effects.length,1);assert(!t.G.over);
 t=setup(7);await t.run('moveUnits(0,[P(0).units[1]],1)');assert.equal(t.players[0].score,8);assert.equal(t.G.winner,0);console.log('PASS final-point draw vs legal victory');
 // Control cannot be lost during the ongoing showdown, and no survivor means no point.
 t=setup(4,0);t.G.combat={bf:1,attacker:1,defender:0};t.G.focus={kind:'showdown'};t.run('updateControl()');assert.equal(t.G.bfs[1].controller,0);t.G.focus=null;t.G.combat=null;t.run('updateControl()');assert.equal(t.G.bfs[1].controller,null);
 t=setup();t.ctx.showdownAction=async(i,b,pass)=>{if(i===1)t.players[0].units[1].loc='base';return false};
 await t.run('moveUnits(0,[P(0).units[1]],1)');assert.equal(t.G.bfs[1].controller,null);assert.equal(t.players[0].score,4);
 console.log('PASS preserve control during focus and no point if attacker leaves');
 // Resource payment / conservation / restrictions.
 t=setup();let p=t.players[0];p.runeDeck=['Mind','Fury','Order'];assert.equal(t.run('channel(P(0),2,false)'),2);assert.equal(p.runes.length,2);assert.equal(t.run('canPay(P(0),3,0,"any")'),false);assert.equal(t.run('canPay(P(0),2,1,"Fury")'),true);await t.run('pay(P(0),2,1,"Fury")');assert.equal(p.runes.length,1);assert.equal(p.runes[0].ready,false);assert.equal(p.runeDeck[0],'Fury');assert.equal(p.runes.length+p.runeDeck.length,3);
 p.powerPoolSpell=1;p._payPurpose='spell';assert(t.run('canPay(P(0),0,1,"Mind")'));await t.run('pay(P(0),0,1,"Mind")');assert.equal(p.powerPoolSpell,0);p.powerPoolGear=1;p._payPurpose='spell';assert(!t.run('canPay(P(0),0,1,"Mind")'));p._payPurpose='gear';assert(t.run('canPay(P(0),0,1,"Mind")'));await t.run('pay(P(0),0,1,"Mind")');assert.equal(p.powerPoolGear,0);console.log('PASS rune channel, exhaustion, recycling, insufficient energy and restricted power pools');
 // Mulligan actual selection bounds + bottom placement; sideboard legal and illegal champion swap.
 t=setup();t.run('applyMulligan(0,[0,2,3,3,99])');assert.deepEqual(t.players[0].hand,['b','d','h','g']);assert.equal(t.players[0].mainDeck.length,4);assert.deepEqual(t.players[0].mainDeck.slice(0,2),['a','c']);
 t.ctx.st={deck:{legend:'viktor',cards:{a:1,b:39},side:{c:1,d:1},champion:'a'},swaps:0};
 t.run('sbSwap(st,"a","d")');assert.equal(t.ctx.st.swaps,0);t.run('sbSwap(st,"a","c")');assert.equal(t.ctx.st.deck.champion,'c');assert.equal(Object.values(t.ctx.st.deck.cards).reduce((a,b)=>a+b),40);assert.equal(Object.values(t.ctx.st.deck.side).reduce((a,b)=>a+b),2);console.log('PASS mulligan 2-card cap, correct bottom placement, sideboard count and chosen champion legality');
 // R-ANN7B3RC / Core 144.3: same destination, origins may differ. A Ganking
 // unit at a battlefield (e.g. Windswept Hillock) may move together with
 // base units to the other battlefield in one standard move.
 t=setup();let gu={...t.unit(20,0),gank:true},bu=t.unit(21,'base'),nu=t.unit(22,0),gu2={...t.unit(23,1),gank:true};
 t.ctx.gu=gu;t.ctx.bu=bu;t.ctx.nu=nu;t.ctx.gu2=gu2;
 assert.deepEqual([...t.run('moveDestsFor([gu,bu])')],[1],'ganker + base -> other battlefield');
 assert.deepEqual([...t.run('moveDestsFor([nu,bu])')],[],'non-ganker + base share no destination');
 assert.deepEqual([...t.run('moveDestsFor([gu,gu2])')],['base'],'gankers on both fields can only both return to base');
 assert.deepEqual([...t.run('moveDestsFor([bu])')],[0,1]);
 assert.deepEqual([...t.run('moveDestsFor([nu])')],['base']);
 assert.deepEqual([...t.run('moveDestsFor([gu])')],['base',1]);
 console.log('PASS 144.3 mixed-origin standard move destinations (R-ANN7B3RC)');
 // Actual mixed-origin move: both exhaust, arrive together, conquer once,
 // origin battlefield control is cleaned up.
 t=setup();t.players[0].units[0].gank=true;
 assert.equal(await t.run('moveUnits(0,[P(0).units[0],P(0).units[1]],1)'),true);
 assert.deepEqual(t.players[0].units.map(u=>[u.loc,u.ready]),[[1,false],[1,false]]);
 assert.equal(t.players[0].score,5);assert.equal(t.G.bfs[0].controller,null);assert.equal(t.G.bfs[1].controller,0);
 console.log('PASS mixed-origin move executes, exhausts both, conquers, clears origin control');
 // Per-unit origins in move triggers: only the unit leaving Back-Alley Bar
 // (ognbf277) gets +1, not the base unit moving with it.
 t=setup();t.G.bfs[0].id='ognbf277';t.players[0].units[0].gank=true;
 await t.run('moveUnits(0,[P(0).units[0],P(0).units[1]],1)');
 assert.deepEqual(t.effects.filter(e=>e[0]==='temp'),[['temp',1,1]]);
 console.log('PASS move triggers use each unit own origin');
 // AI groups base + Ganking battlefield unit when neither alone beats defenders.
 t=setup();t.players[0].units[0].might=5;t.players[1].units.push({...t.unit(10,'base',1),might:1},{...t.unit(11,0,1),gank:true,might:2});t.players[0].units.push({...t.unit(12,1),might:2});t.ctx.moveUnits=async(pi,group,bf)=>{t.moves.push(Array.from(group,u=>u.loc).sort())}; await t.run('aiMove(1)');assert.deepEqual(t.moves,[[0,'base']]);console.log('PASS AI mixed-origin standard move');
})().catch(e=>{console.error(e);process.exitCode=1});
