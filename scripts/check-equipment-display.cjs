/* 裝備顯示接線：戰場縮圖列、單位詳情裝備清單、長按裝備放大、增益標記 */
const fs=require('fs'),path=require('path'),assert=require('assert');
const root=path.join(__dirname,'..');
const duel=fs.readFileSync(path.join(root,'dist/duel.js'),'utf8');
const css=fs.readFileSync(path.join(root,'dist/live-rules.css'),'utf8');
const index=fs.readFileSync(path.join(root,'index.html'),'utf8');
const bridge=fs.readFileSync(path.join(root,'dist/runtime/bridge.js'),'utf8');
const original=fs.readFileSync(path.join(root,'dist/runtime/original.js'),'utf8');

// bridge 快照要帶 gear.attached（客人快照 clone 保留，host/客人同一條路）
assert(bridge.includes('attached:g.attached||null'),'bridge snapshot carries gear.attached');
assert(original.includes('function snapPlayer'),'guest snapshot keeps full gear clone');

// 戰場：單位底部逐件裝備縮圖＋戰力加成，敵我雙方同一 fig 路徑
assert(duel.includes('const attachedGear=(pi,uid)=>game.players[pi].gear.filter(g=>g.attached===uid)'));
assert(duel.includes('function equipStrip(pi,uid)'));
assert(duel.includes('data-equip-card'),'equip thumb carries card id for long-press zoom');
assert(duel.includes("opts.uid!=null?equipStrip(pi,opts.uid):''"),'fig renders equip strip for units');
assert(duel.includes("tr('裝備','Equipment')+'：'+gear.map"),'aria-label names equipment');

// 詳情：unitMenu 列每件裝備名稱＋完整效果，撳入放大；gearMenu 顯示裝備於邊隻單位
assert(duel.includes('function equipRows(pi,uid)'));
assert(duel.includes('CARDS[g.cardId]?.text'),'equip row shows full card text');
assert(duel.includes('equipRows(pi,uid)'),'unitMenu includes equipment rows');
assert(duel.includes("tr('已裝備於','Equipped on')"),'gear/zone menus label attached host');
assert(duel.includes("closest?.('[data-equip-card]')"),'long-press on equip thumb zooms that equipment');

// 同類標記：增益 chip、雙方 XP
assert(duel.includes('unit-buff'),'buff counter chip on unit');
assert(duel.includes('XP ${p.xp} / ${a.xp}'),'HUD shows both players XP');

// CSS 同 cache rev
for(const sel of ['.equip-strip','.equip-thumb','.equip-more','.unit-buff','.equip-detail'])
 assert(css.includes(sel),'css has '+sel);
assert(index.includes('duel.js?rev=defbonus1')&&index.includes('live-rules.css?rev=defbonus1'),'cache rev bumped');
console.log('PASS equipment display: board thumbs, unit detail rows, long-press zoom, buff/XP marks');
