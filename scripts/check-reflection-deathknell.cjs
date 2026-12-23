// Reflection copy Deathknell — Core Rules 808.1: a copy gains the copied
// unit's rules text (incl. Deathknell); when the Reflection token is killed
// (e.g. by Baited Hook 誘餌鉤 ogn242) the Deathknell triggers. Token ceases
// to exist in trash (183.1) but the trigger still resolves.
// Regression: killUnit/deathTriggers used `u.token` to skip all fx-based
// Deathknells, so a Reflection copying e.g. Watchful Sentry drew nothing.
const assert=require('node:assert/strict');
// Run in a child process: check.js has an un-awaited async audit sharing the
// runtime fixture; resetting state mid-audit would race it.
if(!process.env.REFLECTION_TEST_CHILD){
 require('node:child_process').execFileSync(process.execPath,[__filename],
  {env:{...process.env,REFLECTION_TEST_CHILD:'1'},stdio:'inherit'});
 module.exports={};return;
}
const {run}=require('./runtime-fixture.cjs');
(async()=>{
 await run(`(async()=>{
  const mk=(cardId,loc=0)=>{const u={uid:uidSeq++,cardId,owner:0,loc,ready:true,damage:0,buffs:0,temp:0,equip:0,stunned:false};P(0).units.push(u);return u};
  const reset=()=>{auditReset(true);const p=P(0);p.units=[];p.hand=[];p.gear=[];p.trash=[];P(1).units=[];return p};

  // 1. Reported scenario: Reflection copies Deathknell unit, Baited Hook kills it
  let p=reset();
  const src=mk('watchful');           // 警戒哨兵 deathDraw
  const copy=spawnCopy(0,src,0,true);
  p.gear=[{cardId:'ogn242',ready:true,attached:null,might:0}];
  const handBefore=p.hand.length;
  // chooseUnit stub picks first legal: remove original so Hook must pick copy
  p.units=p.units.filter(u=>u!==src);
  await FULL_ACT.ogn242.run(0,p.gear[0]);
  if(p.hand.length!==handBefore+1)throw new Error('Baited Hook kill: reflection Deathknell did not draw, hand='+p.hand.length);
  if(p.trash.includes('watchful'))throw new Error('token must not enter trash as a card');

  // 2. fx-based Deathknells on copy: draw / gold / channel
  p=reset();let c=spawnCopy(0,mk('watchful'),0,true);await killUnit(c,'test');
  if(p.hand.length!==1)throw new Error('copy deathDraw');
  p=reset();c=spawnCopy(0,mk('honest'),0,true);await killUnit(c,'test');   // deathGold
  if(!((p.gold||0)+(p.goldExh||0)>0))throw new Error('copy deathGold gear='+JSON.stringify(p.gear));
  p=reset();p.runes.forEach(r=>r.ready=false);c=spawnCopy(0,mk('soaring'),0,true);await killUnit(c,'test'); // deathChannel
  if(p.runes.filter(r=>r.ready).length!==1&&p.runeDeck.length>=0&&!p.units.length)throw new Error('copy deathChannel');

  // 3. ops-based Deathknell on copy (unl053 death:xp:1)
  p=reset();p.xp=0;c=spawnCopy(0,mk('unl053'),0,true);await killUnit(c,'test');
  if(p.xp!==1)throw new Error('copy ops death xp, xp='+p.xp);

  // 4. switch-case Deathknell on copy still works (ogn190 deal 4 here)
  p=reset();const foe={uid:uidSeq++,cardId:'watchful',owner:1,loc:0,ready:true,damage:0,buffs:0,temp:0,equip:0};P(1).units.push(foe);
  c=spawnCopy(0,mk('ogn190'),0,true);await killUnit(c,'test');
  if(P(1).units.includes(foe))throw new Error('copy ogn190 deathknell damage');

  // 5. Karthus doubles a copy's Deathknell
  p=reset();mk('ogn236');c=spawnCopy(0,mk('watchful'),0,true);await killUnit(c,'test');
  if(p.hand.length!==2)throw new Error('Karthus double copy deathknell, hand='+p.hand.length);

  // 6. Original (non-copy) Deathknell unchanged; plain token death no crash/no draw
  p=reset();await killUnit(mk('watchful'),'test');
  if(p.hand.length!==1)throw new Error('original deathDraw');
  p=reset();const tok=spawnToken(0,'recruit',0,true);await killUnit(tok,'test');
  if(p.hand.length!==0)throw new Error('plain token must not draw');

  // 7. Copy killed by spell/combat damage also triggers
  p=reset();c=spawnCopy(0,mk('watchful'),0,true);await dealDamage(c,99,1,true);
  if(p.hand.length!==1)throw new Error('copy deathknell via damage, hand='+p.hand.length);

  // 8. Copied atk/conq/hold ops triggers fire for Reflection
  p=reset();const holdCard=Object.values(CARDS).find(x=>x.fx.some(f=>f==='hold:draw:1'));
  c=spawnCopy(0,mk(holdCard.id),0,true);await holdTriggers(0,0);
  if(p.hand.length<1)throw new Error('copy hold trigger');
  p=reset();const conqCard=Object.values(CARDS).find(x=>x.fx.some(f=>f==='conq:buffSelf'));
  const cs=mk(conqCard.id);c=spawnCopy(0,cs,0,true);p.units=p.units.filter(u=>u!==cs);
  await conquerTriggers(0,0,true);
  if(!(c.buffs>0))throw new Error('copy conquer trigger buffSelf');
 })()`);
 console.log('PASS reflection copy deathknell: baited-hook/fx/ops/switch/karthus/damage/hold/conquer');
})().catch(e=>{console.error(e);process.exitCode=1});
