if(!process.env.REVEAL_DUP_TEST_CHILD){require('node:child_process').execFileSync(process.execPath,[__filename],{env:{...process.env,REVEAL_DUP_TEST_CHILD:'1'},stdio:'inherit'});module.exports={};return;}
const assert=require('node:assert');
const {run,context}=require('./runtime-fixture.cjs');
context.assert=assert;context.process=process;
run(`
(async()=>{
 const reset=()=>{auditReset(true);G.players.forEach((p,i)=>{p.units=[];p.gear=[];p.hand=[];p.trash=[];p.hidden={};p.isAI=false;p.gold=0;p.goldExh=0;p.championZone=null;p.score=0;p.banished=[];p.banishedSpells=[];p.playedThisTurn=0;
   p.runes=Object.keys(DOM).flatMap(domain=>[{domain,ready:true},{domain,ready:true}]);p.energyPool=0;p.powerPool={}});
  G.combat=null;G.focus=null;G.turn=0;G.phase='main';G.log=[];G.bfs.forEach(b=>b.controller=null);
  askP=async(pi,html)=>{const h=String(html);
   if(h.includes('重複'))return false;
   const m=h.match(/answer\\(([^)]+)\\)/);if(!m)return null;const v=m[1];
   if(v==='true')return true;if(v==='false')return false;
   if(/^['"]/.test(v))return v.slice(1,-1);if(v==='null')return null;return Number(v)||null};};

 // 1) Report R-J5HHGQUJ: Void Rush (sfd188) reveals two Soaring Scouts,
 //    plays one; the unplayed copy must be drawn ("Draw any you did not
 //    play this way"), not left on top of the deck.
 reset();P(0).mainDeck=['ogn003','ogn003','soaring','soaring'];
 await FULL_SPELL.sfd188(0);
 assert.equal(P(0).units.filter(u=>u.cardId==='soaring').length,1,'one Scout played');
 assert.deepEqual(P(0).hand,['soaring'],'unplayed duplicate Scout drawn to hand');
 assert.deepEqual(P(0).mainDeck,['ogn003','ogn003'],'both Scouts left the deck');

 // 2) Same reveal shape with recycle instead of draw (Rek'Sai legend /
 //    Swarm Queen via revealPlayTop): unplayed duplicate is recycled to
 //    the bottom, not left on top.
 reset();P(0).mainDeck=['ogn003','ogn003','soaring','soaring'];
 await revealPlayTop(0,2,{title:'test'});
 assert.equal(P(0).units.filter(u=>u.cardId==='soaring').length,1,'one Scout played (recycle)');
 assert.equal(P(0).mainDeck[0],'soaring','unplayed duplicate recycled to bottom');
 assert.equal(P(0).mainDeck.length,3,'no card lost or duplicated (recycle)');

 // 3) Look-top pick-one recycle-the-rest spells (e.g. sfd122): picking a
 //    duplicated card must recycle the other copy, not delete it.
 reset();P(0).mainDeck=['ogn003','ogn003','soaring','soaring'];
 await FULL_SPELL.sfd122(0);
 assert.deepEqual(P(0).hand,['soaring'],'picked Scout drawn');
 assert.equal(P(0).mainDeck[0],'soaring','other Scout recycled to bottom, not deleted');
 assert.equal(P(0).mainDeck.length,3,'no card lost or duplicated (sfd122)');

 console.log('Reveal duplicate-copy checks passed');
})().catch(e=>{console.error(e);process.exit(1)});
`);
