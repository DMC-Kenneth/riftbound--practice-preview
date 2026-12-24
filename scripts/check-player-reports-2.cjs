if(!process.env.PR2_CHILD){require('node:child_process').execFileSync(process.execPath,[__filename],{env:{...process.env,PR2_CHILD:'1'},stdio:'inherit'});module.exports={};return;}
const assert=require('node:assert');const {run,context}=require('./runtime-fixture.cjs');context.assert=assert;context.process=process;
run(`(async()=>{
 const mk=(cardId,loc,owner,ready=true)=>{const u={uid:uidSeq++,cardId,owner,loc,ready,damage:0,buffs:0,temp:0,equip:0,stunned:false};P(owner).units.push(u);return u};
 const reset=()=>{auditReset(true);G.players.forEach(p=>{p.units=[];p.gear=[];p.hand=[];p.trash=[];p.hidden={};p.isAI=false;p.championZone=null;p.score=0;p.energyPool=0;p.powerPool={}});G.turn=0;G.phase='main';G.combat=null;G.log=[];busy=false};
 // Signpost: exhaust ready friendly, move another to its location
 reset();const a=mk('watchful',0,0),b=mk('watchful','base',0);
 P(0).gear.push({cardId:'unl045',ready:true,attached:null});
 const oldAsk=askP;let answers=[a.uid,b.uid];askP=async()=>answers.shift();
 await useGearAbility(0,P(0).gear[0]);askP=oldAsk;
 assert.equal(a.ready,false,'signpost exhausts chosen unit');assert.equal(b.loc,0,'signpost moves other unit to its location');
 // Seal as reaction on opponent turn
 reset();G.turn=1;P(0).gear.push({cardId:'ogn081',ready:true,attached:null});
 await gearAbility(0,0);
 assert.equal(P(0).gear[0].ready,false,'seal exhausts as reaction');assert.equal(P(0).powerPool.Calm,1,'seal adds Calm power');
 // Green Ornn play effect draws gear from top 4
 reset();P(0).isAI=true;P(0).runes=Array.from({length:8},()=>({domain:'Calm',ready:true}));
 P(0).mainDeck=['watchful','watchful','watchful','ogn081'];P(0).hand=['sfd058'];
 await playCardFromHand(0,'sfd058',{loc:'base'});
 assert(P(0).hand.includes('ogn081'),'Ornn draws gear from top 4');
 // Recycling a ready rune refunds its energy
 reset();P(0).runes=[{domain:'Calm',ready:true}];P(0).runeDeck=[];
 payNow(P(0),0,1,'Calm');
 assert.equal(P(0).runes.length,0,'ready rune recycled');assert.equal(P(0).energyPool,1,'ready rune energy refunded to pool');
 console.log('player reports 2 checks passed');
})()`);
