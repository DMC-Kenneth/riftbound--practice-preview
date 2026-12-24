const fs=require('fs'),assert=require('assert');
const tut=fs.readFileSync('dist/tutorial.js','utf8');
const orig=fs.readFileSync('dist/runtime/original.js','utf8');
const bridge=fs.readFileSync('dist/runtime/bridge.js','utf8');
const catalog=JSON.parse(tut.match(/const TUT_CATALOG=(\[.*?\]);/s)[1]);
assert.equal(catalog.length,7,'7 chapters');
assert.equal(catalog.reduce((a,c)=>a+c.lessons.length,0),21,'21 lessons');
for(const ch of catalog)for(const lv of ch.lessons){
  assert(orig.includes(`id:"${lv.id}"`),`engine lesson ${lv.id}`);
  assert(lv.objective,`objective ${lv.id}`);
}
assert(tut.includes('fu-wen-zhan-chang-lian-xi:tutorial:v3'),'v3 progress key');
assert(!tut.includes('tutorial:v1')&&!tut.includes('tutorial:v2'),'old progress keys reset');
assert(tut.includes('guide-hl')||fs.readFileSync('dist/tutorial.css','utf8').includes('.guide-hl'),'highlight css');
assert(bridge.includes('startTutorial'),'bridge startTutorial');
assert(bridge.includes('tutorial:'),'snapshot tutorial state');
assert(!fs.readFileSync('dist/app.js','utf8').includes('原版完整教學模式'),'old split removed');
assert(bridge.includes('tut-rpg'),'RPG dialogue intro');
assert(bridge.includes('originalShowdownAction')&&bridge.includes('chapter<3'),'pre-ch4 showdown auto-pass');
assert(tut.includes('promptKind'),'coach hidden on intro modal');
console.log('PASS tutorial catalog 7 chapters / 21 lessons unified, progress keys, guided overlay wiring');

/* VN intro + exact highlight targets audit. */
const css=fs.readFileSync('dist/runtime/bridge.css','utf8');
assert(bridge.includes('tut-vn-char')&&bridge.includes('TUT_ART'),'VN standees');
assert(css.includes('.tut-vn-bg')&&css.includes('100dvh'),'VN full page');
const art=fs.readFileSync('dist/runtime/tut-art.js','utf8');
assert(art.includes('data:image/webp;base64,'),'embedded VN art');
assert(art.length<1200000,'VN art size reasonable: '+art.length);
const targets=JSON.parse(tut.match(/const GUIDE_TARGETS=(\{[\s\S]*?\n\});/)[1].replace(/(cards|units|gear):/g,'"$1":'));
const expect={'setup:1':['stalwart','clockwork'],'enter:0':['stalwart'],'timing:0':['meditation'],'equip:0':['sfd042'],'runes:1':['ogs004']};
for(const [k,v] of Object.entries(expect))assert.deepEqual(targets[k].cards,v,`target ${k}`);
assert(!Object.values(targets).some(t=>(t.cards||[]).includes('meditation')&&t!==targets['timing:0']&&t!==targets['burn:0']),'meditation only where task says so');
for(const k of Object.keys(targets)){
  const [id,step]=k.split(':');
  assert(orig.includes(`id:"${id}"`),`target lesson ${id}`);
  for(const cid of [...(targets[k].cards||[]),...(targets[k].units||[]),...(targets[k].gear||[])])
    assert(orig.includes(`"${cid}"`),`target card ${cid} in engine setups`);
}
assert(tut.includes('guide-on'),'generic glow suppression wiring');
assert(fs.readFileSync('dist/tutorial.css','utf8').includes('.guide-on .hand button.legal:not(.guide-hl)'),'generic glow suppressed css');
console.log('PASS VN dialogue art + exact guided highlight targets');

/* Next-lesson navigation regression: progress persistence + host/runtime sync. */
assert(bridge.includes('TUT_STORE_KEYS')&&bridge.includes('tutLoadProgress()'),'tutorial progress persistence restored in bridge');
assert(bridge.includes('tutSaveProgress()'),'bypass unlock saved');
assert(tut.includes('guideIdx=game.tutorial.idx'),'host guideIdx syncs with runtime lesson （下一課/重玩）');
const duel=fs.readFileSync('dist/duel.js','utf8');
assert(duel.includes("wasTut")&&duel.includes("go('learn')"),'tutorial exit returns to lesson list');
console.log('PASS tutorial next/replay/list navigation + progress persistence');
