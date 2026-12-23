if(!process.env.ANSON_TEST_CHILD){require('node:child_process').execFileSync(process.execPath,[__filename],{env:{...process.env,ANSON_TEST_CHILD:'1'},stdio:'inherit'});module.exports={};return;}
const {run}=require('./runtime-fixture.cjs');
(async()=>{await run(`askP=async()=>true;askYes=async()=>true;const chk=(c,m)=>{if(!c)throw new Error(m||'chk')};chk.strictEqual=(a,b,m)=>{if(a!==b)throw new Error((m||'strictEqual')+': '+a+' !== '+b)};chk.deepStrictEqual=(a,b,m)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw new Error(m||'deepStrictEqual')};(async()=>{
 const mk=(cardId,loc,owner)=>{const u={uid:uidSeq++,cardId,owner,loc,ready:true,damage:0,buffs:0,temp:0,equip:0,stunned:false};P(owner).units.push(u);return u};
 const reset=()=>{auditReset(true);G.players.forEach(p=>{p.units=[];p.gear=[];p.hand=[];p.trash=[];p.powerPool={};p.powerPoolSpell=0;p.powerPoolGear=0;p.legendReady=true});G.combat=null;difficulty='normal';G.turn=0;G.phase='main'};
 // R-XXBX4DVW: AI has no unit, En Garde is not playable in showdown and AI passes.
 reset();P(1).legend=LEGENDS.masteryi;P(1).hand=['enGarde'];mk('watchful',0,0);G.combat={bf:0,attacker:0,defender:1};
 chk(!playableInShowdown(1).includes('enGarde'),'En Garde without friendly unit must not be playable');
 chk.strictEqual(await aiShowdown(1,0),false);
 chk.deepStrictEqual(P(1).hand,['enGarde']);chk.deepStrictEqual(P(1).trash,[]);
 // Player-side gate too: no fee/card loss.
 reset();P(0).hand=['enGarde'];
 chk.strictEqual(await playCardFromHand(0,'enGarde',{}),false);
 chk.deepStrictEqual(P(0).hand,['enGarde']);
 // R-SSQEJ2EG: direct Hextech Ray prompts/uses Kai'Sa legend instead of recycling.
 reset();P(0).isAI=false;P(0).legend=LEGENDS.kaisa;P(0).hand=['hextech'];mk('playful',0,1);
 P(0).runes=[...Array(7)].map((_,i)=>({domain:i%2?'Mind':'Fury',ready:i<6}));
 await playCardFromHand(0,'hextech',{});
 chk.strictEqual(P(0).legendReady,false,'KaiSa legend should be used for spell power');
 chk.strictEqual(P(0).runes.length,7,'no rune should be recycled when legend pays power');
 // Declining keeps old payment choice.
 reset();P(0).isAI=false;P(0).legend=LEGENDS.kaisa;P(0).hand=['hextech'];mk('playful',0,1);
 P(0).runes=[...Array(7)].map((_,i)=>({domain:i%2?'Mind':'Fury',ready:i<6}));
 const oldAskYes=askYes;askYes=async()=>false;
 await playCardFromHand(0,'hextech',{});askYes=oldAskYes;
 chk.strictEqual(P(0).legendReady,true);chk.strictEqual(P(0).runes.length,6);
 // R-NQJ3CMYE: assignment Yi first (3), scout second (1+3 excess); both die simultaneously.
 reset();P(1).legend=LEGENDS.masteryi;
 const watcher=mk('ogn116',1,0),scout=mk('sfd037',1,1),yi=mk('ogs009',1,1);
 scout.temp=-3;yi.temp=-3;
 let picks=[yi.uid,scout.uid];askP=async()=>picks.shift();
 await combat(0,1);askP=async()=>true;
 chk(!unitByUid(scout.uid),'scout dies');
 chk(!unitByUid(yi.uid),'Yi must not gain lone-defender bonus mid-cleanup and survive');
 chk.strictEqual(watcher.loc,1,'attacker conquers after both defenders die');
 console.log('anson reports ok');
})()`)})().catch(e=>{console.error(e);process.exit(1)});
