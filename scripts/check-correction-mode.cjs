/* 半自動糾正模式：標記判錯、capture 局面、手動修正、匯出報告 */
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.join(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const index=read('index.html'),duel=read('dist/duel.js'),app=read('dist/app.js'),
 bridge=read('dist/runtime/bridge.js'),runtimeIndex=read('dist/runtime/index.html'),
 correct=read('dist/correct.js'),css=read('dist/correct.css');

// 接線：index 載入 correct.js/css，HUD ⚑ 掣＋對戰選單＋設定匯出入口
assert(index.includes('correct.js?rev=undostep1')&&index.includes('correct.css?rev=correctui3'),'index loads correction mode');
assert(duel.includes("btn('⚑','correctOpen()'"),'HUD flag button opens correction mode');
assert(duel.includes('半自動糾正（標記判錯/改局面）'),'duel menu entry');
assert(app.includes('corrReportsSheet()')&&app.includes('我提交過嘅報告'),'settings reports entry');
assert(runtimeIndex.includes('bridge.js?rev=undostep2')&&duel.includes("runtime/index.html?rev=correct1"),'bridge cache rev bumped');

// bridge 修正入口：guard（連線/教學/結算/非主階段）＋全部操作種類
assert(bridge.includes('correct(op){'),'bridge exposes correct()');
for(const guard of ['連線模式只記錄糾正','教學模式只記錄糾正','結算/對決進行中','要等你主階段'])
 assert(bridge.includes(guard),'guard: '+guard);
for(const kind of ['damage','buff','ready','stun','move','kill','bounce','score','draw','discard',
 'energy','xp','gold','runeReady','runeExhaust','channel','recycleRune','legendReady','revive','trashToHand'])
 assert(bridge.includes("case '"+kind+"':"),'correct op: '+kind);
assert(bridge.includes("log('【手動糾正】'"),'edits are logged as manual corrections');
assert(bridge.includes("if(op.kind==='score')checkWin()"),'score edit rechecks win');
assert(bridge.includes('corrUndoStack')&&bridge.includes("op.kind==='undo'" )&&bridge.includes("op.kind==='undoAll'"),'manual correction undo stack');
assert(bridge.includes("kind:'action'")&&bridge.includes('undoDepth:corrUndoStack.length'),'game action undo snapshots');
assert(correct.includes('game.undoDepth'),'panel shows game step count');
assert(correct.includes('corrUndo(false)')&&correct.includes('corrUndo(true)')&&correct.includes('回退一步')&&correct.includes('回退全部'),'undo buttons in correction panel');

// host 面板：類別、log 揀選、單位揀選、自由文字、儲存、匯出/複製/清除
for(const s of ['CORR_CATS','corrPickLog','corrPickUnit','corr-note','corrSubmit','corrReportsSheet',
 'corrRetryPending','提交報告','報告已提交','riftbound-lobby.riftbound-hk.workers.dev/reports',
 'arcane-royal:corrections:v1','CORR1.','navigator.clipboard'])
 assert(correct.includes(s),'correct.js has '+s);
for(const sel of ['.corr-chips','.corr-chip','.corr-log','#corr-note','.corr-cols','.corr-flow','.corr-sec','.corr-sec-fix','.corr-tiles','.corr-tile','.corr-stats','.corr-submit'])
 assert(css.includes(sel),'css has '+sel);
// 圖文並茂排版：流程條、四步圖示分區、手動修正工具格突出
for(const s of ['corr-flow','CORR_CAT_ICON','corrSec(1','corrSec(2','corrSec(3','corrSec(4','corr-sec-fix','corrTile','corrPlayerSheet(\'score\')','corrPlayerSheet(\'trash\')','🛠️','📤'])
 assert(correct.includes(s),'correct ui has '+s);
for(const sel of [])
 assert(css.includes(sel),'css has '+sel);

// 功能：capture 局面＋報告文字＋儲存（stub host 全域）
const storage=new Map();
const ctx={
 console,document:{title:'符文戰場 · Arcane Royal v1.9f',querySelector:()=>null},
 localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},
 tr:(a,b)=>a,escapeText:x=>String(x),notify:()=>{},sheet:()=>{},closeSheet:()=>{},btn:(t,f,c)=>'<button>'+t+'</button>',
 formatEnv:'set3',battleOpts:null,frame:null,
 title:k=>({ 'l-jinx':'吉茵珂絲','l-viktor':'維克特','bf1':'戰場甲','bf2':'戰場乙' }[k]||k),
 attachedGear:(pi,uid)=>pi===0&&uid===7?[{cardId:'遊走鞋'}]:[],
 CARDS:{},
 game:{turnNo:5,turn:0,phase:'main',focus:null,victory:8,canAct:true,
  fields:[{id:'bf1',controller:0},{id:'bf2',controller:null}],
  logs:['最新一步','之前一步'],
  players:[
   {legend:'jinx',score:3,hand:[{id:'手牌甲'}],handCount:1,deck:20,runeDeck:6,
    runes:[{ready:true},{ready:false}],xp:2,gold:1,goldExh:0,energy:0,champion:null,
    units:[{uid:7,name:'堅毅普羅',loc:0,might:3,damage:1,buffs:1,ready:false,stunned:false}],
    gear:[{cardId:'遊走鞋',attached:7},{cardId:'布甲',attached:null}],
    hidden:[['暗藏牌'],[]],trash:['棄掉的怪']},
   {legend:'viktor',score:2,hand:[],handCount:4,deck:22,runeDeck:7,
    runes:[{ready:true}],xp:0,gold:0,goldExh:0,energy:0,champion:null,
    units:[],gear:[],hidden:[[],[null]],trash:[]}
  ]}
};
vm.runInNewContext(correct+`(async()=>{
const scene=corrScene();
assert.equal(scene.ver,'v1.9f');assert.equal(scene.env,'set3');assert.equal(scene.mode,'ai');
assert.equal(scene.turnNo,5);assert.equal(scene.players[0].score,3);
assert(scene.players[0].units[0].includes('堅毅普羅')&&scene.players[0].units[0].includes('戰力3'));
assert(scene.players[0].units[0].includes('裝備:遊走鞋'),'scene lists equipment');
assert(scene.players[0].hidden[0].includes('暗藏牌'),'own hidden named');
assert.equal(scene.players[1].hand,'4張(未知)','opponent hand stays hidden');
assert.deepEqual(scene.logs,['之前一步','最新一步'],'logs chronological');
corr={scene,cat:'應該可以翻開暗藏',logPick:'最新一步',unitPick:'',note:'暗藏咗一回合應該俾翻',edits:['分數改為 4'],at:new Date().toISOString()};
let posted=null;
globalThis.fetch=async(url,opts)=>{posted={url,body:JSON.parse(opts.body)};
 return {ok:true,json:async()=>({ok:true,id:'R-TEST123'})}};
await corrSubmit();
const saved=corrLoad();assert.equal(saved.length,1);assert.equal(saved[0].cat,'應該可以翻開暗藏');
assert.equal(saved[0].status,'submitted');assert.equal(saved[0].serverId,'R-TEST123');
assert(posted.url.endsWith('/reports')&&posted.body.clientId===saved[0].clientId,'posted with clientId');
assert.equal(posted.body.scene.players[0].legend,'吉茵珂絲','scene posted');
/* 提交失敗保留本機待重試，之後重試成功 */
globalThis.fetch=async()=>{throw new Error('offline')};
corr={scene,cat:'其他',logPick:'',unitPick:'',note:'第二宗',edits:[],at:new Date().toISOString()};
await corrSubmit();
assert.equal(corrLoad()[1].status,'pending','failed submit kept pending');
globalThis.fetch=async()=>({ok:true,json:async()=>({ok:true,id:'R-TEST456'})});
await corrRetryPending();
assert.equal(corrLoad()[1].status,'submitted');assert.equal(corrLoad()[1].serverId,'R-TEST456');
const text=corrText(saved[0]);
assert(text.includes('【符文戰場糾正報告】v1.9f · 第三彈'));
assert(text.includes('玩家認為正確：暗藏咗一回合應該俾翻'));
assert(text.includes('玩家手動修正：分數改為 4'));
assert(text.includes('JSON碼：CORR1.'));
const decoded=JSON.parse(decodeURIComponent(escape(atob(text.split('CORR1.')[1]))));
assert.equal(decoded.scene.players[0].legend,'吉茵珂絲','JSON code round-trips');
assert(text.length<6000,'report fits in chat: '+text.length);
console.log('PASS correction capture/submit functional ('+text.length+' chars)');
})().catch(e=>{console.error(e);process.exit(1)});`,{...ctx,assert,atob,btoa,escape,unescape,crypto,setTimeout});
console.log('PASS correction mode: marking, scene capture, manual edits, submit wiring');
