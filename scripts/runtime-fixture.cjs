const vm=require('vm'),fs=require('fs'),src=fs.readFileSync('dist/runtime/original.js','utf8');
const dummy={style:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},addEventListener(){},removeEventListener(){},querySelector(){return null},querySelectorAll(){return []},getBoundingClientRect(){return {left:0,right:0,top:0,bottom:0,width:0,height:0}},appendChild(){},setAttribute(){},remove(){},children:[]};
const doc={...dummy,documentElement:dummy,body:dummy,getElementById:()=>dummy,querySelector:()=>dummy,createElement:()=>({...dummy}),hidden:false};
const context={console,document:doc,navigator:{},location:{protocol:'https:',href:'https://test.invalid'},localStorage:{getItem:()=>null,setItem(){}},setTimeout:(cb)=>0,clearTimeout(){},setInterval(){},clearInterval(){},performance:{now:()=>0},requestAnimationFrame:()=>0,cancelAnimationFrame(){},addEventListener(){},removeEventListener(){},matchMedia:()=>({matches:false,addEventListener(){}}),innerWidth:390,innerHeight:844,URL,URLSearchParams,TextEncoder,TextDecoder,atob,btoa,structuredClone};
let rng=0xced8123;context.Math=Object.create(Math);context.Math.random=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296};
context.window=context;context.globalThis=context;vm.createContext(context);
vm.runInContext(src,context,{filename:'original.js'});
const run=code=>vm.runInContext(code,context,{filename:'fixture.js'});
run(`
render=()=>{}; animSpeed="instant";animSleep=async()=>{};sfx=()=>{};auInit=()=>{};
fxDrawFlight=()=>{};fxPlayFlight=async()=>({});fxPhaseBanner=()=>{};fxFocusPass=()=>{};fxScoreFloat=()=>{};fxDamageNum=()=>{};fxFly=()=>{};fxSpellToTrash=()=>{};playCutscene=async()=>{};showPlayFx=()=>{};playFromRect=()=>null;broadcastPlayFx=()=>{};showToast=()=>{};
ask=async html=>{let m=String(html).match(/answer\(([^)]+)\)/);if(!m)return null;let v=m[1];if(v==="true")return true;if(v==="false")return false;if(/^['"]/.test(v))return v.slice(1,-1);if(v==="null")return null;return Number(v)||null};
askP=async(pi,html)=>ask(html);
const auditCards=Object.values(CARDS);
const basicUnits=auditCards.filter(c=>c.type==="unit"&&!c.fx.length);
const basicUnit=(n)=>basicUnits[n%basicUnits.length]?.id||"ogn003";
const basicGear=auditCards.find(c=>c.type==="gear"&&c.tags.includes("Equipment")).id;
function auditReset(rich=true,other=false){
 newGame(PRESETS[0],PRESETS[1],{first:0});G.turn=0;G.turnNo=5;G.phase="main";G.bfs=[{id:"ognbf275",controller:null},{id:"ognbf276",controller:null}];
 G.players.forEach((p,i)=>{p.isAI=true;p.legend=LEGENDS.viktor;p.score=2;p.xp=rich?12:0;p.turnsTaken=5;
 p.hand=[];p.units=[];p.gear=[];p.trash=[];p.banished=[];p.hidden={};p.mainDeck=Array.from({length:30},(_,j)=>basicUnit(j));
 p.runes=Object.keys(DOM).flatMap(domain=>[{domain,ready:true},{domain,ready:true}]);p.runeDeck=Object.keys(DOM).flatMap(d=>[d,d]);
 p.energyPool=rich?18:0;p.powerPool={any:rich?12:0};p.playedThisTurn=rich?2:0;
 if(rich){p.hand=[basicUnit(2),basicUnit(3),basicUnit(4)];p.trash=[basicUnit(5),basicUnit(6),basicGear];p.gear=[{cardId:basicGear,ready:true,attached:null,might:1}];
 for(let j=0;j<4;j++){const u=spawnToken(i,j===0?"bird":j===1?"sprite":"recruit",j<2?"base":j===2?i:"base",j!==1);u.tokenMight=j===0?6:j===1?2:j===2?3:1;u.buffs=j===1?1:0}
 }});
 G.bfs.forEach((b,i)=>b.controller=rich?i:null);G.pendingConquer=[];G.pendingTriggers=[];G.log=[];G.over=false;
}
function auditState(){
 const bad=[];
 G.players.forEach((p,i)=>{
 for(const z of ["hand","mainDeck","trash","banished"])for(const id of p[z])if(!CARDS[id])bad.push("invalid "+z+":"+id);
 for(const u of p.units){if(u.owner!==i)bad.push("wrong unit owner");if(!u.token&&!CARDS[u.cardId])bad.push("invalid unit");if(!Number.isFinite(might(u)))bad.push("invalid might");if(u.loc!=="base"&&(!Number.isInteger(u.loc)||!G.bfs[u.loc]))bad.push("invalid location");if(!Number.isFinite(u.damage))bad.push("invalid damage")}
 p.runes.forEach(r=>{if(!DOM[r.domain])bad.push("invalid rune")});if(p.gold<0||p.goldExh<0||p.xp<0)bad.push("negative resources");
 for(const g of p.gear){if(!CARDS[g.cardId])bad.push("invalid gear");if(g.attached&&!unitByUid(g.attached))bad.push("orphan gear")}
 });if(new Set(allUnits().map(u=>u.uid)).size!==allUnits().length)bad.push("duplicate uid");
 return bad;
}
`);
module.exports={run,context};
