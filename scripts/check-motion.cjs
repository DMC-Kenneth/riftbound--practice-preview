// Simulated frame intervals, not a substitute for Safari device measurements.
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const read=f=>fs.readFileSync(f,'utf8');
const code=read('dist/royal/motion.js'),duel=read('dist/duel.js');
const listeners={},queue=new Map(),draws=[],logs=[],nodes=new Set(),tr=(zh,en)=>zh;
const context=new Proxy({},{get:(o,k)=>o[k]??((...args)=>draws.push([k,...args]))});
let frameId=0;
const doc={hidden:false,querySelector:()=>null,addEventListener:(key,f)=>listeners[key]=f,
 createElement:()=>({style:{},setAttribute(){},getContext:()=>context,remove(){nodes.delete(this)}})};
const c={document:doc,requestAnimationFrame:f=>{queue.set(++frameId,f);return frameId},cancelAnimationFrame:i=>queue.delete(i),
 battle:{hidden:false},engineState:'plate',portrait:true,pieces:{clientWidth:360,clientHeight:450,parentNode:{append:n=>nodes.add(n)}},
 sheet:(title,html)=>logs.push(html),tr,btn:()=>'',royalInput:(...args)=>logs.push(args)};
c.window=c;vm.runInNewContext(code,c);
const motion=c.royalMotionKit;
const step=t=>{const frames=[...queue.values()];queue.clear();frames.forEach(fn=>fn(t))};
for(const rate of [30,60,120]){
 motion.sample('arena');
 for(let i=0;i<=2*rate;i++)step(1000+i*1000/rate);
 motion.report();assert.match(logs.at(-1),new RegExp(rate+' Hz'));
 assert.equal(queue.size,0);
 for(const portrait of [true,false]){
  c.portrait=portrait;
  for(const event of ['score','play','spell','damage','turnMe','turnFoe']){
   draws.length=0;motion.wave(event,25,50);step(500);step(2500);
   assert.equal(nodes.size,1,'stall must not skip whole effect');
   if(event.startsWith('turn'))assert(draws.some(d=>d[0]==='fillRect'));
   else assert.deepEqual(draws.find(d=>d[0]==='translate'),['translate',portrait?520:320,300]);
   for(let i=1;i<=rate;i++)step(2500+i*1000/rate);
   assert.equal(nodes.size,0);assert.equal(queue.size,0)
  }
 }
}
for(const draw of [true,false]){
 const a={x:31,y:280},p={x:190,y:172},b={x:220,y:643};
 const frames=motion.flight(a,p,b,draw);
 assert.equal(frames.length,33);
 for(const f of frames){assert.deepEqual(Object.keys(f),['transform']);assert.doesNotMatch(f.transform,/NaN|Infinity/)}
 for(const [i,v] of [[0,a],[16,p],[32,b]])assert(frames[i].transform.startsWith('translate3d('+v.x+'px,'+v.y+'px,0)'));
}
motion.wave('spell');motion.sample('arena');doc.hidden=true;listeners.visibilitychange();step(10);
assert.equal(nodes.size,0);assert.equal(queue.size,0);
doc.hidden=false;c.engineState='3d';motion.wave('score',75,50);assert.deepEqual(logs.at(-1),['score',8,0]);
assert.equal(nodes.size,0);
vm.runInNewContext(duel.slice(duel.indexOf('const remembered='),duel.indexOf('function cue(')),c);
let writes=0;const host={firstChild:true,set innerHTML(v){writes++}};
c.updateMarkup(host,'x');c.updateMarkup(host,'x');c.updateMarkup(host,'y');assert.equal(writes,2);
host.firstChild=false;c.updateMarkup(host,'y');assert.equal(writes,3);
assert(!duel.includes("pieces.append(f)"));assert(duel.includes('pieces.parentNode.append(f)'));
assert(duel.includes('cancelAnimationFrame(drag.raf)'));
for(const f of ['dist/index.html','index.html']){
 const html=read(f);assert(html.indexOf('royal/motion.js?rev=v20a')>0);
 assert(html.indexOf('royal/motion.js')<html.indexOf('duel.js?rev=v20f-fix1'));
}
for(const f of ['dist/royal/render.js','native-ui/interface.gd']){
 const gfx=read(f);assert(gfx.includes('1e3044fa'));assert(!gfx.includes('138783c0'))
}
const wash=read('dist/royal/wash.svg');assert(wash.includes('#1E3044')&&!wash.includes('#9253dd'));assert(!wash.includes('#18a798'));
console.log('PASS 30/60/120 Hz simulations, 2 orientations, 6 cue types, flight bounds, visibility, HUD reuse and navy wash');
