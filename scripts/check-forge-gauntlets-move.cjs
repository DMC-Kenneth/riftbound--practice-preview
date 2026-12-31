if(!process.env.FORGE_GAUNTLETS_TEST_CHILD){require('node:child_process').execFileSync(process.execPath,[__filename],{env:{...process.env,FORGE_GAUNTLETS_TEST_CHILD:'1'},stdio:'inherit'});module.exports={};return;}
const assert=require('node:assert'),fs=require('node:fs');
const {run,context}=require('./runtime-fixture.cjs');
context.assert=assert;context.process=process;

// Static UI guard (report 3): while choosing a move destination, own unit
// pieces must render above the destination spot, or the spot (which covers
// the whole battlefield/base area) blocks tapping a unit in another location
// to add it to the selection (mixed-origin standard move, Core Rules 144.3).
const duel=fs.readFileSync('dist/duel.js','utf8'),css=fs.readFileSync('dist/live-rules.css','utf8');
assert(duel.includes("classList.toggle('move-choosing'"),'duel marks move-choosing state');
assert(css.includes('#pieces.move-choosing .piece[data-owner="0"][data-uid]{z-index:9}'),'own units above move spot while choosing');

run(`
(async()=>{
 const reset=()=>{auditReset(true);G.players.forEach((p,i)=>{p.units=[];p.gear=[];p.hand=[];p.trash=[];p.hidden={};p.isAI=false;p.gold=0;p.goldExh=0;p.championZone=null;p.score=0;p.banished=[];p.banishedSpells=[];p.playedThisTurn=0;
   p.runes=Object.keys(DOM).flatMap(domain=>[{domain,ready:true},{domain,ready:true}]);p.energyPool=0;p.powerPool={}});
  G.combat=null;G.focus=null;G.turn=0;G.phase='main';G.log=[];G.bfs=[{id:'sfdbf208',controller:0},{id:'ognbf276',controller:null}];};
 let answers=[];
 askP=async(pi,html)=>{const h=String(html);
   if(answers.length)return answers.shift();
   const m=h.match(/answer\\\\(([^)]+)\\\\)/);if(!m)return null;const v=m[1];
   if(v==='true')return true;if(v==='false')return false;
   if(/^['"]/.test(v))return v.slice(1,-1);if(v==='null')return null;return Number(v)||null};

 // 1) Forge of the Fluff (SFD-208) with an active-ability legend (Darius,
 //    no Legion): player must be offered the forge attach and it must work.
 reset();P(0).legend=LEGENDS.darius;P(0).legendReady=true;
 const u1=await playUnit(0,basicUnit(1),0,{ready:true});G.bfs[0].controller=0;
 P(0).gear=[{cardId:'unl188',ready:true,attached:null,might:3}];
 answers=['forge',0]; // choose forge, choose gear; unit picker auto-picks first answer(true)->index? chooseUnit uses answer(uid)
 answers=['forge',0,u1.uid];
 assert.equal(await legendAbility(0),true,'forge attach resolves for active legend');
 assert.equal(P(0).gear[0].attached,u1.uid,'equipment attached via forge');
 assert.equal(P(0).legendReady,false,'legend exhausted by forge');

 // 2) Cancelling the forge pickers must not waste the legend exhaust.
 reset();P(0).legend=LEGENDS.vi;P(0).legendReady=true;
 const u2=await playUnit(0,basicUnit(1),0,{ready:true});G.bfs[0].controller=0;
 P(0).gear=[{cardId:'unl188',ready:true,attached:null,might:3}];
 answers=[null];
 assert.equal(await legendAbility(0),false,'cancelled forge does nothing');
 assert.equal(P(0).legendReady,true,'legend stays ready after cancel');
 assert.equal(P(0).gear[0].attached,null,'nothing attached after cancel');

 // 3) Hextech Gauntlets (UNL-188): conquer with >=3 excess damage draws 1;
 //    <3 excess does not.
 reset();P(0).legend=LEGENDS.vi;P(0).mainDeck=[basicUnit(2),basicUnit(3)];
 const u3=await playUnit(0,'vi',0,{ready:true});
 const g3={cardId:'unl188',ready:true,attached:u3.uid,might:3};P(0).gear=[g3];u3.equip=(u3.equip||0)+3;
 G.lastExcess={0:{bf:0,amt:3,stamp:G.turnNo*2+G.turn}};
 await equipConqHold(0,u3,g3,'conq');
 assert.equal(P(0).hand.length,1,'gauntlets draw 1 on conquer with 3 excess');
 G.lastExcess={0:{bf:0,amt:2,stamp:G.turnNo*2+G.turn}};
 await equipConqHold(0,u3,g3,'conq');
 assert.equal(P(0).hand.length,1,'gauntlets do not draw with only 2 excess');
 assert(CARDS.unl188.text.includes('過量傷害，抽1張牌'),'gauntlets card text includes conquer draw');

 // 4) Mixed-origin move (144.3): Ganking unit at a battlefield + ready base
 //    unit share the other battlefield as destination and move together.
 reset();P(0).legend=LEGENDS.vi;
 const gu=await playUnit(0,'vi',0,{ready:true});
 const bu=await playUnit(0,basicUnit(1),'base',{ready:true});
 assert.deepEqual([...moveDestsFor([gu,bu])],[1],'ganker + base unit can attack other battlefield together');
 assert.equal(await moveUnits(0,[gu,bu],1),true,'mixed-origin move resolves');
 assert.equal(gu.loc,1);assert.equal(bu.loc,1);
 console.log('PASS forge/gauntlets/mixed-move reports');
})().catch(e=>{console.error(e);process.exit(1)});
`);
