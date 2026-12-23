const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const src=fs.readFileSync('dist/runtime/original.js','utf8');
function section(a,b){let i=src.indexOf(a),j=src.indexOf(b,i+1);assert(i>=0&&j>i,a);return src.slice(i,j)}
const code=[section('function locationKey(','/* 過量傷害只屬於'),section('function scopedHiddenOk(','function spellNeedsTarget'), 'const alpha={'+section(' unl192:async pi=>','\n unl198:')+'}', 'const heroic={'+section(' unl155:async pi=>','\n unl168:')+'}'].join('\n');
function fixture({ai=false,answers=[],picks=[],repeat=false}={}){
 const u=(uid,owner,loc,m=2)=>({uid,owner,loc,m,damage:0});
 const units=[u(1,0,'base'),u(2,1,'base'),u(3,1,'base'),u(4,1,'base'),u(5,1,'base'),u(6,0,0),u(7,1,0),u(8,0,1),u(9,1,1),u(10,1,2),u(11,1,0,9)];
 let players=[{isAI:ai},{isAI:false}],logs=[],hits=[],kills=[],moves=[],stuns=[],pays=0,panels=[],legal=[];
 const ctx={G:{bfs:[{id:'a'},{id:'b'},{id:'c'}]},BFS:{a:{zh:'A'},b:{zh:'B'},c:{zh:'C'}},P:i=>players[i],allUnits:()=>units,unitByUid:id=>units.find(u=>u.uid===id),protectedFromChoice:(pi,u)=>u.protected||false,might:u=>u.m,esc:s=>s,unitName:u=>String(u.uid),log:s=>logs.push(s),difficulty:'hard',askP:async(pi,html)=>{panels.push(html);return answers.shift()},askYes:async()=>repeat,
 chooseUnit:async(pi,filter)=>{const list=units.filter(filter);legal.push(list.map(u=>u.uid));if(!list.length)return null;if(ai)return list[0];const id=picks.shift();return list.find(u=>u.uid===id)||null},canPay:()=>true,pay:()=>{pays++},ezOptionalCost:(pi,e,pw)=>[e||0,pw||0],dealDamage:async(u,n)=>{u.damage+=n;hits.push(u.uid)},killUnit:async u=>kills.push(u.uid),moveUnitTo:async(pi,u,d)=>{moves.push(u.uid);u.loc=d},tempMight:async(pi,u,n)=>u.m+=n,stunUnit:async u=>stuns.push(u.uid)};
 vm.createContext(ctx);vm.runInContext(code,ctx);
 return {units,players,logs,hits,kills,moves,stuns,panels,legal,pays:()=>pays,run:s=>vm.runInContext(s,ctx)}
}
(async()=>{
 let f=fixture({answers:['base:1'],picks:[2,3,4]});
 assert.equal(f.run('sameLocation(allUnits()[0],allUnits()[1])'),false);
 await f.run('selectScopedTargets(0,"bellows").then(ids=>resolveScopedTargets(0,"bellows",ids))');
 assert.deepEqual(f.hits,[2,3,4]);assert.equal(f.units[0].damage,0);assert.equal(f.units[4].damage,0);
 assert(f.panels[0].includes('我方基地')&&f.panels[0].includes('敵方基地'));
 f=fixture({answers:['base:0'],picks:[1]});await f.run('selectScopedTargets(0,"bellows").then(ids=>resolveScopedTargets(0,"bellows",ids))');assert.deepEqual(f.hits,[1]);
 f=fixture({answers:[0],picks:[6,7,null]});await f.run('selectScopedTargets(0,"bellows").then(ids=>resolveScopedTargets(0,"bellows",ids))');assert.deepEqual(f.hits,[6,7]);assert(!f.legal[1].includes(6)&&!f.legal[1].includes(8));
 f=fixture({answers:[2],picks:[10]});await f.run('selectScopedTargets(0,"bellows").then(ids=>resolveScopedTargets(0,"bellows",ids))');assert.deepEqual(f.hits,[10]);
 f=fixture({answers:[null]});await f.run('selectScopedTargets(0,"bellows").then(ids=>resolveScopedTargets(0,"bellows",ids))');assert.deepEqual(f.hits,[]);
 f=fixture({ai:true});await f.run('selectScopedTargets(0,"bellows").then(ids=>resolveScopedTargets(0,"bellows",ids))');assert.equal(f.hits.length,3);assert(f.hits.every(id=>f.units.find(u=>u.uid===id).owner===1));
 // Reaction moves two originally selected units elsewhere; never hit the other
 // units at that new location and never select only part of that legal subset.
 f=fixture({answers:[1]});f.units.find(u=>u.uid===6).loc='base';f.units.find(u=>u.uid===7).loc='base';await f.run('resolveScopedTargets(0,"bellows",[6,7,11])');assert.deepEqual(f.hits,[7]);
 f=fixture({answers:[0,1] ,picks:[6,7,null,8,9],repeat:true});
 const prep=await f.run('prepareScopedSpell(0,{id:"bellows"},{})');assert.equal(f.pays(),1);assert.equal(prep.scopedTargets.length,2);assert.equal(f.hits.length,0);
 assert.deepEqual(JSON.parse(JSON.stringify(prep.scopedTargets)),[[6,7],[8,9]]);
 f=fixture({answers:[0],picks:[6,7,8]});await f.run('selectScopedTargets(0,"foxfire").then(ids=>resolveScopedTargets(0,"foxfire",ids))');assert.deepEqual(f.kills,[6,7]);
 f=fixture({answers:[0],picks:[6,8]});await f.run('selectScopedTargets(0,"recall").then(ids=>resolveScopedTargets(0,"recall",ids))');assert.deepEqual(f.moves,[6]);assert.equal(f.units.find(u=>u.uid===8).loc,1);
 f=fixture({picks:[1,2]});await f.run('heroic.unl155(0)');assert.deepEqual(f.stuns,[]);assert.equal(f.units[0].m,2);
 f=fixture({picks:[6,7]});await f.run('heroic.unl155(0)');assert.deepEqual(f.stuns,[7]);
 f=fixture({answers:[1],picks:[8]});await f.run('selectScopedTargets(0,"recall",{fromHidden:true,bf:0}).then(ids=>resolveScopedTargets(0,"recall",ids))');assert.deepEqual(f.moves,[]);assert(!f.panels[0].includes('answer(1)'));
 f=fixture({picks:[1,7,9],answers:[1,1]});await f.run('alpha.unl192(0)');assert.deepEqual(f.hits,[7,9]);assert(!f.legal[1].includes(2)&&!f.legal[2].includes(7));
 console.log('PASS scoped spells: both bases, shared & third battlefield, 0/1/2/3 distinct targets, AI, reaction split, upfront repeat, Fox-Fire, Emperor’s Divide, Heroic Charge');
})().catch(e=>{console.error(e);process.exitCode=1});
