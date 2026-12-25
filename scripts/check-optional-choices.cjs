if(!process.env.OPT_CHILD){require('node:child_process').execFileSync(process.execPath,[__filename],{env:{...process.env,OPT_CHILD:'1'},stdio:'inherit'});module.exports={};return;}
const assert=require('node:assert');const {run,context}=require('./runtime-fixture.cjs');context.assert=assert;context.process=process;
run(`(async()=>{
 const mk=(cardId,loc,owner,temp=0)=>{const u={uid:uidSeq++,cardId,owner,loc,ready:true,damage:0,buffs:0,temp,equip:0,stunned:false};P(owner).units.push(u);return u};
 const reset=()=>{auditReset(true);G.players.forEach(p=>{p.units=[];p.gear=[];p.hand=[];p.trash=[];p.hidden={};p.isAI=false;p.championZone=null;p.score=0;p.energyPool=0;p.powerPool={};p.gold=0;p.goldExh=0;p.legendReady=true});
  G.turn=0;G.phase='main';G.combat=null;G.log=[];G.pendingTriggers=[];busy=false};
 // Karma: player chooses buff target (not auto strongest)
 reset();mk('karma','base',0);const weak=mk('watchful','base',0),strong=mk('fioraWorthy','base',0);
 let oldAsk=askP;let answers=[weak.uid];askP=async()=>answers.shift();
 await onRecycle(0,1);askP=oldAsk;
 assert.equal(weak.buffs,1,'karma buffs chosen unit');assert.equal(strong.buffs,0,'not auto strongest');
 // Fiora Worthy: decline paying Order
 reset();mk('fioraWorthy','base',0);const mighty=mk('watchful','base',0,4);mighty.ready=false;
 P(0).runes=[{domain:'Order',ready:true}];
 answers=[false];askP=async()=>answers.shift();
 await mightyCheck(mighty,false);askP=oldAsk;
 assert.equal(mighty.ready,false,'declined: unit stays exhausted');
 assert.equal(P(0).runes[0].ready,true,'declined: rune not spent');
 // Adaptatron conquer: decline destroying gear
 reset();const ad=mk('adaptatron',0,0);const g={uid:uidSeq++,cardId:'longSword',attached:null,might:2};P(0).gear.push(g);
 G.bfs[0].controller=0;
 answers=[false];askP=async()=>answers.shift();
 await conquerTriggers(0,0,true);askP=oldAsk;
 assert.equal(P(0).gear.length,1,'declined: gear kept');assert.equal(ad.buffs,0,'no buff');
 // Salvage: may kill ANY gear, including opponent's (report R-NAKWSJ65)
 reset();const eg={uid:uidSeq++,cardId:'longSword',attached:null,might:2};P(1).gear.push(eg);
 P(0).mainDeck=['watchful','watchful','watchful'];
 answers=[0];askP=async()=>answers.shift();
 await resolveSpell(0,CARDS.salvage,{});askP=oldAsk;
 assert.equal(P(1).gear.length,0,'salvage kills enemy gear');
 assert.ok(P(1).trash.includes('longSword'),'enemy gear to owner trash');
 // AI Incinerate: hits intended enemy at contested bf, not own unit elsewhere (reports R-DU36XHQY/R-C8JS9SXM)
 reset();P(1).isAI=true;const ownStrong=mk('watchful',0,1,3);const foeWeak=mk('watchful',1,0);
 await resolveSpell(1,CARDS.ogs003,{target:foeWeak});
 assert.equal(foeWeak.damage,2,'AI hits preferred enemy');
 assert.equal(ownStrong.damage,0,'AI does not hit own unit');
 // Reaction window: unaffordable Defy shown disabled with reason, not silent (Hang 2026-12-25)
 reset();P(0).hand=['defy'];P(0).runes=[{domain:'Order',ready:true},{domain:'Order',ready:true}];
 let seen='';askP=async(pi,html)=>{seen=html;return null};
 const countered=await reactionWindow(1,CARDS.hiddenBlade);askP=oldAsk;
 assert.equal(countered,false,'pass: spell resolves');
 assert.ok(seen.includes('抗爭')&&seen.includes('缺止靜符能'),'window shows Defy disabled: missing Calm power');
 // Reaction window shows spell target before player decides (Hang 2026-12-25 Smoke Screen)
 reset();P(0).hand=['defy'];P(0).runes=[{domain:'Calm',ready:true},{domain:'Calm',ready:true}];
 const victim=mk('watchful',0,0);
 seen='';askP=async(pi,html)=>{seen=html;return null};
 await reactionWindow(1,CARDS.smoke,victim);askP=oldAsk;
 assert.ok(seen.includes('目標')&&seen.includes(unitName(victim)),'window names the target unit');
 // AI must not treat Deathgrip (sacrifice own unit) as removal (R-Y6T98GBY)
 reset();P(1).isAI=true;P(1).hand=['sfd163'];
 P(1).runes=[{domain:'Order',ready:true},{domain:'Order',ready:true},{domain:'Order',ready:true}];
 const sand=mk('watchful',0,1),big=mk('watchful',0,1);big.temp=5;
 const foeU=mk('watchful',0,0);
 const acted=await aiShowdown(1,0);
 assert.equal(acted,false,'AI does not cast Deathgrip as removal');
 assert.ok(P(1).units.includes(sand),'own unit not sacrificed');
 console.log('optional choice checks passed');
})()`);
