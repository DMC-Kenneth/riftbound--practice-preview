const fs=require('node:fs'),vm=require('node:vm'),zlib=require('node:zlib'),assert=require('node:assert')
const s=fs.readFileSync('dist/db.js','utf8')
vm.runInNewContext(s+'\n'+fs.readFileSync('dist/catalog.js','utf8')+`
for(let d of DECKS){
 assert.equal(Object.values(d.list).reduce((a,b)=>a+b),40)
 for(let k of [...Object.keys(d.list),...d.fields,d.hero])assert(DB[k]&&fs.existsSync("dist/art/"+k+".webp"),k)
 assert(fs.existsSync("dist/art/l-"+d.id+".webp"))
}
console.log(DECKS.length+" decks, "+Object.keys(DB).length+" card entries")
`,{fs,assert,console})
assert(WebAssembly.validate(zlib.gunzipSync(fs.readFileSync('dist/kernel.bin'))))
for(let k of ['app','duel','db','forge'])new vm.Script(fs.readFileSync('dist/'+k+'.js','utf8'))
console.log('JS, assets, and compressed WebAssembly valid')
for(const asset of ['cartography','vault'])assert(fs.statSync('dist/art/'+asset+'.webp').size>1000)
assert(fs.readFileSync('dist/duel.js','utf8').includes("'forge.pck':"+fs.statSync('dist/forge.pck').size))
assert(fs.readFileSync('engine/assets/cartography.webp').equals(fs.readFileSync('dist/art/cartography.webp')))
console.log('Illustrated arena and Godot PCK size verified')
const storage=new Map([['fu-wen-zhan-chang-lian-xi:my-decks:v1','original-unchanged']])
const context={fs,assert,console,btoa,atob,escape,unescape,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}}
const catalog=fs.readFileSync('dist/catalog.js','utf8')
const builder=fs.readFileSync('dist/builder.js','utf8')
vm.runInNewContext(s+'\n'+catalog+'\n'+builder+`
let level=3,me=0,foe=1,en=false,notice='',testCode=''
const tr=(a,b)=>en?b:a,go=()=>{},notify=x=>notice=x,$=()=>({value:testCode})
assert.equal(Object.keys(CARDS).length,658)
assert.equal(Object.keys(LEGENDS).length,40)
for(const k of Object.keys(DB))assert(fs.existsSync('dist/art/'+k+'.webp'),k)
for(let i=0;i<presetCount;i++)assert.equal(validateDeck(record(i)).length,0)
openBuilder(1) // Viktor: custom copy flow (Jinx copy correctly loses banned precon exception)
draft.name='Check custom'
assert.equal(sum(draft.cards),40)
buildZone='side'
const next=Object.values(CARDS).find(c=>addAllowed(c))
assert(next)
draft.side[next.id]=1
assert.equal(validateDeck(draft).length,0)
saveDraft(true)
assert.equal(myDecks.length,1)
assert.equal(DECKS[me].name,'Check custom')
myDecks=[];syncCustom();readCustom()
assert.equal(myDecks[0].side[next.id],1)
testCode=deckCode({app:'riftbound-practice',v:1,env:'set3',decks:[{...record(1),id:'original-import-test',name:'Imported from original'}]})
importCodes()
assert.equal(myDecks.length,2)
assert.equal(myDecks[1].name,'Imported from original')
assert.equal(localStorage.getItem('fu-wen-zhan-chang-lian-xi:my-decks:v1'),'original-unchanged')
console.log('Full original catalog, deck validation, independent persistence and original backup import checks passed')
`,context)
const crypto=require('node:crypto')
const runtime=fs.readFileSync('dist/runtime/original.js','utf8')
const provenance=JSON.parse(fs.readFileSync('dist/runtime/source.json','utf8'))
assert.equal(provenance.commit,'755e071')
assert.equal(crypto.createHash('sha256').update(runtime).digest('hex'),provenance.runtime_sha256)
for(const k of ['original','bridge'])new vm.Script(fs.readFileSync('dist/runtime/'+k+'.js','utf8'))
for(const k of ['recruit','sand','sprite','bird','mech','reflection','gold'])assert(fs.statSync('dist/art/token-'+k+'.webp').size>1000)
assert(!runtime.includes('\ninitPersistence();'))
assert(!runtime.includes('\nloadSocial();'))
console.log('Original rule runtime provenance, isolated boot, bridge syntax and token art verified')

