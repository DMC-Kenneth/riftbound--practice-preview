// Ezreal bugs (player report):
// 1. Arcane Shift 奧術躍遷 sfd200: banish friendly unit, owner replays it
//    ignoring cost, deal 3 to enemy at a battlefield, banish this.
//    Sole unit at a controlled battlefield vanished: removal cleared
//    battlefield control, replay location became illegal, unit stayed banished.
// 2. Ezreal, Prodigy 伊澤瑞爾・不世之才 sfd149 (Chaos): "Optional
//    additional costs you pay cost 1 energy or any power less" — Repeat is
//    an optional additional cost (Core 820.1, 356.4.c example is Ezreal),
//    but maybeRepeat never applied the discount.
const assert=require('node:assert/strict');
if(!process.env.EZREAL_TEST_CHILD){
 require('node:child_process').execFileSync(process.execPath,[__filename],
  {env:{...process.env,EZREAL_TEST_CHILD:'1'},stdio:'inherit'});
 module.exports={};return;
}
const {run}=require('./runtime-fixture.cjs');
(async()=>{
 await run(`askP=async()=>true;askYes=async()=>true;(async()=>{
  const mk=(cardId,loc=0,owner=0)=>{const u={uid:uidSeq++,cardId,owner,loc,ready:true,damage:0,buffs:0,temp:0,equip:0,stunned:false};P(owner).units.push(u);return u};
  const reset=()=>{auditReset(true);const p=P(0);p.units=[];p.hand=[];p.gear=[];p.trash=[];p.banished=[];P(1).units=[];G.bfs[0].controller=0;G.bfs[1].controller=1;return p};

  // 1. Arcane Shift: sole friendly unit at controlled BF0 must come back
  let p=reset();
  const mine=mk('watchful',0);                 // sole unit, BF0 controlled by P0
  const foe=mk('watchful',1,1);                // enemy at BF1 (3 might? takes 3)
  await FULL_SPELL.sfd200(0);
  if(!p.units.some(u=>u.cardId==='watchful'))
   throw new Error('Arcane Shift: friendly unit vanished, units='+JSON.stringify(p.units.map(u=>u.cardId+'@'+u.loc))+' banished='+p.banished);
  if(p.banished.includes('watchful'))throw new Error('Arcane Shift: unit left in banished zone');
  if(!p.banished.includes('sfd200'))throw new Error('Arcane Shift: spell itself must be banished');

  // 1b. Arcane Shift on token: token ceases to exist when banished (rules),
  //     spell still deals damage and banishes itself, no crash
  p=reset();const tok=spawnToken(0,'recruit',0,true);mk('watchful',1,1);
  await FULL_SPELL.sfd200(0);
  if(p.units.includes(tok))throw new Error('Arcane Shift: banished token must cease to exist');

  // 1c. Arcane Shift from base still replays
  p=reset();mk('watchful','base');mk('watchful',1,1);
  await FULL_SPELL.sfd200(0);
  if(!p.units.some(u=>u.cardId==='watchful'))throw new Error('Arcane Shift from base: unit vanished');

  // 2. Repeat discount with Ezreal Prodigy in play: repeat 2 energy -> pay 1
  p=reset();p.isAI=false;mk('sfd149','base');p.energyPool=10;p.powerPool={any:0};
  p.runes.forEach(r=>r.ready=false);           // energy only from pool
  const before=p.energyPool;
  await maybeRepeat(0,CARDS.unl061,2,0,'any'); // repeat:2:0 draw spell
  if(before-p.energyPool!==1)throw new Error('Ezreal repeat energy discount: paid '+(before-p.energyPool)+' expected 1');

  // 2b. Repeat power-only cost discounted: 1 power -> 0
  p=reset();p.isAI=false;mk('sfd149','base');p.energyPool=0;p.powerPool={any:5};
  p.runes.forEach(r=>r.ready=false);
  await maybeRepeat(0,CARDS.unl061,0,1,'any');
  if(p.powerPool.any!==5)throw new Error('Ezreal repeat power discount: power left '+p.powerPool.any+' expected 5');

  // 2c. No Ezreal: full repeat cost
  p=reset();p.isAI=false;p.energyPool=10;p.powerPool={any:0};p.runes.forEach(r=>r.ready=false);
  await maybeRepeat(0,CARDS.unl061,2,0,'any');
  if(p.energyPool!==8)throw new Error('repeat without Ezreal must cost 2, pool='+p.energyPool);

  // 2d. repeatAsk path (Double Trouble / Existential Dread / Syndra) discounted
  p=reset();p.isAI=false;mk('sfd149','base');p.energyPool=10;p.powerPool={any:0};
  p.runes.forEach(r=>r.ready=false);
  const ok=await repeatAsk(0,2,0,'any','test');
  if(!ok||p.energyPool!==9)throw new Error('repeatAsk Ezreal discount: pool='+p.energyPool);
 })()`);
 console.log('PASS ezreal: arcane shift replay (sole/base/token), repeat discount energy/power/none/repeatAsk');
})().catch(e=>{console.error(e);process.exitCode=1});
