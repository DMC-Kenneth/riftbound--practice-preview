/* 組牌器揀卡網格：預設放大 3 列、可切換縮細 5 列、記住選擇 */
const fs=require('fs'),path=require('path'),assert=require('assert');
const root=path.join(__dirname,'..');
const builder=fs.readFileSync(path.join(root,'dist/builder.js'),'utf8');
const css=fs.readFileSync(path.join(root,'dist/builder.css'),'utf8');
const index=fs.readFileSync(path.join(root,'index.html'),'utf8');

// 預設放大、localStorage 記住縮細選擇
assert(builder.includes("let buildGrid='large'"),'default large grid');
assert(builder.includes("arcane-royal:builder-grid"),'grid choice persisted');
assert(builder.includes("localStorage.getItem(BUILD_GRID_KEY)==='small'"),'restore small choice');
assert(builder.includes('function setBuildGrid'),'toggle handler');
assert(builder.includes("setBuildGrid(buildGrid==='large'?'small':'large')"),'toggle button wiring');
assert(builder.includes('grid-toggle'),'toggle button class');
assert(builder.includes('builder-cards grid-${buildGrid}'),'grid class on card container');

// 放大 3 列、縮細 5 列；斷點覆蓋大屏手機（440px）
assert(css.includes('.builder-cards.grid-large{grid-template-columns:repeat(3'),'large is 3 columns');
assert(css.includes('.builder-cards.grid-small{grid-template-columns:repeat(5'),'small is 5 columns');
assert(css.includes('@media (max-width:520px) and (orientation:portrait)'),'breakpoint covers large phones');
assert(css.includes('#lobby.builder header,#lobby.builder .format,#lobby.builder nav{display:none}'),'builder uses full screen');
assert(css.includes('.grid-small .buildcard .quantity button'),'small mode compact quantity buttons');
assert(css.includes('.buildcard .quantity{position:absolute'),'card quantity overlay is scoped to build cards');
assert(!css.includes('\n .quantity{position:absolute'),'rune quantity must not inherit card overlay positioning');
assert(css.includes('.config-row .quantity{position:static'),'rune quantity stays inside its row on mobile');
assert(css.includes('.config-row .quantity button{min-width:44px;min-height:44px'),'rune quantity buttons are touch sized');

// cache rev
assert(index.includes('builder.css?rev=runeqty1'),'builder css rev');
assert(index.includes('builder.js?rev=grid1'),'builder js rev');

console.log('PASS builder grid: default 3-col large, 5-col small toggle persisted');
