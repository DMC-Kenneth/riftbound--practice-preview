if(!process.env.PHOENIX_TEST_CHILD){require('node:child_process').execFileSync(process.execPath,[__filename],{env:{...process.env,PHOENIX_TEST_CHILD:'1'},stdio:'inherit'});module.exports={};return;}
const assert=require('node:assert');
const {run,context}=require('./runtime-fixture.cjs');
context.assert=assert;context.process=process;
run(`
(async()=>{
 const mk=(cardId,loc,owner)=>{const u={uid:uidSeq++,cardId,owner,loc,ready:true,damage:0,buffs:0,temp:0,equip:0,stunned:false};P(owner).units.push(u);return u};
 const reset=()=>{auditReset(true);G.players.forEach((p,i)=>{p.units=[];p.gear=[];p.hand=[];p.trash=[];p.hidden={};p.isAI=false;p.gold=0;p.goldExh=0;p.championZone=null;p.score=0;p.banished=[];p.banishedSpells=[];p.playedThisTurn=0;
   p.runes=Object.keys(DOM).flatMap(domain=>[{domain,ready:true},{domain,ready:true}]);p.energyPool=0;p.powerPool={}});
  G.combat=null;G.focus=null;G.turn=0;G.phase='main';G.log=[];G.bfs.forEach(b=>b.controller=null);
  askP=async(pi,html)=>{const h=String(html);
   if(h.includes('不死鳳凰'))return true;
   if(h.includes('剷除弱者')||h.includes('袖劍')||h.includes('消滅'))return pickUid[pi];
   const m=h.match(/answer\\(([^)]+)\\)/);if(!m)return null;const v=m[1];
   if(v==='true')return true;if(v==='false')return false;
   if(/^['"]/.test(v))return v.slice(1,-1);if(v==='null')return null;return Number(v)||null};};
 let pickUid={};

 // 1) Report R-8N7GSUMT: own Cull the Weak kills own Immortal Phoenix.
 //    Core Rules 383.2.c.1: trigger is evaluated after it enters trash,
 //    so it triggers and can be played back from trash.
 reset();const ph=mk('ogn037',0,0);const foe=mk('watchful',0,1);G.bfs[0].controller=0;
 pickUid={0:ph.uid,1:foe.uid};
 await resolveSpell(0,CARDS.cull,{});
 assert(P(0).units.some(u=>u.cardId==='ogn037'),'Phoenix replayed from trash after own Cull the Weak killed it');
 assert(!P(0).trash.includes('ogn037'),'Phoenix left trash when replayed');
 assert.equal(P(1).units.length,0,'opponent unit also killed by Cull');

 // 2) Opponent's Cull the Weak: your kill is not "you kill with a spell",
 //    so a Phoenix already in your trash does not trigger (Judge FAQ).
 reset();mk('watchful','base',0);const foe2=mk('watchful','base',1);P(0).trash=['ogn037'];
 pickUid={0:P(0).units[0].uid,1:foe2.uid};
 await resolveSpell(1,CARDS.cull,{});
 assert(P(0).trash.includes('ogn037'),'Phoenix does not trigger from opponent Cull the Weak');
 assert(!P(0).units.some(u=>u.cardId==='ogn037'),'Phoenix not replayed from opponent Cull');

 // 3) Hidden Blade killing your own Phoenix also triggers it (FAQ example).
 reset();const ph3=mk('ogn037',0,0);G.bfs[0].controller=0;pickUid={0:ph3.uid};
 await resolveSpell(0,CARDS.hiddenBlade,{});
 assert(P(0).units.some(u=>u.cardId==='ogn037'),'Phoenix replayed after Hidden Blade killed it');

 // 4) Two Phoenixes in trash each trigger on one spell kill.
 reset();mk('watchful',0,1);P(0).trash=['ogn037','ogn037'];pickUid={0:P(1).units[0].uid};
 await resolveSpell(0,CARDS.vengeance,{});
 assert.equal(P(0).units.filter(u=>u.cardId==='ogn037').length,2,'each Phoenix in trash triggers separately');

 console.log('Immortal Phoenix spell-kill attribution checks passed');
})().catch(e=>{console.error(e);process.exit(1)});
`);
