if(!process.env.AZIR_CHILD){require('node:child_process').execFileSync(process.execPath,[__filename],{env:{...process.env,AZIR_CHILD:'1'},stdio:'inherit'});module.exports={};return;}
const assert=require('node:assert');const {run,context}=require('./runtime-fixture.cjs');context.assert=assert;context.process=process;
run(`(async()=>{
 const reset=()=>{auditReset(true);G.players.forEach(p=>{p.units=[];p.gear=[];p.hand=[];p.trash=[];p.hidden={};p.isAI=false;p.championZone=null;p.score=0;p.energyPool=0;p.powerPool={};p.gold=0;p.goldExh=0;p.playedEquipmentThisTurn=true;p.legendReady=true});
  P(0).legend=LEGENDS.azir;P(0).runes=['Calm','Order','Calm','Order'].map(domain=>({domain,ready:true}));
  G.turn=0;G.phase='main';G.combat=null;G.log=[];G.pendingTriggers=[];busy=false};
 const gear=()=>{const g={uid:uidSeq++,cardId:'longSword',attached:null,might:2};P(0).gear.push(g);return g};
 // Decline: sand soldier spawns, equipment stays unattached for later
 reset();let g=gear();
 let oldAsk=askP;let answers=[false];askP=async()=>answers.shift();
 await legendAbility(0);askP=oldAsk;
 assert.equal(P(0).units.filter(u=>u.token==='sand').length,1,'sand spawned');
 assert.equal(g.attached,null,'declined weaponmaster: gear not auto-attached');
 // Accept: choose gear, attaches at 1 less power (0 power)
 reset();g=gear();
 answers=[true,0];askP=async()=>answers.shift();
 await legendAbility(0);askP=oldAsk;
 const sand=P(0).units.find(u=>u.token==='sand');
 assert.equal(g.attached,sand.uid,'accepted weaponmaster: gear attached to sand');
 console.log('azir weaponmaster checks passed');
})()`);
