// Player reports:
// 1. AI Master Yi legend +2 not displayed. Yi (OGS-019): while a friendly
//    unit defends alone it gets +2 Might. Display must show the conditional
//    defence bonus before combat and include it in current Might/lethal
//    checks during combat.
// 2. Falling Star (OGN-029) could not hit one lone enemy unit twice; the
//    second hit was forced onto a friendly unit. Official errata/FAQ: pick
//    both targets up front, same unit may be chosen twice, Deflect per
//    choice, no death cleanup between hits. Icathian Rain is the same class.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const bridge=fs.readFileSync('dist/runtime/bridge.js','utf8');
const duel=fs.readFileSync('dist/duel.js','utf8');
const css=fs.readFileSync('dist/live-rules.css','utf8');
assert(bridge.includes('might:currentMight(u)'),'snapshot uses combat-context Might');
assert(bridge.includes('defBonus'),'snapshot carries conditional defence bonus');
assert(duel.includes('unit-def'),'battle piece shows defence bonus chip');
assert(css.includes('.unit-def'),'defence chip styled');
if(!process.env.YI_FS_TEST_CHILD){
 require('node:child_process').execFileSync(process.execPath,[__filename],
  {env:{...process.env,YI_FS_TEST_CHILD:'1'},stdio:'inherit'});
 module.exports={};return;
}
const {run}=require('./runtime-fixture.cjs');
(async()=>{
 await run(`askP=async()=>true;askYes=async()=>true;(async()=>{
  const mk=(cardId,loc=0,owner=0)=>{const u={uid:uidSeq++,cardId,owner,loc,ready:true,damage:0,buffs:0,temp:0,equip:0,stunned:false};P(owner).units.push(u);return u};
  const reset=()=>{auditReset(true);G.players.forEach(p=>{p.units=[];p.gear=[];p.hand=[];p.trash=[]});G.combat=null;return P(0)};

  // 1. Yi lone defender: Stalwart Poro 2 + Shield 1 + Yi 2 = 5 defending.
  reset();P(1).legend=LEGENDS.masteryi;
  const poro=mk('stalwart',0,1);
  if(might(poro)!==2)throw new Error('Yi bonus must not apply outside defence, might='+might(poro));
  if(might(poro,'def')!==5)throw new Error('Yi+Shield defending might expected 5, got '+might(poro,'def'));
  G.combat={bf:0,attacker:0,defender:1};
  if(currentMight(poro)!==5)throw new Error('current Might in combat expected 5, got '+currentMight(poro));
  await dealDamage(poro,4,0,true,{fromSpell:true});
  if(!unitByUid(poro.uid))throw new Error('4 damage must not kill a 5-Might lone Yi defender');
  G.combat=null;

  // 2. Falling Star: one lone 5-Might enemy takes both hits and dies;
  //    friendly unit is untouched.
  reset();const mine=mk('watchful','base',0);const foe=mk('playful',0,1);
  await resolveSpellCore(0,CARDS.fallingStar,{});
  if(unitByUid(foe.uid))throw new Error('Falling Star: lone enemy must take 3+3 and die, damage='+foe.damage);
  if(!unitByUid(mine.uid)||mine.damage)throw new Error('Falling Star: friendly unit must not be forced to take the second hit');

  // 2b. Icathian Rain same class: all six choices may be the lone enemy.
  reset();const mine2=mk('watchful','base',0);const foe2=mk('playful',0,1);
  await FULL_SPELL.ogn248(0);
  if(unitByUid(foe2.uid))throw new Error('Icathian Rain: lone enemy must take repeated hits and die');
  if(!unitByUid(mine2.uid)||mine2.damage)throw new Error('Icathian Rain: friendly unit must stay untouched');

  // 2c. Singularity is up to two *different* units.
  reset();const a=mk('playful',0,1);const b=mk('watchful',1,1);
  await resolveSpellCore(0,CARDS.singularity,{});
  if(unitByUid(a.uid)||unitByUid(b.uid))throw new Error('Singularity must hit two different units for 6 each');
 })()`);
 console.log('PASS yi/falling-star: Yi lone-defender +2 display/lethal, multi-hit same target, singularity distinct');
})().catch(e=>{console.error(e);process.exitCode=1});
