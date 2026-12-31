// 第三彈戰場卡圖（unlbf*）連巴龍巢穴／草叢係直向存檔，戰場槽必須旋轉 -90 度，
// 否則左邊（玩家牌組）戰場成張打直，右邊（AI 第一／二彈）正常。
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const duel=fs.readFileSync(path.join(root,'dist/duel.js'),'utf8');
const css=fs.readFileSync(path.join(root,'dist/live-rules.css'),'utf8');
const catalog=fs.readFileSync(path.join(root,'dist/catalog.js'),'utf8');
const fail=m=>{throw new Error('field-art-orientation: '+m)};
// 所有第三彈戰場 id 都要俾 portraitFieldArt 覆蓋
const unl=[...new Set([...catalog.matchAll(/"(unlbf\d+)":/g)].map(m=>m[1]))];
if(unl.length<15)fail('expected >=15 unlbf battlefields, got '+unl.length);
if(!/const portraitFieldArt=id=>\/\^unlbf\/\.test\(id\)\|\|id==='baronpit'\|\|id==='brushbf'/.test(duel))
  fail('portraitFieldArt predicate missing unlbf/baronpit/brushbf');
if(!duel.includes("portraitFieldArt(f.id)?'field-portrait '"))fail('field button does not tag portrait art');
if(!duel.includes("querySelectorAll('.field.field-portrait')"))fail('layoutPieces does not size portrait field art');
if(!duel.includes("rotate(-90deg)"))fail('layoutPieces does not rotate portrait field art -90deg');
if(!css.includes('.field.field-portrait img')||!css.includes('rotate(-90deg)'))
  fail('live-rules.css missing portrait field rotation fallback');
// 橫向戰場（第一／二彈）唔可以俾 predicate 誤中
const portraitFieldArt=id=>/^unlbf/.test(id)||id==='baronpit'||id==='brushbf';
for(const id of ['warcamp','ognbf275','sfdbf208','grove','monastery'])
  if(portraitFieldArt(id))fail(id+' is landscape art but tagged portrait');
for(const id of [...unl,'baronpit','brushbf'])
  if(!portraitFieldArt(id))fail(id+' is portrait art but not tagged');
console.log('PASS field-art-orientation');
