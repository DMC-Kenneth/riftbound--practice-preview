if(!process.env.RIPOSTE_CHILD){require('node:child_process').execFileSync(process.execPath,[__filename],{env:{...process.env,RIPOSTE_CHILD:'1'},stdio:'inherit'});module.exports={};return;}
const assert=require('node:assert');const {run,context}=require('./runtime-fixture.cjs');context.assert=assert;context.process=process;
run(`(async()=>{
 const mk=(cardId,loc,owner)=>{const u={uid:uidSeq++,cardId,owner,loc,ready:true,damage:0,buffs:0,temp:0,equip:0,stunned:false};P(owner).units.push(u);return u};
 const reset=()=>{auditReset(true);G.players.forEach(p=>{p.units=[];p.gear=[];p.hand=[];p.trash=[];p.hidden={};p.isAI=false;p.championZone=null;p.score=0;p.energyPool=0;p.powerPool={};p.gold=0;p.goldExh=0});G.turn=0;G.phase='main';G.combat=null;G.log=[];busy=false};
 // Riposte: player chooses which friendly unit gets +Might (not auto strongest)
 reset();
 const weak=mk('watchful','base',1),strong=mk('fioraWorthy',0,1);
 P(1).hand=['riposte'];
 P(1).runes=['Body','Order','Body','Order','Body','Order'].map(domain=>({domain,ready:true}));
 const oldAsk=askP;let answers=[weak.uid];askP=async()=>answers.shift();
 const ok=await resolveCounter(0,CARDS.vengeance,'riposte',null);askP=oldAsk;
 assert.equal(ok,true,'riposte counters');
 assert.equal(weak.temp,4,'chosen unit gains +4 (countered spell energy)');
 assert.equal(strong.temp,0,'strongest unit not auto-chosen');
 assert(P(1).trash.includes('riposte'),'riposte to trash');
 // No friendly unit: riposte is not a legal counter (needs a target)
 reset();P(1).hand=['riposte'];
 assert.equal(isCounterSpell('riposte',CARDS.vengeance,1),false,'riposte needs friendly unit');
 mk('watchful','base',1);
 assert.equal(isCounterSpell('riposte',CARDS.vengeance,1),true,'riposte legal with friendly unit');
 console.log('riposte checks passed');
})()`);
