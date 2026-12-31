// Hidden (暗藏) flip timing — Core Rules 811.1.b/811.6:
// hidden gains Reaction from the NEXT turn; flippable in showdown focus,
// reaction windows (any card type), and own main phase; not same turn;
// trashed when battlefield control is lost.
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const source=fs.readFileSync('dist/runtime/original.js','utf8');
function section(a,b){const i=source.indexOf(a),j=source.indexOf(b,i+1);assert(i>=0&&j>i,a);return source.slice(i,j)}
const code=[
 section('function cleanupBattlefieldControl(','function stageEntryShowdown('),
 section('function hiddenIds(','const FULL_PLAY='),
 section('function scopedHiddenOk(','async function selectScopedTargets('),
 section('function hiddenReactionSpells(','async function reactionWindow('),
 section('async function showdownAction(','async function playHidden('),
 section('async function aiShowdown(','/* ===== 牌組驗證'),
].join('\n');
function setup(){
 const players=[0,1].map(i=>({units:[],hidden:{},hiddenSince:{},trash:[],hand:[],isAI:i===1,score:0,playedThisTurn:0}));
 const G={bfs:[{id:'arena',controller:0},{id:'arena2',controller:null}],turn:0,turnNo:2,first:0,over:false,focus:null,combat:{bf:0,attacker:1}};
 const P=i=>players[i],opp=i=>1-i;
 const bfUnits=(b,i)=>P(i).units.filter(u=>u.loc===b);
 const prompts=[];let answerChoice='pass';const flipped=[];
 const ctx={G,P,opp,bfUnits,players,prompts,flipped,
  BFS:{arena:{zh:'戰場甲'},arena2:{zh:'戰場乙'}},
  CARDS:{block:{zh:'格擋',type:'spell',fx:['block','hidden'],timing:['action','hidden']},
   pakaa:{zh:'帕卡幼豹',type:'unit',fx:['hidden'],timing:['hidden']},
   zhonyas:{zh:'中婭沙漏',type:'gear',fx:['hidden'],timing:['hidden']},
   counterx:{zh:'反制',type:'spell',fx:['counterAny','hidden'],timing:['reaction','hidden']}},
  whoOf:p=>p.isAI?'AI':'你',esc:x=>String(x),cardImg:()=>'',cardCost:()=>0,
  unitsAtLocation:b=>players.flatMap(p=>p.units).filter(u=>u.loc===b),
  protectedFromChoice:()=>false,might:u=>u.might||1,
  playableInShowdown:()=>[],championInShowdown:()=>null,playChampionInShowdown:async()=>false,bfMight:(b,i)=>bfUnits(b,i).reduce((t,u)=>t+(u.might||1),0),reactionTargetOk:()=>true,
  askP:async(pi,html)=>{prompts.push(html);return answerChoice},
  playHidden:async(pi,bf,id)=>{flipped.push([pi,bf,id]);players[pi].playedThisTurn++;return true},
  playCardFromHand:async()=>true,log(){},render(){},
  difficulty:'normal',tutorial:undefined,
  setAnswer:v=>{answerChoice=v}};
 vm.createContext(ctx);vm.runInContext(code,ctx);return ctx;
}
(async()=>{
 // same turn: not flippable anywhere
 let c=setup();c.players[0].hidden[0]=['pakaa'];c.players[0].hiddenSince[0]=[c.G.turnNo*2+c.G.turn];
 c.players[0].units.push({loc:0,owner:0,might:3});c.players[1].units.push({loc:0,owner:1,might:5});
 assert.equal(vm.runInContext('flippableHidden(0).length',c),0,'same-turn hidden must not flip');
 assert.equal(vm.runInContext('hiddenReactionSpells(0).length',c),0);
 c.setAnswer('pass');
 assert.equal(await vm.runInContext('showdownAction(0,0,1)',c),false);
 assert.ok(!c.prompts[0].includes('翻開暗藏'),'same-turn hidden not offered in showdown');
 // next turn (opponent attacks): offered in showdown, flipping works
 c.G.turn=1;
 assert.equal(vm.runInContext('flippableHidden(0).length',c),1,'next-turn hidden gains Reaction');
 c.setAnswer('hidden:0:pakaa');
 assert.equal(await vm.runInContext('showdownAction(0,0,1)',c),true);
 assert.deepEqual(c.flipped,[[0,0,'pakaa']]);
 assert.ok(c.prompts[1].includes('翻開暗藏「帕卡幼豹」'),'prompt names the hidden card');
 // reaction window: unit/gear/action-spell hidden all flippable, counters excluded
 c=setup();c.G.turn=1;
 c.players[0].hidden[0]=['pakaa','zhonyas','block','counterx'];
 c.players[0].hiddenSince[0]=[1,1,1,1];
 c.players[0].units.push({loc:0,owner:0,might:3});
 const react=vm.runInContext('hiddenReactionSpells(0).map(h=>h.id)',c);
 assert.deepEqual([...react].sort(),['block','pakaa','zhonyas'],'reaction window lists all hidden types, not counters');
 // lose control after showdown: hidden trashed, meta cleared
 c=setup();c.G.focus=null;c.G.combat=null;c.players[0].hidden[0]=['pakaa'];c.players[0].hiddenSince[0]=[1];
 vm.runInContext('cleanupBattlefieldControl(0)',c);
 assert.deepEqual(c.players[0].trash,['pakaa']);assert.equal(c.players[0].hidden[0],undefined);
 assert.equal(c.players[0].hiddenSince[0],undefined);
 // AI defending flips its ready hidden in showdown; same-turn AI hidden stays
 c=setup();c.G.turn=0;c.players[1].hidden[0]=['pakaa'];c.players[1].hiddenSince[0]=[1];
 c.players[0].units.push({loc:0,owner:0,might:5});c.players[1].units.push({loc:0,owner:1,might:3});
 assert.equal(await vm.runInContext('aiShowdown(1,0)',c),true,'AI flips ready hidden defending');
 assert.deepEqual(c.flipped,[[1,0,'pakaa']]);
 c=setup();c.players[1].hidden[0]=['pakaa'];c.players[1].hiddenSince[0]=[c.G.turnNo*2+c.G.turn];
 c.players[0].units.push({loc:0,owner:0,might:5});c.players[1].units.push({loc:0,owner:1,might:3});
 assert.equal(await vm.runInContext('aiShowdown(1,0)',c),false,'AI same-turn hidden must not flip');
 console.log('PASS hidden flip timing: showdown/reaction/next-turn/same-turn/control-loss/AI');
})().catch(e=>{console.error(e);process.exitCode=1});
// Long-press enlarge wiring (mulligan + runtime pick screens)
const mull=fs.readFileSync('dist/mulligan.js','utf8'),bridge=fs.readFileSync('dist/runtime/bridge.js','utf8');
const scene=fs.readFileSync('native-ui/interface.gd','utf8');
assert(scene.includes('special.preview=state.cards')&&scene.includes('clock-press_time>.385')&&scene.includes('show_preview()'),'Godot hold-to-enlarge');
assert(mull.includes('picks.length>2')&&mull.includes('new Set(picks).size')&&mull.includes('o.stage!=='),'opening validation');
assert(bridge.includes('hold-zoom')&&bridge.includes('.pickcard')&&bridge.includes('.prep-card'),'runtime pick screens hold-to-enlarge');
console.log('PASS hold-to-enlarge wiring: mulligan/sideboard/target/showdown picks');
