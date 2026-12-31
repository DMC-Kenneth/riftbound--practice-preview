if(!process.env.CHAMPION_AMBUSH_TEST_CHILD){require('node:child_process').execFileSync(process.execPath,[__filename],{env:{...process.env,CHAMPION_AMBUSH_TEST_CHILD:'1'},stdio:'inherit'});module.exports={};return;}
const assert=require('node:assert');
const {run,context}=require('./runtime-fixture.cjs');
context.assert=assert;context.process=process;

run(`
(async()=>{
 const reset=()=>{auditReset(true);G.players.forEach((p,i)=>{p.units=[];p.gear=[];p.hand=[];p.trash=[];p.hidden={};p.isAI=false;p.gold=0;p.goldExh=0;p.championZone=null;p.score=0;p.banished=[];p.banishedSpells=[];p.playedThisTurn=0;
   p.runes=Object.keys(DOM).flatMap(domain=>[{domain,ready:true},{domain,ready:true},{domain,ready:true}]);p.energyPool=0;p.powerPool={}});
  G.combat=null;G.focus=null;G.turn=0;G.phase='main';G.log=[];G.bfs=[{id:'ognbf275',controller:null},{id:'ognbf276',controller:null}];};

 // R-MS8EW47K: chosen champion with Ambush (Vi, Peacekeeper UNL-176) in the
 // Champion Zone must be playable as a Reaction during a showdown at a
 // battlefield where you have units (Core Rules 108.3.d, 822.1.b).
 reset();P(0).legend=LEGENDS.vi;P(0).championZone='unl176';
 await playUnit(0,basicUnit(1),0,{ready:true});
 await playUnit(1,basicUnit(2),0,{ready:true});
 G.combat={bf:0,attacker:0,defender:1};
 assert.equal(championInShowdown(0),'unl176','ambush champion offered in showdown');
 assert.equal(await playChampionInShowdown(0,0),true,'ambush champion plays from champion zone');
 assert.equal(P(0).championZone,null,'champion zone emptied');
 assert(P(0).units.some(u=>u.cardId==='unl176'&&u.loc===0),'Vi entered the battlefield');

 // Negative: no friendly unit at the battlefield -> Ambush does not apply.
 reset();P(0).legend=LEGENDS.vi;P(0).championZone='unl176';
 await playUnit(1,basicUnit(2),0,{ready:true});
 G.combat={bf:0,attacker:1,defender:0};
 assert.equal(championInShowdown(0),null,'no friendly unit, no ambush');

 // Negative: cannot afford -> not offered.
 reset();P(0).legend=LEGENDS.vi;P(0).championZone='unl176';
 await playUnit(0,basicUnit(1),0,{ready:true});
 P(0).runes.forEach(r=>r.ready=false);
 G.combat={bf:0,attacker:0,defender:1};
 assert.equal(championInShowdown(0),null,'unaffordable champion not offered');

 // Negative: champion without Ambush/Reaction is not offered in a showdown.
 reset();P(0).championZone=basicUnit(3);
 await playUnit(0,basicUnit(1),0,{ready:true});
 G.combat={bf:0,attacker:0,defender:1};
 assert.equal(championInShowdown(0),null,'plain champion not offered in showdown');

 // Reaction champion (Rengar, Pouncing SFD-025) in the Champion Zone is
 // likewise playable during a showdown.
 reset();P(0).championZone='sfd025';
 await playUnit(0,basicUnit(1),0,{ready:true});
 G.combat={bf:0,attacker:0,defender:1};
 assert.equal(championInShowdown(0),'sfd025','reaction champion offered in showdown');

 // AI side: ambush champion from the Champion Zone joins a losing showdown.
 reset();difficulty='normal';P(1).isAI=true;P(1).legend=LEGENDS.vi;P(1).championZone='unl176';
 await playUnit(1,basicUnit(1),0,{ready:true});
 const big=await playUnit(0,basicUnit(2),0,{ready:true});big.buffs=5;
 G.combat={bf:0,attacker:0,defender:1};
 assert.equal(await aiShowdown(1,0),true,'AI ambushes champion from champion zone');
 assert(P(1).units.some(u=>u.cardId==='unl176'&&u.loc===0),'AI Vi entered the battlefield');

 console.log('PASS champion-zone ambush/reaction in showdown');
})().catch(e=>{console.error(e);process.exit(1)});
`);