require('./scripts/check-focus.cjs')

for(const k of ['runes','runtime/preparation'])new vm.Script(fs.readFileSync('dist/'+k+'.js','utf8'))
for(const asset of ['season-spirit','season-unleashed'])assert(fs.statSync('dist/art/'+asset+'.webp').size>10000)
const runeFn=runtime.match(/function runeSym\(domain\)\{[\s\S]+?\nfunction runeHtml/)[0].replace(/\nfunction runeHtml$/,'')
assert(fs.readFileSync('dist/runes.js','utf8').includes(runeFn))
console.log('Rune glyph provenance, preparation syntax and expansion backgrounds verified')
require('./scripts/check-rules.cjs')
new vm.Script(fs.readFileSync('dist/art-recovery.js','utf8'))
require('./scripts/check-targets.cjs')
require('./scripts/check-charm-cancel.cjs')
require('./scripts/check-official-precons.cjs')
new vm.Script(fs.readFileSync('dist/mulligan.js','utf8'))
const app=fs.readFileSync('dist/app.js','utf8')
const extract=(a,b)=>app.slice(app.indexOf(a),app.indexOf(b,app.indexOf(a)+1))
vm.runInNewContext(s+'\n'+catalog+'\n'+builder+'\n'+extract('const options=','const decklist=')+'\n'+extract('function setLevel(','function swap(')+`
let level=3,me=0,foe=1;const render=()=>{};
assert.deepEqual(JSON.parse(JSON.stringify(DECKS.slice(0,presetCount).map(d=>d.level))),[1,1,1,2,2,1,1,1,1,3,3])
for(let i=0;i<3;i++){
 setLevel(i);const ids=options();assert.equal(ids.length,[7,9,11][i]);assert.equal(DECKS[me].id,['jinx','fiora','vex'][i],'cover legend per set');
 assert(ids.includes(me)&&ids.includes(foe)&&me!==foe)
 for(const j of ids){
  let d=record(j);assert(deckInEnv(d,ENV_ORDER[i]));assert.equal(validateDeck(d).length,0)
  assert(Object.keys(d.cards).every(id=>ENV_DEFS[ENV_ORDER[i]].sets.includes(CARDS[id].set)))
  assert(inEnvCard(CARDS[d.champion],ENV_ORDER[i]));assert(d.bfs.every(id=>inEnvBF(BFS[id],ENV_ORDER[i])))
 }
}
console.log('PASS preset deck classification: 7 / 9 / 11 cumulative legal presets, both selected decks legal in every format')
`,{...context,localStorage:{getItem:()=>null,setItem:()=>{}}})
require('./scripts/check-tutorial.cjs')

require('./scripts/check-online.cjs')

require('./scripts/check-lobby.cjs')

require('./scripts/check-hidden.cjs')

require('./scripts/check-reflection-deathknell.cjs')

require('./scripts/check-ezreal.cjs')

require('./scripts/check-yi-falling-star.cjs')

require('./scripts/check-anson-reports.cjs')

require('./scripts/check-equipment-display.cjs')

require('./scripts/check-builder-grid.cjs')

require('./scripts/check-card-viewer.cjs')

require('./scripts/check-correction-mode.cjs')

require('./scripts/check-ai-spell-reports.cjs')
require('./scripts/check-player-reports-2.cjs')
require('./scripts/check-riposte.cjs')
require('./scripts/check-ai-assign.cjs')
require('./scripts/check-azir-weaponmaster.cjs')
require('./scripts/check-optional-choices.cjs')
require('./scripts/check-editor-keyboard.cjs')

require('./scripts/check-broker.cjs')
require('./scripts/check-chain-control-repeat.cjs')
require('./scripts/check-phoenix-spell-kill.cjs')
require('./scripts/check-reveal-duplicates.cjs')

require('./scripts/check-forge-gauntlets-move.cjs')

require('./scripts/check-champion-ambush.cjs')

require('./scripts/check-field-art-orientation.cjs')
