if(!process.env.AIASSIGN_CHILD){require('node:child_process').execFileSync(process.execPath,[__filename],{env:{...process.env,AIASSIGN_CHILD:'1'},stdio:'inherit'});module.exports={};return;}
const assert=require('node:assert');const {run,context}=require('./runtime-fixture.cjs');context.assert=assert;context.process=process;
run(`(async()=>{
 const mk=(cardId,owner,temp=0)=>{const u={uid:uidSeq++,cardId,owner,loc:0,ready:true,damage:0,buffs:0,temp,equip:0,stunned:false};P(owner).units.push(u);return u};
 const reset=()=>{auditReset(true);G.players.forEach(p=>{p.units=[];p.gear=[];p.hand=[];p.trash=[];p.hidden={};p.championZone=null;p.score=0});P(0).isAI=false;P(1).isAI=true;G.turn=1;G.phase='main';G.combat=null;G.log=[];busy=false};
 // pool 4 vs 6 & 3: kill the 3, chip 1 on the 6 (old AI wasted all 4 on the 6)
 reset();const big=mk('watchful',0,5),small=mk('watchful',0,2);
 let r=await assignDamage(1,[big,small],4,'atk');
 assert.equal(r[small.uid],3,'AI kills killable unit first');assert.equal(r[big.uid],1,'leftover chips big unit');
 // tank first: pool 4 vs tank 6 & normal 3 -> all into tank, normal untouched
 reset();const tank=mk('ogn240',0,1),norm=mk('watchful',0,2);
 r=await assignDamage(1,[tank,norm],4,'atk');
 assert.equal(r[tank.uid],4,'tank absorbs first');assert(!r[norm.uid],'normal untouched behind tank');
 // pool 7 vs 5,3,3: kill both 3s (value 6) over killing the 5
 reset();const a=mk('watchful',0,4),b=mk('watchful',0,2),c=mk('watchful',0,2);
 r=await assignDamage(1,[a,b,c],7,'atk');
 assert.equal(r[b.uid],3);assert.equal(r[c.uid],3);assert.equal(r[a.uid],1,'leftover chips the 5');
 // assigned-last: pool 4 vs normal 6 & backline 2 -> cannot skip to backline
 reset();const n2=mk('watchful',0,5),back=mk('ogn068',0,0);
 r=await assignDamage(1,[n2,back],4,'atk');
 assert.equal(r[n2.uid],4,'normal tier first');assert(!r[back.uid],'backline last');
 // damaged unit: lethal counts existing damage
 reset();const hurt=mk('watchful',0,5);hurt.damage=4;const fresh=mk('watchful',0,2);
 r=await assignDamage(1,[hurt,fresh],3,'atk');
 assert.equal(r[hurt.uid],2,'finishes damaged big unit');assert.equal(r[fresh.uid],1,'leftover chips fresh');
 console.log('ai assign checks passed');
})()`);
