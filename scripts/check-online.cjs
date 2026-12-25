/* 連線模式接駁測試：房號、握手版本、訊息序列化、檔案接線。
   真 WebRTC 要真機/網絡，呢度唔扮測到。 */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert');
const net=require('../dist/online.js');

/* 房號驗證/正規化/生成 */
assert.equal(net.netNormalizeCode(' k7x-3p9 '),'K7X3P9');
assert(net.netValidCode('K7X3P9'));
assert(net.netValidCode('abcd'));
assert(!net.netValidCode('K7X'));
assert(!net.netValidCode('K7X3P9!'));
assert(!net.netValidCode(''));
assert(!net.netValidCode(null));
let seed=0;const rand=()=>{seed=(seed*9301+49297)%233280;return seed/233280};
for(let i=0;i<200;i++){
 const code=net.netGenCode(rand);
 assert.equal(code.length,6);
 assert(net.netValidCode(code),code);
 assert(!/[01ILO]/.test(code),'no confusing chars: '+code);
}
assert.equal(net.netRoomPeerId('K7X3P9'),'riftbound-hk-room-k7x3p9');

/* 握手版本檢查：同版通過，舊版/唔同版拒絕並講明 */
assert(net.netVersionOk({ver:net.NET_VER,proto:net.NET_PROTO}));
assert.equal(net.netVersionError({ver:net.NET_VER,proto:net.NET_PROTO}),'');
assert(net.netVersionError({}).includes('舊版'));
assert(net.netVersionError({ver:'v2.0',proto:net.NET_PROTO}).includes('v2.0'));
assert(net.netVersionError({ver:net.NET_VER,proto:1}).includes('版本唔同'));
assert(net.netVersionError(null).includes('版本唔同'));

/* 名稱清理（遠端輸入） */
assert.equal(net.netCleanName('<b>阿明</b>','朋友'),'b阿明/b');
assert.equal(net.netCleanName('','朋友'),'朋友');
assert.equal(net.netCleanName('x'.repeat(40)).length,16);

/* 訊息序列化：hello/deck/snapshot 形狀 roundtrip，過大拒絕 */
const hello={t:'hello',ver:net.NET_VER,proto:net.NET_PROTO,name:'Player',
 env:'set3',deck:{name:'測試',legend:'jinx',champion:'jinxRebel',
 cards:{jinxRebel:1},side:{},bfs:['a','b','c'],runes:{Fury:6,Chaos:6}}};
assert.deepEqual(net.netSerializeMsg(hello),hello);
const snap={t:'snapshot',snap:{players:[{hand:['a',null]},{hand:[null,null]}],
 turn:1,log:['x']}};
assert.deepEqual(net.netSerializeMsg(snap),snap);
assert.throws(()=>net.netSerializeMsg({t:'x',data:'y'.repeat(1000000)}),
 /too large/);

/* 檔案接線 */
const index=fs.readFileSync('index.html','utf8');
for(const f of ['online.css?rev=net2','peerjs.min.js?rev=net1',
 'online.js?rev=net3','app.js?rev=announce1','duel.js?rev=stats1'])
 assert(index.includes(f),'index loads '+f);
new vm.Script(fs.readFileSync('dist/peerjs.min.js','utf8'));
assert(fs.statSync('dist/peerjs.min.js').size>50000,'peerjs local file');
const app=fs.readFileSync('dist/app.js','utf8');
assert(app.includes('function online(){return onlinePage()}'));
assert(!app.includes('demoRoom'),'demo room removed');
assert(!app.includes('新版連線尚未移植'),'no more not-ported text');
const online=fs.readFileSync('dist/online.js','utf8');
for(const s of ['netCreateRoom','netJoinRoom','netStartMatch','netToggleReady',
 'netSendChat','netInviteFriend','guest-ready','netVersionError(msg)'])
 assert(online.includes(s),'online.js has '+s);
assert(!online.includes('openClassic'),'online page never jumps to legacy');
const duel=fs.readFileSync('dist/duel.js','utf8');
for(const s of ['netEngineReady','netBattleLeft','netConcede','netChatSheet',
 'runtime/index.html?rev=correct1'])
 assert(duel.includes(s),'duel.js has '+s);
const bridge=fs.readFileSync('dist/runtime/bridge.js','utf8');
for(const s of ['startOnlineHost','startOnlineGuest','beginOnlineMatch',
 'onlineMsg','onOnlineMsg','onlineGuest()','concedeOnline'])
 assert(bridge.includes(s),'bridge.js has '+s);
assert(fs.readFileSync('dist/runtime/index.html','utf8')
 .includes('bridge.js?rev=undofix1'));
/* 規則引擎本體冇改（hash 由 check.js 主體驗證），連線沿用舊狀態機 */
const runtime=fs.readFileSync('dist/runtime/original.js','utf8');
for(const s of ['function buildSnapshot','function applySnapshot',
 'function remoteAsk','window.startOnlineMatch','window.concedeOnline'])
 assert(runtime.includes(s),'original.js keeps '+s);
console.log('PASS online room code, version handshake, message serialization and wiring');
