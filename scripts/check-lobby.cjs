const assert = require('node:assert');
const fs = require('node:fs');
const net = require('../dist/online.js');

/* 後端 URL 一處 config，wss */
assert.equal(net.LOBBY_WS, 'wss://riftbound-lobby.riftbound-hk.workers.dev/lobby');
/* preview 同正式隊列分開 */
assert.equal(net.lobbyVerFor('/riftbound-practice/'), 'v1.9e');
assert.equal(net.lobbyVerFor('/riftbound--practice-preview/'), 'v1.9e-preview');
assert.notEqual(net.lobbyQueueKey('v1.9e', 'set3'),
  net.lobbyQueueKey('v1.9e-preview', 'set3'));
assert.notEqual(net.lobbyQueueKey('v1.9e', 'set2'),
  net.lobbyQueueKey('v1.9e', 'set3'));
assert.equal(net.lobbyWaitText(0), '0:00');
assert.equal(net.lobbyWaitText(65), '1:05');
assert.equal(net.lobbyWaitText(600), '10:00');

/* 遊戲端接線 */
const online = fs.readFileSync('dist/online.js', 'utf8');
const app = fs.readFileSync('dist/app.js', 'utf8');
const index = fs.readFileSync('index.html', 'utf8');
assert(online.includes('new WebSocket(LOBBY_WS)'));
assert(online.includes("t:'hello'") && online.includes("t:'queue'"));
assert(online.includes("msg.t==='matched'"));
assert(online.includes('netCreateRoom({code:msg.code,autoStart:true})'));
assert(online.includes('netJoinRoom(msg.code,{autoStart:true})'));
assert(online.includes('visibilitychange'));
assert(online.includes('lobbyStartPoll') && online.includes("/poll"));
assert(app.includes('lobbyPillHtml()'));
assert(app.includes('lobbyPlayHtml()'));
assert(app.includes('lobbyEnvChanged()'));
assert(index.includes('online.js?rev=net3'));
assert(index.includes('online.css?rev=net2'));

/* Worker 原始碼（如存在）: origin 檢查、hibernation、訊息上限 */
const workerPath = process.env.HOME + '/workspace/riftbound-lobby/worker.js';
if (fs.existsSync(workerPath)) {
  const w = fs.readFileSync(workerPath, 'utf8');
  assert(w.includes('acceptWebSocket'));
  assert(w.includes('setWebSocketAutoResponse'));
  assert(w.includes('dmc-kenneth.github.io'));
  assert(w.includes('MAX_MSG'));
  assert(w.includes('[a-z]?'), 'cleanVer must accept letter suffix like v1.9e');
  assert(w.includes('/poll') && w.includes('/diag'));
  /* presence/matchmaking 不儲存；只有玩家主動提交嘅糾正報告入 SQLite */
  assert(w.includes("CREATE TABLE IF NOT EXISTS reports"), 'reports table');
  assert(w.includes('REPORT_ADMIN_TOKEN') && w.includes('adminOk'), 'admin token guard');
  assert(w.includes('MAX_REPORT_BYTES') && w.includes('REPORT_RATE_LIMIT'), 'report caps');
  assert(!w.includes('REPORT_ADMIN_TOKEN ='), 'no hardcoded admin token');
}
console.log('PASS lobby: config, preview/formal queue split, wait text, client wiring');
