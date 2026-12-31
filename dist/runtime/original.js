
"use strict";
/* ===== 卡圖圖集：763 張卡圖＋真實卡背（主牌深藍 card-back／符文白 rune-back，
   砌入 atlas-63 空位）共 765 張砌入 64 張 4x3 圖集（assets/atlas-*.webp），
   避免檔案數超上限令分享連結出唔到。cardImg 等回傳透明佔位 + #編號，
   observer 見到就由圖集裁返該卡（560x782，戰場橫卡 560x401）填入 src，
   所有版面/CSS 唔使改。lazy 圖等捲到附近先裁，唔會一次過載晒成個圖庫。 ===== */
const ATLAS_COLS=4,ATLAS_ROWS=3,ATLAS_PER=12,CELL_W=560,CELL_H=782,CELL_LH=401;
const ATLAS_CODES="ogn-001,ogn-002,ogn-003,ogn-004,ogn-005,ogn-006,ogn-008,ogn-009,ogn-010,ogn-011,ogn-012,ogn-013,ogn-014,ogn-015,ogn-016,ogn-017,ogn-018,ogn-019,ogn-020,ogn-021,ogn-022,ogn-023,ogn-024,ogn-025,ogn-026,ogn-027,ogn-028,ogn-029,ogn-030,ogn-031,ogn-032,ogn-033,ogn-034,ogn-035,ogn-036,ogn-037,ogn-038,ogn-039,ogn-040,ogn-041,ogn-043,ogn-044,ogn-045,ogn-046,ogn-047,ogn-048,ogn-049,ogn-050,ogn-051,ogn-052,ogn-053,ogn-054,ogn-055,ogn-056,ogn-057,ogn-058,ogn-059,ogn-060,ogn-061,ogn-062,ogn-063,ogn-064,ogn-065,ogn-066,ogn-067,ogn-068,ogn-069,ogn-070,ogn-071,ogn-072,ogn-073,ogn-074,ogn-075,ogn-076,ogn-077,ogn-078,ogn-079,ogn-080,ogn-081,ogn-082,ogn-083,ogn-084,ogn-085,ogn-086,ogn-087,ogn-088,ogn-090,ogn-091,ogn-092,ogn-093,ogn-094,ogn-095,ogn-096,ogn-097,ogn-098,ogn-099,ogn-100,ogn-101,ogn-102,ogn-103,ogn-104,ogn-105,ogn-106,ogn-107,ogn-108,ogn-109,ogn-110,ogn-111,ogn-112,ogn-113,ogn-114,ogn-115,ogn-116,ogn-117,ogn-118,ogn-119,ogn-120,ogn-121,ogn-122,ogn-123,ogn-124,ogn-125,ogn-127,ogn-128,ogn-129,ogn-130,ogn-131,ogn-132,ogn-133,ogn-134,ogn-135,ogn-136,ogn-137,ogn-138,ogn-139,ogn-140,ogn-141,ogn-142,ogn-143,ogn-144,ogn-145,ogn-146,ogn-147,ogn-148,ogn-149,ogn-150,ogn-151,ogn-152,ogn-153,ogn-154,ogn-155,ogn-156,ogn-157,ogn-158,ogn-159,ogn-160,ogn-161,ogn-162,ogn-163,ogn-164,ogn-165,ogn-167,ogn-168,ogn-169,ogn-170,ogn-171,ogn-172,ogn-173,ogn-174,ogn-175,ogn-176,ogn-177,ogn-178,ogn-179,ogn-180,ogn-181,ogn-182,ogn-183,ogn-184,ogn-185,ogn-186,ogn-187,ogn-188,ogn-189,ogn-190,ogn-191,ogn-192,ogn-193,ogn-194,ogn-195,ogn-196,ogn-197,ogn-198,ogn-199,ogn-200,ogn-201,ogn-202,ogn-203,ogn-204,ogn-205,ogn-206,ogn-207,ogn-208,ogn-209,ogn-210,ogn-211,ogn-212,ogn-213,ogn-215,ogn-216,ogn-217,ogn-218,ogn-219,ogn-220,ogn-221,ogn-222,ogn-223,ogn-224,ogn-225,ogn-226,ogn-227,ogn-228,ogn-229,ogn-230,ogn-231,ogn-232,ogn-233,ogn-234,ogn-235,ogn-236,ogn-237,ogn-238,ogn-239,ogn-240,ogn-241,ogn-242,ogn-243,ogn-244,ogn-245,ogn-246,ogn-247,ogn-248,ogn-249,ogn-250,ogn-251,ogn-252,ogn-253,ogn-254,ogn-255,ogn-256,ogn-257,ogn-258,ogn-259,ogn-260,ogn-261,ogn-262,ogn-263,ogn-264,ogn-265,ogn-266,ogn-267,ogn-268,ogn-269,ogn-270,ogn-275,ogn-276,ogn-277,ogn-278,ogn-279,ogn-280,ogn-281,ogn-282,ogn-283,ogn-284,ogn-285,ogn-286,ogn-287,ogn-288,ogn-289,ogn-290,ogn-291,ogn-292,ogn-293,ogn-294,ogn-295,ogn-296,ogn-297,ogn-298,ogs-001,ogs-002,ogs-003,ogs-004,ogs-005,ogs-006,ogs-007,ogs-008,ogs-009,ogs-010,ogs-011,ogs-012,ogs-013,ogs-014,ogs-015,ogs-016,ogs-017,ogs-018,ogs-019,ogs-020,ogs-021,ogs-022,ogs-023,ogs-024,sfd-001,sfd-002,sfd-003,sfd-004,sfd-005,sfd-006,sfd-007,sfd-008,sfd-009,sfd-010,sfd-011,sfd-012,sfd-013,sfd-014,sfd-015,sfd-016,sfd-017,sfd-018,sfd-019,sfd-020,sfd-021,sfd-022,sfd-023,sfd-024,sfd-025,sfd-026,sfd-027,sfd-028,sfd-029,sfd-030,sfd-031,sfd-032,sfd-033,sfd-034,sfd-035,sfd-036,sfd-037,sfd-038,sfd-039,sfd-040,sfd-041,sfd-042,sfd-043,sfd-044,sfd-045,sfd-046,sfd-047,sfd-048,sfd-049,sfd-050,sfd-051,sfd-052,sfd-053,sfd-054,sfd-055,sfd-056,sfd-057,sfd-058,sfd-059,sfd-060,sfd-061,sfd-062,sfd-063,sfd-064,sfd-065,sfd-066,sfd-067,sfd-068,sfd-069,sfd-070,sfd-071,sfd-072,sfd-073,sfd-074,sfd-075,sfd-076,sfd-077,sfd-078,sfd-079,sfd-080,sfd-081,sfd-082,sfd-083,sfd-084,sfd-085,sfd-086,sfd-087,sfd-088,sfd-089,sfd-090,sfd-091,sfd-092,sfd-093,sfd-094,sfd-095,sfd-096,sfd-097,sfd-098,sfd-099,sfd-100,sfd-101,sfd-102,sfd-103,sfd-104,sfd-105,sfd-106,sfd-107,sfd-108,sfd-109,sfd-110,sfd-111,sfd-112,sfd-113,sfd-114,sfd-115,sfd-116,sfd-117,sfd-118,sfd-119,sfd-120,sfd-121,sfd-122,sfd-123,sfd-124,sfd-125,sfd-126,sfd-127,sfd-128,sfd-129,sfd-130,sfd-131,sfd-132,sfd-133,sfd-134,sfd-135,sfd-136,sfd-137,sfd-138,sfd-139,sfd-140,sfd-141,sfd-142,sfd-143,sfd-144,sfd-145,sfd-146,sfd-147,sfd-148,sfd-149,sfd-150,sfd-151,sfd-152,sfd-153,sfd-154,sfd-155,sfd-156,sfd-157,sfd-158,sfd-159,sfd-160,sfd-161,sfd-162,sfd-163,sfd-164,sfd-165,sfd-166,sfd-167,sfd-168,sfd-169,sfd-170,sfd-171,sfd-172,sfd-173,sfd-174,sfd-175,sfd-176,sfd-177,sfd-178,sfd-179,sfd-180,sfd-181,sfd-182,sfd-183,sfd-184,sfd-185,sfd-186,sfd-187,sfd-188,sfd-189,sfd-190,sfd-191,sfd-192,sfd-193,sfd-194,sfd-195,sfd-196,sfd-197,sfd-198,sfd-199,sfd-200,sfd-201,sfd-202,sfd-203,sfd-204,sfd-205,sfd-206,sfd-207,sfd-208,sfd-209,sfd-210,sfd-211,sfd-212,sfd-213,sfd-214,sfd-215,sfd-216,sfd-217,sfd-218,sfd-219,sfd-220,sfd-221,token-bird,token-gold,token-mech,token-recruit,token-reflection,token-sand,token-sprite,unl-001,unl-002,unl-003,unl-004,unl-005,unl-006,unl-007,unl-008,unl-009,unl-010,unl-011,unl-012,unl-013,unl-014,unl-015,unl-016,unl-017,unl-018,unl-019,unl-020,unl-021,unl-022,unl-023,unl-024,unl-025,unl-026,unl-027,unl-028,unl-029,unl-030,unl-031,unl-032,unl-033,unl-034,unl-035,unl-036,unl-037,unl-038,unl-039,unl-040,unl-041,unl-042,unl-043,unl-044,unl-045,unl-046,unl-047,unl-048,unl-049,unl-050,unl-051,unl-052,unl-053,unl-054,unl-055,unl-056,unl-057,unl-058,unl-059,unl-060,unl-061,unl-062,unl-063,unl-064,unl-065,unl-066,unl-067,unl-068,unl-069,unl-070,unl-071,unl-072,unl-073,unl-074,unl-075,unl-076,unl-077,unl-078,unl-079,unl-080,unl-081,unl-082,unl-083,unl-084,unl-085,unl-086,unl-087,unl-088,unl-089,unl-090,unl-091,unl-092,unl-093,unl-094,unl-095,unl-096,unl-097,unl-098,unl-099,unl-100,unl-101,unl-102,unl-103,unl-104,unl-105,unl-106,unl-107,unl-108,unl-109,unl-110,unl-111,unl-112,unl-113,unl-114,unl-115,unl-116,unl-117,unl-118,unl-119,unl-120,unl-121,unl-122,unl-123,unl-124,unl-125,unl-126,unl-127,unl-128,unl-129,unl-130,unl-131,unl-132,unl-133,unl-134,unl-135,unl-136,unl-137,unl-138,unl-139,unl-140,unl-141,unl-142,unl-143,unl-144,unl-145,unl-146,unl-147,unl-148,unl-149,unl-150,unl-151,unl-152,unl-153,unl-154,unl-155,unl-156,unl-157,unl-158,unl-159,unl-160,unl-161,unl-162,unl-163,unl-164,unl-165,unl-166,unl-167,unl-168,unl-169,unl-170,unl-171,unl-172,unl-173,unl-174,unl-175,unl-176,unl-177,unl-178,unl-179,unl-180,unl-181,unl-182,unl-183,unl-184,unl-185,unl-186,unl-187,unl-188,unl-189,unl-190,unl-191,unl-192,unl-193,unl-194,unl-195,unl-196,unl-197,unl-198,unl-199,unl-200,unl-201,unl-202,unl-203,unl-204,unl-205,unl-206,unl-207,unl-208,unl-209,unl-210,unl-211,unl-212,unl-213,unl-214,unl-215,unl-216,unl-217,unl-218,unl-219,unl-t01,unl-t02,unl-t03,unl-t06,card-back,rune-back".split(",");
const ATLAS_LANDSCAPE=new Set("ogn-275,ogn-276,ogn-277,ogn-278,ogn-279,ogn-280,ogn-281,ogn-282,ogn-283,ogn-284,ogn-285,ogn-286,ogn-287,ogn-288,ogn-289,ogn-290,ogn-291,ogn-292,ogn-293,ogn-294,ogn-295,ogn-296,ogn-297,ogn-298,sfd-207,sfd-208,sfd-209,sfd-210,sfd-211,sfd-212,sfd-213,sfd-214,sfd-215,sfd-216,sfd-217,sfd-218,sfd-219,sfd-220,sfd-221".split(","));
const ATLAS_INDEX=new Map(ATLAS_CODES.map((c,i)=>[c,i]));
const CARD_PLACEHOLDER="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
function atlasPos(code){const i=ATLAS_INDEX.get(code);if(i==null)return null;const p=i%ATLAS_PER;return{sheet:Math.floor(i/ATLAS_PER),col:p%ATLAS_COLS,row:Math.floor(p/ATLAS_COLS)}}
function atlasUrl(sheet){return "assets/atlas-"+String(sheet).padStart(2,"0")+".webp"}
function cardSrc(code){return CARD_PLACEHOLDER+"#"+code}
function cardImg(c){return cardSrc(c.code.toLowerCase())}
function tokenImg(kind){return cardSrc("token-"+kind)}
function legendImg(l){return cardSrc(l.code.toLowerCase())}
function bfImg(b){return cardSrc(b.code.toLowerCase())}
/* 真實符文戰場卡背：主牌深藍漩渦、符文牌白底（同設計反色），全遊戲共用 */
function cardBackImg(kind){return cardSrc(kind==="rune"?"rune-back":"card-back")}
function cardBackHtml(kind,alt){return `<img class="cardbackimg" src="${cardBackImg(kind)}" alt="${alt||"符文戰場卡背"}">`}
function fxBackHtml(){return '<div class="fx-back"><img src="'+cardBackImg()+'" alt=""></div>'}
const atlasSheetCache=new Map(),atlasCropCache=new Map();
function loadAtlasSheet(sheet){
 if(!atlasSheetCache.has(sheet)){
  atlasSheetCache.set(sheet,new Promise((resolve,reject)=>{
   const im=new Image();im.decoding="async";
   im.onload=()=>resolve(im);im.onerror=reject;im.src=atlasUrl(sheet)}));
  /* 圖集解碼佔記憶體，只留最近幾張；裁好嘅卡有 blob 快取，唔使重載 */
  while(atlasSheetCache.size>8)atlasSheetCache.delete(atlasSheetCache.keys().next().value)}
 return atlasSheetCache.get(sheet)}
function cropCardArt(code){
 if(atlasCropCache.has(code))return atlasCropCache.get(code);
 const pos=atlasPos(code);
 const p=!pos?Promise.resolve(null):loadAtlasSheet(pos.sheet).then(im=>{
  const h=ATLAS_LANDSCAPE.has(code)?CELL_LH:CELL_H;
  const cv=document.createElement("canvas");cv.width=CELL_W;cv.height=h;
  cv.getContext("2d").drawImage(im,pos.col*CELL_W,pos.row*CELL_H,CELL_W,h,0,0,CELL_W,h);
  return new Promise(res=>{
   if(cv.toBlob)cv.toBlob(b=>res(b?URL.createObjectURL(b):cv.toDataURL("image/webp",.9)),"image/webp",.9);
   else res(cv.toDataURL("image/webp",.9))})}).catch(()=>null);
 atlasCropCache.set(code,p);return p}
function hydrateCardImg(img){
 const src=img.getAttribute("src")||"";
 if(src.indexOf(CARD_PLACEHOLDER+"#")!==0)return;
 const code=src.slice(CARD_PLACEHOLDER.length+1);
 if(img.dataset.atlasCode===code)return;
 img.dataset.atlasCode=code;
 cropCardArt(code).then(url=>{if(url&&img.dataset.atlasCode===code)img.src=url})}
const cardImgIO=(typeof window!=="undefined"&&"IntersectionObserver" in window)?new IntersectionObserver(es=>{
 es.forEach(e=>{if(e.isIntersecting){cardImgIO.unobserve(e.target);hydrateCardImg(e.target)}})
},{rootMargin:"700px 0px"}):null;
function watchCardImg(img){
 const src=img.getAttribute("src")||"";
 if(src.indexOf(CARD_PLACEHOLDER+"#")!==0)return;
 if(img.loading==="lazy"&&cardImgIO)cardImgIO.observe(img);else hydrateCardImg(img)}
function watchCardImgs(root){
 if(!root||root.nodeType!==1)return;
 if(root.tagName==="IMG")watchCardImg(root);
 if(root.querySelectorAll)root.querySelectorAll("img").forEach(watchCardImg)}
if(typeof document!=="undefined"&&document.documentElement&&typeof MutationObserver!=="undefined")
 new MutationObserver(ms=>{ms.forEach(m=>m.addedNodes.forEach(watchCardImgs))})
  .observe(document.documentElement,{childList:true,subtree:true});
/* 3D 企牌貼圖：先由圖集裁返單卡，再用原本 offset/repeat 裁人物圖區，
   GPU 只載單卡大小，唔使成張圖集上顯存 */
function atlasTexture(code,ox,oy,rx,ry){
 if(!atlasPos(code)||typeof THREE==="undefined")return null;
 const tex=new THREE.Texture();
 tex.repeat.set(rx,ry);tex.offset.set(ox,oy);
 cropCardArt(code).then(url=>{if(!url)return;
  const im=new Image();
  im.onload=()=>{tex.image=im;tex.needsUpdate=true};
  im.src=url});
 return tex}
/* ===== 資料：起源 OGN + 試煉之地 OGS + 鑄魂淬鍊 SFD + 潛能怒放 UNL（219編號：180主牌+12傳奇+12專屬+15戰場）全卡池；UNL 繁中名/卡文跟編年史繁中對照（簡轉繁，卡圖暫用簡中卡面，繁中 2026-12-25 發售）；異畫版同名不重複 ===== */
const DOM={Fury:"狂怒",Calm:"止靜",Mind:"心智",Body:"身軀",Chaos:"渾沌",Order:"秩序"};
const DOMSYM={Fury:"怒",Calm:"靜",Mind:"智",Body:"軀",Chaos:"渾",Order:"序"};
/* id,中文,英文,流派,類型,能量,符能,戰力,時機,卡文,效果碼,標籤,彈,稀有度,編號,裝備戰力,完整效果 */
const RAW=[
["blazing", "烈焰灼魂者", "Blazing Scorcher", "Fury", "unit", 5, 0, 5, "", "急速（額外付1能量+狂怒符能，活躍進場）。", "accel", "Dragon", "OGN", "普通", "OGN-001", 0, 0],
["brazen", "無懼海盜", "Brazen Buccaneer", "Fury", "unit", 6, 0, 5, "", "打出時可棄1張作為額外費用，費用減少2能量。", "brazen", "", "OGN", "普通", "OGN-002", 0, 0],
["chemtech", "生化科技執法者", "Chemtech Enforcer", "Fury", "unit", 2, 0, 2, "", "強攻2。打出時棄1張。", "assault2,discard1", "", "OGN", "普通", "OGN-003", 0, 0],
["cleave", "劈砍", "Cleave", "Fury", "spell", 1, 0, 0, "action", "行動。令一名單位本回合具有強攻3。", "giveAssault3", "", "OGN", "普通", "OGN-004", 0, 0],
["disintegrate", "瓦解怒焰", "Disintegrate", "Fury", "spell", 4, 0, 0, "action", "行動。對戰場一名單位造成3點傷害，若消滅它抽1張。", "dmgBF3killDraw", "", "OGN", "普通", "OGN-005", 0, 0],
["flame", "咬咬燃燒彈", "Flame Chompers", "Fury", "unit", 3, 0, 3, "", "當你棄置我時，可付狂怒符能打出我。", "flame", "", "OGN", "普通", "OGN-006", 0, 0],
["getExcited", "嗨起來！", "Get Excited!", "Fury", "spell", 2, 1, 0, "action", "行動。棄1張，對戰場一名單位造成等同其能量費用的傷害。", "getExcited", "", "OGN", "普通", "OGN-008", 0, 0],
["hextech", "海克斯科技射線", "Hextech Ray", "Fury", "spell", 1, 1, 0, "action", "行動。對戰場一名單位造成3點傷害。", "dmgBF3", "", "OGN", "普通", "OGN-009", 0, 0],
["legionRear", "軍團後衛", "Legion Rearguard", "Fury", "unit", 2, 0, 2, "", "急速（額外付1能量+狂怒符能，活躍進場）。", "accel", "", "OGN", "普通", "OGN-010", 0, 0],
["magma", "熔岩蟲", "Magma Wurm", "Fury", "unit", 8, 1, 8, "", "其他友方單位活躍進場。", "magma", "", "OGN", "普通", "OGN-011", 0, 0],
["noxusHope", "諾克薩斯志士", "Noxus Hopeful", "Fury", "unit", 4, 0, 4, "", "軍團—我費用減少2能量。（若你在本回合打出過其他卡牌，獲得此效果。）", "legionCheap", "", "OGN", "普通", "OGN-012", 0, 0],
["pouty", "氣噗普羅", "Pouty Poro", "Fury", "unit", 2, 0, 2, "", "偏折（對手以法術或異能選擇我須額外付任意符能）。", "deflect", "Poro", "OGN", "普通", "OGN-013", 0, 0],
["ogn014", "蒼穹裂隙", "Sky Splitter", "Fury", "spell", 8, 1, 0, "action", "【行動】 (Play on your turn or in showdowns.) This spell's Energy cost is reduced by the highest Might among units you control. Deal 5 to a unit at a battlefield.", "sp:dmgBF:5", "", "OGN", "普通", "OGN-014", 0, 0],
["farron", "法隆上尉", "Captain Farron", "Fury", "unit", 4, 1, 5, "", "此處其他友方單位具有強攻。", "farron", "", "OGN", "不凡", "OGN-015", 0, 0],
["dangerous", "危險雙人組", "Dangerous Duo", "Fury", "unit", 3, 0, 3, "", "軍團—當你打出我，令一名單位本回合戰力+2。（若你在本回合打出過其他卡牌，獲得此效果。）", "legionBuff2", "", "OGN", "不凡", "OGN-016", 0, 0],
["ogn017", "鋼鐵弩砲", "Iron Ballista", "Fury", "gear", 3, 0, 0, "", "This enters exhausted。 休眠: 對戰場一名單位造成2點傷害。", "gear:dmgBF:2", "", "OGN", "不凡", "OGN-017", 0, 0],
["ogn018", "諾克薩斯破壞者", "Noxus Saboteur", "Fury", "unit", 3, 0, 3, "hidden", "Your opponents' 【暗藏】 cards can't be revealed here.", "hidden", "Trifarian,Noxus", "OGN", "不凡", "OGN-018", 0, 0],
["ragingSoul", "狂怒之魂", "Raging Soul", "Fury", "unit", 4, 0, 4, "", "若你本回合棄過牌，我具有強攻與遊走。", "ragingSoul", "", "OGN", "不凡", "OGN-019", 0, 0],
["scrapyard", "廢料場英雄", "Scrapyard Champion", "Fury", "unit", 5, 1, 5, "", "軍團—當你打出我，棄2張，然後抽2張。（若你在本回合打出過其他卡牌，獲得此效果。）", "legionLoot", "", "OGN", "不凡", "OGN-020", 0, 0],
["ogn021", "烈日巨環", "Sun Disc", "Fury", "gear", 2, 1, 0, "", "休眠: 【軍團】 — The next unit you play this turn enters ready. (Get the effect if you've played another card this turn.)", "", "", "OGN", "不凡", "OGN-021", 0, 0],
["thermo", "熱能光束", "Thermo Beam", "Fury", "spell", 5, 2, 0, "action", "行動。消滅所有裝備。", "killAllGear", "", "OGN", "不凡", "OGN-022", 0, 0],
["ogn023", "無照軍火庫", "Unlicensed Armory", "Fury", "gear", 2, 0, 0, "", "Discard 1, 休眠: Choose a friendly unit. The next time it dies this turn, you may pay 狂怒符能 to recall it exhausted instead. (Send it to base. This isn't a move.)", "", "", "OGN", "不凡", "OGN-023", 0, 0],
["voidSeeker", "虛空探索者", "Void Seeker", "Fury", "spell", 3, 1, 0, "action", "行動。對戰場一名單位造成4點傷害，抽1張。", "dmgBF4draw", "", "OGN", "不凡", "OGN-024", 0, 0],
["ogn025", "盲目怒火", "Blind Fury", "Fury", "spell", 4, 2, 0, "action", "【行動】 (Play on your turn or in showdowns.) Each opponent reveals the top card of their Main Deck. Choose one and banish it, then play it, ignoring its cost. Then recycle the rest.", "", "", "OGN", "稀有", "OGN-025", 0, 0],
["ogn026", "布琳希爾．雷霆之歌", "Brynhir Thundersong", "Fury", "unit", 6, 0, 5, "", "When you play me, opponents can't play cards this turn.", "", "Freljord", "OGN", "稀有", "OGN-026", 0, 0],
["darius", "達瑞斯・特菲利安", "Darius, Trifarian", "Fury", "unit", 5, 1, 5, "", "當你打出本回合第二張牌時，我本回合戰力+2並活躍。", "darius", "Darius", "OGN", "稀有", "OGN-027", 0, 0],
["ogn028", "達瑞文・炫技", "Draven, Showboat", "Fury", "unit", 5, 1, 3, "", "My Might is increased by your points。", "mightPoints", "Draven,Noxus", "OGN", "稀有", "OGN-028", 0, 0],
["fallingStar", "降世星辰", "Falling Star", "Fury", "spell", 2, 2, 0, "", "對一名單位造成3點傷害。對一名單位造成3點傷害。", "fallingStar", "", "OGN", "稀有", "OGN-029", 0, 0],
["jinxDemo", "吉茵珂絲・爆破專家", "Jinx, Demolitionist", "Fury", "unit", 3, 1, 4, "", "急速（額外付1能量+狂怒符能，活躍進場）。強攻2。打出時棄2張。", "accel,assault2,discard2", "Jinx", "OGN", "稀有", "OGN-030", 0, 0],
["ogn031", "怒焰龍怪", "Raging Firebrand", "Fury", "unit", 6, 1, 4, "", "When you play me, the next spell you play this turn costs 5能量 less.", "", "Dragon,Mount Targon", "OGN", "稀有", "OGN-031", 0, 0],
["ogn032", "闇鴉典籍", "Ravenborn Tome", "Fury", "gear", 3, 0, 0, "", "休眠: The next spell you play this turn deals 1 Bonus Damage. (Each instance of damage the spell deals is increased by 1.)", "", "", "OGN", "稀有", "OGN-032", 0, 0],
["ogn033", "勒索", "Shakedown", "Fury", "spell", 2, 1, 0, "reaction", "【反應】 (Play any time, even before spells and abilities resolve.) Choose an enemy unit. Deal 6 to it unless its controller has you draw 2.", "", "", "OGN", "稀有", "OGN-033", 0, 0],
["ogn034", "泰達米爾・野蠻人", "Tryndamere, Barbarian", "Fury", "unit", 7, 2, 8, "", "When I conquer after an attack, if you assigned 5 or more excess damage to enemy units, you score 1 point.", "", "Tryndamere,Freljord", "OGN", "稀有", "OGN-034", 0, 0],
["ogn035", "汎・獵人", "Vayne, Hunter", "Fury", "unit", 4, 1, 2, "", "[Assault 3] (+3 戰力 while I'm an attacker.) If an opponent controls a battlefield, I enter ready. When I conquer, you may pay 1能量 to return me to my owner's hand.", "assault3", "Vayne,Demacia", "OGN", "稀有", "OGN-035", 0, 0],
["vi", "菲艾・破壞", "Vi, Destructive", "Fury", "unit", 2, 1, 3, "", "遊走（可由戰場移動到戰場）。回收棄牌區1張：本回合戰力+1。", "ganking,viPump", "Vi", "OGN", "稀有", "OGN-036", 0, 0],
["ogn037", "不死鳳凰", "Immortal Phoenix", "Fury", "unit", 3, 1, 3, "", "[Assault 2] (+2 戰力 while I'm an attacker.) When you kill a unit with a spell, you may pay 1能量狂怒符能 to play me from your trash.", "assault2", "Spirit", "OGN", "史詩", "OGN-037", 0, 0],
["ogn038", "煉燄飛龍 卡卓格林", "Kadregrin the Infernal", "Fury", "unit", 9, 2, 9, "", "When you play me, draw 1 for each of your 【威猛】 units. (A unit is Mighty while it has 5+ 戰力.)", "", "Dragon,Demacia", "OGN", "史詩", "OGN-038", 0, 0],
["ogn039", "凱莎・生還者", "Kai'Sa, Survivor", "Fury", "unit", 4, 0, 4, "", "【急速】 (You may pay 1能量狂怒符能 as an additional cost to have me enter ready.) When I conquer, draw 1.", "accel", "Kai'Sa,The Void", "OGN", "史詩", "OGN-039", 0, 0],
["ogn040", "狂怒之印", "Seal of Rage", "Fury", "gear", 0, 1, 0, "reaction", "休眠: 反應。 — 產生 狂怒符能。", "gear:gold:1", "", "OGN", "史詩", "OGN-040", 0, 0],
["ogn041", "弗力貝爾・狂怒", "Volibear, Furious", "Fury", "unit", 10, 2, 9, "", "[Deflect 2] (Opponents must pay 任意符能任意符能 to choose me with a spell or ability.) When I attack, deal 5 damage split among any number of enemy units here.", "deflect2", "Volibear,Freljord", "OGN", "史詩", "OGN-041", 0, 0],
["ogn043", "傾城", "Charm", "Calm", "spell", 1, 1, 0, "", "移動一名敵方單位。", "sp:moveEnemyBase", "", "OGN", "普通", "OGN-043", 0, 0],
["clockwork", "發條管理員", "Clockwork Keeper", "Calm", "unit", 2, 0, 2, "", "打出時可額外付止靜符能，抽1張。", "clockwork", "", "OGN", "普通", "OGN-044", 0, 0],
["defy", "抗爭", "Defy", "Calm", "spell", 1, 1, 0, "reaction", "反應。反制一個能量費用4或以下、符能1或以下的法術。", "counterSmall", "", "OGN", "普通", "OGN-045", 0, 0],
["enGarde", "準備應戰", "En Garde", "Calm", "spell", 1, 0, 0, "reaction", "反應。友方單位本回合戰力+1，若為該處你唯一單位再+1。", "enGarde", "", "OGN", "普通", "OGN-046", 0, 0],
["findCenter", "尋得自我", "Find Your Center", "Calm", "spell", 3, 0, 0, "action", "行動。若對手分數距勝利3分內費用減少2。抽1張並休眠導引1符文。", "findCenter", "", "OGN", "普通", "OGN-047", 0, 0],
["meditation", "冥想", "Meditation", "Calm", "spell", 2, 0, 0, "reaction", "反應。可休眠一名友方單位作額外費用，抽2張；否則抽1張。", "meditation", "", "OGN", "普通", "OGN-048", 0, 0],
["playful", "嬉鬧幽靈", "Playful Phantom", "Calm", "unit", 5, 0, 5, "", "", "", "", "OGN", "普通", "OGN-049", 0, 0],
["ogn050", "符文禁錮", "Rune Prison", "Calm", "spell", 2, 1, 0, "action", "行動。 暈眩一名單位。", "sp:stunAny", "", "OGN", "普通", "OGN-050", 0, 0],
["shieldbearer", "日輪持盾者", "Solari Shieldbearer", "Calm", "unit", 3, 0, 2, "", "打出時暈眩一名單位（本回合不造成戰鬥傷害）。", "stunOnPlay", "", "OGN", "普通", "OGN-051", 0, 0],
["stalwart", "堅毅普羅", "Stalwart Poro", "Calm", "unit", 2, 0, 2, "", "堅守（防守時戰力+1）。", "shield1", "Poro", "OGN", "普通", "OGN-052", 0, 0],
["ogn053", "並肩作戰", "Stand United", "Calm", "spell", 3, 0, 0, "action,hidden", "【暗藏】 (Hide now for 任意符能 to react with later for 0能量.) 【行動】 (Play on your turn or in showdowns.) Buff a friendly unit. Buffs give an additional +1 戰力 to friendly units this turn. (To buff a unit, give it a +1 戰力 buff if it doesn't already have one.)", "hidden,sp:buffOther", "", "OGN", "普通", "OGN-053", 0, 0],
["sunlit", "日輝守衛", "Sunlit Guardian", "Calm", "unit", 3, 0, 3, "", "堅守。坦克。", "shield1,tank", "", "OGN", "普通", "OGN-054", 0, 0],
["wielder", "御水者", "Wielder of Water", "Calm", "unit", 3, 0, 2, "", "我單獨進攻或防守時戰力+2。", "wielder", "", "OGN", "普通", "OGN-055", 0, 0],
["adaptatron", "適應器", "Adaptatron", "Calm", "unit", 4, 0, 3, "", "征服時可消滅一件裝備，若如此增益我。", "adaptatron", "", "OGN", "不凡", "OGN-056", 0, 0],
["block", "格擋", "Block", "Calm", "spell", 2, 0, 0, "action,hidden", "暗藏。行動。令一名單位本回合具有堅守3與坦克。", "block,hidden", "", "OGN", "不凡", "OGN-057", 0, 0],
["discipline", "紀律", "Discipline", "Calm", "spell", 2, 0, 0, "reaction", "反應。令一名單位本回合戰力+2，抽1張。", "buff2draw", "", "OGN", "不凡", "OGN-058", 0, 0],
["eclipseHerald", "日蝕使者", "Eclipse Herald", "Calm", "unit", 7, 1, 7, "", "當你暈眩敵方單位時，讓我活躍且本回合戰力+1。", "eclipseHerald", "", "OGN", "不凡", "OGN-059", 0, 0],
["ogn060", "洞察面具", "Mask of Foresight", "Calm", "gear", 2, 0, 0, "", "When a friendly unit attacks or defends alone, give it +1 戰力 this turn.", "", "", "OGN", "不凡", "OGN-060", 0, 0],
["poroHerder", "普羅牧人", "Poro Herder", "Calm", "unit", 3, 1, 3, "", "打出時若你控制普羅，增益我並抽1張。", "poroHerder", "", "OGN", "不凡", "OGN-061", 0, 0],
["ogn062", "增援", "Reinforce", "Calm", "spell", 5, 0, 0, "", "Look at the top 5 cards of your Main Deck. You may banish a unit from among them, then play it, reducing its cost by 5能量. Recycle the remaining cards.", "", "", "OGN", "不凡", "OGN-062", 0, 0],
["ogn063", "靈氣庇護", "Spirit's Refuge", "Calm", "gear", 2, 1, 0, "", "When you play this, buff a friendly unit. (If it doesn't have a buff, it gets a +1 戰力 buff.) Friendly buffed units have 【偏折】 if they didn't already. (Opponents must pay 任意符能 to choose those units with a spell or ability.)", "deflect", "", "OGN", "不凡", "OGN-063", 0, 0],
["windWall", "風牆鐵壁", "Wind Wall", "Calm", "spell", 3, 2, 0, "reaction", "反應。反制一個法術。", "counterAny", "", "OGN", "不凡", "OGN-064", 0, 0],
["wizened", "睿智長者", "Wizened Elder", "Calm", "unit", 4, 0, 4, "", "我受增益時額外戰力+1。", "wizened", "", "OGN", "不凡", "OGN-065", 0, 0],
["ahriAlluring", "阿璃・誘人", "Ahri, Alluring", "Calm", "unit", 5, 1, 4, "", "當我據守時，你得1分。", "ahriHold", "Ahri", "OGN", "稀有", "OGN-066", 0, 0],
["ogn067", "布里茨・漠然", "Blitzcrank, Impassive", "Calm", "unit", 5, 1, 5, "", "【坦克】 (I must be assigned combat damage first.) When you play me to a battlefield, you may move an enemy unit to here. When I hold, return me to my owner's hand.", "tank", "Mech,Blitzcrank,Zaun", "OGN", "稀有", "OGN-067", 0, 0],
["ogn068", "凱特琳・巡邏", "Caitlyn, Patrolling", "Calm", "unit", 3, 1, 3, "", "I must be assigned combat damage last. 休眠: Deal damage equal to my Might to a unit at a battlefield. Use this ability only while I'm at a battlefield.", "", "Caitlyn,Piltover", "OGN", "稀有", "OGN-068", 0, 0],
["ogn069", "背水一戰", "Last Stand", "Calm", "spell", 3, 1, 0, "action", "【行動】 (Play on your turn or in showdowns.) Double a friendly unit's Might this turn. Give it 【瞬息】. (Kill it at the start of its controller's Beginning Phase, before scoring.)", "temporary", "", "OGN", "稀有", "OGN-069", 0, 0],
["ogn070", "狙魔衛士", "Mageseeker Warden", "Calm", "unit", 6, 1, 5, "", "While I'm at a battlefield, opponents can only play units to their base. While I'm at a battlefield, spells and abilities can't ready enemy units and gear.", "", "Demacia", "OGN", "稀有", "OGN-070", 0, 0],
["ogn071", "派對禮物", "Party Favors", "Calm", "spell", 3, 0, 0, "", "Each other player chooses Cards or Runes. For each player that chooses Cards, you and that player each draw 1. For each player that chooses Runes, you and that player each channel 1 rune exhausted.", "", "", "OGN", "稀有", "OGN-071", 0, 0],
["ogn072", "日輪神殿", "Solari Shrine", "Calm", "gear", 3, 0, 0, "", "When you kill a stunned enemy unit, you may exhaust this to draw 1.", "", "", "OGN", "稀有", "OGN-072", 0, 0],
["ogn073", "索娜・和諧", "Sona, Harmonious", "Calm", "unit", 4, 1, 4, "", "While I'm at a battlefield, ready 4 friendly runes at the end of your turn.", "", "Sona,Demacia", "OGN", "稀有", "OGN-073", 0, 0],
["ogn074", "塔里克・保護者", "Taric, Protector", "Calm", "unit", 4, 1, 4, "", "【堅守】 (+1 戰力 while I'm a defender.) 【坦克】 (I must be assigned combat damage first.) Other friendly units here have 【堅守】.", "tank,shield1", "Taric,Mount Targon", "OGN", "稀有", "OGN-074", 0, 0],
["ogn075", "美味茄妖", "Tasty Faefolk", "Calm", "unit", 7, 0, 6, "", "【急速】 (You may pay 1能量止靜符能 as an additional cost to have me enter ready.) 【亡語】 — Channel 2 runes exhausted and draw 1. (When I die, get the effect.)", "accel", "Fae,Bandle City", "OGN", "稀有", "OGN-075", 0, 0],
["yasuoRem", "犽宿・悔恨", "Yasuo, Remorseful", "Calm", "unit", 6, 2, 6, "", "進攻時，對此處一名敵方單位造成等同我戰力的傷害。", "yasuoAtk", "Yasuo", "OGN", "稀有", "OGN-076", 0, 0],
["ogn077", "中婭沙漏", "Zhonya's Hourglass", "Calm", "gear", 2, 0, 0, "hidden", "【暗藏】 (Hide now for 任意符能 to react with later for 0能量.) The next time a friendly unit would die, kill this instead. Recall that unit exhausted. (Send it to base. This isn't a move.)", "hidden", "", "OGN", "稀有", "OGN-077", 0, 0],
["leeAscetic", "李星・苦行僧", "Lee Sin, Ascetic", "Calm", "unit", 5, 1, 5, "", "堅守。休眠：增益我（可有多個增益）。", "shield1,leeAscetic", "Lee Sin", "OGN", "史詩", "OGN-078", 0, 0],
["ogn079", "雷歐娜・狂信者", "Leona, Zealot", "Calm", "unit", 6, 1, 6, "", "If an opponent's score is within 3 points of the Victory Score, I enter ready. Stunned enemy units here have -8 戰力, to a minimum of 1 戰力.", "", "Leona,Mount Targon", "OGN", "史詩", "OGN-079", 0, 0],
["ogn080", "逆轉祕術", "Mystic Reversal", "Calm", "spell", 4, 3, 0, "reaction", "【反應】 (Play any time, even before spells and abilities resolve.) Gain control of a spell. You may make new choices for it.", "", "", "OGN", "史詩", "OGN-080", 0, 0],
["ogn081", "專注之印", "Seal of Focus", "Calm", "gear", 0, 1, 0, "reaction", "休眠: 反應。 — 產生 止靜符能。", "gear:gold:1", "", "OGN", "史詩", "OGN-081", 0, 0],
["ogn082", "白燄衛龍", "Whiteflame Protector", "Calm", "unit", 8, 2, 8, "", "When you play me, give a unit +8 戰力 this turn.", "", "Dragon,Mount Targon", "OGN", "史詩", "OGN-082", 0, 0],
["consult", "追憶過往", "Consult the Past", "Mind", "spell", 4, 0, 0, "reaction,hidden", "暗藏。反應。抽2張。", "draw2,hidden", "", "OGN", "普通", "OGN-083", 0, 0],
["eager", "勤奮的學徒", "Eager Apprentice", "Mind", "unit", 3, 0, 3, "", "我在戰場時，你法術能量費用減少1（最低1）。", "eager", "", "OGN", "普通", "OGN-084", 0, 0],
["ogn085", "彗星墜擊", "Falling Comet", "Mind", "spell", 5, 0, 0, "action", "行動。 對戰場一名單位造成6點傷害。", "sp:dmgBF:6", "", "OGN", "普通", "OGN-085", 0, 0],
["jeweled", "寶飾巨像", "Jeweled Colossus", "Mind", "unit", 5, 0, 5, "", "預見。堅守（防守時戰力+1）。", "vision,shield1", "", "OGN", "普通", "OGN-086", 0, 0],
["lecturing", "約德爾說教魔人", "Lecturing Yordle", "Mind", "unit", 3, 0, 2, "", "坦克（戰鬥傷害須先分配給我）。打出時抽1張。", "tank,draw1", "", "OGN", "普通", "OGN-087", 0, 0],
["megaMech", "超能機甲", "Mega-Mech", "Mind", "unit", 7, 0, 8, "", "", "", "Mech", "OGN", "普通", "OGN-088", 0, 0],
["ogn090", "悔恨之珠", "Orb of Regret", "Mind", "gear", 1, 0, 0, "", "休眠: 令一名單位本回合戰力-1（最低1）。", "gear:debuffAny:1", "", "OGN", "普通", "OGN-090", 0, 0],
["pitCrew", "鬥坑小隊", "Pit Crew", "Mind", "unit", 3, 0, 3, "", "當你打出裝備時，讓我活躍。", "pitCrew", "", "OGN", "普通", "OGN-091", 0, 0],
["ogn092", "怒濤狂鯊砲", "Riptide Rex", "Mind", "unit", 6, 2, 6, "", "When you play me, deal 6 to an enemy unit at a battlefield.", "", "Pirate,Bilgewater", "OGN", "普通", "OGN-092", 0, 0],
["smoke", "隻手遮天", "Smoke Screen", "Mind", "spell", 2, 1, 0, "reaction", "反應。令一名單位本回合戰力-4（最低1）。", "debuff4", "", "OGN", "普通", "OGN-093", 0, 0],
["spriteCall", "精靈召喚", "Sprite Call", "Mind", "spell", 3, 0, 0, "action,hidden", "暗藏。行動。打出活躍的3戰力精靈衍生物（瞬息）。", "spriteTokenSpell,hidden", "", "OGN", "普通", "OGN-094", 0, 0],
["stupefy", "頭暈腦脹", "Stupefy", "Mind", "spell", 1, 0, 0, "reaction", "反應。令一名單位本回合戰力-1（最低1），抽1張。", "debuff1draw", "", "OGN", "普通", "OGN-095", 0, 0],
["watchful", "警戒哨兵", "Watchful Sentry", "Mind", "unit", 2, 0, 1, "", "亡語—抽1張。", "deathDraw", "", "OGN", "普通", "OGN-096", 0, 0],
["ogn097", "爆破毯果妖精", "Blastcone Fae", "Mind", "unit", 2, 1, 2, "hidden", "【暗藏】 (Hide now for 任意符能 to react with later for 0能量.) When you play me, give a unit -2 戰力 this turn, to a minimum of 1 戰力.", "hidden", "Fae,Bandle City", "OGN", "不凡", "OGN-097", 0, 0],
["ogn098", "能量引導", "Energy Conduit", "Mind", "gear", 3, 0, 0, "reaction", "休眠: 【反應】 — 【產生】 1能量. (Abilities that add resources can't be reacted to.)", "", "", "OGN", "不凡", "OGN-098", 0, 0],
["ogn099", "垃圾收集器", "Garbage Grabber", "Mind", "gear", 2, 0, 0, "", "Recycle 3 from your trash, 1能量, 休眠: Draw 1.", "", "", "OGN", "不凡", "OGN-099", 0, 0],
["ogn100", "寶鑄先知", "Gemcraft Seer", "Mind", "unit", 3, 1, 3, "", "【預見】 (When you play me, look at the top card of your Main Deck. You may recycle it.) Other friendly units have 【預見】.", "vision", "Mount Targon", "OGN", "不凡", "OGN-100", 0, 0],
["ogn101", "蘑菇袋", "Mushroom Pouch", "Mind", "gear", 2, 0, 0, "", "At the start of your Beginning Phase, if you control a facedown card at a battlefield, draw 1.", "", "", "OGN", "不凡", "OGN-101", 0, 0],
["ogn102", "傳送救援", "Portal Rescue", "Mind", "spell", 3, 1, 0, "action", "【行動】 (Play on your turn or in showdowns.) Banish a friendly unit, then play it to base, ignoring its cost.", "", "", "OGN", "不凡", "OGN-102", 0, 0],
["ravenStudent", "雷文布魯學徒", "Ravenbloom Student", "Mind", "unit", 2, 0, 2, "", "當你打出法術時，我本回合戰力+1。", "ravenStudent", "", "OGN", "不凡", "OGN-103", 0, 0],
["ogn104", "撤退", "Retreat", "Mind", "spell", 1, 0, 0, "reaction", "【反應】 (Play any time, even before spells and abilities resolve.) Return a friendly unit to its owner's hand. Its owner channels 1 rune exhausted.", "", "", "OGN", "不凡", "OGN-104", 0, 0],
["singularity", "宇宙奇點", "Singularity", "Mind", "spell", 6, 2, 0, "", "對最多兩名單位各造成6點傷害。", "singularity", "", "OGN", "不凡", "OGN-105", 0, 0],
["spriteMother", "精靈之母", "Sprite Mother", "Mind", "unit", 4, 1, 3, "", "打出時，在此處打出一個活躍的3戰力精靈衍生物（瞬息）。", "spriteToken", "", "OGN", "不凡", "OGN-106", 0, 0],
["ogn107", "優等生艾娃", "Ava Achiever", "Mind", "unit", 5, 0, 4, "hidden", "When I attack, you may pay 心智符能 to play a card with 【暗藏】 from your hand here, ignoring its cost.", "hidden", "Bandle City,Yordle", "OGN", "稀有", "OGN-107", 0, 0],
["ogn108", "趨同變異", "Convergent Mutation", "Mind", "spell", 2, 1, 0, "reaction", "【反應】 (Play any time, even before spells and abilities resolve.) Choose a friendly unit. This turn, increase its Might to the Might of another friendly unit.", "", "", "OGN", "稀有", "OGN-108", 0, 0],
["ogn109", "蒙多醫生・專家", "Dr. Mundo, Expert", "Mind", "unit", 8, 2, 6, "", "My Might is increased by the number of cards in your trash. At the start of your Beginning Phase, recycle 3 from your trash.", "mundo", "Dr. Mundo,Zaun", "OGN", "稀有", "OGN-109", 0, 0],
["ogn110", "艾克・回溯", "Ekko, Recurrent", "Mind", "unit", 5, 1, 5, "", "【急速】 (You may pay 1能量心智符能 as an additional cost to have me enter ready.) 【亡語】 — Recycle me to ready your runes. (When I die, get the effect.)", "accel,death:ekkoRecycleReadyRunes", "Ekko,Zaun", "OGN", "稀有", "OGN-110", 0, 0],
["ogn111", "漢默丁格・發明家", "Heimerdinger, Inventor", "Mind", "unit", 3, 1, 3, "", "I have all 休眠 abilities of all friendly legends, units, and gear.", "", "Yordle,Heimerdinger,Piltover", "OGN", "稀有", "OGN-111", 0, 0],
["ogn112", "凱莎・進化", "Kai'Sa, Evolutionary", "Mind", "unit", 6, 1, 6, "", "【遊走】 (I can move from battlefield to battlefield.) When I conquer, you may play a spell from your trash with Energy cost less than your points without paying its Energy cost. Then recycle it. (You must still pay its Power cost.)", "ganking", "Kai'Sa,The Void", "OGN", "稀有", "OGN-112", 0, 0],
["ogn113", "馬爾札哈・狂熱者", "Malzahar, Fanatic", "Mind", "unit", 4, 0, 3, "action", "Kill a friendly unit or gear, 休眠: 【行動】 — 【產生】 任意符能任意符能. (Use on your turn or in showdowns. Abilities that add resources can't be reacted to.)", "", "Malzahar,The Void", "OGN", "稀有", "OGN-113", 0, 0],
["ogn114", "進步日", "Progress Day", "Mind", "spell", 6, 1, 0, "", "抽4張。", "sp:draw:4", "", "OGN", "稀有", "OGN-114", 0, 0],
["ogn115", "光明未來", "Promising Future", "Mind", "spell", 5, 1, 0, "", "Each player looks at the top 5 cards of their Main Deck, chooses one, then recycles the rest. Starting with the next player, each player plays those cards, ignoring Energy costs. (They must still pay Power costs.)", "", "", "OGN", "稀有", "OGN-115", 0, 0],
["ogn116", "千尾守望者", "Thousand-Tailed Watcher", "Mind", "unit", 7, 1, 7, "", "【急速】 (You may pay 1能量心智符能 as an additional cost to have me enter ready.) When you play me, give enemy units -3 戰力 this turn, to a minimum of 1 戰力.", "accel", "Ionia", "OGN", "稀有", "OGN-116", 0, 0],
["viktorInnov", "維克特・創新者", "Viktor, Innovator", "Mind", "unit", 4, 1, 3, "", "當你在對手回合打出牌時，在基地打出1戰力侍從衍生物。", "viktorInnov", "Viktor", "OGN", "稀有", "OGN-117", 0, 0],
["ogn118", "回音幽靈", "Wraith of Echoes", "Mind", "unit", 6, 1, 5, "", "The first time a friendly unit dies each turn, draw 1.", "", "Spirit,Shadow Isles", "OGN", "稀有", "OGN-118", 0, 0],
["ogn119", "阿璃・好奇", "Ahri, Inquisitive", "Mind", "unit", 3, 1, 3, "", "When I attack or defend, give an enemy unit here -2 戰力 this turn, to a minimum of 1 戰力.", "", "Ahri,Ionia", "OGN", "史詩", "OGN-119", 0, 0],
["ogn120", "洞察之印", "Seal of Insight", "Mind", "gear", 0, 1, 0, "reaction", "休眠: 反應。 — 產生 心智符能。", "gear:gold:1", "", "OGN", "史詩", "OGN-120", 0, 0],
["ogn121", "提摩・戰略家", "Teemo, Strategist", "Mind", "unit", 2, 1, 2, "hidden", "【暗藏】 (Hide now for 任意符能 to react with later for 0能量.) When I defend or I'm played from 【暗藏】, reveal the top 5 cards of your Main Deck. Deal 1 to an enemy unit here for each card with 【暗藏】, then recycle them.", "hidden", "Yordle,Teemo,Bandle City", "OGN", "史詩", "OGN-121", 0, 0],
["ogn122", "時空扭曲", "Time Warp", "Mind", "spell", 10, 4, 0, "", "Take a turn after this one. Banish this.", "", "", "OGN", "史詩", "OGN-122", 0, 0],
["ogn123", "無制之力", "Unchecked Power", "Mind", "spell", 7, 2, 0, "", "Exhaust all friendly units, then deal 12 to all units at battlefields.", "", "", "OGN", "史詩", "OGN-123", 0, 0],
["ogn124", "競技場酒吧", "Arena Bar", "Body", "gear", 3, 0, 0, "", "休眠: Buff an exhausted friendly unit. (If it doesn't have a buff, it gets a +1 戰力 buff.)", "", "", "OGN", "普通", "OGN-124", 0, 0],
["bilgeBully", "比爾吉沃特惡霸", "Bilgewater Bully", "Body", "unit", 6, 0, 6, "", "我受增益時具有遊走。", "bilgeBully", "", "OGN", "普通", "OGN-125", 0, 0],
["ogn127", "砲火彈幕", "Cannon Barrage", "Body", "spell", 2, 1, 0, "reaction", "【反應】 (Play any time, even before spells and abilities resolve.) Deal 2 to all enemy units in combat.", "", "", "OGN", "普通", "OGN-127", 0, 0],
["challenge", "挑戰", "Challenge", "Body", "spell", 2, 1, 0, "action", "行動。選擇友方與敵方單位，互相造成等同戰力的傷害。", "challenge", "", "OGN", "普通", "OGN-128", 0, 0],
["confront", "迎敵之息", "Confront", "Body", "spell", 2, 0, 0, "action", "行動。本回合你打出的單位活躍進場，抽1張。", "confront", "", "OGN", "普通", "OGN-129", 0, 0],
["crackshot", "神射海盜", "Crackshot Corsair", "Body", "unit", 3, 0, 3, "", "進攻時對此處一名敵方單位造成1點傷害。", "crackshot", "", "OGN", "普通", "OGN-130", 0, 0],
["duneDrake", "沙丘飛龍", "Dune Drake", "Body", "unit", 5, 0, 5, "", "進攻時若此處有活躍敵方單位，我本回合戰力+2。", "duneDrake", "", "OGN", "普通", "OGN-131", 0, 0],
["firstMate", "大副", "First Mate", "Body", "unit", 3, 0, 3, "", "打出時讓另一名單位活躍。", "readyOther", "", "OGN", "普通", "OGN-132", 0, 0],
["flurry", "刀光亂舞", "Flurry of Blades", "Body", "spell", 1, 0, 0, "reaction", "反應。對戰場所有單位造成1點傷害。", "flurry", "", "OGN", "普通", "OGN-133", 0, 0],
["mobilize", "組織動員", "Mobilize", "Body", "spell", 2, 0, 0, "", "休眠導引1張符文，若不能則抽1張。", "mobilize", "", "OGN", "普通", "OGN-134", 0, 0],
["pakaa", "帕卡幼豹", "Pakaa Cub", "Body", "unit", 3, 0, 3, "", "暗藏（付任意符能暗藏，之後免費以反應打出）。", "hidden", "", "OGN", "普通", "OGN-135", 0, 0],
["pitRookie", "鬥坑新秀", "Pit Rookie", "Body", "unit", 2, 0, 2, "", "打出時增益另一名友方單位。", "buffOther", "", "OGN", "普通", "OGN-136", 0, 0],
["stormclaw", "雷爪巨熊", "Stormclaw Ursine", "Body", "unit", 7, 0, 6, "", "坦克。打出時休眠導引1張符文。", "tank,channelExh", "", "OGN", "普通", "OGN-137", 0, 0],
["ogn138", "永恆催化", "Catalyst of Aeons", "Body", "spell", 4, 0, 0, "", "Channel 2 runes exhausted. If you couldn't channel 2 runes this way, draw 1.", "sp:channel:2", "", "OGN", "不凡", "OGN-138", 0, 0],
["ogn139", "雲之地的希莉亞", "Cithria of Cloudfield", "Body", "unit", 2, 0, 1, "", "When you play another unit, buff me. (If I don't have a buff, I get a +1 戰力 buff.)", "", "Elite,Demacia", "OGN", "不凡", "OGN-139", 0, 0],
["ogn140", "鱗之使者", "Herald of Scales", "Body", "unit", 4, 0, 3, "", "Your Dragons' Energy costs are reduced by 2能量, to a minimum of 1能量.", "", "Mount Targon", "OGN", "不凡", "OGN-140", 0, 0],
["kinkouMonk", "均衡派僧侶", "Kinkou Monk", "Body", "unit", 4, 1, 4, "", "打出時增益最多兩名其他友方單位。", "buffTwo", "", "OGN", "不凡", "OGN-141", 0, 0],
["mountainDrake", "裂地飛龍", "Mountain Drake", "Body", "unit", 9, 0, 10, "", "", "", "", "OGN", "不凡", "OGN-142", 0, 0],
["ogn143", "海盜避風港", "Pirate's Haven", "Body", "gear", 3, 0, 0, "", "When you ready a friendly unit, give it +1 戰力 this turn.", "", "", "OGN", "不凡", "OGN-143", 0, 0],
["ogn144", "戰利品", "Spoils of War", "Body", "spell", 4, 1, 0, "reaction", "【反應】 (Play any time, even before spells and abilities resolve.) If an enemy unit has died this turn, this costs 2能量 less. Draw 2.", "sp:draw:2", "", "OGN", "不凡", "OGN-144", 0, 0],
["unyielding", "不滅之靈", "Unyielding Spirit", "Body", "spell", 1, 1, 0, "reaction", "反應。防止本回合所有法術與異能傷害。", "unyielding", "", "OGN", "不凡", "OGN-145", 0, 0],
["wallop", "原始衝撞", "Wallop", "Body", "spell", 2, 0, 0, "action", "行動。可消耗增益忽略費用。讓一名單位活躍。", "wallop", "", "OGN", "不凡", "OGN-146", 0, 0],
["wildclaw", "狂爪薩滿", "Wildclaw Shaman", "Body", "unit", 4, 0, 3, "", "打出時可消耗一個增益，增益我並讓我活躍。", "wildclaw", "", "OGN", "不凡", "OGN-147", 0, 0],
["ogn148", "艾妮維亞・原始", "Anivia, Primal", "Body", "unit", 7, 2, 8, "", "When I attack, deal 3 to all enemy units here.", "", "Bird,Anivia,Freljord", "OGN", "稀有", "OGN-148", 0, 0],
["snapvine", "食人蔓藤", "Carnivorous Snapvine", "Body", "unit", 5, 2, 6, "", "打出時選擇戰場一名敵方單位，互相造成等同戰力的傷害。", "snapvine", "", "OGN", "稀有", "OGN-149", 0, 0],
["ogn150", "海怪獵人", "Kraken Hunter", "Body", "unit", 3, 2, 5, "", "【急速】 (You may pay 1能量身軀符能 as an additional cost to have me enter ready.) 【強攻】 (+1 戰力 while I'm an attacker.) As you play me, you may spend any number of buffs as an additional cost. Reduce my cost by 身軀符能 for each buff you spend.", "accel,assault1,krakenBuffPowerCost", "Pirate,Bilgewater", "OGN", "稀有", "OGN-150", 0, 0],
["leeCentered", "李星・沉穩", "Lee Sin, Centered", "Body", "unit", 6, 0, 6, "", "急速（額外付1能量+身軀符能）。我戰場上其他受增益友方單位戰力+2。", "accel,leeCentered", "Lee Sin", "OGN", "稀有", "OGN-151", 0, 0],
["ogn152", "霧瀑", "Mistfall", "Body", "gear", 3, 0, 0, "", "When you buff a friendly unit, you may pay 身軀符能 and exhaust this to ready it.", "", "", "OGN", "稀有", "OGN-152", 0, 0],
["ogn153", "公開行動", "Overt Operation", "Body", "spell", 5, 2, 0, "action", "【行動】 (Play on your turn or in showdowns.) For each friendly unit, you may spend its buff to ready it. Then buff all friendly units. (Each one that doesn't have a buff gets a +1 戰力 buff.)", "", "", "OGN", "稀有", "OGN-153", 0, 0],
["ogn154", "原初力量", "Primal Strength", "Body", "spell", 4, 1, 0, "action", "行動。 令一名單位本回合戰力+7。", "sp:tempAny:7", "", "OGN", "稀有", "OGN-154", 0, 0],
["ogn155", "姬亞娜・勝利", "Qiyana, Victorious", "Body", "unit", 4, 1, 4, "", "【偏折】 (Opponents must pay 任意符能 to choose me with a spell or ability.) When I conquer, draw 1 or channel 1 rune exhausted.", "deflect", "Qiyana,Ixtal", "OGN", "稀有", "OGN-155", 0, 0],
["ogn156", "破壞行動", "Sabotage", "Body", "spell", 1, 1, 0, "", "Choose an opponent. They reveal their hand. Choose a non-unit card from it, and recycle that card.", "", "", "OGN", "稀有", "OGN-156", 0, 0],
["udyr", "烏迪爾・野人", "Udyr, Wildman", "Body", "unit", 6, 1, 6, "", "消耗我的增益：選擇本回合未選過的一項（2傷/暈眩/活躍/遊走）。", "udyr", "Udyr", "OGN", "稀有", "OGN-157", 0, 0],
["ogn158", "弗力貝爾・宏偉", "Volibear, Imposing", "Body", "unit", 12, 2, 10, "", "[Shield 3] (+3 戰力 while I'm a defender.) 【坦克】 (I must be assigned combat damage first.) When an opponent moves to a battlefield other than mine, draw 1. (Bases are not battlefields.)", "tank,shield3", "Volibear,Freljord", "OGN", "稀有", "OGN-158", 0, 0],
["ogn159", "沃維克・獵人", "Warwick, Hunter", "Body", "unit", 6, 1, 5, "", "I enter ready. When I attack, kill all damaged enemy units here.", "enterReady", "Dog,Warwick,Zaun", "OGN", "稀有", "OGN-159", 0, 0],
["ogn160", "耀眼極光", "Dazzling Aurora", "Body", "gear", 9, 2, 0, "", "At the end of your turn, reveal cards from the top of your Main Deck until you reveal a unit. Play it, ignoring its cost, and recycle the rest.", "", "", "OGN", "史詩", "OGN-160", 0, 0],
["ogn161", "死綻掠食者", "Deadbloom Predator", "Body", "unit", 8, 2, 8, "", "【偏折】 (Opponents must pay 任意符能 to choose me with a spell or ability.) You may play me to an occupied enemy battlefield.", "deflect,openBF", "Shadow Isles", "OGN", "史詩", "OGN-161", 0, 0],
["ogn162", "好運姐・船長", "Miss Fortune, Captain", "Body", "unit", 5, 1, 5, "", "【急速】 (You may pay 1能量身軀符能 as an additional cost to have me enter ready.) 【遊走】 (I can move from battlefield to battlefield.) The first time I move each turn, you may ready something else that's exhausted.", "accel,ganking", "Pirate,Miss Fortune,Bilgewater", "OGN", "史詩", "OGN-162", 0, 0],
["ogn163", "力量之印", "Seal of Strength", "Body", "gear", 0, 1, 0, "reaction", "休眠: 反應。 — 產生 身軀符能。", "gear:gold:1", "", "OGN", "史詩", "OGN-163", 0, 0],
["settBrawler", "賽特・鬥士", "Sett, Brawler", "Body", "unit", 5, 1, 4, "", "打出及征服時增益我。消耗我的增益：本回合戰力+4。", "sett", "Sett", "OGN", "史詩", "OGN-164", 0, 0],
["cemetery", "墓園侍從", "Cemetery Attendant", "Chaos", "unit", 3, 1, 3, "", "打出時，將棄牌區一名單位返回手牌。", "returnTrashUnit", "", "OGN", "普通", "OGN-165", 0, 0],
["emberMonk", "餘燼僧", "Ember Monk", "Chaos", "unit", 4, 0, 4, "", "當你從暗藏打出牌時，我本回合戰力+2。", "ember", "", "OGN", "普通", "OGN-167", 0, 0],
["fightFlight", "戰或逃", "Fight or Flight", "Chaos", "spell", 2, 0, 0, "action,hidden", "暗藏。行動。將一名單位由戰場移動到其基地。", "moveToBase,hidden", "", "OGN", "普通", "OGN-168", 0, 0],
["gust", "疾風", "Gust", "Chaos", "spell", 1, 0, 0, "reaction", "反應。將戰場一名戰力3或以下單位返回擁有者手牌。", "bounceSmall", "", "OGN", "普通", "OGN-169", 0, 0],
["ogn170", "陰鬱歸來", "Morbid Return", "Chaos", "spell", 2, 0, 0, "action", "【行動】 (Play on your turn or in showdowns.) Return a unit from your trash to your hand.", "", "", "OGN", "普通", "OGN-170", 0, 0],
["mysticPoro", "秘術普羅", "Mystic Poro", "Chaos", "unit", 2, 0, 2, "", "預見（打出時看主牌堆頂，可回收它）。", "vision", "Poro", "OGN", "普通", "OGN-171", 0, 0],
["rebuke", "懲戒", "Rebuke", "Chaos", "spell", 2, 2, 0, "action", "行動。將戰場一名單位返回擁有者手牌。", "bounceBF", "", "OGN", "普通", "OGN-172", 0, 0],
["ogn173", "乘風", "Ride The Wind", "Chaos", "spell", 2, 1, 0, "action", "【行動】 (Play on your turn or in showdowns.) Move a friendly unit and ready it.", "", "", "OGN", "普通", "OGN-173", 0, 0],
["ogn174", "大煞偵察兵", "Sai Scout", "Chaos", "unit", 6, 0, 5, "", "預見。 You may play me to an open battlefield。", "vision,openBF", "Shurima", "OGN", "普通", "OGN-174", 0, 0],
["skulker", "碼頭潛行者", "Shipyard Skulker", "Chaos", "unit", 3, 0, 3, "", "", "", "", "OGN", "普通", "OGN-175", 0, 0],
["sneaky", "狡詐水手", "Sneaky Deckhand", "Chaos", "unit", 3, 0, 2, "", "你可以將我打到一個開放戰場。", "openBF", "", "OGN", "普通", "OGN-176", 0, 0],
["stealthy", "匿蹤追獵者", "Stealthy Pursuer", "Chaos", "unit", 4, 1, 4, "", "當友方單位從我的位置移動時，我可跟隨移動。", "stealthy", "", "OGN", "普通", "OGN-177", 0, 0],
["undercover", "臥底特工", "Undercover Agent", "Chaos", "unit", 5, 1, 5, "", "亡語—棄2張，然後抽2張。", "deathLoot", "", "OGN", "普通", "OGN-178", 0, 0],
["acceptable", "塞翁失馬", "Acceptable Losses", "Chaos", "spell", 1, 0, 0, "action", "行動。每位玩家消滅自己一件裝備。", "eachKillGear", "", "OGN", "不凡", "OGN-179", 0, 0],
["ogn180", "逝去回憶", "Fading Memories", "Chaos", "spell", 4, 1, 0, "", "Give a unit at a battlefield or a gear 【瞬息】. (Kill it at the start of its controller's Beginning Phase, before scoring.)", "temporary", "", "OGN", "不凡", "OGN-180", 0, 0],
["ogn181", "驚喜包", "Pack of Wonders", "Chaos", "gear", 2, 0, 0, "hidden", "休眠: Return another friendly gear, unit, or 【暗藏】 card to its owner's hand.", "hidden", "", "OGN", "不凡", "OGN-181", 0, 0],
["ogn182", "廢料堆", "Scrapheap", "Chaos", "gear", 2, 0, 0, "", "When this is played, discarded, or killed, draw 1.", "", "", "OGN", "不凡", "OGN-182", 0, 0],
["stacked", "卡牌騙術", "Stacked Deck", "Chaos", "spell", 1, 0, 0, "action", "行動。看主牌堆頂3張，1張入手，其餘回收。", "stacked", "", "OGN", "不凡", "OGN-183", 0, 0],
["ogn184", "賽蓮號", "The Syren", "Chaos", "gear", 2, 0, 0, "", "1能量, 休眠: Move a friendly unit at a battlefield to your base.", "", "", "OGN", "不凡", "OGN-184", 0, 0],
["merchant", "旅行商人", "Traveling Merchant", "Chaos", "unit", 2, 0, 2, "", "當我移動時，棄1張，然後抽1張。", "merchant", "", "OGN", "不凡", "OGN-185", 0, 0],
["ogn186", "寶藏之星", "Treasure Trove", "Chaos", "gear", 2, 0, 0, "", "When this leaves the board, draw 1 and channel 1 rune exhausted. 渾沌符能, 休眠: Kill this.", "", "", "OGN", "不凡", "OGN-186", 0, 0],
["ogn187", "旋風斬", "Whirlwind", "Chaos", "spell", 4, 1, 0, "", "Starting with the next player, each player may return a unit to its owner's hand.", "", "", "OGN", "不凡", "OGN-187", 0, 0],
["bouncer", "佐恩打手", "Zaunite Bouncer", "Chaos", "unit", 4, 2, 2, "", "打出時，將戰場另一名單位返回其擁有者手牌。", "bounceOther", "", "OGN", "不凡", "OGN-188", 0, 0],
["ogn189", "慨影・解放", "Kayn, Unleashed", "Chaos", "unit", 6, 1, 6, "", "【遊走】 (I can move from battlefield to battlefield.) If I have moved twice this turn, I don't take damage.", "ganking", "Kayn,Ionia", "OGN", "稀有", "OGN-189", 0, 0],
["ogn190", "寇格魔・腐蝕", "Kog'Maw, Caustic", "Chaos", "unit", 3, 1, 1, "", "【亡語】 — Deal 4 to all units at my battlefield. (When I die, get the effect.)", "", "Kog'Maw,The Void", "OGN", "稀有", "OGN-190", 0, 0],
["ogn191", "暴走劫掠者", "Maddened Marauder", "Chaos", "unit", 5, 0, 4, "", "【坦克】 (I must be assigned combat damage first.) When you play me, move a unit from a battlefield to its base.", "tank", "Pirate,Bilgewater", "OGN", "稀有", "OGN-191", 0, 0],
["ogn192", "岐心龍", "Mindsplitter", "Chaos", "unit", 7, 2, 7, "", "When you play me, choose an opponent. They reveal their hand. Choose a card from it, and they discard that card.", "", "Dragon,Mount Targon", "OGN", "稀有", "OGN-192", 0, 0],
["ogn193", "好運姐・海盜", "Miss Fortune, Buccaneer", "Chaos", "unit", 4, 1, 4, "", "You may play me to an open battlefield. Friendly units may be played to open battlefields.", "openBF", "Pirate,Miss Fortune,Bilgewater", "OGN", "稀有", "OGN-193", 0, 0],
["ogn194", "夜曲・夢魘", "Nocturne, Horrifying", "Chaos", "unit", 4, 1, 4, "", "【遊走】 (I can move from battlefield to battlefield.) When you look at cards from the top of your deck (and don't draw them) and see me, you may play me for 任意符能.", "ganking", "Nocturne", "OGN", "稀有", "OGN-194", 0, 0],
["ogn195", "割魂手喇煞", "Rhasa the Sunderer", "Chaos", "unit", 10, 1, 6, "", "I cost 1能量 less for each card in your trash.", "", "Spirit,Shadow Isles", "OGN", "稀有", "OGN-195", 0, 0],
["ogn196", "食魂巨魔", "Soulgorger", "Chaos", "unit", 8, 2, 5, "", "When you play me, you may play a unit from your trash, ignoring its Energy cost. (You must still pay its Power cost.)", "", "Spirit,Shadow Isles", "OGN", "稀有", "OGN-196", 0, 0],
["ogn197", "提摩・偵察兵", "Teemo, Scout", "Chaos", "unit", 2, 0, 1, "hidden", "暗藏。 打出時， 我本回合戰力+3。", "hidden,play:tempSelf:3", "Yordle,Teemo,Bandle City", "OGN", "稀有", "OGN-197", 0, 0],
["ogn198", "哈洛威", "The Harrowing", "Chaos", "spell", 6, 2, 0, "", "Play a unit from your trash, ignoring its Energy cost. (You must still pay its Power cost.)", "", "", "OGN", "稀有", "OGN-198", 0, 0],
["ogn199", "改潮者", "Tideturner", "Chaos", "unit", 2, 0, 2, "hidden", "【暗藏】 (Hide now for 任意符能 to react with later for 0能量.) When you play me, you may choose a friendly unit. Move me to its location and it to my original location.", "hidden", "Bilgewater", "OGN", "稀有", "OGN-199", 0, 0],
["ogn200", "逆命・賭徒", "Twisted Fate, Gambler", "Chaos", "unit", 4, 0, 4, "", "When I attack, reveal the top rune of your rune deck, then recycle it. Do one of the following based on its domain:狂怒符能 — Deal 2 to an enemy unit here and 1 to all other enemy units here.心智符能 — Draw 1.秩序符能 — Stun an enemy unit.", "", "Twisted Fate,Bilgewater", "OGN", "稀有", "OGN-200", 0, 0],
["ogn201", "時間倒轉", "Invert Timelines", "Chaos", "spell", 3, 1, 0, "", "Each player discards their hand, then draws 4.", "", "", "OGN", "史詩", "OGN-201", 0, 0],
["jinxRebel", "吉茵珂絲・反叛軍", "Jinx, Rebel", "Chaos", "unit", 5, 1, 5, "", "每當你棄置任意數量手牌，讓我活躍且本回合戰力+1。", "jinxRebel", "Jinx", "OGN", "史詩", "OGN-202", 0, 0],
["ogn203", "附身", "Possession", "Chaos", "spell", 8, 3, 0, "action", "【行動】 (Play on your turn or in showdowns.) Choose an enemy unit at a battlefield. Take control of it and recall it. (Send it to your base. This isn't a move.)", "", "", "OGN", "史詩", "OGN-203", 0, 0],
["ogn204", "紛爭之印", "Seal of Discord", "Chaos", "gear", 0, 1, 0, "reaction", "休眠: 反應。 — 產生 渾沌符能。", "gear:gold:1", "", "OGN", "史詩", "OGN-204", 0, 0],
["ogn205", "犽宿・御風者", "Yasuo, Windrider", "Chaos", "unit", 5, 1, 4, "", "【遊走】 (I can move from battlefield to battlefield.) The third time I move in a turn, you score 1 point.", "ganking", "Yasuo,Ionia", "OGN", "史詩", "OGN-205", 0, 0],
["ogn206", "背水相依", "Back to Back", "Order", "spell", 3, 0, 0, "reaction", "反應。 Give two 友方單位s each +2 戰力 本回合。", "sp:tempFriendly:2,sp:tempFriendly:2", "", "OGN", "普通", "OGN-206", 0, 0],
["ogn207", "榮耀召喚", "Call to Glory", "Order", "spell", 3, 0, 0, "reaction", "【反應】 (Play any time, even before spells and abilities resolve.) As you play this, you may spend a buff as an additional cost. If you do, ignore this spell's cost. Give a unit +3 戰力 this turn.", "sp:tempAny:3", "", "OGN", "普通", "OGN-207", 0, 0],
["cruel", "殘酷贊助者", "Cruel Patron", "Order", "unit", 4, 0, 6, "", "打出我的額外費用：消滅一名友方單位。", "cruel", "", "OGN", "普通", "OGN-208", 0, 0],
["cull", "剷除弱者", "Cull the Weak", "Order", "spell", 2, 1, 0, "", "每位玩家消滅自己一名單位。", "cull", "", "OGN", "普通", "OGN-209", 0, 0],
["daringPoro", "大膽普羅", "Daring Poro", "Order", "unit", 2, 0, 2, "", "強攻（進攻時戰力+1）。", "assault1", "Poro", "OGN", "普通", "OGN-210", 0, 0],
["faithful", "忠誠工匠", "Faithful Manufactor", "Order", "unit", 3, 0, 2, "", "打出時，在此處打出1戰力侍從衍生物。", "recruitHere", "", "OGN", "普通", "OGN-211", 0, 0],
["ogn212", "未來鍛爐", "Forge of the Future", "Order", "gear", 2, 0, 0, "", "When you play this, play a 1 戰力 Recruit unit token at your base. Kill this: Recycle up to 4 cards from trashes.", "", "", "OGN", "普通", "OGN-212", 0, 0],
["hiddenBlade", "袖劍", "Hidden Blade", "Order", "spell", 2, 1, 0, "action,hidden", "暗藏。行動。消滅戰場一名單位，其控制者抽2張。", "killBFdraw2,hidden", "", "OGN", "普通", "OGN-213", 0, 0],
["petty", "士官", "Petty Officer", "Order", "unit", 5, 0, 5, "", "強攻。", "assault1", "", "OGN", "普通", "OGN-215", 0, 0],
["soaring", "翱翔斥候", "Soaring Scout", "Order", "unit", 2, 0, 1, "", "亡語—休眠導引1張符文。", "deathChannel", "", "OGN", "普通", "OGN-216", 0, 0],
["ogn217", "特菲利安求譽者", "Trifarian Gloryseeker", "Order", "unit", 2, 0, 2, "", "軍團—當你打出我，增益我。（若你在本回合打出過其他卡牌，獲得此效果。）", "playL:buffSelf", "Trifarian,Noxus", "OGN", "普通", "OGN-217", 0, 0],
["vangCap", "先鋒隊長", "Vanguard Captain", "Order", "unit", 3, 1, 3, "", "軍團—當你打出我，在此處打出兩名1戰力「侍從」衍生物。（若你在本回合打出過其他卡牌，獲得此效果。）", "legionRecruit2", "", "OGN", "普通", "OGN-218", 0, 0],
["vangSgt", "先鋒中士", "Vanguard Sergeant", "Order", "unit", 4, 0, 4, "", "", "", "", "OGN", "普通", "OGN-219", 0, 0],
["facebreaker", "碎顱猛擊", "Facebreaker", "Order", "spell", 2, 0, 0, "action,hidden", "暗藏。行動。暈眩同一戰場一名友方與一名敵方單位。", "facebreaker,hidden", "", "OGN", "不凡", "OGN-220", 0, 0],
["imperial", "帝王聖旨", "Imperial Decree", "Order", "spell", 5, 2, 0, "action", "行動。本回合任何單位受到傷害時，消滅它。", "imperial", "", "OGN", "不凡", "OGN-221", 0, 0],
["ogn222", "諾克薩斯鼓手", "Noxian Drummer", "Order", "unit", 3, 0, 3, "", "When I move to a battlefield, play a 1 戰力 Recruit unit token here. (It is also at the battlefield.)", "", "Trifarian,Noxus", "OGN", "不凡", "OGN-222", 0, 0],
["ogn223", "峰巔守衛", "Peak Guardian", "Order", "unit", 6, 1, 5, "", "When you play me, buff me. Then, if I am at a battlefield, buff all other friendly units there. (To buff a unit, give it a +1 戰力 buff if it doesn't already have one.)", "play:buffSelf", "Mount Targon", "OGN", "不凡", "OGN-223", 0, 0],
["salvage", "打撈", "Salvage", "Order", "spell", 2, 1, 0, "action", "行動。可消滅一件裝備，抽1張。", "salvage", "", "OGN", "不凡", "OGN-224", 0, 0],
["ogn225", "日輪首領", "Solari Chief", "Order", "unit", 5, 1, 4, "", "When you play me, choose an enemy unit. If it is stunned, kill it. Otherwise, stun it. (It doesn't deal combat damage this turn.)", "", "Mount Targon", "OGN", "不凡", "OGN-225", 0, 0],
["ogn226", "幽魂女戒護官", "Spectral Matron", "Order", "unit", 4, 2, 4, "", "When you play me, you may play a unit costing no more than 3能量 and no more than 任意符能 from your trash, ignoring its cost.", "", "Spirit,Shadow Isles", "OGN", "不凡", "OGN-226", 0, 0],
["ogn227", "日輪之徽", "Symbol of the Solari", "Order", "gear", 1, 0, 0, "", "If a combat where you are the attacker ends in a tie, recall ALL units instead. (Send them to base. This isn't a move. Ties are calculated after combat damage is dealt.)", "", "", "OGN", "不凡", "OGN-227", 0, 0],
["ogn228", "先鋒頭盔", "Vanguard Helm", "Order", "gear", 2, 0, 0, "", "When a buffed friendly unit dies, buff another friendly unit. (If it doesn't have a buff, it gets a +1 戰力 buff.)", "", "", "OGN", "不凡", "OGN-228", 0, 0],
["vengeance", "復仇", "Vengeance", "Order", "spell", 4, 2, 0, "", "消滅一名單位。", "killAny", "", "OGN", "不凡", "OGN-229", 0, 0],
["ogn230", "亞布斯．斐羅仕", "Albus Ferros", "Order", "unit", 4, 0, 3, "", "When you play me, spend any number of buffs. For each buff spent, channel 1 rune exhausted.", "", "Piltover", "OGN", "稀有", "OGN-230", 0, 0],
["ogn231", "萊卓斯指揮官", "Commander Ledros", "Order", "unit", 6, 4, 8, "", "As you play me, you may kill any number of friendly units as an additional cost. Reduce my cost by 秩序符能 for each killed this way. 【偏折】 (Opponents must pay 任意符能 to choose me with a spell or ability.) 【遊走】 (I can move from battlefield to battlefield.)", "ganking,deflect", "Spirit,Shadow Isles", "OGN", "稀有", "OGN-231", 0, 0],
["fioraVict", "菲歐拉・勝利", "Fiora, Victorious", "Order", "unit", 4, 0, 4, "", "我威猛時具有偏折、遊走與堅守。", "fioraVict", "Fiora", "OGN", "稀有", "OGN-232", 0, 0],
["ogn233", "至高謀略", "Grand Strategem", "Order", "spell", 6, 3, 0, "action", "【行動】 (Play on your turn or in showdowns.) Give friendly units +5 戰力 this turn.", "", "", "OGN", "稀有", "OGN-233", 0, 0],
["ogn234", "馴化飛龍", "Harnessed Dragon", "Order", "unit", 8, 2, 6, "", "When you play me, kill an enemy unit.", "", "Dragon,Demacia", "OGN", "稀有", "OGN-234", 0, 0],
["karma", "卡瑪・引導者", "Karma, Channeler", "Order", "unit", 6, 1, 6, "", "預見。當你回收牌時，增益一名友方單位。", "vision,karma", "Karma", "OGN", "稀有", "OGN-235", 0, 0],
["ogn236", "卡爾瑟斯・不死之靈", "Karthus, Eternal", "Order", "unit", 3, 1, 3, "", "Your 【亡語】 effects trigger an additional time.", "", "Spirit,Karthus,Shadow Isles", "OGN", "稀有", "OGN-236", 0, 0],
["ogn237", "國王詔令", "King's Edict", "Order", "spell", 6, 2, 0, "", "Starting with the next player, each other player chooses a unit you don't control that hasn't been chosen for this spell. Kill those units.", "", "", "OGN", "稀有", "OGN-237", 0, 0],
["leonaDet", "雷歐娜・決心", "Leona, Determined", "Order", "unit", 4, 1, 4, "", "堅守。進攻時暈眩此處一名敵方單位。", "shield1,leona", "Leona", "OGN", "稀有", "OGN-238", 0, 0],
["machineEv", "機械傳道者", "Machine Evangel", "Order", "unit", 5, 1, 4, "", "亡語—在基地打出三個1戰力侍從衍生物。", "deathRecruit3", "", "OGN", "稀有", "OGN-239", 0, 0],
["ogn240", "賽特・黑街霸主", "Sett, Kingpin", "Order", "unit", 4, 1, 5, "", "【坦克】 (I must be assigned combat damage first.) I get +1 戰力 for each buffed friendly unit at my battlefield.", "tank,settKingpin", "Sett,Ionia", "OGN", "稀有", "OGN-240", 0, 0],
["shen", "慎・均衡", "Shen, Kinkou", "Order", "unit", 3, 1, 3, "", "反應（可打到你控制的戰場）。堅守2。坦克。", "reactionUnit,shield2,tank", "Shen", "OGN", "稀有", "OGN-241", 0, 0],
["ogn242", "誘餌鉤", "Baited Hook", "Order", "gear", 3, 0, 0, "", "1能量秩序符能, 休眠: Kill a friendly unit. Look at the top 5 cards of your Main Deck. You may banish a unit from among them that has Might up to 1 more than the killed unit and play it, ignoring its cost. Then recycle the rest.", "", "", "OGN", "史詩", "OGN-242", 0, 0],
["ogn243", "達瑞斯・處刑者", "Darius, Executioner", "Order", "unit", 6, 1, 6, "", "【軍團】 — When you play me, ready me. (Get the effect if you've played another card this turn) Other friendly units have +1 戰力 here.", "playL:readySelf", "Trifarian,Darius,Noxus", "OGN", "史詩", "OGN-243", 0, 0],
["ogn244", "聖劍審判", "Divine Judgment", "Order", "spell", 7, 2, 0, "", "Each player chooses 2 units, 2 gear, 2 runes, and 2 cards in their hands. Recycle the rest.", "", "", "OGN", "史詩", "OGN-244", 0, 0],
["ogn245", "團結之印", "Seal of Unity", "Order", "gear", 0, 1, 0, "reaction", "休眠: 反應。 — 產生 秩序符能。", "gear:gold:1", "", "OGN", "史詩", "OGN-245", 0, 0],
["viktorLeader", "維克特・領袖", "Viktor, Leader", "Order", "unit", 4, 1, 4, "", "當你另一名非侍從單位死亡時，在基地打出1戰力侍從衍生物。", "viktorLeader", "Viktor", "OGN", "史詩", "OGN-246", 0, 0],
["ogn248", "伊卡西亞魔雨", "Icathian Rain", "Fury,Mind", "spell", 7, 3, 0, "", "Do this 6 times: Deal 2 to a unit. (You can choose different units).", "signature", "Kai'Sa", "OGN", "史詩", "OGN-248", 0, 0],
["ogn250", "風暴使者", "Stormbringer", "Fury,Body", "spell", 6, 2, 0, "", "Choose a friendly unit in your base. Deal damage equal to its Might to all enemy units at a battlefield, then move your unit there.", "signature", "Volibear", "OGN", "史詩", "OGN-250", 0, 0],
["superMega", "超威能死亡火箭！", "Super Mega Death Rocket!", "Fury,Chaos", "spell", 4, 1, 0, "", "對一名單位造成5點傷害。征服時可棄1張將此牌從棄牌區返回手牌。", "dmgAny5,signature", "Jinx", "OGN", "史詩", "OGN-252", 0, 0],
["ogn254", "諾克薩斯斷頭台", "Noxian Guillotine", "Fury,Order", "spell", 4, 1, 0, "action", "【行動】 (Play on your turn or in showdowns.) Choose a unit. Kill it the next time it takes damage this turn. 【軍團】 — Kill it now instead. (Get the effect if you've played another card this turn.)", "signature", "Darius", "OGN", "史詩", "OGN-254", 0, 0],
["ogn256", "魅火", "Fox-Fire", "Calm,Mind", "spell", 3, 0, 0, "action,hidden", "【暗藏】 (Hide now for 任意符能 to react with later for 0能量.) 【行動】 (Play on your turn or in showdowns.) Kill any number of units at a battlefield with total Might 4 or less.", "hidden,signature", "Ahri", "OGN", "史詩", "OGN-256", 0, 0],
["dragonRage", "神龍擺尾", "Dragon's Rage", "Calm,Body", "spell", 4, 1, 0, "", "移動一名敵方單位，然後選擇其目的地另一名敵方單位，互相造成等同戰力的傷害。", "dragonRage,signature", "Lee Sin", "OGN", "史詩", "OGN-258", 0, 0],
["ogn260", "奪命氣息", "Last Breath", "Calm,Chaos", "spell", 3, 2, 0, "action", "【行動】 (Play on your turn or in showdowns.) Ready a friendly unit. It deals damage equal to its Might to an enemy unit at a battlefield.", "signature,sp:readyFriendly", "Yasuo", "OGN", "史詩", "OGN-260", 0, 0],
["ogn262", "太陽聖劍", "Zenith Blade", "Calm,Order", "spell", 3, 2, 0, "action", "【行動】 (Play on your turn or in showdowns.) Stun an enemy unit at a battlefield. You may move a friendly unit to that enemy unit's battlefield. (A stunned unit doesn't deal combat damage this turn.)", "signature", "Leona", "OGN", "史詩", "OGN-262", 0, 0],
["ogn264", "森林游擊戰", "Guerilla Warfare", "Mind,Chaos", "spell", 2, 1, 0, "hidden", "Return up to two cards with 【暗藏】 from your trash to your hand. You can hide ignoring costs this turn.", "hidden,signature", "Teemo", "OGN", "史詩", "OGN-264", 0, 0],
["siphon", "能量守恆", "Siphon Power", "Mind,Order", "spell", 2, 1, 0, "reaction", "反應。選擇戰場：友方單位本回合戰力+1，敵方-1（最低1）。", "siphon,signature", "Viktor", "OGN", "史詩", "OGN-266", 0, 0],
["ogn268", "彈幕", "Bullet Time", "Body,Chaos", "spell", 1, 0, 0, "action", "【行動】 (Play on your turn or in showdowns.) Pay any amount of 任意符能 to deal that much damage to all enemy units at a battlefield.", "signature", "Miss Fortune", "OGN", "史詩", "OGN-268", 0, 0],
["ogn270", "嘆為觀止", "Showstopper", "Body,Order", "spell", 1, 1, 0, "", "Buff a friendly unit in your base, then move it to a battlefield. (If it doesn't have a buff, it gets a +1 戰力 buff.)", "signature", "Sett", "OGN", "史詩", "OGN-270", 0, 0],
["sfd001", "逆境突圍", "Against the Odds", "Fury", "spell", 2, 0, 0, "reaction", "【反應】 (Play any time, even before spells and abilities resolve.) Give a friendly unit at a battlefield +2 戰力 this turn for each enemy unit there.", "", "", "SFD", "普通", "SFD-001", 0, 0],
["sfd002", "武裝突擊者", "Armed Assailant", "Fury", "unit", 6, 1, 6, "", "急速。 武器大師。", "accel,weaponmaster", "Noxus", "SFD", "普通", "SFD-002", 0, 0],
["bloodRush", "血性衝鋒", "Blood Rush", "Fury", "spell", 1, 0, 0, "action", "行動。重複1能量。令一名單位具有強攻2。", "giveAssault2,repeat1", "", "SFD", "普通", "SFD-003", 0, 0],
["sfd004", "草叢伏擊", "Bushwhack", "Fury", "spell", 2, 1, 0, "hidden", "【暗藏】 (Hide now for 任意符能 to react with later for 0能量.) Friendly units enter ready this turn. Play a Gold gear token exhausted.", "hidden,sp:gold:1", "", "SFD", "普通", "SFD-004", 0, 0],
["sfd005", "引爆", "Detonate", "Fury", "spell", 1, 1, 0, "", "Kill a gear. Its controller draws 2.", "sp:killGear", "", "SFD", "普通", "SFD-005", 0, 0],
["sfd006", "熱切龍犬", "Eager Drakehound", "Fury", "unit", 3, 1, 3, "", "我活躍進場。", "enterReady", "Dog,Dragon,Noxus", "SFD", "普通", "SFD-006", 0, 0],
["gemJammer", "寶石干擾者", "Gem Jammer", "Fury", "unit", 2, 0, 2, "", "打出時，令一名單位本回合具有遊走。", "giveGanking", "Mech", "SFD", "普通", "SFD-007", 0, 0],
["sfd008", "哨兵學徒", "Sentinel Adept", "Fury", "unit", 3, 0, 3, "", "武器大師。", "weaponmaster", "Shadow Isles,Sentinel", "SFD", "普通", "SFD-008", 0, 0],
["sfd009", "鋸齒匕首", "Serrated Dirk", "Fury", "gear", 1, 0, 0, "", "裝備： 狂怒符能 強攻2。", "assault2", "Equipment", "SFD", "普通", "SFD-009", 0, 0],
["sfd010", "虛空巨獸", "Void Drone", "Fury", "unit", 3, 0, 3, "", "I cost 2能量 less to play from anywhere other than your hand.", "", "The Void", "SFD", "普通", "SFD-010", 0, 0],
["sfd011", "大魚上鉤", "Angle Shot", "Fury", "spell", 2, 0, 0, "reaction", "【反應】 (Play any time, even before spells and abilities resolve.) Choose a unit and an Equipment with the same controller. Attach that Equipment to that unit or detach that Equipment from that unit. Draw 1.", "sp:draw:1", "", "SFD", "不凡", "SFD-011", 0, 0],
["sfd012", "攻城槌", "Battering Ram", "Fury", "unit", 5, 0, 5, "", "I cost 1能量 less for each card you've played this turn, to a minimum of 1能量.", "", "Trifarian,Noxus", "SFD", "不凡", "SFD-012", 0, 0],
["sfd013", "爆破部隊新兵", "Blast Corps Cadet", "Fury", "unit", 2, 0, 2, "", "You may pay 1能量狂怒符能 as an additional cost to play me. When you play me, if you paid the additional cost, deal 2 to a unit at a battlefield.", "", "Piltover", "SFD", "不凡", "SFD-013", 0, 0],
["sfd014", "牛頭怪角鬥士", "Minotaur Reckoner", "Fury", "unit", 5, 0, 5, "", "Units can't move to base.", "", "Noxus", "SFD", "不凡", "SFD-014", 0, 0],
["sfd015", "棲居黯龍", "Perched Grimwyrm", "Fury", "unit", 4, 0, 5, "", "Play me only to a battlefield you conquered this turn. (You can't play me anywhere else.)", "", "Dragon,Shadow Isles", "SFD", "不凡", "SFD-015", 0, 0],
["sfd016", "反曲弓", "Recurve Bow", "Fury", "gear", 2, 0, 0, "", "【裝備】 狂怒符能 (狂怒符能: Attach this to a unit you control.)  When I attack or defend, deal 2 to an enemy unit here.", "", "Equipment", "SFD", "不凡", "SFD-016", 0, 0],
["sfd017", "風暴遂至", "Sudden Storm", "Fury", "spell", 3, 0, 0, "action,hidden", "【暗藏】 (Hide now for 任意符能 to react with later for 0能量.) 【行動】 (Play on your turn or in showdowns.) Deal 2 to a unit at a battlefield. If it's attacking, deal 4 to it instead.", "hidden,sp:dmgBF:2", "", "SFD", "不凡", "SFD-017", 0, 0],
["sfd018", "虛空幼體", "Void Hatchling", "Fury", "unit", 2, 0, 2, "", "If you would reveal cards from a deck, look at the top card first. You may recycle it. Then reveal those cards.", "", "The Void", "SFD", "不凡", "SFD-018", 0, 0],
["sfd019", "組裝裝置", "Assembly Rig", "Fury", "gear", 4, 0, 0, "", "1能量狂怒符能, Recycle a unit from your trash, 休眠: Play a 3 戰力 Mech unit token to your base.", "", "", "SFD", "稀有", "SFD-019", 0, 0],
["sfd020", "達瑞文・征服勇士", "Draven, Vanquisher", "Fury", "unit", 4, 0, 4, "", "When I win a combat, play a Gold gear token exhausted. When I attack or defend, you may pay 狂怒符能. If you do, give me +2 戰力 this turn.", "", "Draven,Noxus", "SFD", "稀有", "SFD-020", 0, 0],
["ferrous", "鐵質先鋒", "Ferrous Forerunner", "Fury", "unit", 6, 1, 6, "", "亡語—在基地打出兩個3戰力機甲衍生物。", "deathMech2", "Mech", "SFD", "稀有", "SFD-021", 0, 0],
["longSword", "長劍", "Long Sword", "Fury", "gear", 2, 1, 0, "reaction", "快抽（反應，打出時裝備到你單位）。裝備：狂怒符能。被裝備單位戰力+2。", "equip2,quickdraw", "Equipment", "SFD", "稀有", "SFD-022", 2, 0],
["sfd023", "鋒芒貫穿", "Piercing Light", "Fury", "spell", 2, 1, 0, "", "[Repeat] 2能量狂怒符能 (You may pay the additional cost to repeat this spell's effect.) Deal 2 to a unit at a battlefield, then deal 2 to up to one other unit.", "repeat:2:1:Fury", "", "SFD", "稀有", "SFD-023", 0, 0],
["sfd024", "銳兒・磁力", "Rell, Magnetic", "Fury", "unit", 4, 0, 4, "", "【坦克】 (I must be assigned combat damage first.) When I attack, you may play an Equipment with Energy cost no more than 2能量, ignoring its cost, and attach it to me.", "tank", "Rell,Noxus", "SFD", "稀有", "SFD-024", 0, 0],
["sfd025", "雷葛爾・撲擊", "Rengar, Pouncing", "Fury", "unit", 3, 1, 3, "reaction", "【反應】 (Play any time, even before spells and abilities resolve, including to a battlefield you control.) [Assault 2] (+2 戰力 while I'm an attacker.) I can be played to a battlefield you're attacking.", "assault2,reactionUnit", "Cat,Rengar,Ixtal", "SFD", "稀有", "SFD-025", 0, 0],
["rumbleHot", "藍寶・火爆", "Rumble, Hotheaded", "Fury", "unit", 4, 0, 4, "", "你的機甲具有強攻。征服時可回收另一名友方單位，從棄牌區打出機甲並減費。", "rumbleHot", "Rumble,Mech", "SFD", "稀有", "SFD-026", 0, 0],
["sfd027", "陷丘怪", "Dunebreaker", "Fury", "unit", 7, 1, 7, "", "If you have two or fewer cards in your hand, I enter ready. When I hold, draw 2.", "", "The Void", "SFD", "史詩", "SFD-027", 0, 0],
["sfd028", "路西恩・神射手", "Lucian, Gunslinger", "Fury", "unit", 3, 0, 2, "", "【強攻】 (+1 戰力 while I'm an attacker.) When I attack, deal damage equal to my 【強攻】 to an enemy unit here.", "assault1", "Lucian,Demacia,Sentinel", "SFD", "史詩", "SFD-028", 0, 0],
["sfd029", "雷珂煞・突破者", "Rek'Sai, Breacher", "Fury", "unit", 3, 0, 3, "", "【急速】 (You may pay 1能量狂怒符能 as an additional cost to have me enter ready.) 【強攻】 (+1 戰力 while I'm an attacker.) Friendly units played from anywhere other than a player's hand have 【急速】.", "accel,assault1", "Rek'Sai,The Void", "SFD", "史詩", "SFD-029", 0, 0],
["sfd030", "阿雷昂天降", "Skyfall of Areion", "Fury", "gear", 3, 0, 0, "", "【裝備】 1能量狂怒符能 (1能量狂怒符能: Attach this to a unit you control.)  My hold effects are also conquer effects, and vice versa.", "", "Equipment", "SFD", "史詩", "SFD-030", 2, 0],
["sfd031", "砂皇召喚", "Desert's Call", "Calm", "spell", 2, 0, 0, "", "重複 2能量 打出2戰力Sand Soldier衍生物。", "sp:token:sand,repeat:2:0:any", "", "SFD", "普通", "SFD-031", 0, 0],
["sfd032", "繳械打擊", "Disarming Rake", "Calm", "unit", 3, 1, 2, "", "When you play me, you may kill a gear.", "", "Demacia", "SFD", "普通", "SFD-032", 0, 0],
["sfd033", "多蘭之盾", "Doran's Shield", "Calm", "gear", 1, 0, 0, "", "裝備： 止靜符能 坦克。", "tank", "Equipment", "SFD", "普通", "SFD-033", 1, 0],
["sfd034", "野性力量", "Feral Strength", "Calm", "spell", 2, 0, 0, "reaction", "反應。 重複 2能量 令一名單位本回合戰力+2。", "sp:tempAny:2,repeat:2:0:any", "", "SFD", "普通", "SFD-034", 0, 0],
["sfd035", "通道守護者", "Guardian of the Passage", "Calm", "unit", 6, 0, 6, "", "When I hold, you may return a unit or gear from your trash to your hand.", "", "Spirit,Shadow Isles", "SFD", "普通", "SFD-035", 0, 0],
["sfd036", "孤單普羅", "Lonely Poro", "Calm", "unit", 2, 0, 2, "", "【亡語】 — If I died alone, draw 1. (When I die, get the effect. I'm alone if there are no other friendly units here.)", "", "Poro,Freljord", "SFD", "普通", "SFD-036", 0, 0],
["sfd037", "那歐斥候", "Navori Scout", "Calm", "unit", 4, 0, 4, "", "偏折。", "deflect", "Yordle,Ionia", "SFD", "普通", "SFD-037", 0, 0],
["sfd038", "彩帶舞者", "Ribbon Dancer", "Calm", "unit", 3, 0, 3, "", "When I move to a battlefield, give another friendly unit +1 戰力 this turn.", "", "Ionia", "SFD", "普通", "SFD-038", 0, 0],
["sfd039", "擁皇派", "Royal Entourage", "Calm", "unit", 3, 1, 4, "", "When you play me, ready or exhaust a legend.", "", "Shurima", "SFD", "普通", "SFD-039", 0, 0],
["sfd040", "砰咚！", "Thwonk!", "Calm", "spell", 2, 0, 0, "action", "【行動】 (Play on your turn or in showdowns.) [Repeat] 2能量 (You may pay the additional cost to repeat this spell's effect.) Stun an attacking unit. (It doesn't deal combat damage this turn.)", "repeat:2:0:any", "", "SFD", "普通", "SFD-040", 0, 0],
["sfd041", "鐵匠學徒", "Apprentice Smith", "Calm", "unit", 2, 0, 2, "", "When I move, reveal the top card of your Main Deck. If it's a gear, draw it. Otherwise, recycle it.", "", "Freljord", "SFD", "不凡", "SFD-041", 0, 0],
["sfd042", "兇殘之柄", "Brutalizer", "Calm", "gear", 2, 0, 0, "", "【裝備】支付 1 點止靜符能，將此裝備附於你控制的單位。若於本回合裝備，該單位額外獲得 2 點戰力。", "", "Equipment", "SFD", "不凡", "SFD-042", 1, 0],
["sfd043", "空砂防壁", "Emperor's Divide", "Calm", "spell", 2, 0, 0, "action,hidden", "【暗藏】 (Hide now for 任意符能 to react with later for 0能量.) 【行動】 (Play on your turn or in showdowns.) Move any number of friendly units at a battlefield to their base.", "hidden", "", "SFD", "不凡", "SFD-043", 0, 0],
["sfd044", "軍團軍需官", "Legion Quartermaster", "Calm", "unit", 3, 0, 4, "", "As an additional cost to play me, return a friendly gear to its owner's hand.", "", "Trifarian,Noxus", "SFD", "不凡", "SFD-044", 0, 0],
["sfd045", "移花接木", "Not So Fast", "Calm", "spell", 2, 1, 0, "reaction", "【反應】 (Play any time, even before spells and abilities resolve.) Counter an enemy spell or ability that chooses a friendly unit or gear.", "", "", "SFD", "不凡", "SFD-045", 0, 0],
["sfd046", "普羅點心", "Poro Snax", "Calm", "gear", 1, 1, 0, "", "When you play this, draw 1. 1能量止靜符能, 休眠, Kill this: Draw 1.", "", "", "SFD", "不凡", "SFD-046", 0, 0],
["sfd047", "猿族長老", "Simian Ancestor", "Calm", "unit", 5, 1, 5, "", "When you buff me, ready me.", "", "Ionia", "SFD", "不凡", "SFD-047", 0, 0],
["sfd048", "星角獸牧人", "Stellacorn Herder", "Calm", "unit", 4, 0, 3, "", "When I move, draw 1.", "", "Mount Targon", "SFD", "不凡", "SFD-048", 0, 0],
["sfd049", "亞菲利歐・非凡", "Aphelios, Exalted", "Calm", "unit", 4, 1, 4, "", "When you attach an Equipment to me, choose one that hasn't been chosen this turn —Ready 2 runes.Channel 1 rune exhausted.Buff a friendly unit.", "", "Aphelios,Mount Targon", "SFD", "稀有", "SFD-049", 0, 0],
["sfd050", "阿祈爾・飛昇者", "Azir, Ascendant", "Calm", "unit", 6, 1, 6, "action", "止靜符能: 【行動】 — Choose a unit you control. Move me to its location and it to my original location. If it's equipped, you may attach one of its Equipment to me. Use only once per turn.", "", "Bird,Azir,Shurima", "SFD", "稀有", "SFD-050", 0, 0],
["sfd051", "守護天使", "Guardian Angel", "Calm", "gear", 2, 0, 0, "", "【裝備】 止靜符能 (止靜符能: Attach this to a unit you control.)  If I would die, kill Guardian Angel instead. Heal me, exhaust me, and recall me.", "", "Equipment", "SFD", "稀有", "SFD-051", 1, 0],
["sfd052", "黑冰之心", "Heart of Dark Ice", "Calm", "gear", 3, 1, 0, "", "休眠: 令一名單位本回合戰力+3。", "gear:tempAny:3", "", "SFD", "稀有", "SFD-052", 0, 0],
["sfd053", "珍娜・救贖", "Janna, Savior", "Calm", "unit", 3, 1, 3, "reaction", "【反應】 (Play any time, even before spells and abilities resolve, including to a battlefield you control.) When you play me, heal your units here, then move an enemy unit from here to its base.", "reactionUnit", "Janna,Zaun", "SFD", "稀有", "SFD-053", 0, 0],
["sfd054", "賈克斯・無可匹敵", "Jax, Unmatched", "Calm", "unit", 5, 1, 5, "reaction", "【偏折】 (Opponents must pay 任意符能 to choose me with a spell or ability.) Each Equipment in your hand has 【快抽】. (It gains 【反應】. When you play it, attach it to a unit you control.)", "deflect,reactionUnit", "Jax,Icathia", "SFD", "稀有", "SFD-054", 0, 0],
["sfd055", "巨型約德爾人", "Needlessly Large Yordle", "Calm", "unit", 10, 3, 5, "", "[Shield 5] (+5 戰力 while I'm a defender.) 【坦克】 (I must be assigned combat damage first.) I cost 2能量止靜符能 less for each point you scored from holding this turn.", "tank,shield5", "Yordle,Bandle City", "SFD", "稀有", "SFD-055", 0, 0],
["sfd056", "史特拉克手套", "Sterak's Gage", "Calm", "gear", 3, 2, 0, "reaction", "快抽。 裝備： 止靜符能", "quickdraw", "Equipment", "SFD", "稀有", "SFD-056", 3, 0],
["sfd057", "伊瑞莉雅・狂熱", "Irelia, Fervent", "Calm", "unit", 5, 0, 4, "", "【偏折】 (Opponents must pay 任意符能 to choose me with a spell or ability.) When you choose or ready me, give me +1 戰力 this turn.", "deflect", "Irelia,Ionia", "SFD", "史詩", "SFD-057", 0, 0],
["sfd058", "鄂爾・鐵匠", "Ornn, Blacksmith", "Calm", "unit", 5, 1, 5, "", "When you play me or when I hold, look at the top 4 cards of your Main Deck. You may reveal a gear from among them and draw it. Then recycle the rest.", "", "Ornn,Freljord", "SFD", "史詩", "SFD-058", 0, 0],
["sfd059", "斯弗頌歌爾", "Svellsongur", "Calm", "gear", 3, 1, 0, "", "【裝備】 1能量止靜符能 (1能量止靜符能: Attach this to a unit you control.) As this is attached to a unit, copy that unit's text to this Equipment's effect text for as long as this is attached to it.", "", "Equipment", "SFD", "史詩", "SFD-059", 0, 0],
["sfd060", "塔蒂雅娜．皇冠守衛", "Tianna Crownguard", "Calm", "unit", 7, 2, 4, "", "【偏折】 (Opponents must pay 任意符能 to choose me with a spell or ability.) While I'm at a battlefield, opponents can't score points.", "deflect", "Elite,Demacia", "SFD", "史詩", "SFD-060", 0, 0],
["sfd061", "勵志工程師", "Aspiring Engineer", "Mind", "unit", 3, 1, 3, "", "When you play me, return a gear from your trash to your hand.", "", "Piltover", "SFD", "普通", "SFD-061", 0, 0],
["bubbleBot", "泡泡機器人", "Bubble Bot", "Mind", "unit", 3, 0, 3, "", "打出時，讓另一名友方機甲活躍。", "readyMech", "Mech", "SFD", "普通", "SFD-062", 0, 0],
["sfd063", "生化科技容器", "Chemtech Cask", "Mind", "gear", 1, 0, 0, "", "When you play a spell on an opponent's turn, you may exhaust me to play a Gold gear token exhausted.", "", "", "SFD", "普通", "SFD-063", 0, 0],
["sfd064", "布甲", "Cloth Armor", "Mind", "gear", 1, 0, 0, "reaction", "快抽。 裝備： 心智符能 堅守2。", "quickdraw,shield2", "Equipment", "SFD", "普通", "SFD-064", 0, 0],
["forecaster", "預報員", "Forecaster", "Mind", "unit", 2, 0, 2, "", "你的機甲具有預見。", "forecaster", "Mech", "SFD", "普通", "SFD-065", 0, 0],
["frigid", "寒冰之觸", "Frigid Touch", "Mind", "spell", 2, 0, 0, "reaction", "反應。重複2能量。令一名單位本回合戰力-2（最低1）。", "debuff2,repeat2", "", "SFD", "普通", "SFD-066", 0, 0],
["sfd067", "寒霜幼獸", "Frostcoat Cub", "Mind", "unit", 3, 0, 3, "", "You may pay 心智符能 as an additional cost to play me. When you play me, if you paid the additional cost, give a unit -2 戰力 this turn.", "", "Dog,Freljord", "SFD", "普通", "SFD-067", 0, 0],
["sfd068", "改造狂人", "Gearhead", "Mind", "unit", 5, 0, 3, "", "【急速】 (You may pay 1能量心智符能 as an additional cost to have me enter ready.) Each Equipment attached to me gives double its base Might bonus.", "accel,gearhead", "Zaun", "SFD", "普通", "SFD-068", 0, 0],
["plundering", "掠奪普羅", "Plundering Poro", "Mind", "unit", 2, 0, 2, "", "當我征服時，休眠打出金幣裝備衍生物。", "conquerGold", "Poro", "SFD", "普通", "SFD-069", 0, 0],
["wages", "痛苦代價", "Wages of Pain", "Mind", "spell", 3, 0, 0, "action,hidden", "暗藏。行動。對戰場一名單位造成3點傷害，休眠打出金幣衍生物。", "dmgBF3gold,hidden", "", "SFD", "普通", "SFD-070", 0, 0],
["breakneck", "疾馳機甲", "Breakneck Mech", "Mind", "unit", 8, 2, 7, "", "你的機甲具有偏折與遊走。若你控制另一名機甲，我活躍進場。", "breakneck", "Mech", "SFD", "不凡", "SFD-071", 0, 0],
["sfd072", "滑板女孩", "Dropboarder", "Mind", "unit", 4, 0, 4, "", "When you play me, if you control two or more gear, ready me.", "", "Zaun", "SFD", "不凡", "SFD-072", 0, 0],
["sfd073", "實驗型海克斯板甲", "Experimental Hexplate", "Mind", "gear", 1, 0, 0, "", "【裝備】 心智符能 (心智符能: Attach this to a unit you control.)  I am a Mech.", "", "Equipment", "SFD", "不凡", "SFD-073", 1, 0],
["sfd074", "扒手", "Pickpocket", "Mind", "unit", 3, 0, 3, "", "When you play me, you may kill a gear with Energy cost no more than 1能量. If you do, play a Gold gear token exhausted.", "", "Zaun", "SFD", "不凡", "SFD-074", 0, 0],
["sfd075", "進步的獎賞", "Prize of Progress", "Mind", "unit", 4, 1, 3, "", "When you use an activated ability of a gear, give me +1 戰力 this turn.", "", "Mech,Piltover", "SFD", "不凡", "SFD-075", 0, 0],
["production", "量產激增", "Production Surge", "Mind", "spell", 4, 1, 0, "", "若你控制機甲費用減少2。在基地打出3戰力機甲衍生物，抽1張。", "production", "", "SFD", "不凡", "SFD-076", 0, 0],
["sfd077", "火箭亂發", "Rocket Barrage", "Mind", "spell", 4, 1, 0, "", "[Repeat] 4能量心智符能 (You may pay the additional cost to repeat this spell's effect, and may make different choices.) Choose one —Deal 4 to a unit in a base.Kill a gear.", "repeat:4:1:Mind", "", "SFD", "不凡", "SFD-077", 0, 0],
["sfd078", "時空傳送門", "Temporal Portal", "Mind", "gear", 3, 0, 0, "", "任意符能, 休眠: Give the next spell you play this turn [Repeat] equal to its cost. (You may pay the additional cost to repeat the spell's effect.)", "", "", "SFD", "不凡", "SFD-078", 0, 0],
["sfd079", "巴德・善變", "Bard, Mercurial", "Mind", "unit", 4, 1, 4, "", "You may exhaust your legend as an additional cost to play me. When you play me, if you paid the additional cost, move any number of your units to an open battlefield.", "", "Bard", "SFD", "稀有", "SFD-079", 0, 0],
["bellows", "風箱吐息", "Bellows Breath", "Mind", "spell", 1, 1, 0, "action", "行動。重複1能量+心智符能。對同一位置最多三名單位各造成1點傷害。", "bellows,repeatBellows", "", "SFD", "稀有", "SFD-080", 0, 0],
["sfd081", "老千", "Card Sharp", "Mind", "unit", 3, 0, 3, "", "When you play me, you and each opponent may play a Gold gear token exhausted. For each opponent who did, you play a Gold gear token exhausted.", "", "Bilgewater", "SFD", "稀有", "SFD-081", 0, 0],
["sfd082", "伊澤瑞爾・衝刺", "Ezreal, Dashing", "Mind", "unit", 4, 1, 3, "action", "When I attack or defend, deal damage equal to my Might to an enemy unit here. I don't deal combat damage. 心智符能: 【行動】 — Move me to your base.", "", "Ezreal,Piltover", "SFD", "稀有", "SFD-082", 0, 0],
["sfd083", "海克斯科技異常", "Hextech Anomaly", "Mind", "gear", 3, 1, 0, "reaction", "休眠: 【反應】 — Pay any amount of 任意符能 to 【產生】 that much Energy. (Abilities that add resources can't be reacted to.)", "", "", "SFD", "稀有", "SFD-083", 0, 0],
["sfd084", "杰西・進步之子", "Jayce, Man of Progress", "Mind", "unit", 4, 0, 4, "", "When you play me, you may kill a friendly gear. If you do, you may play a gear with Energy cost no more than 7能量 from hand this turn, ignoring its Energy cost. (You must still pay its Power cost.)", "", "Jayce,Piltover", "SFD", "稀有", "SFD-084", 0, 0],
["sfd085", "鄂爾・鍛造之神", "Ornn, Forge God", "Mind", "unit", 6, 0, 4, "", "[Deflect 2] (Opponents must pay 任意符能任意符能 to choose me with a spell or ability.) 【武器大師】 (When you play me, you may 【裝備】 one of your Equipment to me for 任意符能 less, even if it's already attached.) I have +1 戰力 for each friendly gear.", "weaponmaster,ornnForge,deflect2", "Ornn,Freljord", "SFD", "稀有", "SFD-085", 0, 0],
["sfd086", "世界地圖", "World Atlas", "Mind", "gear", 3, 0, 0, "", "【裝備】 心智符能 (心智符能: Attach this to a unit you control.)  When I hold, play two Gold gear tokens exhausted.", "", "Equipment", "SFD", "稀有", "SFD-086", 2, 0],
["sfd087", "預示之兆", "Premonition", "Mind", "spell", 2, 3, 0, "reaction", "反應。 抽3張。", "sp:draw:3", "", "SFD", "史詩", "SFD-087", 0, 0],
["sfd088", "睿娜妲．格萊斯克・首腦", "Renata Glasc, Mastermind", "Mind", "unit", 5, 0, 4, "", "1能量心智符能: Draw 1. 4能量心智符能心智符能心智符能心智符能, 休眠: Score 1 point. Use my abilities only while I'm at a battlefield.", "", "Renata Glasc,Zaun", "SFD", "史詩", "SFD-088", 0, 0],
["rumbleScrap", "藍寶・鬥士", "Rumble, Scrapper", "Mind", "unit", 5, 1, 4, "", "你的機甲戰力+1（包括我）。據守時在基地打出3戰力機甲衍生物。", "rumbleScrap", "Rumble,Mech", "SFD", "史詩", "SFD-089", 0, 0],
["sfd090", "驅動・Z", "The Zero Drive", "Mind", "gear", 3, 0, 0, "", "【裝備】 1能量心智符能 (1能量心智符能: Attach this to a unit you control.) 3能量心智符能, Banish this: Play all units banished with this, ignoring their costs. (Use only if unattached.)  【亡語】 — Banish me. (When I die, get the effect.)", "", "Equipment", "SFD", "史詩", "SFD-090", 2, 0],
["sfd091", "布爾魯船長", "Buhru Captain", "Body", "unit", 3, 1, 3, "", "When you play me, you may draw 1 or buff me. (To buff a unit, give it a +1 戰力 buff if it doesn't already have one.)", "", "Bilgewater", "SFD", "普通", "SFD-091", 0, 0],
["sfd092", "戰鬥主廚", "Combat Chef", "Body", "unit", 5, 0, 5, "", "武器大師。", "weaponmaster", "Demacia", "SFD", "普通", "SFD-092", 0, 0],
["sfd093", "無畏先鋒", "Dauntless Vanguard", "Body", "unit", 4, 1, 4, "", "You may play me to an occupied enemy battlefield.", "openBF", "Elite,Demacia", "SFD", "普通", "SFD-093", 0, 0],
["sfd094", "兇翼獸", "Direwing", "Body", "unit", 7, 0, 7, "", "I enter ready if you control another Dragon.", "", "Dragon,Demacia", "SFD", "普通", "SFD-094", 0, 0],
["sfd095", "多蘭之劍", "Doran's Blade", "Body", "gear", 2, 0, 0, "", "裝備： 身軀符能", "", "Equipment", "SFD", "普通", "SFD-095", 2, 0],
["sfd096", "羅倫特家族刀劍收藏家", "Laurent Bladekeeper", "Body", "unit", 3, 0, 3, "", "Ganking (I can move from battlefield to battlefield.)", "ganking", "Demacia", "SFD", "普通", "SFD-096", 0, 0],
["punchFirst", "先發制人", "Punch First", "Body", "spell", 1, 2, 0, "action", "行動。令一名單位本回合戰力+5。", "buff5", "", "SFD", "普通", "SFD-097", 0, 0],
["sfd098", "海猴", "Sea Monkey", "Body", "unit", 2, 0, 2, "", "You may pay 1能量 as an additional cost to play me. When you play me, if you paid the additional cost, buff me. (Give me a +1 戰力 buff if I don't already have one.)", "", "Pirate,Bilgewater", "SFD", "普通", "SFD-098", 0, 0],
["sfd099", "老兵普羅", "Veteran Poro", "Body", "unit", 2, 0, 2, "", "武器大師。", "weaponmaster", "Poro,Freljord", "SFD", "普通", "SFD-099", 0, 0],
["sfd100", "約德爾探險家", "Yordle Explorer", "Body", "unit", 4, 0, 4, "", "When you play a card with Power cost 任意符能任意符能 or more, draw 1.", "", "Yordle,Bandle City", "SFD", "普通", "SFD-100", 0, 0],
["sfd101", "妖精龍", "Fae Dragon", "Body", "unit", 7, 1, 7, "", "When you play me, buff up to four friendly units. (Give each a +1 戰力 buff if it doesn't have one.) When you spend a buff, play a Gold gear token exhausted.", "", "Fae,Dragon,Bandle City", "SFD", "不凡", "SFD-101", 0, 0],
["sfd102", "吸魔劍", "Hexdrinker", "Body", "gear", 2, 0, 0, "", "裝備： 身軀符能 偏折。", "deflect", "Equipment", "SFD", "不凡", "SFD-102", 1, 0],
["sfd103", "青囊魚", "Jaull-Fish", "Body", "unit", 7, 2, 6, "", "【急速】 (You may pay 1能量身軀符能 as an additional cost to have me enter ready.) I cost 2能量 less for each of your 【威猛】 units. (A unit is Mighty while it has 5+ 戰力.)", "accel", "Bilgewater", "SFD", "不凡", "SFD-103", 0, 0],
["sfd104", "反魔法英石紀念碑", "Petricite Monument", "Body", "gear", 2, 0, 0, "", "【瞬息】 (Kill this at the start of its controller's Beginning Phase, before scoring.) Friendly units have 【偏折】. (Opponents must pay 任意符能 to choose them with a spell or ability.)", "temporary,deflect", "", "SFD", "不凡", "SFD-104", 0, 0],
["sfd105", "遺跡獵人", "Ruin Runner", "Body", "unit", 6, 0, 5, "", "I can't be chosen by enemy spells and abilities.", "", "Shurima", "SFD", "不凡", "SFD-105", 0, 0],
["sfd106", "大展武力", "Show of Strength", "Body", "spell", 2, 1, 0, "reaction", "【反應】 (Play any time, even before spells and abilities resolve.) Draw 1 for each of your 【威猛】 units. (A unit is Mighty while it has 5+ 戰力.)", "", "", "SFD", "不凡", "SFD-106", 0, 0],
["sfd107", "擊倒", "Strike Down", "Body", "spell", 3, 1, 0, "", "Choose an equipped friendly unit. It deals damage equal to its Might to an enemy unit. Then detach an Equipment from it.", "", "", "SFD", "不凡", "SFD-107", 0, 0],
["sfd108", "好戰者鎧甲", "Warmog's Armor", "Body", "gear", 1, 0, 0, "", "裝備： 身軀符能 征服時， 增益我。", "conq:buffSelf", "Equipment", "SFD", "不凡", "SFD-108", 1, 0],
["sfd109", "埃可尚・調皮", "Akshan, Mischievous", "Body", "unit", 4, 0, 4, "", "【武器大師】 You may pay 身軀符能身軀符能 as an additional cost to play me. When you play me, if you paid the additional cost, move an enemy gear to your base. You control it until I leave the board. If it's an Equipment, attach it to me.", "weaponmaster", "Akshan,Shurima,Sentinel", "SFD", "稀有", "SFD-109", 0, 0],
["fioraPeerless", "菲歐拉・無雙", "Fiora, Peerless", "Body", "unit", 3, 1, 3, "", "我一對一進攻或防守時，本場戰鬥戰力加倍。", "fioraPeerless", "Fiora", "SFD", "稀有", "SFD-110", 0, 0],
["sfd111", "熱心相助", "Here to Help", "Body", "spell", 2, 1, 0, "action,hidden", "【暗藏】 (Hide now for 任意符能 to react with later for 0能量.) 【行動】 (Play on your turn or in showdowns.) You may play a unit from hand to a battlefield you control, reducing its cost by 3能量.", "hidden", "", "SFD", "稀有", "SFD-111", 0, 0],
["sfd112", "神臂加登", "Kato the Arm", "Body", "unit", 4, 1, 3, "", "【偏折】 (Opponents must pay 任意符能 to choose me with a spell or ability.) When I move to a battlefield, give a friendly unit my keywords and +戰力 equal to my Might this turn.", "deflect", "Noxus", "SFD", "稀有", "SFD-112", 0, 0],
["sfd113", "路西恩・無情", "Lucian, Merciless", "Body", "unit", 3, 0, 3, "", "【武器大師】 (When you play me, you may 【裝備】 one of your Equipment to me for 任意符能 less, even if it's already attached.) The first time I conquer each turn, ready me.", "weaponmaster", "Lucian,Demacia,Sentinel", "SFD", "稀有", "SFD-113", 0, 0],
["sfd114", "行軍詔令", "Marching Orders", "Body", "spell", 3, 0, 0, "action", "【行動】 (Play on your turn or in showdowns.) [Repeat] 3能量 (You may pay the additional cost to repeat this spell's effect.) Choose a friendly unit anywhere and an enemy unit at a battlefield. They deal damage equal to their Mights to each other.", "repeat:3:0:any", "", "SFD", "稀有", "SFD-114", 0, 0],
["sfd115", "三相之力", "Trinity Force", "Body", "gear", 4, 0, 0, "", "【裝備】 身軀符能 (身軀符能: Attach this to a unit you control.)  When I hold, score 1 point.", "", "Equipment", "SFD", "稀有", "SFD-115", 2, 0],
["sfd116", "犽凝・劍士", "Yone, Blademaster", "Body", "unit", 5, 1, 5, "", "【武器大師】 (When you play me, you may 【裝備】 one of your Equipment to me for 任意符能 less, even if it's already attached.) When I conquer an open battlefield, deal damage equal to my Might to an enemy unit in a base.", "weaponmaster", "Yone,Ionia,Demon", "SFD", "稀有", "SFD-116", 0, 0],
["sfd117", "遠古石陣", "Ancient Henge", "Body", "gear", 2, 1, 0, "reaction", "休眠: 【反應】 — Pay any amount of Energy to 【產生】 that much 任意符能. (Abilities that add resources can't be reacted to.)", "", "", "SFD", "史詩", "SFD-117", 0, 0],
["sfd118", "凍骨者", "Boneshiver", "Body", "gear", 3, 0, 0, "", "【裝備】 1能量身軀符能 (1能量身軀符能: Attach this to a unit you control.)  When I conquer, channel 1 rune exhausted.", "", "Equipment", "SFD", "史詩", "SFD-118", 2, 0],
["sfd119", "賈克斯・不屈", "Jax, Unrelenting", "Body", "unit", 4, 1, 3, "", "【武器大師】 (When you play me, you may 【裝備】 one of your Equipment to me for 任意符能 less, even if it's already attached.) When you attach an Equipment to me, you may pay 1能量 to draw 1.", "weaponmaster", "Jax,Icathia", "SFD", "史詩", "SFD-119", 0, 0],
["sfd120", "希維爾・野心勃勃", "Sivir, Ambitious", "Body", "unit", 6, 3, 7, "", "[Deflect 2] (Opponents must pay 任意符能任意符能 to choose me with a spell or Ability.) When I conquer after an attack, if you assigned 5 or more excess damage to enemy units, you may deal that much to an enemy unit.", "deflect2", "Sivir,Shurima", "SFD", "史詩", "SFD-120", 0, 0],
["sfd121", "黑市掮客", "Black Market Broker", "Chaos", "unit", 3, 0, 3, "", "When you play a card from face down, play a Gold gear token exhausted.", "blackMarketBroker", "Zaun", "SFD", "普通", "SFD-121", 0, 0],
["sfd122", "打擊宣言", "Called Shot", "Chaos", "spell", 0, 1, 0, "action", "【行動】 (Play on your turn or in showdowns.) [Repeat] 渾沌符能 (You may pay the additional cost to repeat this spell's effect.) Look at the top 2 cards of your Main Deck. Draw one and recycle the other.", "", "", "SFD", "普通", "SFD-122", 0, 0],
["sfd123", "腐敗執法者", "Corrupt Enforcer", "Chaos", "unit", 3, 1, 4, "", "When I move to a battlefield, discard 1. When I win a combat, draw 1.", "", "Piltover", "SFD", "普通", "SFD-123", 0, 0],
["sfd124", "多蘭之戒", "Doran's Ring", "Chaos", "gear", 1, 0, 0, "", "【裝備】 渾沌符能 (渾沌符能: Attach this to a unit you control.)  When I conquer, discard 1, then draw 1.", "", "Equipment", "SFD", "普通", "SFD-124", 1, 0],
["sfd125", "引路妖精", "Fae Porter", "Chaos", "unit", 4, 0, 4, "", "When I move to a battlefield, you may pay 渾沌符能 to move a unit you control to the same battlefield.", "", "Fae,Ionia", "SFD", "普通", "SFD-125", 0, 0],
["sfd126", "忠誠幼犬", "Loyal Pup", "Chaos", "unit", 3, 0, 3, "", "When you defend at a battlefield, you may move me there.", "", "Dog,Bandle City", "SFD", "普通", "SFD-126", 0, 0],
["sfd127", "稟文大師", "Master Bingwen", "Chaos", "unit", 6, 0, 6, "", "武器大師。", "weaponmaster", "Ionia", "SFD", "普通", "SFD-127", 0, 0],
["sfd128", "過度狂熱的粉絲", "Overzealous Fan", "Chaos", "unit", 2, 0, 2, "", "When I defend, you may kill me to move an attacking unit to its base.", "", "Noxus", "SFD", "普通", "SFD-128", 0, 0],
["sfd129", "誘人陷阱", "Temptation", "Chaos", "spell", 2, 0, 0, "", "[Repeat] 2能量 (You may pay the additional cost to repeat this spell's effect.) Move an enemy unit to a location where there's a unit with the same controller.", "repeat:2:0:any", "", "SFD", "普通", "SFD-129", 0, 0],
["sfd130", "寶藏獵人", "Treasure Hunter", "Chaos", "unit", 2, 0, 1, "", "When I move, play a Gold gear token exhausted.", "", "Shurima", "SFD", "普通", "SFD-130", 0, 0],
["sfd131", "遠古好戰者", "Ancient Warmonger", "Chaos", "unit", 5, 0, 4, "", "【急速】 (You may pay 1能量渾沌符能 as an additional cost to have me enter ready.) I have 【強攻】 equal to the number of enemy units here. (+1 戰力 while I'm an attacker for each instance of Assault.)", "accel,warmonger", "Spirit,Noxus", "SFD", "不凡", "SFD-131", 0, 0],
["sfd132", "深淵巨獸", "Beast Below", "Chaos", "unit", 7, 2, 8, "", "When you play me, return another friendly unit and an enemy unit to their owners' hands.", "", "Bilgewater", "SFD", "不凡", "SFD-132", 0, 0],
["sfd133", "輕靈之靴", "Boots of Swiftness", "Chaos", "gear", 3, 0, 0, "", "裝備： 渾沌符能 遊走。", "ganking", "Equipment", "SFD", "不凡", "SFD-133", 2, 0],
["sfd134", "剔除鐮刀", "Cull", "Chaos", "gear", 1, 0, 0, "", "【裝備】 渾沌符能 (渾沌符能: Attach this to a unit you control.)  When I conquer, play a Gold gear token exhausted.", "", "Equipment", "SFD", "不凡", "SFD-134", 1, 0],
["sfd135", "工廠召回", "Factory Recall", "Chaos", "spell", 1, 0, 0, "action", "【行動】 (Play on your turn or in showdowns.) Return a gear to its owner's hand.", "", "", "SFD", "不凡", "SFD-135", 0, 0],
["sfd136", "討價還價", "Hard Bargain", "Chaos", "spell", 2, 0, 0, "reaction", "【反應】 (Play any time, even before spells and abilities resolve.) [Repeat] 2能量 (You may pay the additional cost to repeat this spell's effect.) Counter a spell unless its controller pays 2能量.", "repeat:2:0:any", "", "SFD", "不凡", "SFD-136", 0, 0],
["sfd137", "魚叉小隊", "Harpoon Squad", "Chaos", "unit", 4, 0, 4, "", "When I move from a battlefield, give me +2 戰力 this turn.", "", "Pirate,Bilgewater", "SFD", "不凡", "SFD-137", 0, 0],
["sfd138", "風吟鳥人", "Windsinger", "Chaos", "unit", 2, 0, 1, "hidden", "Hidden (Hide now for 任意符能 to react with later for 0能量.) When you play me, you may return another unit at a battlefield with 3 戰力 or less to its owner's hand.", "hidden", "Ionia", "SFD", "不凡", "SFD-138", 0, 0],
["sfd139", "夜色緣界", "Edge of Night", "Chaos", "gear", 3, 0, 0, "hidden", "【暗藏】 (Hide now for 任意符能 to react with later for 0能量.) When you play this from face down, attach it to a unit you control here. 【裝備】 渾沌符能 (渾沌符能: Attach this to a unit you control.)", "hidden", "Equipment", "SFD", "稀有", "SFD-139", 2, 0],
["sfd140", "飛斯・搗蛋鬼", "Fizz, Trickster", "Chaos", "unit", 3, 1, 3, "", "When you play me, you may play a spell from your trash with Energy cost no more than 3能量, ignoring its Energy cost. Recycle that spell after you play it. (You must still pay its Power cost.)", "", "Yordle,Fizz,Bilgewater", "SFD", "稀有", "SFD-140", 0, 0],
["sfd141", "伊瑞莉雅・優雅", "Irelia, Graceful", "Chaos", "unit", 4, 1, 4, "", "Your spells that choose me cost 1能量 or 任意符能 less.", "", "Irelia,Ionia", "SFD", "稀有", "SFD-141", 0, 0],
["sfd142", "杰．梅德拉達", "Jae Medarda", "Chaos", "unit", 5, 2, 5, "", "When you choose me with a spell, draw 1.", "", "Noxus", "SFD", "稀有", "SFD-142", 0, 0],
["sfd143", "希維爾・傭兵", "Sivir, Mercenary", "Chaos", "unit", 4, 1, 4, "", "【急速】 (You may pay 1能量渾沌符能 as an additional cost to have me enter ready.) If you've spent at least 任意符能任意符能 this turn, I have +2 戰力 and 【遊走】. (I can move from battlefield to battlefield.)", "accel,sivirMerc", "Sivir,Shurima", "SFD", "稀有", "SFD-143", 0, 0],
["sfd144", "靈魂之輪", "Spirit Wheel", "Chaos", "gear", 2, 0, 0, "", "When you choose a friendly unit, you may pay 1能量 and exhaust this to draw 1.", "", "", "SFD", "稀有", "SFD-144", 0, 0],
["sfd145", "掉包", "Switcheroo", "Chaos", "spell", 2, 2, 0, "action,hidden", "【暗藏】 (Hide now for 任意符能 to react with later for 0能量.) 【行動】 (Play on your turn or in showdowns.) Swap the Mights of two units at the same battlefield this turn.", "hidden", "", "SFD", "稀有", "SFD-145", 0, 0],
["sfd146", "薇可絲・陰鬱", "Vex, Cheerless", "Chaos", "unit", 5, 1, 5, "", "While I'm in combat, friendly spells cost 1能量任意符能 less to a minimum of 1能量, and enemy spells cost 1能量任意符能 more.", "", "Yordle,Vex,Shadow Isles", "SFD", "稀有", "SFD-146", 0, 0],
["sfd147", "沉入大海", "Downwell", "Chaos", "spell", 8, 2, 0, "", "Return all units and gear to their owners' hands.", "", "", "SFD", "史詩", "SFD-147", 0, 0],
["sfd148", "達瑞文・大膽", "Draven, Audacious", "Chaos", "unit", 6, 1, 6, "", "【偏折】 (Opponents must pay 任意符能 to choose me with a spell or ability.) The first time I win a combat each turn, you score 1 point. When I die in combat, choose an opponent. They score 1 point.", "deflect", "Draven,Noxus", "SFD", "史詩", "SFD-148", 0, 0],
["sfd149", "伊澤瑞爾・不世之才", "Ezreal, Prodigy", "Chaos", "unit", 3, 1, 3, "", "When you play me, discard 1, then draw 2. Optional additional costs you pay cost 1能量 or 任意符能 less.", "", "Ezreal,Piltover", "SFD", "史詩", "SFD-149", 0, 0],
["sfd150", "臨終葬儀", "Last Rites", "Chaos", "gear", 3, 0, 0, "", "【裝備】 — 渾沌符能, Recycle 2 cards from your trash (Pay the cost: Attach this to a unit you control.)  When I conquer or hold, you may play a unit from your trash. (You still pay its costs.)", "", "Equipment", "SFD", "史詩", "SFD-150", 2, 0],
["sfd151", "力量羈絆", "Bonds of Strength", "Order", "spell", 2, 0, 0, "reaction", "反應。 重複 2能量 Give two 友方單位s each +1 戰力 本回合。", "sp:tempFriendly:1,sp:tempFriendly:1,repeat:2:0:any", "", "SFD", "普通", "SFD-151", 0, 0],
["sfd152", "大善人", "Eminent Benefactor", "Order", "unit", 6, 0, 5, "", "When I hold, play two Gold gear tokens exhausted.", "", "Piltover", "SFD", "普通", "SFD-152", 0, 0],
["sfd153", "預示者之眼", "Eye of the Herald", "Order", "gear", 1, 0, 0, "", "【裝備】 秩序符能 (秩序符能: Attach this to a unit you control.)  When I move, play a 1 戰力 Recruit unit token here.", "", "Equipment", "SFD", "普通", "SFD-153", 0, 0],
["sfd154", "戒備！", "Guards!", "Order", "spell", 3, 0, 0, "hidden", "【暗藏】 (Hide now for 任意符能 to react with later for 0能量.) Play a 2 戰力 Sand Soldier unit token. You may pay 秩序符能 to ready it.", "hidden,sp:token:sand", "", "SFD", "普通", "SFD-154", 0, 0],
["honest", "誠實掮客", "Honest Broker", "Order", "unit", 2, 0, 2, "", "亡語—休眠打出金幣裝備衍生物。", "deathGold", "", "SFD", "普通", "SFD-155", 0, 0],
["sfd156", "羅倫特家族決鬥家", "Laurent Duelist", "Order", "unit", 4, 0, 3, "", "強攻2。", "assault2", "Demacia", "SFD", "普通", "SFD-156", 0, 0],
["sfd157", "王室衛兵", "Royal Guard", "Order", "unit", 4, 0, 2, "", "When you play me, play a 2 戰力 Sand Soldier unit token here.", "", "Shurima", "SFD", "普通", "SFD-157", 0, 0],
["sfd158", "塑沙者", "Sandshifter", "Order", "unit", 5, 2, 6, "", "When you play me, kill an enemy unit with 3 戰力 or less.", "", "Shurima", "SFD", "普通", "SFD-158", 0, 0],
["sfd159", "可靠羊角獵犬", "Trusty Ramhound", "Order", "unit", 2, 0, 2, "", "While you have another unit here, I have +1 戰力.", "trusty", "Dog,Elite,Demacia", "SFD", "普通", "SFD-159", 0, 0],
["sfd160", "佐恩龐克", "Zaun Punk", "Order", "unit", 3, 0, 3, "", "You may kill a friendly gear as an additional cost to play me. When you play me, if you paid the additional cost, kill a gear.", "", "Zaun", "SFD", "普通", "SFD-160", 0, 0],
["bfSword", "暴風大劍", "B.F. Sword", "Order", "gear", 4, 0, 0, "", "裝備：秩序符能。被裝備單位戰力+3。", "equip3", "Equipment", "SFD", "不凡", "SFD-161", 3, 0],
["sfd162", "血錢", "Blood Money", "Order", "spell", 2, 0, 0, "action", "【行動】 (Play on your turn or in showdowns.) Kill a unit at a battlefield with 2 戰力 or less. If it was an enemy unit, play a Gold gear token exhausted. If it was a friendly unit, play two Gold gear tokens exhausted.", "", "", "SFD", "不凡", "SFD-162", 0, 0],
["sfd163", "死亡之握", "Deathgrip", "Order", "spell", 2, 0, 0, "reaction", "【反應】 (Play any time, even before spells and abilities resolve.) Kill a friendly unit to give +戰力 equal to its Might to another friendly unit this turn. Draw 1.", "sp:draw:1", "", "SFD", "不凡", "SFD-163", 0, 0],
["sfd164", "拖入深淵", "Drag Under", "Order", "spell", 5, 1, 0, "action", "【行動】 (Play on your turn or in showdowns.) I cost 2能量 less to play from anywhere other than your hand. Kill a unit at a battlefield.", "sp:killBF", "", "SFD", "不凡", "SFD-164", 0, 0],
["sfd165", "格萊斯克藥劑師", "Glasc Mixologist", "Order", "unit", 5, 1, 5, "", "【亡語】 — You may play a unit with cost no more than 3能量 and no more than 任意符能 from your trash, ignoring its cost. (When I die, get the effect.)", "", "Zaun", "SFD", "不凡", "SFD-165", 0, 0],
["sfd166", "集結部隊", "Rally the Troops", "Order", "spell", 2, 0, 0, "action", "【行動】 (Play on your turn or in showdowns.) When a friendly unit is played this turn, buff it. (If it doesn't have a buff, it gets a +1 戰力 buff.) Draw 1.", "sp:draw:1", "", "SFD", "不凡", "SFD-166", 0, 0],
["unsung", "無名英雄", "Unsung Hero", "Order", "unit", 2, 0, 2, "", "亡語—若我曾為威猛（戰力5+），抽2張。", "deathMightyDraw", "", "SFD", "不凡", "SFD-167", 0, 0],
["sfd168", "先鋒軍械庫", "Vanguard Armory", "Order", "gear", 7, 1, 0, "", "休眠: Play three 1 戰力 Recruit unit tokens. (You may play them to different locations.)", "", "", "SFD", "不凡", "SFD-168", 0, 0],
["sfd169", "回憶祭壇", "Altar of Memories", "Order", "gear", 2, 0, 0, "", "When a friendly unit dies, you may exhaust me to draw 1, then put a card from your hand on the top or bottom of your Main Deck.", "", "", "SFD", "稀有", "SFD-169", 0, 0],
["sfd170", "雷珂煞・蟲群女王", "Rek'Sai, Swarm Queen", "Order", "unit", 5, 1, 5, "", "When I attack, you may reveal the top 2 cards of your Main Deck. You may play one. Then recycle the rest. If the played card is a unit, you may play it here.", "", "Rek'Sai,The Void", "SFD", "稀有", "SFD-170", 0, 0],
["sfd171", "睿娜妲．格萊斯克・實業家", "Renata Glasc, Industrialist", "Order", "unit", 4, 1, 4, "", "Your tokens enter ready.", "", "Renata Glasc,Zaun", "SFD", "稀有", "SFD-171", 0, 0],
["sfd172", "神聖巨剪", "Sacred Shears", "Order", "gear", 2, 1, 0, "", "裝備： 秩序符能 亡語— 抽1張。", "death:draw:1", "Equipment", "SFD", "稀有", "SFD-172", 1, 0],
["sfd173", "索拉卡・漫遊者", "Soraka, Wanderer", "Order", "unit", 4, 1, 4, "", "I must be assigned combat damage last. If another unit you control here would die, if it has less Might than me, instead heal it, exhaust it, and recall it. (Send it to base. This isn't a move.)", "", "Soraka,Mount Targon", "SFD", "稀有", "SFD-173", 0, 0],
["sfd174", "寶庫魔像", "Trove Golem", "Order", "unit", 8, 2, 9, "", "When you play me, play four Gold gear tokens exhausted.", "", "Freljord", "SFD", "稀有", "SFD-174", 0, 0],
["sfd175", "地底巨獸", "Undertitan", "Order", "unit", 6, 1, 5, "", "When you play me, give your other units +2 戰力 this turn. As I'm revealed from your deck, 【產生】 2能量.", "", "The Void", "SFD", "稀有", "SFD-175", 0, 0],
["xin", "趙信・警戒", "Xin Zhao, Vigilant", "Order", "unit", 3, 1, 4, "", "坦克。若基地有兩名或以上其他單位，我活躍進場。", "tank,xin", "Xin Zhao", "SFD", "稀有", "SFD-176", 0, 0],
["sfd177", "阿祈爾・君主", "Azir, Sovereign", "Order", "unit", 4, 0, 4, "", "【急速】 (You may pay 1能量秩序符能 as an additional cost to have me enter ready.) When I attack, you may move any number of your token units to this battlefield.", "accel", "Bird,Azir,Shurima", "SFD", "史詩", "SFD-177", 0, 0],
["sfd178", "殞落王者之劍", "Blade of the Ruined King", "Order", "gear", 3, 1, 0, "", "【裝備】 — 秩序符能, Kill a friendly unit (Pay the cost: Attach this to a unit you control.)", "", "Equipment", "SFD", "史詩", "SFD-178", 4, 0],
["sfd179", "可瑞娜．瓦拉撒", "Corina Veraza", "Order", "unit", 7, 1, 6, "", "【急速】 (You may pay 1能量秩序符能 as an additional cost to have me enter ready.) When I move to a battlefield, play three 1 戰力 Recruit unit tokens here.", "accel", "Zaun", "SFD", "史詩", "SFD-179", 0, 0],
["fioraWorthy", "菲歐拉・配得榮耀", "Fiora, Worthy", "Order", "unit", 3, 0, 3, "", "當你單位變為威猛時，可付秩序符能讓它活躍。", "fioraWorthy", "Fiora", "SFD", "史詩", "SFD-180", 0, 0],
["dangerZone", "危險地帶", "Danger Zone", "Fury,Mind", "spell", 1, 1, 0, "reaction", "反應。重複1能量+任意符能。你的機甲本回合戰力+1。", "dangerZone,repeatDanger,signature", "Rumble", "SFD", "史詩", "SFD-182", 0, 0],
["sfd184", "冷酷進擊", "Relentless Pursuit", "Fury,Body", "spell", 2, 1, 0, "action", "【行動】 (Play on your turn or in showdowns.) Move a friendly unit. You may attach an Equipment with the same controller to it. This turn, that unit has \"When I conquer, you may move me to my base.\"", "signature", "Lucian", "SFD", "史詩", "SFD-184", 0, 0],
["sfd186", "迴旋飛斧", "Spinning Axe", "Fury,Chaos", "gear", 2, 1, 0, "reaction", "快抽。 裝備： 任意符能 瞬息。", "quickdraw,temporary,signature", "Draven,Equipment", "SFD", "史詩", "SFD-186", 3, 0],
["sfd188", "虛空疾行", "Void Rush", "Fury,Order", "spell", 2, 1, 0, "", "Reveal the top 2 cards of your Main Deck. You may play one of them, reducing its cost by 2能量. Draw any you did not play this way.", "signature", "Rek'Sai", "SFD", "史詩", "SFD-188", 0, 0],
["sfd190", "爐焰斗篷", "Forgefire Cape", "Calm,Mind", "gear", 4, 2, 0, "", "【獨特】 (Your deck can have only 1 card with this name.) 【裝備】 任意符能 (任意符能: Attach this to a unit you control.)  When I attack or defend, deal 2 to all enemy units here.", "unique1,signature", "Ornn,Equipment", "SFD", "史詩", "SFD-190", 3, 0],
["sfd191", "死亡之帽", "Rabadon's Deathcrown", "Calm,Mind", "gear", 4, 2, 0, "", "【獨特】 (Your deck can have only 1 card with this name.) 【裝備】 任意符能 (任意符能: Attach this to a unit you control.)  Your spells and abilities deal 3 Bonus Damage (while this is attached).", "unique1,signature", "Ornn,Equipment", "SFD", "史詩", "SFD-191", 3, 0],
["sfd192", "蘇瑞亞的安魂曲", "Shurelya's Requiem", "Calm,Mind", "gear", 4, 2, 0, "", "【獨特】 (Your deck can have only 1 card with this name.) 【裝備】 任意符能 (任意符能: Attach this to a unit you control.) When you play this, ready your units.  Your units here have 【遊走】. (We can move from battlefield to battlefield.)", "ganking,unique1,signature", "Ornn,Equipment", "SFD", "史詩", "SFD-192", 2, 0],
["sfd194", "反擊風暴", "Counter Strike", "Calm,Body", "spell", 2, 1, 0, "reaction", "【反應】 (Play any time, even before spells and abilities resolve.) Choose a unit. The next time that unit would be dealt damage this turn, prevent it. Draw 1.", "signature,sp:draw:1", "Jax", "SFD", "史詩", "SFD-194", 0, 0],
["sfd196", "不屈祕舞", "Defiant Dance", "Calm,Chaos", "spell", 1, 1, 0, "reaction", "【反應】 (Play any time, even before spells and abilities resolve.) Give a unit +2 戰力 this turn and another unit -2 戰力 this turn.", "signature", "Irelia", "SFD", "史詩", "SFD-196", 0, 0],
["sfd198", "砂漠禁軍", "Arise!", "Calm,Order", "spell", 6, 1, 0, "", "Play a 2 戰力 Sand Soldier unit token for each Equipment you control. Then ready two of them.", "signature", "Azir", "SFD", "史詩", "SFD-198", 0, 0],
["sfd200", "奧術躍遷", "Arcane Shift", "Mind,Chaos", "spell", 3, 1, 0, "action", "【行動】 (Play on your turn or in showdowns.) Banish a friendly unit, then its owner plays it, ignoring its cost. Deal 3 to an enemy unit at a battlefield. Banish this.", "signature,sp:dmgBF:3", "Ezreal", "SFD", "史詩", "SFD-200", 0, 0],
["sfd202", "惡意收購", "Hostile Takeover", "Mind,Order", "spell", 5, 2, 0, "hidden", "【暗藏】 (Hide now for 任意符能 to react with later for 0能量.) Take control of an enemy unit at a battlefield. Ready it. (Start a combat if other enemies are there. Otherwise, conquer.) Lose control of that unit and recall it at end of turn. (Send it to base. This isn't a move.)", "hidden,signature", "Renata Glasc", "SFD", "史詩", "SFD-202", 0, 0],
["sfd204", "狩獵時刻", "On the Hunt", "Body,Chaos", "spell", 1, 2, 0, "", "讓你所有單位活躍。", "signature,sp:readyAll", "Sivir", "SFD", "史詩", "SFD-204", 0, 0],
["riposte", "反擊", "Riposte", "Body,Order", "spell", 2, 2, 0, "reaction", "反應。選擇友方單位與一個法術：反制該法術，該單位本回合戰力+該法術能量費用。", "riposte,signature", "Fiora", "SFD", "史詩", "SFD-206", 0, 0],
["ogs001", "安妮・火爆", "Annie, Fiery", "Fury", "unit", 5, 1, 4, "", "你的法術和技能造成的傷害+1（每段傷害都+1）。", "annieFiery", "Annie", "OGS", "史詩", "OGS-001", 0, 0],
["ogs002", "火焰風暴", "Firestorm", "Fury", "spell", 6, 1, 0, "action", "迅捷（可在你的回合或對決中打出。）對一處戰場的所有敵方單位各造成3點傷害。", "firestorm", "", "OGS", "不凡", "OGS-002", 0, 0],
["ogs003", "烈焰衝擊", "Incinerate", "Fury", "spell", 2, 0, 0, "action", "迅捷（可在你的回合或對決中打出。）對戰場上的一名單位造成2點傷害。", "incinerate", "", "OGS", "普通", "OGS-003", 0, 0],
["ogs004", "易大師・沉靜冥思", "Master Yi, Meditative", "Calm", "unit", 5, 1, 4, "", "如果你擁有不少於八枚符文，則我戰力+4。", "yiMeditative", "Master Yi", "OGS", "稀有", "OGS-004", 0, 0],
["ogs005", "西風聖鳥", "Zephyr Sage", "Calm", "unit", 6, 1, 6, "", "堅守（如果我是防守方，則戰力+1。）", "shield1", "", "OGS", "不凡", "OGS-005", 0, 0],
["ogs006", "拉克絲・聖光無限", "Lux, Illuminated", "Mind", "unit", 6, 1, 5, "", "每當你打出費用不少於5能量的法術時，我本回合戰力+3。", "luxIlluminated", "Lux", "OGS", "稀有", "OGS-006", 0, 0],
["ogs007", "蓋倫・森林遊俠", "Garen, Rugged", "Body", "unit", 6, 1, 5, "", "強攻2（如果我是進攻方，則戰力+2。）堅守2（如果我是防守方，則戰力+2。）", "assault2,shield2", "Garen", "OGS", "稀有", "OGS-007", 0, 0],
["ogs008", "紳士決鬥", "Gentlemen's Duel", "Body", "spell", 6, 1, 0, "action", "迅捷（可在你的回合或對決中打出。）讓一名友方單位本回合戰力+3。隨後選擇一名敵方單位，讓這兩名單位互相以自身戰力給對方造成傷害。", "duel", "", "OGS", "普通", "OGS-008", 0, 0],
["ogs009", "易大師・精湛", "Master Yi, Honed", "Body", "unit", 7, 1, 6, "", "遊走（我可以向其他戰場進行移動。）我以活躍狀態進場。", "ganking,enterReady", "Master Yi", "OGS", "史詩", "OGS-009", 0, 0],
["ogs010", "安妮・固執", "Annie, Stubborn", "Chaos", "unit", 4, 1, 3, "", "當你打出我時，讓一張法術牌從你的棄牌區返回你的手牌。", "annieStubborn", "Annie", "OGS", "稀有", "OGS-010", 0, 0],
["ogs011", "閃現", "Flash", "Chaos", "spell", 2, 0, 0, "reaction", "反應（可在任意時機打出，甚至先於其他法術和技能的結算。）將最多兩名友方單位從一處戰場移動到你的基地。", "flash", "", "OGS", "普通", "OGS-011", 0, 0],
["ogs012", "爆能衝擊", "Blast of Power", "Order", "spell", 6, 1, 0, "action", "迅捷（可在你的回合或對決中打出。）摧毀戰場上的一名單位。", "blastPower", "", "OGS", "普通", "OGS-012", 0, 0],
["ogs013", "蓋倫・指揮官", "Garen, Commander", "Order", "unit", 6, 1, 5, "", "此處的其他友方單位戰力+1。", "garenCommander", "Garen", "OGS", "史詩", "OGS-013", 0, 0],
["ogs014", "拉克絲・皇冠守衛", "Lux, Crownguard", "Order", "unit", 4, 0, 2, "", "休眠：反應—產生2能量，但僅可用於打出法術。（產生費用資源的技能無法被反應。）", "luxCrownguard", "Lux", "OGS", "史詩", "OGS-014", 0, 0],
["ogs015", "招募先鋒", "Recruit the Vanguard", "Order", "spell", 6, 0, 0, "action", "迅捷（可在你的回合或對決中打出。）打出四名1戰力的「侍從」衍生物。（可以將其打出到你的基地或你控制的戰場。）", "recruitVanguard", "", "OGS", "不凡", "OGS-015", 0, 0],
["ogs016", "先鋒侍從", "Vanguard Attendant", "Order", "unit", 6, 1, 5, "", "我以活躍狀態進場。", "enterReady", "", "OGS", "普通", "OGS-016", 0, 0],
["ogs018", "泰貝爾", "Tibbers", "Fury,Chaos", "unit", 8, 2, 7, "", "專屬。當你打出我時，對所有戰場上的單位各造成3點傷害。", "signature,tibbers", "Annie", "OGS", "史詩", "OGS-018", 0, 0],
["ogs020", "高原血統", "Highlander", "Calm,Body", "spell", 4, 0, 0, "reaction", "專屬。反應（可在任意時機打出，甚至先於其他法術和技能的結算。）選擇一名友方單位。如果該單位在本回合內將被摧毀，則改為以休眠狀態將其召回。（把該單位送回基地，此行動不算作移動。）", "signature,highlander", "Master Yi", "OGS", "史詩", "OGS-020", 0, 0],
["ogs022", "終極閃光", "Final Spark", "Mind,Order", "spell", 8, 0, 0, "action", "專屬。迅捷（可在你的回合或對決中打出。）對一名單位造成8點傷害。", "signature,finalSpark", "Lux", "OGS", "史詩", "OGS-022", 0, 0],
["ogs024", "致命打擊", "Decisive Strike", "Body,Order", "spell", 5, 1, 0, "action", "專屬。迅捷（可在你的回合或對決中打出。）本回合，所有友方單位戰力+2。", "signature,decisiveStrike", "Garen", "OGS", "史詩", "OGS-024", 0, 0],
["unl001", "競技場理事", "Arena Kingpin", "Fury", "unit", 5, 0, 3, "", "我以活躍狀態進場。 休眠：讓一名單位在本回合內戰力+3。", "enterReady", "諾克薩斯,約德爾人", "UNL", "普通", "UNL-001", 0, 0],
["unl002", "伊焚娜", "Inferna", "Fury", "unit", 2, 0, 1, "", "伏擊（你可以選擇將我作為反應牌，打出到有己方單位的戰場。） 強攻2（如果我是進攻方，則戰力+2。）", "ambush,assault2", "比爾吉沃特", "UNL", "普通", "UNL-002", 0, 0],
["unl003", "鮫人滋事者", "Mischievous Marai", "Fury", "unit", 2, 0, 2, "hidden", "暗藏（支付任意符能正面朝下放置此牌，之後可支付0能量將其當作反應牌打出。） 當你將我打出到一處戰場時，對此處的一名敵方單位造成2點傷害。", "hidden", "比爾吉沃特", "UNL", "普通", "UNL-003", 0, 0],
["unl004", "晉升信徒", "Prepared Neophyte", "Fury", "unit", 3, 0, 1, "", "如果你在本回合消耗了不低於4能量的費用來打出一個法術，則我獲得戰力+4。", "neophyte", "暗影島", "UNL", "普通", "UNL-004", 0, 0],
["unl005", "傳承者雷芙納", "Revna the Lorekeeper", "Fury", "unit", 7, 1, 7, "", "遊走（我可以向其他戰場進行移動。） 當你打出一個法術時，如果消耗了不低於4能量，則讓我變為活躍狀態。", "ganking", "弗雷爾卓德", "UNL", "普通", "UNL-005", 0, 0],
["unl006", "小鯊魚", "Sharkling", "Fury", "unit", 3, 0, 1, "", "急速（你可以選擇額外支付1能量和狂怒符能，讓我以活躍狀態進場。） 強攻4（如果我是進攻方，則戰力+4。）", "accel,assault4", "比爾吉沃特", "UNL", "普通", "UNL-006", 0, 0],
["unl007", "重擊", "Smite", "Fury", "spell", 2, 1, 0, "action", "行動（可在你的回合或法術對決中打出。） 對戰場上的一名單位造成3點傷害。如果該單位在本回合內被摧毀，則改為將其放逐。", "smite", "", "UNL", "普通", "UNL-007", 0, 0],
["unl008", "莽林巨象", "Towering Pairofant", "Fury", "unit", 6, 0, 6, "", "強攻（如果我是進攻方，則戰力+1。） 如果本回合內有單位被摧毀，則我以活躍狀態進場。", "assault1", "恕瑞瑪", "UNL", "普通", "UNL-008", 0, 0],
["unl009", "大幕漸起", "Upstage Comedy", "Fury", "spell", 2, 0, 0, "", "重複2能量（你可以選擇支付此額外費用，以重複此法術效果。）讓一名單位變為活躍狀態。", "sp:readyAny,repeat:2:0:any", "", "UNL", "普通", "UNL-009", 0, 0],
["unl010", "強能衝拳", "Vault Breaker", "Fury", "spell", 1, 1, 0, "action", "行動（可在你的回合或法術對決中打出。） 讓一名單位本回合內獲得強攻2和遊走。（如果它是進攻方，則戰力+2。它可以向其它戰場進行移動。）", "sp:giveAssault:2,sp:giveGanking", "", "UNL", "普通", "UNL-010", 0, 0],
["unl011", "魔法鮮豆", "Fresh Beans", "Fury", "gear", 2, 0, 0, "", "當你在法術對決期間打出單位時，你可以選擇讓此裝備變為休眠狀態，以此抽一張牌。", "freshBeans", "", "UNL", "不凡", "UNL-011", 0, 0],
["unl012", "布羅梅因領主", "Lord Broadmane", "Fury", "unit", 5, 1, 5, "", "伏擊（你可以選擇將我作為反應牌，打出到有己方單位的戰場。） 當你打出我時，讓你此處的其他單位本回合內獲得強攻。（如果他們是進攻方，則戰力+1。）", "ambush", "諾克薩斯", "UNL", "不凡", "UNL-012", 0, 0],
["unl013", "蓮花陷阱", "Lotus Trap", "Fury", "spell", 2, 0, 0, "hidden,reaction", "暗藏（支付任意符能正面朝下放置此牌，之後可支付0能量將其當作反應牌打出。） 反應（可在任意時機打出，甚至先於其他法術和技能的結算。） 選擇一名單位。本回合該單位受到的所有傷害翻倍。", "hidden,lotusTrap", "", "UNL", "不凡", "UNL-013", 0, 0],
["unl014", "淵海狩咒", "Monster Harpoon", "Fury", "spell", 1, 1, 0, "action", "行動（可在你的回合或法術對決中打出。） 對戰場上的一名單位造成2點傷害。如果你控制著一張正面朝下的卡牌，則改為對該單位造成4點傷害。", "harpoon", "", "UNL", "不凡", "UNL-014", 0, 0],
["unl015", "佔山為王", "Right of Conquest", "Fury", "spell", 3, 1, 0, "", "抽一張牌，然後你和盟友每控制一處戰場，你便抽一張牌。", "rightConquest", "", "UNL", "不凡", "UNL-015", 0, 0],
["unl016", "焰爪", "Scorchclaw", "Fury", "unit", 3, 1, 3, "", "狩獵2（當我征服或據守一處戰場時，獲得2經驗。） 等級3— 我獲得戰力+1，並以活躍狀態進場。（如果你擁有不少於3經驗，則獲得該效果。）", "hunt2,levelMight:3:1,levelEnterReady:3", "諾克薩斯,犬形", "UNL", "不凡", "UNL-016", 0, 0],
["unl017", "怒吼清算", "Square Up", "Fury", "spell", 4, 0, 0, "", "重複 — 棄置一張手牌（你可以選擇支付此額外費用，以重複此法術效果。） 讓一名單位本回合內獲得強攻4。（如果它是進攻方，則戰力+4。）", "sp:giveAssault:4,repeatDiscard:1", "", "UNL", "不凡", "UNL-017", 0, 0],
["unl018", "雪人鬥士", "Yeti Brawler", "Fury", "unit", 6, 0, 6, "", "當我征服一處戰場時，如果你給敵方單位分配了不低於3點的過量傷害，則打出兩個休眠的“金幣”裝備衍生物。（其具有“反應— 摧毀此牌，休眠：產生任意符能。”）", "yetiConq", "諾克薩斯", "UNL", "不凡", "UNL-018", 0, 0],
["unl019", "枯萎戰斧", "Blighted Battleaxe", "Fury", "gear", 4, 0, 0, "", "裝備1能量狂怒符能（支付1能量和狂怒符能：將此牌貼附到你控制的一名單位上。）", "equipMight", "Equipment", "UNL", "稀有", "UNL-019", 4, 0],
["unl020", "曼舞手雷", "Dancing Grenade", "Fury", "spell", 2, 1, 0, "", "對一名單位造成2點傷害。其控制者可以選擇支付任意符能，以此再次打出此法術。若如此做，則此法術在本回合內每造成過一次傷害，便額外造成1點傷害。", "dancingGrenade", "", "UNL", "稀有", "UNL-020", 0, 0],
["unl021", "陰森藥劑師", "Grim Apothecary", "Fury", "unit", 3, 0, 3, "", "伏擊（你可以選擇將我作為反應牌，打出到有己方單位的戰場。） 當你打出我時，你可以選擇讓一名戰場上的友方單位返回其所屬的手牌。", "ambush", "諾克薩斯", "UNL", "稀有", "UNL-021", 0, 0],
["unl022", "燼・致命藝術", "Jhin, Murderous Artist", "Fury", "unit", 4, 1, 4, "", "偏折（對手必須支付任意符能才能將我選作法術或技能的目標。） 遊走（我可以向其他戰場進行移動。） 當我移動時，產生1能量和任意符能。（獲得費用資源的技能無法成為其他法術的反應目標。）", "deflect,ganking,move:mana:1", "Jhin,艾歐尼亞", "UNL", "稀有", "UNL-022", 0, 0],
["unl023", "卡特蓮娜・暗裡藏刀", "Katarina, Reckless", "Fury", "unit", 5, 1, 5, "", "當你正面朝下放置一張卡牌時，讓我變為活躍狀態。 當你將一張卡牌從正面朝下的狀態打出時，對一名敵方單位造成2點傷害。", "katarina", "Katarina,諾克薩斯", "UNL", "稀有", "UNL-023", 0, 0],
["unl024", "雷葛爾・隱匿殺機", "Rengar, Unseen", "Fury", "unit", 4, 1, 4, "", "急速（你可以選擇額外支付1能量和狂怒符能，讓我以活躍狀態進場。） 強攻2（如果我是進攻方，則戰力+2。） 偏折（對手必須支付任意符能才能將我選作法術或技能的目標。） 遊走（我可以向其他戰場進行移動。）", "accel,assault2,deflect,ganking", "Rengar,以緒塔爾,貓科", "UNL", "稀有", "UNL-024", 0, 0],
["unl025", "不死軍團", "Undying Legion", "Fury", "unit", 3, 0, 3, "", "軍團— 你可以選擇支付3能量和狂怒符能，將我從棄牌區中打出。（如果你在本回合內已打出過其他卡牌，則發動此效果。）", "undyingLegion", "暗影島,靈體", "UNL", "稀有", "UNL-025", 0, 0],
["unl026", "齊勒斯・無邊能量", "Xerath, Freed", "Fury", "unit", 5, 0, 5, "", "支付狂怒符能，休眠：對一名單位造成3點傷害。我必須位於戰場中才能使用此技能。", "xerathAct", "Xerath,恕瑞瑪", "UNL", "稀有", "UNL-026", 0, 0],
["unl027", "天聲玄龍", "Inviolus Vox", "Fury", "unit", 8, 2, 8, "", "當我征服一處戰場時，讓一名友方單位本回合內戰力+8。", "conq:tempFriendly:8", "巨石峰,龍", "UNL", "史詩", "UNL-027", 0, 0],
["unl028", "派克・碼頭屠夫", "Pyke, Dockside Butcher", "Fury", "unit", 3, 0, 2, "hidden", "暗藏（支付任意符能正面朝下放置此牌，之後可支付0能量將其當作反應牌打出。） 遊走（我可以向其他戰場進行移動。） 你可以選擇支付狂怒符能，作為打出我的額外費用。 當你打出我時，如果你支付了該額外費用，則讓我變為活躍狀態，並讓我本回合內戰力+2。", "hidden,ganking", "Pyke,比爾吉沃特", "UNL", "史詩", "UNL-028", 0, 0],
["unl029", "緋紅印記樹怪", "Red Brambleback", "Fury", "unit", 4, 1, 4, "", "急速（你可以選擇額外支付1能量和狂怒符能，讓我以活躍狀態進場。） 你征服此處時的征服效果額外觸發一次。 當我征服一處戰場時，給予一名友方單位增益。（如果其未擁有增益，則獲得一個戰力+1增益。）", "accel,conq:buffFriendly", "艾歐尼亞", "UNL", "史詩", "UNL-029", 0, 0],
["unl030", "菲艾・火爆鐵拳", "Vi, Hotheaded", "Fury", "unit", 4, 0, 3, "", "偏折（對手必須支付任意符能才能將我選作法術或技能的目標。） 支付2能量和狂怒符能：讓我本回合內戰力翻倍。", "deflect,viPump2", "Vi,佐恩", "UNL", "史詩", "UNL-030", 0, 0],
["unl031", "實戰經驗", "Combat Experience", "Calm", "spell", 1, 0, 0, "reaction", "反應（可在任意時機打出，甚至先於其他法術和技能的結算。） 讓一名單位在本回合內戰力+1。 等級6— 改為讓其本回合內戰力+3。（如果你擁有不少於6經驗，則獲得該效果。）", "combatExp", "", "UNL", "普通", "UNL-031", 0, 0],
["unl032", "龍虎雙雄", "Double Trouble", "Calm", "spell", 2, 0, 0, "", "重複2能量（你可以選擇支付此額外費用，以重複此法術效果。） 查看你主牌堆頂部的三張牌。你可以選擇從中展示一名單位，並抽取該卡牌。回收其餘的卡牌。", "doubleTrouble", "", "UNL", "普通", "UNL-032", 0, 0],
["unl033", "調皮獵手", "Frisky Hunter", "Calm", "unit", 4, 0, 3, "", "當你打出我時，在此處打出一名1戰力的“戰鷹”，它擁有偏折。（對手必須支付任意符能才能將其選作法術或技能的目標。）", "play:birdHere:1", "佐恩,貓科", "UNL", "普通", "UNL-033", 0, 0],
["unl034", "暖春之使", "Herald of Spring", "Calm", "unit", 4, 1, 4, "", "狩獵（當我征服或據守一處戰場時，獲得1經驗。） 當你打出我時，獲得2經驗。", "hunt1,play:xp:2", "艾歐尼亞", "UNL", "普通", "UNL-034", 0, 0],
["unl035", "啃啃", "Monch", "Calm", "unit", 6, 0, 6, "", "如果對手控制著一名被眩暈的單位，則我的費用減少2能量，並以活躍狀態進場。", "monch", "班德爾城", "UNL", "普通", "UNL-035", 0, 0],
["unl036", "變異貓咪", "Mutated Mouser", "Calm", "unit", 2, 0, 1, "", "堅守2（如果我是防守方，則戰力+2。） 坦克（我在戰鬥中首先承擔傷害。）", "shield2,tank", "比爾吉沃特,貓科", "UNL", "普通", "UNL-036", 0, 0],
["unl037", "影衛", "Shadow Watcher", "Calm", "unit", 4, 1, 5, "", "本回合內，如果一名友方單位在你的開始階段被摧毀，則我以活躍狀態進場。", "shadowWatcher", "艾歐尼亞", "UNL", "普通", "UNL-037", 0, 0],
["unl038", "升龍踢", "Skyward Strike", "Calm", "spell", 2, 1, 0, "", "移動一名敵方單位。 等級6— 暈眩一名敵方單位。（如果你擁有不少於6經驗，則獲得該效果。被眩暈的單位在本回合內無法造成戰鬥傷害。）", "skyward", "", "UNL", "普通", "UNL-038", 0, 0],
["unl039", "靈魂之劍", "Soul Sword", "Calm", "gear", 1, 0, 0, "", "裝備止靜符能（支付止靜符能：將此牌貼附到你控制的一名單位上。）", "equipMight", "Equipment", "UNL", "普通", "UNL-039", 1, 0],
["unl040", "無極學徒", "Wuju Apprentice", "Calm", "unit", 2, 0, 2, "", "狩獵（當我征服或據守一處戰場時，獲得1經驗。） 等級6— 當你打出我時，抽一張牌。（如果你擁有不少於6經驗，則獲得該效果。）", "hunt1,play:levelDraw:6:1", "艾歐尼亞", "UNL", "普通", "UNL-040", 0, 0],
["unl041", "艾蕾，頭號擁躉", "Allay, Eager Admirer", "Calm", "unit", 3, 0, 3, "", "偏折（對手必須支付任意符能才能將我選作法術或技能的目標。） 如果我位於戰場上，則你此處的其他單位獲得偏折。", "deflect,allay", "班德爾城,約德爾人", "UNL", "不凡", "UNL-041", 0, 0],
["unl042", "走開", "Back Off", "Calm", "spell", 3, 0, 0, "hidden,action", "暗藏（支付任意符能正面朝下放置此牌，之後可支付0能量將其當作反應牌打出。） 行動（可在你的回合或法術對決中打出。） 暈眩一名單位。（使其在本回合內無法造成戰鬥傷害。） 如果你從手牌中打出此牌，則抽一張牌。", "hidden,backOff", "", "UNL", "不凡", "UNL-042", 0, 0],
["unl043", "熱情的播報員", "Enthusiastic Promoter", "Calm", "unit", 3, 0, 2, "", "後排（我在戰鬥中最後承擔傷害。） 當我據守一處戰場時，給予此處的所有單位增益。（未擁有增益的單位獲得一個戰力+1增益。）", "backline,hold:buffAllHere", "班德爾城,約德爾人", "UNL", "不凡", "UNL-043", 0, 0],
["unl044", "羽毛旋風", "Flurry of Feathers", "Calm", "spell", 4, 2, 0, "reaction", "反應 從下列中選擇一個 — - 無效化一個法術。 - 打出四名1戰力的“戰鷹”，它們擁有偏折。（對手必須支付任意符能才能將其選作法術或技能的目標。）", "flurry,counterAny", "", "UNL", "不凡", "UNL-044", 0, 0],
["unl045", "被遺忘的路標", "Forgotten Signpost", "Calm", "gear", 2, 0, 0, "", "行動— 將你控制的一名單位變為休眠狀態，休眠：將你控制的另一名單位移動到你因此技能而休眠的單位的所在位置。", "signpost", "", "UNL", "不凡", "UNL-045", 0, 0],
["unl046", "動物之友", "Friendship", "Calm", "spell", 1, 0, 0, "reaction", "反應（可在任意時機打出，甚至先於其他法術和技能的結算。） 選擇一名單位。你的單位中每有一種以下屬性標籤，則所選擇的單位便在本回合內獲得戰力+1 — “鳥類”、“貓科”、“犬形”、“魄羅”。", "friendship", "", "UNL", "不凡", "UNL-046", 0, 0],
["unl047", "踏苔蜥", "Mosstomper", "Calm", "unit", 3, 1, 3, "", "狩獵2（當我征服或據守一處戰場時，獲得2經驗。） 等級3— 我獲得戰力+1和偏折。（如果你擁有不少於3經驗，則獲得該效果。對手必須支付任意符能才能將擁有偏折的目標選作法術或技能的目標。）", "hunt2,levelMight:3:1,levelDeflect:3", "以緒塔爾,犬形", "UNL", "不凡", "UNL-047", 0, 0],
["unl048", "特雷弗·達頓爾", "Trevor Snoozebottom", "Calm", "unit", 3, 0, 3, "", "堅守（如果我是防守方，則戰力+1。） 當我據守一處戰場時，在此處打出一名處於活躍狀態的3戰力“精靈”，它擁有瞬息。（在其控制者的下個開始階段開始時，結算得分之前將其摧毀。）", "shield1,hold:spriteHere", "艾歐尼亞,約德爾人", "UNL", "不凡", "UNL-048", 0, 0],
["unl049", "蜜糖果實", "Honeyfruit", "Calm", "gear", 2, 0, 0, "", "此牌以休眠狀態進場。 反應— 休眠：產生任意符能。（獲得費用資源的技能無法成為其他法術的反應目標。） 等級6— 反應— 休眠：產生 1能量和任意符能。（你僅可在擁有不少於6經驗時才能使用此技能。）", "enterExhaustedGear,honeyfruit", "", "UNL", "稀有", "UNL-049", 0, 0],
["unl050", "婭希拉", "Iascylla", "Calm", "unit", 7, 1, 6, "", "當我據守一處戰場時，在你的下一個主階段開始時，你可以選擇將一名敵方單位移動到此戰場。", "iascylla", "比爾吉沃特", "UNL", "稀有", "UNL-050", 0, 0],
["unl051", "埃爾文・自然恩賜", "Ivern, Nurturer", "Calm", "unit", 5, 1, 4, "", "當你打出我時，或當我據守一處戰場時，查看你主牌堆頂部的三張牌。你可以選擇從中展示一名單位，並抽取該卡牌。回收其餘的卡牌。如果你展示了一名“鳥類”、“貓科”、“犬形”或“魄羅”屬性單位，則進行一次：給予一名友方單位增益。（如果其未擁有增益，則獲得一個戰力+1增益。）", "ivernLook", "Ivern,艾歐尼亞", "UNL", "稀有", "UNL-051", 0, 0],
["unl052", "娜米・移海之志", "Nami, Headstrong", "Calm", "unit", 3, 0, 3, "", "你可以選擇支付止靜符能，作為打出我的額外費用。 當你打出我時，如果你支付了該額外費用，則暈眩一名敵方單位。（使其在本回合內無法造成戰鬥傷害。） 當我據守一處戰場時，則你本回合下一次打出一名單位時，讓其變為活躍狀態，並給予其增益。", "nami", "Nami,巨石峰", "UNL", "稀有", "UNL-052", 0, 0],
["unl053", "迅捷蟹", "Scuttle Crab", "Calm", "unit", 2, 0, 0, "", "（0戰力的單位可以進行征服和據守。） 當你打出我時，抽一張牌。 亡語— 選擇一名對手。讓其展示手牌。本回合內，你可以查看該對手正面朝下的卡牌。獲得1經驗。（當我被摧毀後，發動此效果。）", "draw1,death:xp:1,scuttle", "比爾吉沃特", "UNL", "稀有", "UNL-053", 0, 0],
["unl054", "頑皮觸手", "Tricksy Tentacles", "Calm", "spell", 4, 1, 0, "", "移動任意數量的敵方單位到同一位置，這些單位的控制者必須相同且總計戰力不超過 8。", "tentacles", "", "UNL", "稀有", "UNL-054", 0, 0],
["unl055", "薇可絲・玩世不恭", "Vex, Mocking", "Calm", "unit", 5, 1, 5, "", "堅守（如果我是防守方，則戰力+1。） 坦克（我在戰鬥中首先承擔傷害。） 當你暈眩戰場上的一名敵方單位時，你可以選擇將我移動到該戰場。", "shield1,tank,vexMocking", "Vex,暗影島,約德爾人", "UNL", "稀有", "UNL-055", 0, 0],
["unl056", "悠咪・魔法靈貓", "Yuumi, Magical Cat", "Calm", "unit", 3, 1, 1, "", "當我進攻或防守時，讓你在此處的另一名單位在本回合內獲得戰力+3和坦克。（其在戰鬥中首先承擔傷害。）", "yuumi", "Yuumi,班德爾城,妖精|貓科", "UNL", "稀有", "UNL-056", 0, 0],
["unl057", "野爪獸王", "Alpha Wildclaw", "Calm", "unit", 6, 2, 7, "", "坦克（我在戰鬥中首先承擔傷害。） 你此處戰力低於我的單位無法被敵方法術或技能選作目標。", "tank,wildclawGuard", "弗雷爾卓德,貓科", "UNL", "史詩", "UNL-057", 0, 0],
["unl058", "莉莉亞・夢境守護者", "Lillia, Protector of Dreams", "Calm", "unit", 5, 0, 4, "", "當你打出一名衍生物單位時，讓我本回合內戰力+1。 你的衍生物單位獲得坦克。（其在戰鬥中首先承擔傷害。）", "lilliaProtector", "Lillia,艾歐尼亞,妖精", "UNL", "史詩", "UNL-058", 0, 0],
["unl059", "易大師・人劍合一", "Master Yi, Unstoppable", "Calm", "unit", 12, 3, 12, "", "等級3— 我的費用減少2能量和止靜符能。（如果你擁有不少於3經驗，則獲得該效果。） 等級6— 改為我的費用減少4能量和止靜符能止靜符能。 等級11— 改為我的費用減少6能量和止靜符能止靜符能止靜符能。 等級16— 我無法被敵方法術和技能選作目標。", "yiUnstoppable", "Master Yi,艾歐尼亞", "UNL", "史詩", "UNL-059", 0, 0],
["unl060", "卑鄙之喉", "Vilemaw", "Calm", "unit", 8, 2, 8, "", "伏擊（你可以選擇將我作為反應牌，打出到有己方單位的戰場。） 此處戰力低於我的敵方單位無法造成戰鬥傷害。 當我據守一處戰場時，抽一張牌。", "ambush,vilemaw,hold:draw:1", "暗影島,蜘蛛", "UNL", "史詩", "UNL-060", 0, 0],
["unl061", "台前作秀", "Downstage Dramatics", "Mind", "spell", 2, 0, 0, "reaction", "反應（可在任意時機打出，甚至先於其他法術和技能的結算。） 重複2能量（你可以選擇支付此額外費用，以重複此法術效果。） 抽一張牌。", "sp:draw:1,repeat:2:0:any", "", "UNL", "普通", "UNL-061", 0, 0],
["unl062", "戲精遠見家", "Dramatic Visionary", "Mind", "unit", 4, 0, 4, "", "亡語— 預見2。（當我被摧毀時，查看主牌堆頂部的兩張牌。你可以將其中任意卡牌回收，並將其餘的卡牌按任意順序放回原處。）", "death:predict:2", "艾歐尼亞", "UNL", "普通", "UNL-062", 0, 0],
["unl063", "月蝕", "Eclipse", "Mind", "spell", 3, 0, 0, "reaction", "反應（可在任意時機打出，甚至先於其他法術和技能的結算。） 讓一名單位在本回合內戰力-4。 進行預見。（查看你主牌堆頂部的一張牌。你可以選擇將其回收。）", "eclipse", "", "UNL", "普通", "UNL-063", 0, 0],
["unl064", "命運編織者", "Fate Weaver", "Mind", "unit", 5, 0, 4, "", "當你打出我時，查看你主牌堆頂部的四張牌。你可以選擇從中展示一張能量費用不低於4能量的法術牌，並抽取該卡牌。回收其餘的卡牌。", "fateWeaver", "艾歐尼亞", "UNL", "普通", "UNL-064", 0, 0],
["unl065", "冰谷弓箭手", "Icevale Archer", "Mind", "unit", 2, 0, 2, "", "當我進攻時，你可以選擇支付1能量，以此讓此處的一名單位在本回合內戰力-1。", "icevale", "弗雷爾卓德", "UNL", "普通", "UNL-065", 0, 0],
["unl066", "月光之殤", "Moonlight Affliction", "Mind", "spell", 7, 0, 0, "reaction", "反應（可在任意時機打出，甚至先於其他法術和技能的結算。） 讓一名單位在本回合內戰力-10。", "moonlight", "", "UNL", "普通", "UNL-066", 0, 0],
["unl067", "破敗大鯊砲", "Ruined Rex", "Mind", "unit", 6, 1, 6, "", "亡語— 對一名敵方單位造成4點傷害。（當我被摧毀後，發動此效果。）", "death:dmgAny:4", "比爾吉沃特", "UNL", "普通", "UNL-067", 0, 0],
["unl068", "幽魂半人馬", "Spectral Centaur", "Mind", "unit", 6, 0, 5, "", "當另一名友方單位被摧毀時，讓我本回合內戰力+2。", "centaur", "暗影島,靈體", "UNL", "普通", "UNL-068", 0, 0],
["unl069", "精靈迸發", "Sprite Burst", "Mind", "spell", 5, 0, 0, "", "打出兩名處於活躍狀態的3戰力“精靈”，它們擁有瞬息。（在其控制者的開始階段開始時，結算得分之前將其摧毀。）", "spriteBurst", "", "UNL", "普通", "UNL-069", 0, 0],
["unl070", "化為灰燼", "Turn to Dust", "Mind", "spell", 2, 0, 0, "", "讓一件裝備獲得瞬息。（在其控制者的開始階段開始時，結算得分之前將其摧毀。）", "turnDust", "", "UNL", "普通", "UNL-070", 0, 0],
["unl071", "環刃舞者", "Chakram Dancer", "Mind", "unit", 3, 0, 3, "", "伏擊（你可以選擇將我作為反應牌，打出到有己方單位的戰場。） 當你打出我時，讓你此處的其他單位本回合內獲得堅守。（如果他們是防守方，則戰力+1。）", "ambush,chakram", "比爾吉沃特", "UNL", "不凡", "UNL-071", 0, 0],
["unl072", "新月打擊", "Crescent Strike", "Mind", "spell", 3, 1, 0, "action", "行動（可在你的回合或法術對決中打出。） 選擇一處戰場，以及該處的一名敵方單位。對該單位造成4點傷害，並對該處的其他敵方單位各造成1點傷害。", "crescent", "", "UNL", "不凡", "UNL-072", 0, 0],
["unl073", "致命華彩", "Deadly Flourish", "Mind", "spell", 4, 0, 0, "", "對一名敵方單位造成3點傷害。當該單位在本回合被摧毀時，打出一個休眠的“金幣”裝備衍生物。（其具有“反應— 摧毀此牌，休眠：產生任意符能。”）", "deadlyFlourish", "", "UNL", "不凡", "UNL-073", 0, 0],
["unl074", "冰封寶石", "Frigid Jewel", "Mind", "gear", 2, 0, 0, "", "當你在每回合內抽第二張牌時，讓一名友方單位本回合內戰力+2。", "frigidJewel", "", "UNL", "不凡", "UNL-074", 0, 0],
["unl075", "風行狐", "Gustwalker", "Mind", "unit", 3, 1, 3, "", "狩獵2（當我征服或據守一處戰場時，獲得2經驗。） 等級3— 我獲得戰力+1和遊走。（如果你擁有不少於3經驗，則獲得該效果。擁有遊走的單位可以向其他戰場進行移動。）", "hunt2,levelMight:3:1,levelGanking:3", "艾歐尼亞,犬形", "UNL", "不凡", "UNL-075", 0, 0],
["unl076", "花瓣仙子", "Petal Pixie", "Mind", "unit", 2, 0, 2, "", "我所處的戰場你每有一名擁有瞬息的單位，我便獲得戰力+1。", "petalPixie", "艾歐尼亞,妖精", "UNL", "不凡", "UNL-076", 0, 0],
["unl077", "牧魂人", "Soul Shepherd", "Mind", "unit", 5, 0, 3, "", "你的衍生物單位獲得戰力+1。", "soulShepherd", "暗影島", "UNL", "不凡", "UNL-077", 0, 0],
["unl078", "精靈提燈", "Sprite Fountain", "Mind", "gear", 2, 1, 0, "", "瞬息（在其控制者的開始階段開始時，結算得分之前將其摧毀。） 當你打出此牌時，打出一名活躍狀態的3戰力“精靈”到你的基地，它擁有瞬息。 亡語— 重複此裝備的打出效果。（當此牌被摧毀後，發動此效果。）", "temporary,spriteFountain", "", "UNL", "不凡", "UNL-078", 0, 0],
["unl079", "黛安娜・皎月化身", "Diana, Lunari", "Mind", "unit", 3, 0, 3, "", "當法術對決在此處開始時，你可以選擇支付1能量，以此進行預見，然後展示你主牌堆頂部的一張牌。如果是一張法術牌，則抽取該卡牌。（洞察時，查看你主牌堆頂部的一張牌。你可以選擇將其回收。）", "dianaLunari", "Diana,黛安娜,巨石峰", "UNL", "稀有", "UNL-079", 0, 0],
["unl080", "赫威・焚心繪華", "Hwei, Brooding Painter", "Mind", "unit", 5, 1, 5, "", "當我移動時，抽一張牌，然後棄置一張手牌。隨後，根據被棄置卡牌的類型，執行以下效果： *法術 — 抽一張牌。 *裝備 — 讓最多兩枚符文變為活躍狀態。 *單位 — 讓我本回合內戰力+3。", "hwei", "Hwei,艾歐尼亞", "UNL", "稀有", "UNL-080", 0, 0],
["unl081", "賜面守侍", "Keeper of Masks", "Mind", "unit", 2, 0, 1, "hidden", "暗藏（支付任意符能正面朝下放置此牌，之後可支付0能量將其當作反應牌打出。） 瞬息（在我控制者的開始階段開始時，結算得分之前將我摧毀。） 當你打出我時，在此處打出兩名“映像”。它們變為我的複製體。", "hidden,temporary,keeperMasks", "艾歐尼亞", "UNL", "稀有", "UNL-081", 0, 0],
["unl082", "莉莉亞・仙靈小鹿", "Lillia, Fae Fawn", "Mind", "unit", 3, 0, 3, "", "急速（你可以選擇額外支付1能量和心智符能，讓我以活躍狀態進場。） 當我移動時，在我移動的起點位置打出一名3戰力的“精靈”，它擁有瞬息。（在其控制者的開始階段開始時，結算得分之前將其摧毀。）", "accel,lilliaFae", "Lillia,艾歐尼亞,妖精", "UNL", "稀有", "UNL-082", 0, 0],
["unl083", "鏡中幻影", "Smoke and Mirrors", "Mind", "spell", 2, 0, 0, "hidden,action", "暗藏（支付任意符能正面朝下放置此牌，之後可支付0能量將其當作反應牌打出。） 行動（可在你的回合或法術對決中打出。） 選擇一名受你控制的單位和另一名與之位置不同的受你控制的單位。如果其中至少一個擁有瞬息，則將兩名單位分別移動到對方的位置。抽一張牌。", "hidden,smokeMirrors", "", "UNL", "稀有", "UNL-083", 0, 0],
["unl084", "精靈女王", "Sprite Queen", "Mind", "unit", 7, 1, 6, "", "當你打出我時或在你的開始階段開始時，打出一名處於活躍狀態的3戰力“精靈”到你的基地，它擁有瞬息。（在其控制者的下個開始階段開始時，結算得分之前將其摧毀。）", "spriteQueen", "艾歐尼亞,妖精", "UNL", "稀有", "UNL-084", 0, 0],
["unl085", "地溝區地圖", "Sumpworks Map", "Mind", "gear", 2, 0, 0, "reaction", "反應（可在任意時機打出，甚至先於其他法術和技能的結算。） 瞬息（在其控制者的開始階段開始時，結算得分之前將其摧毀。） 當一名對手得分時，抽一張牌。", "quickdraw,temporary,sumpworks", "", "UNL", "稀有", "UNL-085", 0, 0],
["unl086", "極靈・時間魔法師", "Zilean, Time Mage", "Mind", "unit", 5, 1, 5, "", "每回合限一次，如果我位於戰場上，若你要打出一名衍生物單位，則你可以選擇改為打出該衍生物單位和它的一名複製體。", "zilean", "Zilean,艾卡西亞", "UNL", "稀有", "UNL-086", 0, 0],
["unl087", "蒼藍雕紋魔像", "Blue Sentinel", "Mind", "unit", 4, 1, 4, "", "堅守2（如果我是防守方，則戰力+2。） 你據守此處時的據守效果額外觸發一次。 當我據守一處戰場時，你在下一個主階段開始時產生任意符能。（獲得費用資源的技能無法成為其他法術的反應目標。）", "shield2,blueSentinel", "巨石峰", "UNL", "史詩", "UNL-087", 0, 0],
["unl088", "傾頹宮殿", "Gutter Palace", "Mind", "gear", 4, 0, 0, "", "在你的開始階段開始時，如果你有且僅有四張手牌，且你在各處戰場上有且僅有四名單位，則立即贏得對局。 棄置一張手牌，休眠：打出一名1戰力的“戰鷹”，它擁有偏折。（對手必須支付任意符能才能將其選作法術或技能的目標。）", "gutterPalace", "", "UNL", "史詩", "UNL-088", 0, 0],
["unl089", "燼・匠心索命", "Jhin, Meticulous Killer", "Mind", "unit", 4, 0, 4, "", "預知（當你打出我時，查看主牌堆頂部的一張牌，你可以選擇將其回收。） 如果你在本回合消耗了不低於4能量的費用來打出一個法術，則你可以選擇支付心智符能來將我打出。", "vision,jhinMeticulous", "Jhin,艾歐尼亞", "UNL", "史詩", "UNL-089", 0, 0],
["unl090", "勒布朗・永珍歸宗", "LeBlanc, Everywhere at Once", "Mind", "unit", 4, 0, 4, "", "後排（我在戰鬥中最後承擔傷害。） 你在我所處戰場的瞬息效果不會觸發。", "backline,leblancEverywhere", "LeBlanc,諾克薩斯", "UNL", "史詩", "UNL-090", 0, 0],
["unl091", "聚心凝神", "Concentrate", "Body", "spell", 5, 0, 0, "", "抽兩張牌。 等級6— 此牌的費用減少2能量。（如果你擁有不少於6經驗，則獲得該效果。） 等級11— 改為此牌的費用減少4能量。", "sp:draw:2,concentrate", "", "UNL", "普通", "UNL-091", 0, 0],
["unl092", "德瑪西亞使節", "Demacian Diplomat", "Body", "unit", 2, 0, 2, "", "當你打出我時，獲得1經驗。", "play:xp:1", "蒂瑪西亞", "UNL", "普通", "UNL-092", 0, 0],
["unl093", "龍魂賢者", "Dragonsoul Sage", "Body", "unit", 2, 0, 1, "", "反應— 休眠：產生1能量。（獲得費用資源的技能無法成為其他法術的反應目標。）", "dragonsoul", "艾歐尼亞", "UNL", "普通", "UNL-093", 0, 0],
["unl094", "晶手獵人", "Gemhand Hunter", "Body", "unit", 2, 0, 2, "", "狩獵（當我征服或據守一處戰場時，獲得1經驗。） 等級6— 我獲得戰力+1。（如果你擁有不少於6經驗，則獲得該效果。）", "hunt1,levelMight:6:1", "巨石峰,約德爾人", "UNL", "普通", "UNL-094", 0, 0],
["unl095", "視死如歸", "Grim Resolve", "Body", "spell", 2, 0, 0, "action", "行動（可在你的回合或法術對決中打出。） 讓一名友方單位本回合內戰力+3。當該單位在本回合贏得一場戰鬥時，獲得2經驗。", "grimResolve", "", "UNL", "普通", "UNL-095", 0, 0],
["unl096", "獵人的寬刃刀", "Hunter's Machete", "Body", "gear", 3, 0, 0, "", "裝備身軀符能（支付身軀符能：將此牌貼附到你控制的一名單位上。）", "equipMight", "Equipment", "UNL", "普通", "UNL-096", 2, 0],
["unl097", "均衡門徒", "Kinkou Initiate", "Body", "unit", 3, 0, 3, "", "當你打出我時，如果你的其他單位的總計戰力不低於5，則抽一張牌。", "kinkou", "艾歐尼亞", "UNL", "普通", "UNL-097", 0, 0],
["unl098", "巨神峰先知", "Targonian Visionary", "Body", "unit", 6, 0, 6, "", "等級11— 我獲得戰力+4。（如果你擁有不少於11經驗，則獲得該效果。）", "levelMight:11:4", "巨石峰", "UNL", "普通", "UNL-098", 0, 0],
["unl099", "魁梧鬥士", "Towering Combatant", "Body", "unit", 4, 0, 3, "", "堅守2（如果我是防守方，則戰力+2。） 坦克（我在戰鬥中首先承擔傷害。）", "shield2,tank", "恕瑞瑪", "UNL", "普通", "UNL-099", 0, 0],
["unl100", "貪食魔沼蛙", "Voracious Gromp", "Body", "unit", 5, 0, 5, "", "狩獵3（當我征服或據守一處戰場時，獲得3經驗。）", "hunt3", "弗雷爾卓德", "UNL", "普通", "UNL-100", 0, 0],
["unl101", "戰鬥號令", "Call to Battle", "Body", "spell", 3, 0, 0, "", "將你控制的一名單位移動至你控制的一處戰場。然後，選擇一名對手。該對手將自己控制的一名單位移動至該戰場。", "callBattle", "", "UNL", "不凡", "UNL-101", 0, 0],
["unl102", "競技場人氣王", "Crowd Favorite", "Body", "unit", 3, 0, 3, "", "狩獵（當我征服或據守一處戰場時，獲得1點經驗。） 消耗2經驗：給予我增益。（如果我未擁有增益，則獲得一個戰力+1增益。）", "hunt1,crowdFav", "諾克薩斯", "UNL", "不凡", "UNL-102", 0, 0],
["unl103", "處置命令", "Disposal Order", "Body", "spell", 2, 0, 0, "reaction", "反應（可在任意時機打出，甚至先於其他法術和技能的結算。） 從下列中選擇一個 — — 從對手的棄牌區裡總共選擇最多三張牌。讓其擁有者將其回收。 — 抽一張牌。", "disposal", "", "UNL", "不凡", "UNL-103", 0, 0],
["unl104", "溫馴的寶石龍", "Gentle Gemdragon", "Body", "unit", 8, 0, 8, "", "當你打出我或其他“龍”屬性單位時，讓最多兩枚符文變為活躍狀態。", "gemdragon", "巨石峰,龍", "UNL", "不凡", "UNL-104", 0, 0],
["unl105", "氣勢逼人的挑戰者", "Imposing Challenger", "Body", "unit", 5, 0, 5, "", "當我移動時，你可以選擇將一名位於此處且戰力低於我的敵方單位移動到另一處戰場。", "challenger", "艾歐尼亞", "UNL", "不凡", "UNL-105", 0, 0],
["unl106", "擊退", "Repulse", "Body", "spell", 1, 1, 0, "reaction", "反應（可在任意時機打出，甚至先於其他法術和技能的結算。） 選擇戰場上的一名友方單位。無效化一個以該單位為目標且不以其他友方單位為目標的敵方法術或技能。", "repulse,counterAny", "", "UNL", "不凡", "UNL-106", 0, 0],
["unl107", "對峙", "Stare Down", "Body", "spell", 2, 0, 0, "", "選擇一名友方單位和一處戰場。將該戰場上所有戰力低於所選單位的敵方單位移動到其基地。獲得1經驗。", "stareDown", "", "UNL", "不凡", "UNL-107", 0, 0],
["unl108", "狡猾的蠑螈", "Wily Newtfish", "Body", "unit", 4, 0, 4, "", "如果你已在本回合內獲得了經驗，則我獲得戰力+1和遊走。（我可以向其他戰場進行移動。）", "wilyNewtfish", "比爾吉沃特", "UNL", "不凡", "UNL-108", 0, 0],
["unl109", "猩紅玫瑰", "Blood Rose", "Body", "gear", 1, 0, 0, "", "當你打出一名單位時，你可以選擇支付1能量來獲得1經驗。 消耗3經驗，休眠：讓一名單位變為活躍狀態。", "bloodRose", "", "UNL", "稀有", "UNL-109", 0, 0],
["unl110", "巨人之戰", "Clash of Giants", "Body", "spell", 6, 2, 0, "", "選擇兩名單位，讓這兩名單位相互以自身戰力給對方造成傷害。", "clashGiants", "", "UNL", "稀有", "UNL-110", 0, 0],
["unl111", "堅定的哨兵", "Determined Sentry", "Body", "unit", 1, 0, 1, "", "我無法移動到基地。", "cantMoveBase", "班德爾城,約德爾人", "UNL", "稀有", "UNL-111", 0, 0],
["unl112", "誘人仙靈", "Irresistible Faefolk", "Body", "unit", 2, 0, 1, "", "當我移動到一處戰場時，你可以選擇將一名敵方單位移動到該戰場。", "faefolk", "艾歐尼亞,妖精", "UNL", "稀有", "UNL-112", 0, 0],
["unl113", "易大師・臻入化境", "Master Yi, Tempered", "Body", "unit", 4, 0, 4, "", "狩獵2（當我征服或據守一處戰場時，獲得2經驗。） 等級6— 我獲得偏折和遊走。（如果你擁有不少於6經驗，對手必須支付任意符能才能將我選作法術或技能的目標，且我可以向其他戰場進行移動。）", "hunt2,levelDeflect:6,levelGanking:6", "Master Yi,艾歐尼亞", "UNL", "稀有", "UNL-113", 0, 0],
["unl114", "奈德麗・靈貓形態", "Nidalee, Cat Form", "Body", "unit", 3, 1, 4, "", "伏擊（你可以選擇將我作為反應牌，打出到有己方單位的戰場。） 當我贏得一場戰鬥時，抽一張牌。（如果我在戰鬥後仍然存活，則我贏得勝利。）", "ambush,nidalee", "Nidalee,以緒塔爾,貓科", "UNL", "稀有", "UNL-114", 0, 0],
["unl115", "淣菈・歡歌破浪", "Nilah, Joyful Ascetic", "Body", "unit", 3, 1, 4, "", "急速（你可以選擇額外支付1能量和身軀符能，讓我以活躍狀態進場。） 遊走（我可以向其他戰場進行移動。） 當我移動時，獲得1經驗。", "accel,ganking,move:xp:1", "Nilah,喀斯坎,惡魔", "UNL", "稀有", "UNL-115", 0, 0],
["unl116", "波比・剛毅典範", "Poppy, Paragon", "Body", "unit", 5, 0, 5, "", "偏折（對手必須支付任意符能才能將我選作法術或技能的目標。） 當你打出我時，如果對手得分距離勝利得分不超過3分，則讓我變為活躍狀態，並獲得3經驗。", "deflect,poppyParagon", "Poppy,蒂瑪西亞,約德爾人", "UNL", "稀有", "UNL-116", 0, 0],
["unl117", "恐怖蛛怪", "Arachnoid Horror", "Body", "unit", 6, 1, 6, "", "狩獵2（當我征服或據守一處戰場時，獲得2經驗。） 如果一處戰場上的敵方單位落單，則可以將我打出至該戰場。 如果一處戰場上的敵方單位落單，則可以將友方單位打出至該戰場。", "hunt2,arachnoid", "暗影島,蜘蛛", "UNL", "史詩", "UNL-117", 0, 0],
["unl118", "遠古巨龍", "Elder Dragon", "Body", "unit", 12, 4, 10, "", "你造成的任意數量傷害，都足以將敵方單位摧毀。 當你打出我時，在每個位置選擇最多一名敵方單位。對其造成1點傷害。", "elderDragon", "蒂瑪西亞,龍", "UNL", "史詩", "UNL-118", 0, 0],
["unl119", "卡力斯・進化獵手", "Kha'Zix, Evolving Hunter", "Body", "unit", 5, 1, 5, "", "狩獵（當我征服或據守一處戰場時，獲得1經驗。） 當我進攻時，你可以選擇消耗3經驗，以此對此處的一名敵方單位造成等同於我戰力的傷害。", "hunt1,khazixEvolving", "Kha'Zix,虛空之地", "UNL", "史詩", "UNL-119", 0, 0],
["unl120", "雷葛爾・異獸獵手", "Rengar, Trophy Hunter", "Body", "unit", 5, 1, 6, "", "伏擊（你可以選擇將我作為反應牌，打出到有己方單位的戰場。） 我可以被打出至有敵方單位的戰場（即使你在該處沒有單位）。", "ambush,rengarTrophy", "Rengar,以緒塔爾,貓科", "UNL", "史詩", "UNL-120", 0, 0],
["unl121", "魅惑之靈", "Bewitching Spirit", "Chaos", "unit", 3, 0, 2, "", "當你打出我時，選擇一名玩家，讓其棄置一張手牌。", "bewitching", "暗影島,靈體", "UNL", "普通", "UNL-121", 0, 0],
["unl122", "新月禁衛", "Crescent Guardian", "Chaos", "unit", 4, 0, 4, "", "如果你在本回合打出過法術，則你可以選擇支付渾沌符能，作為打出我的額外費用，以此讓我以活躍狀態進場。", "crescentGuardian", "巨石峰", "UNL", "普通", "UNL-122", 0, 0],
["unl123", "永黯潛伏者", "Evershade Stalker", "Chaos", "unit", 3, 0, 3, "", "當你打出我時，棄置一張手牌，然後抽一張牌。", "play:discard:1,play:draw:1", "暗影島", "UNL", "普通", "UNL-123", 0, 0],
["unl124", "隔絕", "Isolate", "Chaos", "spell", 2, 0, 0, "", "將一名敵方單位從戰場移動到其基地。然後，如果該戰場上有落單的敵方單位，則抽一張牌。", "isolate", "", "UNL", "普通", "UNL-124", 0, 0],
["unl125", "月光祝福", "Lunar Boon", "Chaos", "spell", 3, 0, 0, "reaction", "反應（可在任意時機打出，甚至先於其他法術和技能的結算。） 棄置一張手牌，然後抽兩張牌。", "sp:discard:1,sp:draw:2", "", "UNL", "普通", "UNL-125", 0, 0],
["unl126", "巨牙海獸", "Megatusk", "Chaos", "unit", 6, 0, 6, "", "消耗3經驗：你在此處的單位在本回合內獲得遊走。（我們可以向其他戰場進行移動。）", "megatusk", "比爾吉沃特", "UNL", "普通", "UNL-126", 0, 0],
["unl127", "樹根先生", "Mister Root", "Chaos", "unit", 2, 0, 1, "", "急速（你可以選擇額外支付1能量和渾沌符能，讓我以活躍狀態進場。） 當我移動至戰場時，獲得2經驗。", "accel,misterRoot", "艾歐尼亞,妖精", "UNL", "普通", "UNL-127", 0, 0],
["unl128", "造化弄人", "Star-Crossed", "Chaos", "spell", 3, 1, 0, "reaction", "反應（可在任意時機打出，甚至先於其他法術和技能的結算。） 讓一名友方單位和一名敵方單位返回其所屬的手牌。", "starCrossed", "", "UNL", "普通", "UNL-128", 0, 0],
["unl129", "兇殘顎魚", "Vicious Snapjaws", "Chaos", "unit", 5, 0, 5, "", "當另一名友方單位被摧毀時，獲得1經驗。", "snapjaws", "比爾吉沃特", "UNL", "普通", "UNL-129", 0, 0],
["unl130", "移動棲木", "Walking Roost", "Chaos", "unit", 5, 0, 6, "", "偏折（對手必須支付任意符能才能將我選作法術或技能的目標。） 當你打出我時，選擇一名對手。該玩家打出一名1戰力的“戰鷹”，它擁有偏折。", "deflect,walkingRoost", "暗影島", "UNL", "普通", "UNL-130", 0, 0],
["unl131", "遺棄", "Abandon", "Chaos", "spell", 2, 0, 0, "reaction", "反應（可在任意時機打出，甚至先於其他法術和技能的結算。） 無效化一個法術。讓其返回所屬的手牌，而不是將其放入棄牌區。 進行預見。（查看你主牌堆頂部的一張牌。你可以選擇將其回收。）", "abandon,counterAny", "", "UNL", "不凡", "UNL-131", 0, 0],
["unl132", "提燈海煞", "Angler Beast", "Chaos", "unit", 5, 1, 5, "", "當你打出我時，讓所有不高於2戰力的單位返回其所屬的手牌。", "anglerBeast", "比爾吉沃特", "UNL", "不凡", "UNL-132", 0, 0],
["unl133", "噴射球果", "Blast Cone", "Chaos", "gear", 4, 1, 0, "", "當你打出此牌時，你可以選擇移動一名敵方單位。 當你移動一名敵方單位時，你可以選擇讓此牌變為休眠狀態，以此暈眩該敵方單位。（使其在本回合內無法造成戰鬥傷害。）", "blastCone", "", "UNL", "不凡", "UNL-133", 0, 0],
["unl134", "存在焦慮", "Existential Dread", "Chaos", "spell", 1, 1, 0, "action", "行動（可在你的回合或法術對決中打出。） 重複2能量（你可以選擇支付此額外費用，以重複此法術效果。） 暈眩一名正在進攻的敵方單位。如果它已經被眩暈，則改為讓該單位返回其所屬的手牌。（被眩暈的單位在本回合內無法造成戰鬥傷害。）", "existDread", "", "UNL", "不凡", "UNL-134", 0, 0],
["unl135", "縝密的調查員", "Insightful Investigator", "Chaos", "unit", 3, 0, 3, "", "當你打出我時，選擇一名對手。讓對手展示自己的手牌。你可以選擇支付2經驗，從其手牌中選擇一張卡牌。若如此做，則讓該對手棄置該卡牌，並抽一張牌。", "investigator", "皮爾特沃夫", "UNL", "不凡", "UNL-135", 0, 0],
["unl136", "占卜花朵", "Scryer's Bloom", "Chaos", "gear", 1, 0, 0, "", "此牌以休眠狀態進場。 摧毀此牌，支付1能量，休眠：預見2，然後抽一張牌。獲得1經驗。（執行洞察2，即查看你主牌堆頂部的兩張牌。你可以將其中任意卡牌回收，並將其餘的卡牌按任意順序放回原處。）", "enterExhaustedGear,scryerBloom", "", "UNL", "不凡", "UNL-136", 0, 0],
["unl137", "悚悚魄羅", "Sinister Poro", "Chaos", "unit", 2, 1, 1, "", "當我進攻時，你可以選擇支付1能量，將此處的一名敵方單位移動到其基地。", "sinisterPoro", "暗影島,普羅", "UNL", "不凡", "UNL-137", 0, 0],
["unl138", "奪命名單", "The List", "Chaos", "gear", 1, 0, 0, "", "打出此牌時，宣告一種屬性標籤。（如：“好運姐”、“德瑪西亞”、“魄羅”等均為屬性標籤。） 休眠：讓一名具有該屬性標籤的單位在本回合內戰力-2。", "theList", "", "UNL", "不凡", "UNL-138", 0, 0],
["unl139", "透骨尖釘", "Bone Skewer", "Chaos", "spell", 2, 1, 0, "hidden", "暗藏（支付任意符能正面朝下放置此牌，之後可支付0能量將其當作反應牌打出。） 選擇一處戰場。讓一名對手展示自己的手牌。你可以從中選擇一名單位。讓該對手將該單位打出到該戰場，無視一切費用。當對手如此做時，暈眩該單位。（使其在本回合內無法造成戰鬥傷害。）", "hidden,boneSkewer", "", "UNL", "稀有", "UNL-139", 0, 0],
["unl140", "強制徵召", "Conscription", "Chaos", "spell", 5, 2, 0, "", "你可以選擇消耗5經驗，作為打出此牌的額外費用。 選擇戰場上一名不高於3戰力的敵方單位。如果你支付了該額外費用，則改為選擇戰場上的任意一名敵方單位。你獲得其控制權、將其變為休眠狀態、並將其召回。", "conscription", "", "UNL", "稀有", "UNL-140", 0, 0],
["unl141", "伊芙琳・攝人心魄", "Evelynn, Entrancing", "Chaos", "unit", 2, 0, 2, "hidden", "暗藏（支付任意符能正面朝下放置此牌，之後可支付0能量將其當作反應牌打出。） 後排（我在戰鬥中最後承擔傷害。） 當你在你的回合中將我從正面朝下的狀態打出時，你可以選擇移動任意一名位於不同位置的敵方單位到我所在的戰場。", "hidden,backline,evelynn", "Evelynn,惡魔", "UNL", "稀有", "UNL-141", 0, 0],
["unl142", "殘酷復活", "Heedless Resurrection", "Chaos", "spell", 2, 1, 0, "reaction", "反應（可在任意時機打出，甚至先於其他法術和技能的結算。） 你必須摧毀一名友方單位，作為打出此牌的額外費用。 從你的棄牌區中打出一名能量和符能費用不高於被摧毀單位的單位，無視其費用。", "heedless", "", "UNL", "稀有", "UNL-142", 0, 0],
["unl143", "卡力斯・恐怖畸變", "Kha'Zix, Mutating Horror", "Chaos", "unit", 4, 1, 4, "", "伏擊（你可以選擇將我作為反應牌，打出到有己方單位的戰場。） 當我進攻或防守時，如果此處有一名落單的敵方單位，則讓我本回合內戰力+2並獲得2經驗。", "ambush,khazixMutating", "Kha'Zix,虛空之地", "UNL", "稀有", "UNL-143", 0, 0],
["unl144", "守門者馬杜裡", "Maduli the Gatekeeper", "Chaos", "unit", 7, 1, 6, "", "我無法變為活躍狀態。 支付渾沌符能：如果我的戰力大於一處敵方控制的戰場上所有敵方單位的戰力總和，則將我移動到該處。", "maduli", "班德爾城", "UNL", "稀有", "UNL-144", 0, 0],
["unl145", "派克・深淵再臨", "Pyke, Returned", "Chaos", "unit", 3, 0, 3, "hidden", "暗藏（支付任意符能正面朝下放置此牌，之後可支付0能量將其當作反應牌打出。） 後排（我在戰鬥中最後承擔傷害。） 每回合限一次，如果我位於戰場上，當一名敵方單位被摧毀時，打出一個休眠的“金幣”裝備衍生物。（其具有“反應— 摧毀此牌，休眠：產生任意符能。”）", "hidden,backline,pykeReturned", "Pyke,比爾吉沃特", "UNL", "稀有", "UNL-145", 0, 0],
["unl146", "星朵拉・卓爾不凡", "Syndra, Transcendent", "Chaos", "unit", 6, 1, 6, "", "如果我處於法術對決中，則你的法術獲得重複2能量渾沌符能。（你可以選擇支付此額外費用，以重複此法術效果。）", "syndra", "Syndra,艾歐尼亞", "UNL", "稀有", "UNL-146", 0, 0],
["unl147", "巴龍", "Baron Nashor", "Chaos", "unit", 10, 3, 12, "", "打出我時，如果場上沒有“男爵巢穴”，則將一個“男爵巢穴”戰場衍生物添置到場上。若如此做，則我於“男爵巢穴”進場。（它具有“單位可從任意位置移動到此處”的效果。） 我無法被敵方法術和技能選作目標。 其他友方單位獲得戰力+2。", "baron", "虛空之地", "UNL", "史詩", "UNL-147", 0, 0],
["unl148", "受詛咒的石棺", "Cursed Sarcophagus", "Chaos", "gear", 4, 1, 0, "", "當你打出此牌時，放逐你棄牌區中的所有單位。 休眠：打出一名以此方式放逐的單位。（必須支付卡牌費用。）", "sarcophagus", "", "UNL", "史詩", "UNL-148", 0, 0],
["unl149", "黛安娜・超脫凡界", "Diana, No Longer human", "Chaos", "unit", 4, 1, 3, "", "伏擊（你可以選擇將我作為反應牌，打出到有己方單位的戰場。） 每當你打出一個法術時，讓我本回合內戰力+2。", "ambush,dianaNoLonger", "Diana,巨石峰", "UNL", "史詩", "UNL-149", 0, 0],
["unl150", "薇可絲・冷眼旁觀", "Vex, Apathetic", "Chaos", "unit", 4, 0, 4, "", "偏折（對手必須支付任意符能才能將我選作法術或技能的目標。） 當對手打出一名單位時，如果我位於戰場上，則暈眩該單位。該對手在本回合內無法移動該單位。（使其在本回合內無法造成戰鬥傷害。）", "deflect,vexApathetic", "Vex,暗影島,約德爾人", "UNL", "史詩", "UNL-150", 0, 0],
["unl151", "班德爾士兵", "Bandle Soldier", "Order", "unit", 4, 1, 5, "", "等級3— 我以活躍狀態進場。（如果你擁有不少於3經驗，則獲得該效果。）", "levelEnterReady:3", "班德爾城,約德爾人", "UNL", "普通", "UNL-151", 0, 0],
["unl152", "黑色玫瑰要員", "Black Rose Dignitary", "Order", "unit", 3, 0, 2, "", "強攻（如果我是進攻方，則戰力+1。） 亡語— 導引一枚休眠的符文。（當我被摧毀後，發動此效果。）", "assault1,death:channel:1", "諾克薩斯", "UNL", "普通", "UNL-152", 0, 0],
["unl153", "腐泥疏浚工", "Carrion Dredger", "Order", "unit", 2, 0, 1, "", "亡語— 打出一名1戰力的“戰鷹”到你的基地，它擁有偏折。（當我被摧毀後，發動此效果。對手必須支付任意符能才能將擁有偏折的目標選作法術或技能的目標。）", "death:birdBase:1", "佐恩,機械", "UNL", "普通", "UNL-153", 0, 0],
["unl154", "猩紅飛鴿", "Crimson Pigeons", "Order", "unit", 3, 0, 3, "", "如果我和另一名單位一起進攻一處戰場，則我獲得戰力+2。", "crimsonPigeons", "諾克薩斯,鳥類", "UNL", "普通", "UNL-154", 0, 0],
["unl155", "英勇衝鋒", "Heroic Charge", "Order", "spell", 3, 0, 0, "action", "行動（可在你的回合或法術對決中打出。） 讓一名友方單位本回合內戰力+1，並暈眩其所在位置的一名敵方單位。（被眩暈的單位在本回合內無法造成戰鬥傷害。）", "heroicCharge", "", "UNL", "普通", "UNL-155", 0, 0],
["unl156", "忠忠魄羅", "Loyal Poro", "Order", "unit", 3, 0, 3, "", "亡語— 如果我被摧毀時未處於落單狀態，則抽一張牌。（當我被摧毀後，發動此效果。所在位置沒有其他友方單位時，即視為“落單”。）", "loyalPoro", "弗雷爾卓德,普羅", "UNL", "普通", "UNL-156", 0, 0],
["unl157", "嚴厲軍士", "Scrutinizing Sergeant", "Order", "unit", 6, 0, 6, "", "當你打出我時，場上每有一名友方單位，便獲得1經驗。", "sergeant", "蒂瑪西亞,精銳", "UNL", "普通", "UNL-157", 0, 0],
["unl158", "牧人的傳家寶", "Shepherd's Heirloom", "Order", "gear", 2, 0, 0, "", "當你打出此牌時，獲得1經驗。 裝備 — 消耗1經驗（支付此費用：將此牌貼附到你控制的一名單位上。）", "play:xp:1,heirloom", "Equipment", "UNL", "普通", "UNL-158", 2, 0],
["unl159", "狩魂", "Soul Harvest", "Order", "spell", 2, 1, 0, "", "摧毀戰場上一名不高於3戰力的單位。", "soulHarvest", "", "UNL", "普通", "UNL-159", 0, 0],
["unl160", "綿綿魄羅", "Ultrasoft Poro", "Order", "unit", 5, 0, 5, "", "休眠：打出兩名1戰力的“戰鷹”，它們擁有偏折。我必須位於戰場上才能使用此技能。（對手必須支付任意符能才能將擁有偏折的目標選作法術或技能的目標。）", "ultrasoft", "弗雷爾卓德,普羅", "UNL", "普通", "UNL-160", 0, 0],
["unl161", "占卜貝殼", "Divining Shells", "Order", "gear", 2, 0, 0, "", "預知（當你打出此牌時，查看主牌堆頂部的一張牌。你可以選擇將其回收。） 行動— 摧毀此牌，休眠：讓一名單位在本回合內戰力+2。", "vision,diviningShells", "", "UNL", "不凡", "UNL-161", 0, 0],
["unl162", "驚豔守護者", "Enthralling Protector", "Order", "unit", 2, 0, 2, "", "狩獵（當我征服或據守一處戰場時，獲得1經驗。） 消耗2經驗：給予我增益。（如果我未擁有增益，則獲得一個戰力+1增益。）", "hunt1,enthralling", "艾歐尼亞,妖精", "UNL", "不凡", "UNL-162", 0, 0],
["unl163", "搜魔人巡管", "Mageseeker Investigator", "Order", "unit", 4, 0, 4, "", "對手若要將多名單位同時移動到我所在的戰場，則必須為除第一名單位外的每名其他單位各額外支付任意符能。", "mageseeker", "蒂瑪西亞", "UNL", "不凡", "UNL-163", 0, 0],
["unl164", "安全檢查員", "Safety Inspector", "Order", "unit", 5, 1, 3, "", "你可以選擇消耗3經驗，作為打出我的額外費用。 當你打出我時，每名玩家必須摧毀自己的一名單位。如果你支付了我的額外費用，則你無需以此方式摧毀一名單位。", "safetyInspector", "班德爾城,約德爾人", "UNL", "不凡", "UNL-164", 0, 0],
["unl165", "暗影的召喚", "Shadow's Call", "Order", "spell", 2, 0, 0, "", "選擇一名未擁有瞬息的友方單位，讓其獲得瞬息。抽兩張牌。（在其控制者的開始階段開始時，結算得分之前將其摧毀。）", "shadowCall", "", "UNL", "不凡", "UNL-165", 0, 0],
["unl166", "追獵雪狼", "Stalking Wolf", "Order", "unit", 4, 1, 6, "", "伏擊（你可以選擇將我作為反應牌，打出到有己方單位的戰場。） 你必須摧毀一名自己控制的“鳥類”、“貓科”、“犬形”或“魄羅”屬性單位，作為打出我的額外費用。你可以選擇將我打出至該單位所在的戰場（即使你在該處沒有其他單位）。", "ambush,stalkingWolf", "弗雷爾卓德,犬形", "UNL", "不凡", "UNL-166", 0, 0],
["unl167", "星獒", "Starhound", "Order", "unit", 5, 1, 6, "", "當你打出我時，讓你棄牌區中的一名“鳥類”、“貓科”、“犬形”或“魄羅”屬性單位返回你的手牌。", "starhound", "巨石峰,犬形", "UNL", "不凡", "UNL-167", 0, 0],
["unl168", "忠誠不渝", "Undying Loyalty", "Order", "spell", 2, 1, 0, "", "如果你選擇的單位為“鳥類”、“貓科”、“犬形”或“魄羅”屬性，則此法術費用減少2能量。 從你的棄牌區中打出一名費用不高於2能量且不高於任意符能的單位，無視其費用。", "undyingLoyalty", "", "UNL", "不凡", "UNL-168", 0, 0],
["unl169", "艾希・凜如寒芒", "Ashe, Focused", "Order", "unit", 5, 1, 4, "", "當你打出我時，選擇一名對手。讓該對手展示自己的手牌。選擇一張對手以此方式展示的卡牌，將其放逐。當該對手據守一處戰場時，讓這張被放逐的牌返回其手牌（即使我已經不在場上）。", "asheFocused", "Ashe,弗雷爾卓德", "UNL", "稀有", "UNL-169", 0, 0],
["unl170", "亞塔坎", "Atakhan", "Order", "unit", 10, 3, 7, "", "你可以選擇摧毀一名友方單位，作為打出我的額外費用。若如此做，則該單位每有1點能量費用，我的能量費用便減少1能量，該單位每有1點符能費用，我的符能費用便減少秩序符能。 遊走（我可以向其他戰場進行移動。） 當我進攻時，防守方必須摧毀其在此處的一名單位。", "atakhan,ganking", "惡魔", "UNL", "稀有", "UNL-170", 0, 0],
["unl171", "加里歐・不屈衛士", "Galio, Indefatigable", "Order", "unit", 3, 1, 6, "", "偏折（對手必須支付任意符能才能將我選作法術或技能的目標。） 坦克（我在戰鬥中首先承擔傷害。） 我無法造成戰鬥傷害。", "deflect,tank,galio", "Galio,蒂瑪西亞", "UNL", "稀有", "UNL-171", 0, 0],
["unl172", "勒布朗・殘影之殤", "LeBlanc, Fragmented", "Order", "unit", 3, 1, 3, "", "強攻（如果我是進攻方，則戰力+1。） 亡語— 抽一張牌。若此時是你的開始階段，則改為抽兩張牌。（當我被摧毀後，發動此效果。）", "assault1,leblancFrag", "LeBlanc,諾克薩斯", "UNL", "稀有", "UNL-172", 0, 0],
["unl173", "犧牲", "Sacrifice", "Order", "spell", 1, 0, 0, "reaction", "反應（可在任意時機打出，甚至先於其他法術和技能的結算。） 你必須摧毀一名友方威猛單位，作為打出此牌的額外費用。（戰力達到5或以上時，即為強力單位。） 抽兩張牌並導引一枚休眠的符文。", "sacrifice", "", "UNL", "稀有", "UNL-173", 0, 0],
["unl174", "逆轉碎片", "Shard of Undoing", "Order", "gear", 6, 0, 0, "", "每回合首次，當友方單位在你的開始階段被摧毀時，每名對手必須摧毀自己的一名單位。", "shardUndoing", "", "UNL", "稀有", "UNL-174", 0, 0],
["unl175", "戰術撤退", "Tactical Retreat", "Order", "spell", 2, 0, 0, "reaction", "反應（可在任意時機打出，甚至先於其他法術和技能的結算。） 選擇一名友方單位。本回合內，在該單位下次被摧毀時，改為移除其所受傷害、將其變為休眠狀態、並將其召回。（把該單位送回基地，此行動不算作移動。）", "tacticalRetreat", "", "UNL", "稀有", "UNL-175", 0, 0],
["unl176", "菲艾・和平衛士", "Vi, Peacekeeper", "Order", "unit", 5, 1, 5, "", "伏擊（你可以選擇將我作為反應牌，打出到有己方單位的戰場。） 當我進攻時，暈眩此處的一名敵方單位。（使其在本回合內無法造成戰鬥傷害。）", "ambush,viPeacekeeper", "Vi,皮爾特沃夫", "UNL", "稀有", "UNL-176", 0, 0],
["unl177", "埃爾文・萬物之友", "Ivern, Friend to all", "Order", "unit", 6, 0, 6, "", "打出我時，從“鳥類”、“貓科”、“犬形”或“魄羅”屬性標籤中選擇一個。我獲得該屬性標籤。 當我征服或據守一處戰場時，如果你的單位合計具有以下所有屬性標籤，則你獲得1分 — “鳥類”、“貓科”、“犬形”和“魄羅”。", "ivernFriend", "Ivern,艾歐尼亞", "UNL", "史詩", "UNL-177", 0, 0],
["unl178", "波比・扶弱使者", "Poppy, Defender of the Meek", "Order", "unit", 6, 1, 5, "", "你可以選擇消耗3經驗，作為打出我的額外費用，以此讓我的費用減少3能量。 伏擊（你可以選擇將我作為反應牌，打出到有己方單位的戰場。） 坦克（我在戰鬥中首先承擔傷害。）", "ambush,tank,poppyDefender", "Poppy,蒂瑪西亞,約德爾人", "UNL", "史詩", "UNL-178", 0, 0],
["unl179", "峽谷先鋒", "Rift Herald", "Order", "unit", 8, 1, 7, "", "當我移動至一處戰場時，查看你主牌堆頂部的三張牌。你可以選擇從中展示一名單位，並抽取該卡牌。回收其餘的卡牌。 亡語— 從你的手牌中打出一名單位到你的基地，無視其能量費用。（當我被摧毀後，發動此效果。仍需支付所有符能費用。）", "riftHerald", "虛空之地", "UNL", "史詩", "UNL-179", 0, 0],
["unl180", "破敗之咒", "The Ruination", "Order", "spell", 9, 3, 0, "", "摧毀所有單位。", "ruination", "", "UNL", "史詩", "UNL-180", 0, 0],
["unl182", "華麗謝幕", "Curtain Call", "Fury,Mind", "spell", 4, 0, 0, "", "重複 — 支付1能量/支付任意符能/支付1能量和任意符能（你可以選擇支付各額外費用一次，以重複多次此法術效果。） 從以下中選擇一個未選過的效果 — - 抽一張牌。 - 對戰場上的一名單位造成2點傷害。 - 對基地中的一名單位造成3點傷害。 - 讓戰場上的一名單位在本回合內戰力-4。", "signature,curtainCall", "Jhin", "UNL", "史詩", "UNL-182", 0, 0],
["unl184", "血性獵殺", "Thrill of the Hunt", "Fury,Body", "spell", 2, 1, 0, "reaction", "反應（可在任意時機打出，甚至先於其他法術和技能的結算。） 放逐一名友方單位，然後讓其擁有者將其打出到任意一處戰場，無視其費用。", "signature,thrillHunt", "Rengar", "UNL", "史詩", "UNL-184", 0, 0],
["unl186", "汪洋死域", "Death from Below", "Fury,Chaos", "spell", 4, 1, 0, "", "摧毀戰場上的一名單位。然後，如果該單位不高於3戰力，則進行一次：你可以選擇支付任意符能，以此將此牌從棄牌區中打出。", "signature,deathBelow", "Pyke", "UNL", "史詩", "UNL-186", 0, 0],
["unl188", "海克斯科技護手", "Hextech Gauntlets", "Fury,Order", "gear", 3, 0, 0, "", "裝備3能量任意符能。此技能的能量費用減少你所選單位的戰力。（支付此費用：將此牌貼附到你控制的一名單位上。）當我征服時，如果你分配了3點或以上過量傷害，抽1張牌。", "signature,hexGauntlets", "Vi,Equipment", "UNL", "史詩", "UNL-188", 3, 0],
["unl190", "柔沉夢謠", "Lilting Lullaby", "Calm,Mind", "spell", 2, 2, 0, "reaction", "反應（可在任意時機打出，甚至先於其他法術和技能的結算。） 無效化一個法術。其控制者在本回合內無法打出法術。", "signature,liltingLullaby,counterAny", "Lillia", "UNL", "史詩", "UNL-190", 0, 0],
["unl192", "先聲奪人", "Alpha Strike", "Calm,Body", "spell", 3, 1, 0, "action", "行動（可在你的回合或法術對決中打出。） 選擇一名友方單位。該單位對戰場上的敵方單位合計造成等同於其戰力的傷害，可在多名敵方單位之間分攤。每有一名單位因此被摧毀，則進行一次：獲得1經驗。", "signature,alphaStrike", "Master Yi", "UNL", "史詩", "UNL-192", 0, 0],
["unl194", "黑影", "Shadow", "Calm,Chaos", "unit", 3, 0, 3, "", "如果你將我打出至一處戰場，則我以活躍狀態進場。 行動— 支付1能量和任意符能，休眠：暈眩一名進攻此處的敵方單位。（使其在本回合內無法造成戰鬥傷害。）", "signature,shadowUnit", "Vex,暗影島", "UNL", "史詩", "UNL-194", 0, 0],
["unl196", "黛西！", "Daisy!", "Calm,Order", "unit", 9, 2, 8, "", "我以活躍狀態進場。 你的單位中每有一種以下屬性標籤，我的費用便減少1能量 — “鳥類”、“貓科”、“犬形”、“魄羅”。 當我進攻時，如果你的單位具有以上全部四種屬性標籤，則暈眩此處的一名敵方單位。（使其在本回合內無法造成戰鬥傷害。）", "signature,enterReady,daisy", "Ivern,艾歐尼亞", "UNL", "史詩", "UNL-196", 0, 0],
["unl198", "月隕", "Moonfall", "Mind,Chaos", "spell", 3, 1, 0, "action", "行動（可在你的回合或法術對決中打出。） 選擇一處你擁有單位的戰場。你可以選擇將最多一名敵方單位移動至該戰場，然後讓該處的敵方單位本回合內戰力-2。", "signature,moonfall", "Diana", "UNL", "史詩", "UNL-198", 0, 0],
["unl200", "鏡像", "Mirror Image", "Mind,Order", "spell", 3, 2, 0, "", "選擇一名單位。將一名活躍狀態的“映像”打出到你的基地。該“映像”變為所選單位的複製體。並讓其獲得瞬息。（在其控制者的開始階段開始時，結算得分之前將其摧毀。）", "signature,mirrorImage", "LeBlanc", "UNL", "史詩", "UNL-200", 0, 0],
["unl202", "虛空突襲", "Void Assault", "Body,Chaos", "spell", 2, 1, 0, "", "移動一名友方單位，然後移動一名敵方單位。（如果它們都移動到一處不受你控制的戰場，則你視為進攻方。）", "signature,voidAssault", "Kha'Zix", "UNL", "史詩", "UNL-202", 0, 0],
["unl204", "守護者裁決", "Keeper's Verdict", "Body,Order", "spell", 2, 2, 0, "action", "行動（可在你的回合或法術對決中打出。） 選擇戰場上的一名敵方單位。其擁有者將該單位放到其主牌堆的頂部或底部。", "signature,keeperVerdict", "Poppy", "UNL", "史詩", "UNL-204", 0, 0]
];
const CARDS={};RAW.forEach(r=>{CARDS[r[0]]={id:r[0],zh:r[1],en:r[2],domains:r[3].split(","),type:r[4],energy:r[5],power:r[6],might:r[7],timing:r[8],text:r[9],fx:r[10]?r[10].split(","):[],tags:r[11]?r[11].split(","):[] ,set:r[12],rarity:r[13],code:r[14],equip:r[15]||0,approx:!!r[16]}});
const LEGENDS={"kaisa": {"id": "kaisa", "zh": "凱莎・虛空之女", "en": "Kai'Sa, Daughter of the Void", "champ": "Kai'Sa", "domains": ["Fury", "Mind"], "set": "起源", "style": "法術符能", "approx": 0, "text": "休眠: 【反應】 — 【產生】 任意符能. Use only to play spells. (Abilities that add resources can't be reacted to.)", "code": "OGN-247"}, "volibear": {"id": "volibear", "zh": "弗力貝爾・無情風暴", "en": "Volibear, Relentless Storm", "champ": "Volibear", "domains": ["Fury", "Body"], "set": "起源", "style": "威猛導引", "approx": 0, "text": "When you play a 威猛 unit, you may exhaust me to channel 1 rune exhausted。", "code": "OGN-249"}, "jinx": {"id": "jinx", "zh": "吉茵珂絲・暴走重砲", "en": "Jinx, Loose Cannon", "champ": "Jinx", "domains": ["Fury", "Chaos"], "set": "起源", "style": "棄牌快攻", "approx": 0, "text": "At start of your Beginning Phase, draw 1 if you have one or fewer cards in your hand。", "code": "OGN-251"}, "darius": {"id": "darius", "zh": "達瑞斯・諾克薩斯之力", "en": "Darius, Hand of Noxus", "champ": "Darius", "domains": ["Fury", "Order"], "set": "起源", "style": "軍團能量", "approx": 0, "text": "休眠: 【反應】, 【軍團】 — 【產生】 1能量. (Abilities that add resources can't be reacted to. Get the effect if you've played a card this turn.)", "code": "OGN-253"}, "ahri": {"id": "ahri", "zh": "阿璃・九尾妖狐", "en": "Ahri, Nine-Tailed Fox", "champ": "Ahri", "domains": ["Calm", "Mind"], "set": "起源", "style": "防守削弱", "approx": 0, "text": "When an 敵方單位 attacks a battlefield you control, give it -1 戰力 本回合, to a minimum of 1 戰力。", "code": "OGN-255"}, "lee": {"id": "lee", "zh": "李星・盲眼武僧", "en": "Lee Sin, Blind Monk", "champ": "Lee Sin", "domains": ["Calm", "Body"], "set": "起源", "style": "增益中速", "approx": 0, "text": "1能量, 休眠: 增益一名友方單位。", "code": "OGN-257"}, "yasuo": {"id": "yasuo", "zh": "犽宿・放逐浪人", "en": "Yasuo, Unforgiven", "champ": "Yasuo", "domains": ["Calm", "Chaos"], "set": "起源", "style": "移動單位", "approx": 0, "text": "2能量, 休眠: Move a friendly unit to or from your base.", "code": "OGN-259"}, "leona": {"id": "leona", "zh": "雷歐娜・黎明之光", "en": "Leona, Radiant Dawn", "champ": "Leona", "domains": ["Calm", "Order"], "set": "起源", "style": "暈眩增益", "approx": 0, "text": "When you stun one or more 敵方單位s, buff a 友方單位。", "code": "OGN-261"}, "teemo": {"id": "teemo", "zh": "提摩・迅捷斥候", "en": "Teemo, Swift Scout", "champ": "Teemo", "domains": ["Mind", "Chaos"], "set": "起源", "style": "暗藏回收", "approx": 0, "text": "You may pay 1能量 to hide a card with 【暗藏】 instead of 任意符能. 1能量, 休眠: Put a Teemo unit you own into your hand from your Champion Zone or the board.", "code": "OGN-263"}, "viktor": {"id": "viktor", "zh": "維克特・奧術使徒", "en": "Viktor, Herald of the Arcane", "champ": "Viktor", "domains": ["Mind", "Order"], "set": "起源", "style": "控制／衍生物", "approx": 0, "text": "1能量, 休眠: 打出1戰力Recruit衍生物。", "code": "OGN-265"}, "missfortune": {"id": "missfortune", "zh": "好運姐・賞金獵人", "en": "Miss Fortune, Bounty Hunter", "champ": "Miss Fortune", "domains": ["Body", "Chaos"], "set": "起源", "style": "遊走", "approx": 0, "text": "休眠: Give a unit 遊走。 本回合。", "code": "OGN-267"}, "sett": {"id": "sett", "zh": "賽特・獸血拳皇", "en": "Sett, The Boss", "champ": "Sett", "domains": ["Body", "Order"], "set": "起源", "style": "增益保命", "approx": 0, "text": "When a buffed unit you control would die, you may pay 任意符能 and exhaust me to spend its buff and recall it exhausted instead. (Send it to base. This isn't a move.) When you conquer, ready me.", "code": "OGN-269"}, "rumble": {"id": "rumble", "zh": "藍寶・武裝機兵", "en": "Rumble, Mechanized Menace", "champ": "Rumble", "domains": ["Fury", "Mind"], "set": "鑄魂淬鍊", "style": "機甲", "approx": 0, "text": "Your Mechs have 堅守。", "code": "SFD-181"}, "lucian": {"id": "lucian", "zh": "路西恩・驅魔聖槍", "en": "Lucian, Purifier", "champ": "Lucian", "domains": ["Fury", "Body"], "set": "鑄魂淬鍊", "style": "裝備強攻", "approx": 0, "text": "Your Equipment each give 強攻。", "code": "SFD-183"}, "draven": {"id": "draven", "zh": "達瑞文・處刑娛樂大師", "en": "Draven, Glorious Executioner", "champ": "Draven", "domains": ["Fury", "Chaos"], "set": "鑄魂淬鍊", "style": "戰鬥抽牌", "approx": 0, "text": "When you win a combat, draw 1。", "code": "SFD-185"}, "reksai": {"id": "reksai", "zh": "雷珂煞・虛空穿梭者", "en": "Rek'sai, Void Burrower", "champ": "Rek'Sai", "domains": ["Fury", "Order"], "set": "鑄魂淬鍊", "style": "征服翻牌", "approx": 0, "text": "When you conquer, you may exhaust me to reveal the top 2 cards of your Main Deck. You may play one. Then recycle the rest.", "code": "SFD-187"}, "ornn": {"id": "ornn", "zh": "鄂爾・爐心山神", "en": "Ornn, Fire Below the Mountain", "champ": "Ornn", "domains": ["Calm", "Mind"], "set": "鑄魂淬鍊", "style": "裝備符能", "approx": 0, "text": "休眠: 【反應】 — 【產生】 任意符能. Use only to play gear or use gear abilities. (Abilities that add resources can't be reacted to.)", "code": "SFD-189"}, "jax": {"id": "jax", "zh": "賈克斯・武器達人", "en": "Jax, Grandmaster At Arms", "champ": "Jax", "domains": ["Calm", "Body"], "set": "鑄魂淬鍊", "style": "裝備調度", "approx": 0, "text": "1能量, 休眠: Attach a detached Equipment you control to a unit you control。 休眠: Attach an attached Equipment you control to a unit you control。", "code": "SFD-193"}, "irelia": {"id": "irelia", "zh": "伊瑞莉雅・舞劍靈使", "en": "Irelia, Blade Dancer", "champ": "Irelia", "domains": ["Calm", "Chaos"], "set": "鑄魂淬鍊", "style": "活躍連擊", "approx": 0, "text": "When you choose a friendly unit, you may exhaust me and pay 任意符能 to ready it. When you conquer, you may pay 1能量 to ready me.", "code": "SFD-195"}, "azir": {"id": "azir", "zh": "阿祈爾・蘇瑞瑪砂皇", "en": "Azir, Emperor of the Sands", "champ": "Azir", "domains": ["Calm", "Order"], "set": "鑄魂淬鍊", "style": "沙兵衍生物", "approx": 0, "text": "Your Sand Soldiers have 【武器大師】. 1能量, 休眠: Play a 2 戰力 Sand Soldier unit token to your base. Use only if you've played an Equipment this turn.", "code": "SFD-197"}, "ezreal": {"id": "ezreal", "zh": "伊澤瑞爾・探險家", "en": "Ezreal, Prodigal Explorer", "champ": "Ezreal", "domains": ["Mind", "Chaos"], "set": "鑄魂淬鍊", "style": "指定抽牌", "approx": 0, "text": "休眠: 【反應】 — Draw 1. Use only if you've chosen enemy units and/or gear twice this turn with spells or unit abilities.", "code": "SFD-199"}, "renataglasc": {"id": "renataglasc", "zh": "睿娜妲．格萊斯克・化學女爵", "en": "Renata Glasc, Chem-Baroness", "champ": "Renata Glasc", "domains": ["Mind", "Order"], "set": "鑄魂淬鍊", "style": "據守金幣", "approx": 0, "text": "When you or an ally hold, you may exhaust me to play a Gold gear token exhausted. While your score is within 3 points of the Victory Score, your Gold 【產生】 an additional 1能量.", "code": "SFD-201"}, "sivir": {"id": "sivir", "zh": "希維爾・戰爭女神", "en": "Sivir, Battle Mistress", "champ": "Sivir", "domains": ["Body", "Chaos"], "set": "鑄魂淬鍊", "style": "回收金幣", "approx": 0, "text": "When you recycle a rune, you may exhaust me to play a Gold gear token exhausted. When one or more enemy units die, ready me.", "code": "SFD-203"}, "fiora": {"id": "fiora", "zh": "菲歐拉・孤高劍客", "en": "Fiora, Grand Duelist", "champ": "Fiora", "domains": ["Body", "Order"], "set": "鑄魂淬鍊", "style": "威猛／裝備", "approx": 0, "text": "When one of your units becomes 威猛, you may exhaust me to channel 1 rune exhausted。", "code": "SFD-205"},"annie": {"id": "annie", "zh": "安妮・黑暗之女", "en": "Annie, Dark Child", "champ": "Annie", "domains": ["Fury", "Chaos"], "set": "試煉之地", "style": "法術傷害／回合尾活躍符文", "approx": 0, "text": "在你的回合結束時，讓最多兩枚符文變為活躍狀態。", "code": "OGS-017"}, "masteryi": {"id": "masteryi", "zh": "易大師・無極劍聖", "en": "Master Yi, Wuju Bladesman", "champ": "Master Yi", "domains": ["Calm", "Body"], "set": "試煉之地", "style": "單人防守", "approx": 0, "text": "友方單位獨自防守時，該單位戰力+2。", "code": "OGS-019"}, "lux": {"id": "lux", "zh": "拉克絲・光之少女", "en": "Lux, Lady of Luminosity", "champ": "Lux", "domains": ["Mind", "Order"], "set": "試煉之地", "style": "大費法術抽牌", "approx": 0, "text": "每當你打出費用不少於5能量的法術時，抽一張牌。", "code": "OGS-021"}, "garen": {"id": "garen", "zh": "蓋倫・蒂瑪西亞之力", "en": "Garen, Might of Demacia", "champ": "Garen", "domains": ["Body", "Order"], "set": "試煉之地", "style": "人多征服抽牌", "approx": 0, "text": "當你征服一處戰場時，如果你在該戰場擁有不少於四名單位，則抽兩張牌。", "code": "OGS-023"}};
Object.assign(LEGENDS,{"jhin": {"id": "jhin", "zh": "燼・炫技大師", "en": "Jhin, Virtuoso", "champ": "Jhin", "domains": ["Fury", "Mind"], "set": "潛能怒放", "style": "法術放逐集齊", "approx": 0, "text": "當你打出一個法術時，如果消耗了不低於4能量，則你可以選擇將該法術放逐。如果以此方法放逐了四張法術牌，則將這些法術牌放入各自的棄牌區，導引四枚符文，並抽一張牌。", "code": "UNL-181"}, "rengar": {"id": "rengar", "zh": "雷葛爾・傲慢伏擊者", "en": "Rengar, Pridestalker", "champ": "Rengar", "domains": ["Fury", "Body"], "set": "潛能怒放", "style": "打出單位增戰力", "approx": 0, "text": "當你打出一名單位時，讓一名單位本回合內戰力+1。", "code": "UNL-183"}, "pyke": {"id": "pyke", "zh": "派克・血港開膛手", "en": "Pyke, Bloodharbor Ripper", "champ": "Pyke", "domains": ["Fury", "Chaos"], "set": "潛能怒放", "style": "回手換金幣", "approx": 0, "text": "支付1能量，休眠：讓戰場上的一名友方單位返回其所屬的手牌。打出一個休眠的“金幣”裝備衍生物。（其具有“反應— 摧毀此牌，休眠：產生任意符能。”）", "code": "UNL-185"}, "vi": {"id": "vi", "zh": "菲艾・鐵腕特警", "en": "Vi, Piltover Enforcer", "champ": "Vi", "domains": ["Fury", "Order"], "set": "潛能怒放", "style": "過量征服活躍", "approx": 0, "text": "當你征服一處戰場時，如果你給敵方單位分配了不低於3點的過量傷害，則你可以選擇讓我變為休眠狀態，以此讓一名單位變為活躍狀態。", "code": "UNL-187"}, "lillia": {"id": "lillia", "zh": "莉莉亞・羞赧綻華", "en": "Lillia, Bashful Bloom", "champ": "Lillia", "domains": ["Calm", "Mind"], "set": "潛能怒放", "style": "精靈衍生物", "approx": 0, "text": "支付4能量，休眠：打出一名處於活躍狀態的3戰力“精靈”，它擁有瞬息。場上每存在一名擁有瞬息的友方單位，此技能費用減少1能量。", "code": "UNL-189"}, "masteryi3": {"id": "masteryi3", "zh": "易大師・無極宗師", "en": "Master Yi, Wuju Master", "champ": "Master Yi", "domains": ["Calm", "Body"], "set": "潛能怒放", "style": "等級全軍強化", "approx": 0, "text": "等級6— 你的單位獲得戰力+1。（如果你擁有不少於6經驗，則獲得該效果。） 等級11— 你的單位以活躍狀態進場。", "code": "UNL-191"}, "vex": {"id": "vex", "zh": "薇可絲・愁霧影巫", "en": "Vex, Gloomist", "champ": "Vex", "domains": ["Calm", "Chaos"], "set": "潛能怒放", "style": "據守抽牌", "approx": 0, "text": "當你或一名盟友據守一處戰場時，你可以選擇讓我變為休眠狀態，以此抽一張牌。", "code": "UNL-193"}, "ivern": {"id": "ivern", "zh": "埃爾文・綠林之父", "en": "Ivern, Green Father", "champ": "Ivern", "domains": ["Calm", "Order"], "set": "潛能怒放", "style": "草叢戰場", "approx": 0, "text": "當你征服或據守一處戰場時，你可以選擇讓我變為休眠狀態，以此將該戰場替換為一個“草叢”戰場衍生物。（位於草叢的“鳥類”、“貓科”、“犬形”、“魄羅”和“埃爾文”屬性單位獲得戰力+1。得分後可將其換回原戰場。）", "code": "UNL-195"}, "diana": {"id": "diana", "zh": "黛安娜・輕藐之月", "en": "Diana, Scorn of the Moon", "champ": "Diana", "domains": ["Mind", "Chaos"], "set": "潛能怒放", "style": "對決能量", "approx": 0, "text": "反應— 休眠：產生1能量。此能量僅可在法術對決期間消耗。（獲得費用資源的技能無法成為其他法術的反應目標。）", "code": "UNL-197"}, "leblanc": {"id": "leblanc", "zh": "勒布朗・詐欺師", "en": "LeBlanc, Deceiver", "champ": "LeBlanc", "domains": ["Mind", "Order"], "set": "潛能怒放", "style": "映像複製", "approx": 0, "text": "當你征服或據守一處戰場時，你可以選擇棄置一張手牌並讓我變為休眠狀態，以此在該處打出一名處於活躍狀態的“映像”。該“映像”變為該處另一名單位的複製體。讓其獲得瞬息。", "code": "UNL-199"}, "khazix": {"id": "khazix", "zh": "卡力斯・虛空掠食者", "en": "Kha'Zix, Voidreaver", "champ": "Kha'Zix", "domains": ["Body", "Chaos"], "set": "潛能怒放", "style": "經驗增益移動", "approx": 0, "text": "當你贏得一場戰鬥時，獲得1經驗。 消耗1經驗，休眠：給予一名單位增益。 消耗2經驗，休眠：將戰場上一名處於休眠狀態的友方單位移動到其基地。", "code": "UNL-201"}, "poppy": {"id": "poppy", "zh": "波比・聖鎚守護者", "en": "Poppy, Keeper of the Hammer", "champ": "Poppy", "domains": ["Body", "Order"], "set": "潛能怒放", "style": "經驗抽牌", "approx": 0, "text": "當你據守一處戰場時，獲得1經驗。 消耗3經驗，休眠：抽一張牌。", "code": "UNL-203"}});
const BFS={"ognbf275": {"zh": "團結祭壇", "en": "Altar to Unity", "text": "When you hold here, play a 1 戰力 Recruit unit token in your base.", "set": "起源", "code": "OGN-275", "conq": [], "hold": [], "approx": 0}, "ognbf276": {"zh": "登峰之路", "en": "Aspirant's Climb", "text": "Increase the points needed to win the game by 1.", "set": "起源", "code": "OGN-276", "conq": [], "hold": [], "approx": 0}, "ognbf277": {"zh": "暗巷酒館", "en": "Back-Alley Bar", "text": "When a unit moves from here, give it +1 戰力 this turn.", "set": "起源", "code": "OGN-277", "conq": [], "hold": [], "approx": 0}, "ognbf278": {"zh": "班德爾樹", "en": "Bandle Tree", "text": "You may hide an additional card here.", "set": "起源", "code": "OGN-278", "conq": [], "hold": [], "approx": 0}, "ognbf279": {"zh": "堅固陣地", "en": "Fortified Position", "text": "When you defend here, choose a unit. It gains [Shield 2] this combat. (+2 戰力 while it's a defender.)", "set": "起源", "code": "OGN-279", "conq": [], "hold": [], "approx": 0}, "grove": {"zh": "神聖柳林", "en": "Grove of the God-Willow", "text": "When you hold 此處, draw 1。", "set": "起源", "code": "OGN-280", "conq": [], "hold": [], "approx": 0}, "ognbf281": {"zh": "聖塚", "en": "Hallowed Tomb", "text": "When you hold here, you may return your Chosen Champion from your trash to your Champion Zone if it is empty.", "set": "起源", "code": "OGN-281", "conq": [], "hold": [], "approx": 0}, "monastery": {"zh": "希安那修道院", "en": "Monastery of Hirana", "text": "When you conquer 此處, you may spend a buff to draw 1。", "set": "起源", "code": "OGN-282", "conq": [], "hold": [], "approx": 0}, "ognbf283": {"zh": "那歐格鬥場", "en": "Navori Fighting Pit", "text": "When you hold here, buff a unit here. (If it doesn't have a buff, it gets a +1 戰力 buff.)", "set": "起源", "code": "OGN-283", "conq": [], "hold": [], "approx": 0}, "ognbf284": {"zh": "力量方尖碑", "en": "Obelisk of Power", "text": "At the start of each player's first Beginning Phase, that player channels 1 rune.", "set": "起源", "code": "OGN-284", "conq": [], "hold": [], "approx": 0}, "ognbf285": {"zh": "掠奪者船頭", "en": "Reaver's Row", "text": "When you defend here, you may move a friendly unit here to base.", "set": "起源", "code": "OGN-285", "conq": [], "hold": [], "approx": 0}, "reckoner": {"zh": "角鬥士競技場", "en": "Reckoner's Arena", "text": "When you hold 此處, activate the conquer effects of units 此處。", "set": "起源", "code": "OGN-286", "conq": [], "hold": [], "approx": 0}, "ognbf287": {"zh": "風暴符印", "en": "Sigil of the Storm", "text": "When you conquer here, recycle one of your runes.", "set": "起源", "code": "OGN-287", "conq": [], "hold": [], "approx": 0}, "startipped": {"zh": "星芒峰", "en": "Startipped Peak", "text": "When you hold 此處, you may channel 1 rune exhausted。", "set": "起源", "code": "OGN-288", "conq": [], "hold": [], "approx": 0}, "targon": {"zh": "巨石峰", "en": "Targon's Peak", "text": "When you conquer 此處, ready 2 runes at the end of 本回合。", "set": "起源", "code": "OGN-289", "conq": [], "hold": [], "approx": 0}, "ognbf290": {"zh": "競技場之巔", "en": "The Arena's Greatest", "text": "At the start of each player's first Beginning Phase, that player gains 1 point.", "set": "起源", "code": "OGN-290", "conq": [], "hold": [], "approx": 0}, "ognbf291": {"zh": "燭光聖所", "en": "The Candlelit Sanctum", "text": "When you conquer here, look at the top two cards of your Main Deck. You may recycle one or both of them. Put those you don't back in any order.", "set": "起源", "code": "OGN-291", "conq": [], "hold": [], "approx": 0}, "ognbf292": {"zh": "夢境之樹", "en": "The Dreaming Tree", "text": "When a player chooses a friendly unit here with a spell for the first time each turn, they draw 1.", "set": "起源", "code": "OGN-292", "conq": [], "hold": [], "approx": 0}, "plaza": {"zh": "大廣場", "en": "The Grand Plaza", "text": "When you hold 此處, if you have 7+ units 此處, you win the game。", "set": "起源", "code": "OGN-293", "conq": [], "hold": [], "approx": 0}, "warcamp": {"zh": "特菲利安軍營", "en": "Trifarian War Camp", "text": "Units 此處 have +1 戰力。", "set": "起源", "code": "OGN-294", "conq": [], "hold": [], "approx": 0}, "ognbf295": {"zh": "威洛魔巢穴", "en": "Vilemaw's Lair", "text": "Units can't move from here to base.", "set": "起源", "code": "OGN-295", "conq": [], "hold": [], "approx": 0}, "void": {"zh": "虛空之門", "en": "Void Gate", "text": "Spells and abilities affecting units 此處 each deal 1 Bonus Damage。", "set": "起源", "code": "OGN-296", "conq": [], "hold": [], "approx": 0}, "ognbf297": {"zh": "風蝕土丘", "en": "Windswept Hillock", "text": "Units here have 【遊走】. (They can move from battlefield to battlefield.)", "set": "起源", "code": "OGN-297", "conq": [], "hold": [], "approx": 0}, "zaun": {"zh": "佐恩地道", "en": "Zaun Warrens", "text": "When you conquer 此處, discard 1, then draw 1。", "set": "起源", "code": "OGN-298", "conq": [], "hold": [], "approx": 0}, "sfdbf207": {"zh": "神皇座台", "en": "Emperor's Dais", "text": "When you conquer here, you may pay 1能量 and return a unit you control here to its owner's hand. If you do, play a 2 戰力 Sand Soldier unit token here.", "set": "鑄魂淬鍊", "code": "SFD-207", "conq": [], "hold": [], "approx": 0}, "sfdbf208": {"zh": "毛絨熔爐", "en": "Forge of the Fluft", "text": "While you control this battlefield, friendly legends have \"休眠: Attach an Equipment you control to a unit you control.\"", "set": "鑄魂淬鍊", "code": "SFD-208", "conq": [], "hold": [], "approx": 0}, "sfdbf209": {"zh": "失落紀念碑", "en": "Forgotten Monument", "text": "Players can't score here until their third turn.", "set": "鑄魂淬鍊", "code": "SFD-209", "conq": [], "hold": [], "approx": 0}, "sfdbf210": {"zh": "傳奇殿堂", "en": "Hall of Legends", "text": "When you conquer here, you may pay 1能量 to ready your legend.", "set": "鑄魂淬鍊", "code": "SFD-210", "conq": [], "hold": [], "approx": 0}, "sfdbf211": {"zh": "瑪拉族尖塔", "en": "Marai Spire", "text": "While you control this battlefield, friendly [Repeat] costs cost 1能量 less.", "set": "鑄魂淬鍊", "code": "SFD-211", "conq": [], "hold": [], "approx": 0}, "minefield": {"zh": "雷區", "en": "Minefield", "text": "當你征服此處時，將主牌堆頂的兩張牌放入棄牌區。", "set": "鑄魂淬鍊", "code": "SFD-212", "conq": [], "hold": [], "approx": 0}, "sfdbf213": {"zh": "鄂爾的鍛造場", "en": "Ornn's Forge", "text": "While you control this battlefield, the first friendly non-token gear played each turn costs 1能量 less.", "set": "鑄魂淬鍊", "code": "SFD-213", "conq": [], "hold": [], "approx": 0}, "sfdbf214": {"zh": "能量核心", "en": "Power Nexus", "text": "When you hold here, you may pay 任意符能任意符能任意符能任意符能 to score 1 point.", "set": "鑄魂淬鍊", "code": "SFD-214", "conq": [], "hold": [], "approx": 0}, "ravenbloom": {"zh": "雷文布魯學院", "en": "Ravenbloom Conservatory", "text": "當你在此處防守時，展示主牌堆頂的一張牌。若為法術牌，則加入手牌，否則將其回收。", "set": "鑄魂淬鍊", "code": "SFD-215", "conq": [], "hold": [], "approx": 0}, "sfdbf216": {"zh": "落石小徑", "en": "Rockfall Path", "text": "Units can't be played here.", "set": "鑄魂淬鍊", "code": "SFD-216", "conq": [], "hold": [], "approx": 0}, "sfdbf217": {"zh": "力量寶座", "en": "Seat of Power", "text": "When you conquer here, draw 1 for each other battlefield you or allies control.", "set": "鑄魂淬鍊", "code": "SFD-217", "conq": [], "hold": [], "approx": 0}, "sfdbf218": {"zh": "沉沒神殿", "en": "Sunken Temple", "text": "When you conquer here with one or more 【威猛】 units, you may pay 1能量 to draw 1. (A unit is Mighty while it has 5+ 戰力.)", "set": "鑄魂淬鍊", "code": "SFD-218", "conq": [], "hold": [], "approx": 0}, "sfdbf219": {"zh": "摺紙魔樹", "en": "The Papertree", "text": "When you hold here, each player channels 1 rune exhausted.", "set": "鑄魂淬鍊", "code": "SFD-219", "conq": [], "hold": [], "approx": 0}, "treasure": {"zh": "寶藏庫", "en": "Treasure Hoard", "text": "When you conquer 此處, you may pay 1能量 to play a Gold gear token exhausted。", "set": "鑄魂淬鍊", "code": "SFD-220", "conq": [], "hold": [], "approx": 0}, "sfdbf221": {"zh": "月蔽神殿", "en": "Veiled Temple", "text": "When you conquer here, you may ready a friendly gear. If it's an Equipment, you may detach it.", "set": "鑄魂淬鍊", "code": "SFD-221", "conq": [], "hold": [], "approx": 0}};
Object.assign(BFS,{"unlbf205": {"zh": "廢棄大廳", "en": "Abandoned Hall", "text": "當一名玩家打出法術時，該玩家可以選擇讓自己在此處控制的一名單位在本回合內戰力+1。", "set": "潛能怒放", "code": "UNL-205", "conq": [], "hold": [], "approx": 0}, "unlbf206": {"zh": "鮮血祭壇", "en": "Altar of Blood", "text": "如果此處的一名單位在戰鬥中被摧毀，其控制者可以選擇支付任意符能任意符能任意符能，以此改為移除其所受傷害、將其變為休眠狀態、並將其召回。", "set": "潛能怒放", "code": "UNL-206", "conq": [], "hold": [], "approx": 0}, "unlbf207": {"zh": "業餘排練廳", "en": "Amateur Recital", "text": "當你據守此處時，你可以選擇將戰場上的一名單位移動到其基地。", "set": "潛能怒放", "code": "UNL-207", "conq": [], "hold": [], "approx": 0}, "unlbf208": {"zh": "黑焰祭壇", "en": "Black Flame Altar", "text": "此處擁有瞬息的單位獲得堅守。（如果它們是防守方，則戰力+1。）", "set": "潛能怒放", "code": "UNL-208", "conq": [], "hold": [], "approx": 0}, "unlbf209": {"zh": "暮色玫瑰實驗室", "en": "Dusk Rose Lab", "text": "在你的開始階段開始時，你可以選擇摧毀一名此處由你控制的單位，以此抽一張牌。（此行動在得分前進行。）", "set": "潛能怒放", "code": "UNL-209", "conq": [], "hold": [], "approx": 0}, "unlbf210": {"zh": "禁忌荒原", "en": "Forbidding Waste", "text": "如果防守此處的單位落單，則該單位戰力-2。（所在位置沒有其他友方單位時，即視為“落單”。）", "set": "潛能怒放", "code": "UNL-210", "conq": [], "hold": [], "approx": 0}, "unlbf211": {"zh": "失落書庫", "en": "Forgotten Library", "text": "若此戰場受你控制，當你打出一張法術牌時，如果消耗了不低於4能量，則進行預見。（查看你主牌堆頂部的一張牌。你可以選擇將其回收。）", "set": "潛能怒放", "code": "UNL-211", "conq": [], "hold": [], "approx": 0}, "unlbf212": {"zh": "冰霜要塞", "en": "Frozen Fortress", "text": "在每名玩家各自的開始階段開始時，對此處的所有單位造成1點傷害。（此行動在得分前進行。）", "set": "潛能怒放", "code": "UNL-212", "conq": [], "hold": [], "approx": 0}, "unlbf213": {"zh": "蛻變花園", "en": "Gardens of Becoming", "text": "此處的單位獲得“休眠：獲得1經驗。”", "set": "潛能怒放", "code": "UNL-213", "conq": [], "hold": [], "approx": 0}, "unlbf214": {"zh": "鬼影灣", "en": "Ripper's Bay", "text": "當此處的一名單位返回到一名玩家的手牌時，該玩家可以選擇支付1能量，以此導引一枚休眠的符文。", "set": "潛能怒放", "code": "UNL-214", "conq": [], "hold": [], "approx": 0}, "unlbf215": {"zh": "燦星之泉", "en": "Star Spring", "text": "每回合首次，當玩家在此處打出一名非衍生物單位時，該玩家可以選擇將自己在此處控制的另一名單位移動到其基地。", "set": "潛能怒放", "code": "UNL-215", "conq": [], "hold": [], "approx": 0}, "unlbf216": {"zh": "皮城學院", "en": "The Academy", "text": "當你據守此處時，在本回合內，你的下一個法術獲得等同於其基礎費用的重複。（你可以選擇支付此額外費用，以重複此法術效果。）", "set": "潛能怒放", "code": "UNL-216", "conq": [], "hold": [], "approx": 0}, "unlbf217": {"zh": "捕獵場", "en": "Trapping Grounds", "text": "當你征服此處時，如果你給敵方單位分配了不低於3點的過量傷害，則打出一名1戰力“戰鷹”，它擁有偏折。", "set": "潛能怒放", "code": "UNL-217", "conq": [], "hold": [], "approx": 0}, "unlbf218": {"zh": "偶像谷", "en": "Valley of Idols", "text": "當一名玩家在此處打出一名單位時，該玩家可以選擇支付1能量，以此給予該單位增益。（未擁有增益的單位獲得一個戰力+1增益。）", "set": "潛能怒放", "code": "UNL-218", "conq": [], "hold": [], "approx": 0}, "unlbf219": {"zh": "海力亞秘庫", "en": "Vaults of Helia", "text": "當你據守此處時，你的非衍生物單位在本回合內的打出費用增加1能量。", "set": "潛能怒放", "code": "UNL-219", "conq": [], "hold": [], "approx": 0}, "baronpit": {"zh": "巴龍巢穴", "en": "Baron Pit", "text": "單位可從任意位置移動到此處。（巴龍戰場指示物）", "set": "潛能怒放", "code": "UNL-T01", "conq": [], "hold": [], "approx": 0}, "brushbf": {"zh": "草叢", "en": "Brush", "text": "戰鷹、貓科、犬形、普羅與埃爾文單位在草叢的戰力+1。得分時可換回原戰場。", "set": "潛能怒放", "code": "UNL-T03", "conq": [], "hold": [], "approx": 0}});
/* ===== 官方禁卡表：繁體中文賽區第二賽季（鑄魂淬鍊時期），2026-11-23 生效 =====
   來源：官方粉專公告（2026-11-14）《符文戰場》繁體中文賽區禁卡表調整；
   整理頁：https://riftbound.chroniclecore.com/rules/banned-list
   現行禁用 4 張卡 + 3 個戰場。國際賽區其後新增嘅禁卡，繁中賽區要等
   第四／五彈喺繁中發售後先分批加入，現階段唔當禁卡（見禁卡表彈窗）。 */
let formatEnv="set3";
const BANNED_CODES=new Set(["SFD-122","SFD-020","OGN-168","OGN-182"]);
const BANNED_BF_CODES=new Set(["OGN-292","OGN-284","OGN-285"]);
function isBannedCard(c){return !!c&&formatEnv!=="set1"&&BANNED_CODES.has(c.code)}
function isBannedBF(b){return !!b&&formatEnv!=="set1"&&BANNED_BF_CODES.has(b.code)}
function isBannedCardAnyEnv(c){return !!c&&BANNED_CODES.has(c.code)}
function isBannedBFAnyEnv(b){return !!b&&BANNED_BF_CODES.has(b.code)}
/* ===== 環境（格式）：
   第一彈環境＝起源 OGN＋試煉之地 OGS（272主牌／16傳奇／24戰場），重玩第一彈時期，
     繁中第二賽季禁卡表（2026-11-23 生效）嗰陣未生效，所以第一彈環境唔跟禁卡表；
   第二彈環境＝再加鑄魂淬鍊 SFD（466／28／39）；
   第三彈環境＝再加潛能怒放 UNL（658／40／54）。
   第二、三彈環境都跟繁中第二賽季禁卡表；第三彈（2026-12-25 發售）冇新禁卡表，
   燦星之泉（UNL-215）國際賽區已禁、繁中要等第五彈先加入，第三彈環境可用。
   卡池、牌組庫、組牌器、預組、AI 牌組、連線環境同禁卡適用範圍全部跟 formatEnv。 */
const ENV_DEFS={
 set1:{short:"第一彈",name:"第一彈環境（起源＋試煉之地）",sets:["OGN","OGS"],legendSets:["起源","試煉之地"],desc:"起源＋試煉"},
 set2:{short:"第二彈",name:"第二彈環境（鑄魂淬鍊）",sets:["OGN","OGS","SFD"],legendSets:["起源","試煉之地","鑄魂淬鍊"],desc:"＋鑄魂淬鍊"},
 set3:{short:"第三彈",name:"第三彈環境（潛能怒放）",sets:["OGN","OGS","SFD","UNL"],legendSets:["起源","試煉之地","鑄魂淬鍊","潛能怒放"],desc:"＋潛能怒放"}};
const ENV_ORDER=["set1","set2","set3"];
function envDef(env){return (typeof env==="string"&&ENV_DEFS[env])?ENV_DEFS[env]:ENV_DEFS[formatEnv]}
function envName(env){return envDef(env).name}
function envShort(env){return envDef(env).short}
function envStats(env){env=env||formatEnv;const d=envDef(env);
 return{cards:Object.values(CARDS).filter(c=>d.sets.includes(c.set)).length,
  legends:Object.values(LEGENDS).filter(l=>d.legendSets.includes(l.set)).length,
  bfs:Object.entries(BFS).filter(([id,b])=>d.legendSets.includes(b.set)&&id!=="baronpit"&&id!=="brushbf").length}}
function inEnvCard(c,env){return !!c&&envDef(env).sets.includes(c.set)}
function inEnvLegend(l,env){return !!l&&envDef(env).legendSets.includes(l.set)}
function inEnvBF(b,env){return !!b&&envDef(env).legendSets.includes(b.set)}
function deckInEnv(d,env){const l=LEGENDS[d.legend];if(!inEnvLegend(l,env))return false;
 return Object.keys(d.cards).every(id=>inEnvCard(CARDS[id],env))&&
  Object.keys(d.side||{}).every(id=>inEnvCard(CARDS[id],env))&&
  d.bfs.every(id=>inEnvBF(BFS[id],env))}
/* 一副牌組最低要邊個環境先用得（俾牌組標籤／隱藏提示用） */
function deckMinEnv(d){for(const e of ENV_ORDER)if(deckInEnv(d,e))return e;return "set3"}
function deckEnvTag(d){return envShort(deckMinEnv(d))+"起可用"}
function setWave(set){return set==="UNL"?"第三彈":set==="SFD"?"第二彈":"第一彈"}
function cardEnvHint(c){return "「"+c.zh+"」是"+setName(c.set)+"（"+setWave(c.set)+"）卡，"+envName()+"不可用"}
function envSegHtml(fn,withDesc){return `<div class="seg envseg">${ENV_ORDER.map(e=>
 `<button class="${formatEnv===e?"on":""}" onclick="${fn}('${e}')"><b>${envShort(e)}環境</b>${withDesc?`<span class="small">${envDef(e).desc}</span>`:""}</button>`).join("")}</div>`}
function deck(name,legend,champion,cards,bfs,runes,note,src,side){return{name,legend,champion,cards,bfs,runes,note:note||"",src:src||null,side:side||{}}}
const PRESETS=[
deck("吉茵珂絲英雄套牌（練習版）","jinx","jinxDemo",{jinxDemo:1,jinxRebel:1,chemtech:3,flame:3,legionRear:2,pouty:2,mysticPoro:2,merchant:3,vi:2,dangerous:2,noxusHope:2,cemetery:2,undercover:1,farron:1,blazing:1,cleave:2,hextech:2,getExcited:2,gust:1,rebuke:1,stacked:2,bloodRush:1,superMega:1},["zaun","targon","void"],{Fury:6,Chaos:6},"棄牌換節奏，傳奇補牌。"),
deck("維克特英雄套牌（練習版）","viktor","viktorLeader",{watchful:3,ravenStudent:2,lecturing:2,pitCrew:2,daringPoro:3,faithful:3,honest:2,vangCap:2,vangSgt:2,xin:2,jeweled:1,viktorInnov:1,spriteMother:1,viktorLeader:1,stupefy:3,smoke:1,spriteCall:1,cull:2,hiddenBlade:2,imperial:1,siphon:1,bellows:1,wages:1},["warcamp","plaza","startipped"],{Mind:6,Order:6},"侍從鋪場，剷除弱者／袖劍解場。"),
deck("李星英雄套牌（練習版）","lee","leeCentered",{stalwart:3,clockwork:2,sunlit:2,wielder:2,shieldbearer:2,wizened:2,pitRookie:3,firstMate:3,pakaa:2,crackshot:2,bilgeBully:1,leeAscetic:1,leeCentered:1,discipline:3,enGarde:2,challenge:2,confront:2,flurry:1,mobilize:2,punchFirst:1,dragonRage:1},["grove","monastery","startipped"],{Calm:6,Body:6},"增益養大單位，據守得分。"),
deck("菲歐拉英雄套牌（鑄魂淬鍊）","fiora","fioraPeerless",{pitRookie:3,firstMate:2,pakaa:2,crackshot:2,daringPoro:3,faithful:2,honest:2,vangCap:2,vangSgt:2,xin:2,fioraVict:2,fioraWorthy:1,unsung:2,bilgeBully:1,fioraPeerless:1,punchFirst:2,challenge:2,confront:1,flurry:1,cull:1,hiddenBlade:1,riposte:1,bfSword:1,mobilize:1},["warcamp","plaza","reckoner"],{Body:6,Order:6},"威猛觸發導引符文，裝備與先發制人。"),
deck("藍寶英雄套牌（鑄魂淬鍊）","rumble","rumbleScrap",{gemJammer:3,forecaster:3,bubbleBot:3,plundering:2,dangerous:2,chemtech:2,legionRear:2,ravenStudent:2,pitCrew:2,rumbleHot:2,ferrous:2,megaMech:1,breakneck:1,spriteMother:1,dangerZone:1,rumbleScrap:1,stupefy:2,frigid:2,voidSeeker:2,production:2,singularity:1,longSword:1},["minefield","ravenbloom","treasure"],{Fury:6,Mind:6},"機甲互相強化，堅守守場。"),
deck("安妮試煉之地預組","annie","ogs010",{gust:3,ogs011:2,ogs003:3,ogn170:3,mysticPoro:3,pouty:2,merchant:3,sneaky:3,ogs010:2,disintegrate:3,ogs001:2,ogn191:3,ogs002:3,ogn174:3,ogs018:2},["void","zaun","targon"],{Fury:6,Chaos:6},"試煉之地原盒牌表（戰場原配虛空之門，另補2張至標準3張）。法術增傷＋泰貝爾清場，回合尾活躍符文留反應。",{label:"RiftMana 試煉之地牌表",url:"https://riftmana.com/riftbound-proving-grounds-decklists/"}),
deck("易大師試煉之地預組","masteryi","ogs004",{enGarde:3,ogn127:3,confront:2,meditation:3,mobilize:3,stalwart:3,wielder:3,ogs020:2,ogs004:2,playful:3,ogs008:3,ogs005:3,ogs009:2,stormclaw:3,mountainDrake:2},["ognbf279","monastery","grove"],{Calm:6,Body:6},"試煉之地原盒牌表（戰場原配堅固陣地，另補2張至標準3張）。單人防守戰力+2，高原血統保命召回。",{label:"RiftMana 試煉之地牌表",url:"https://riftmana.com/riftbound-proving-grounds-decklists/"}),
deck("拉克絲試煉之地預組","lux","ogs014",{stupefy:3,daringPoro:3,ravenStudent:3,ogn206:3,eager:2,lecturing:3,ogs014:2,vangSgt:3,ogn085:3,ogs012:3,ogs006:2,singularity:3,ogs016:3,megaMech:2,ogs022:2},["startipped","plaza","ognbf283"],{Mind:6,Order:6},"試煉之地原盒牌表（戰場原配星芒峰，另補2張至標準3張）。大費法術抽牌，終極閃光8傷。",{label:"RiftMana 試煉之地牌表",url:"https://riftmana.com/riftbound-proving-grounds-decklists/"}),
deck("蓋倫試煉之地預組","garen","ogs013",{confront:3,daringPoro:3,ogn206:3,crackshot:3,faithful:3,firstMate:3,ogn222:3,vangSgt:3,ogs024:2,duneDrake:2,petty:2,ogs013:2,ogs007:2,ogs015:3,ogs016:3},["warcamp","reckoner","plaza"],{Body:6,Order:6},"試煉之地原盒牌表（戰場原配特菲利安軍營，另補2張至標準3張）。鋪場征服抽牌，致命打擊全軍+2。",{label:"RiftMana 試煉之地牌表",url:"https://riftmana.com/riftbound-proving-grounds-decklists/"}),
];
const META=[
deck("吉茵珂絲棄牌快攻","jinx","jinxDemo",{jinxDemo:2,jinxRebel:2,chemtech:3,flame:3,merchant:3,vi:3,nohus:0,noxusHope:3,dangerous:2,ragingSoul:2,scrapyard:1,cleave:2,bloodRush:2,hextech:2,getExcited:2,stacked:2,gust:1,superMega:2,cemetery:2,undercover:1},["zaun","targon","void"],{Fury:7,Chaos:5},"依網上吉茵珂絲指南核心（低費、棄牌、火箭）調整至繁中二彈卡池。",{label:"Rift Combos 吉茵珂絲指南",url:"https://riftcombos.com/guide/jinx-deck-guide/"}),
deck("維克特控制衍生物","viktor","viktorLeader",{viktorLeader:1,watchful:3,honest:3,faithful:3,vangCap:2,xin:2,lecturing:2,ravenStudent:2,stupefy:3,bellows:2,cull:3,hiddenBlade:3,wages:2,imperial:2,siphon:1,consult:2,singularity:1,jeweled:1,spriteCall:2},["warcamp","plaza","startipped"],{Mind:6,Order:6},"依網上維克特指南核心（衍生物、剷除弱者、帝王聖旨）調整至繁中二彈卡池。",{label:"Rift Combos 維克特指南",url:"https://riftcombos.com/champion/viktor/"}),
deck("李星增益中速","lee","leeCentered",{leeCentered:1,leeAscetic:2,pitRookie:3,firstMate:3,stalwart:3,sunlit:2,wielder:2,wizened:2,kinkouMonk:2,settBrawler:2,discipline:3,enGarde:2,challenge:2,confront:2,mobilize:2,punchFirst:2,dragonRage:1,flurry:1,pakaa:2,crackshot:1},["grove","monastery","startipped"],{Calm:6,Body:6},"依李星英雄套牌與增益構築思路調整至繁中二彈卡池。",{label:"RiftMana 李星英雄套牌",url:"https://riftmana.com/decks/lee-sin-champion-deck-mrwqcp/"}),
deck("菲歐拉威猛裝備","fiora","fioraVict",{fioraVict:2,fioraPeerless:2,fioraWorthy:1,pitRookie:3,firstMate:3,honest:3,daringPoro:2,xin:2,settBrawler:2,unsung:2,punchFirst:3,riposte:2,bfSword:2,challenge:2,confront:2,hiddenBlade:2,cull:1,mobilize:1,pakaa:2,crackshot:1},["warcamp","plaza","reckoner"],{Body:6,Order:6},"菲歐拉以威猛單位、先發制人與裝備為核心（鑄魂淬鍊英雄套牌思路）。",null),
deck("藍寶機甲","rumble","rumbleScrap",{rumbleScrap:1,rumbleHot:2,gemJammer:3,forecaster:3,bubbleBot:3,dangerous:3,plundering:3,breakneck:2,ferrous:2,dangerZone:1,stupefy:2,frigid:2,voidSeeker:3,wages:2,production:3,consult:2,singularity:1,longSword:1,chemtech:1},["minefield","ravenbloom","treasure"],{Fury:6,Mind:6},"依藍寶英雄套牌官方牌表核心調整。",{label:"RiftMana 藍寶英雄套牌",url:"https://riftmana.com/decks/rumble-champion-deck-ccxbw2/"}),
];
META.forEach(d=>{delete d.cards.nohus});
const PRESETS3=[
deck("菲艾英雄套牌（潛能怒放）","vi","vi",{vi:1,unl030:1,unl176:2,sfd009:2,unl010:2,unl002:3,unl009:1,unl161:2,unl159:1,unl175:1,unl153:2,unl015:2,unl188:1,unl154:2,unl006:2,unl156:2,unl024:1,unl163:2,unl017:2,unl026:1,unl012:2,unl001:1,unl008:2,unl018:2},["unlbf217","unlbf215","unlbf218"],{Fury:6,Order:6},"潛能怒放官方英雄套牌原盒牌表。伏擊突襲＋過量征服活躍單位，海克斯科技護手收尾。",{label:"RiftMana 菲艾英雄套牌",url:"https://riftmana.com/decks/vi-champion-deck-ghv5wa/"}),
deck("薇可絲英雄套牌（潛能怒放）","vex","sfd146",{unl150:1,sfd146:1,unl055:2,unl134:2,unl136:1,unl039:2,unl031:2,unl036:2,unl127:2,unl038:2,unl040:3,unl141:1,unl041:2,unl042:3,unl043:1,unl048:2,unl052:1,unl194:1,unl047:2,unl133:2,unl034:2,unl035:1,unl126:1,unl050:1},["unlbf207","unlbf213","unlbf214"],{Calm:6,Chaos:6},"潛能怒放官方英雄套牌原盒牌表。暈眩控制＋狩獵經驗，等級效果逐步解鎖。",{label:"RiftMana 潛能怒放預組",url:"https://riftmana.com/preconstructed-unleashed-champion-starter-decks-riftbound-tcg/"}),
];
/* 預組／流行構築嘅副牌（Side Deck）：最多10張，主+副同名最多3張，
   專屬卡主+副合共最多3張；只用該牌組最低環境已經有嘅系列，
   所以喺任何顯示到呢副牌嘅環境都合法。內容以解場／反制／
   換指定英雄為主，對戰前揀「玩 Side Deck」先用得著。 */
const PRESET_SIDES={
 "吉茵珂絲英雄套牌（練習版）":{jinxRebel:1,disintegrate:2,voidSeeker:1,gust:1,rebuke:1,sfd005:1,ogs011:1,superMega:1,thermo:1},
 "維克特英雄套牌（練習版）":{viktorInnov:1,vengeance:2,frigid:2,smoke:1,consult:1,singularity:1,sfd164:1,production:1},
 "李星英雄套牌（練習版）":{leeAscetic:1,defy:2,windWall:1,unyielding:2,ogn050:2,meditation:1,flurry:1},
 "菲歐拉英雄套牌（鑄魂淬鍊）":{fioraWorthy:1,vengeance:2,unyielding:2,cull:1,hiddenBlade:1,imperial:1,sfd164:1,riposte:1},
 "藍寶英雄套牌（鑄魂淬鍊）":{rumbleHot:1,smoke:2,hextech:2,sfd005:1,thermo:1,consult:1,bellows:1,dangerZone:1},
 "安妮試煉之地預組":{ogs001:1,hextech:2,getExcited:2,rebuke:2,cleave:2,voidSeeker:1},
 "易大師試煉之地預組":{ogs009:1,defy:2,windWall:1,flurry:2,unyielding:2,discipline:2},
 "拉克絲試煉之地預組":{ogs006:1,hiddenBlade:2,cull:2,smoke:2,vengeance:1,consult:2},
 "蓋倫試煉之地預組":{ogs007:1,hiddenBlade:2,cull:2,flurry:2,unyielding:2,vengeance:1},
 "吉茵珂絲棄牌快攻":{disintegrate:2,voidSeeker:2,rebuke:2,gust:1,sfd005:1,ogs011:1,thermo:1},
 "維克特控制衍生物":{viktorInnov:1,vengeance:2,frigid:2,smoke:2,sfd164:1,production:1,ogn085:1},
 "李星增益中速":{leeAscetic:1,defy:2,windWall:1,unyielding:2,ogn050:2,meditation:1,flurry:1},
 "菲歐拉威猛裝備":{fioraWorthy:1,flurry:2,unyielding:2,vengeance:2,imperial:1,sfd164:1,mobilize:1},
 "藍寶機甲":{rumbleHot:1,smoke:2,hextech:2,sfd005:1,thermo:1,bellows:2,dangerZone:1},
 "菲艾英雄套牌（潛能怒放）":{unl030:1,hiddenBlade:2,cull:2,vengeance:1,sfd005:1,disintegrate:2,imperial:1},
 "薇可絲英雄套牌（潛能怒放）":{unl150:1,defy:2,gust:2,windWall:1,ogn050:2,ogs011:1,enGarde:1}};
[...PRESETS,...META,...PRESETS3].forEach(d=>{if(PRESET_SIDES[d.name])d.side=PRESET_SIDES[d.name]});
/* 全卡池自動組牌：每位傳奇都有一副合法牌組可打 */
function autoDeck(lid){const l=LEGENDS[lid];
 const pool=Object.values(CARDS).filter(c=>inEnvCard(c)&&!isBannedCard(c)&&c.domains.every(x=>l.domains.includes(x)));
 const champ=pool.filter(c=>c.type==="unit"&&c.tags.includes(l.champ)).sort((a,b)=>a.energy-b.energy)[0];
 const cards={};let total=0,sig=0;
 const add=(c,n)=>{let cap=c.fx.includes("unique1")?1:3;n=Math.min(n,cap-(cards[c.id]||0),40-total);
  if(c.fx.includes("signature"))n=Math.min(n,3-sig);
  if(n>0){cards[c.id]=(cards[c.id]||0)+n;total+=n;if(c.fx.includes("signature"))sig+=n}};
 if(champ)add(champ,1);
 pool.filter(c=>c.fx.includes("signature")&&c.tags.includes(l.champ)).forEach(c=>add(c,2));
 const score=c=>{let s=0;if(c.type==="unit")s+=3;if(c.energy>=2&&c.energy<=5)s+=3;
  if(c.type==="unit"&&c.might>=c.energy)s+=2;if(c.approx)s-=1;if(c.fx.includes("signature"))s-=5;return s};
 const sorted=pool.filter(c=>!champ||c.id!==champ.id).sort((a,b)=>score(b)-score(a)||a.energy-b.energy);
 for(const c of sorted){if(total>=40)break;add(c,c.energy<=3?3:2)}
 /* 自動副牌：另一張指定英雄＋解場／反制／彈回等針對牌，主+副同名≤3、專屬合共≤3 */
 const side={};let sideTotal=0;
 const sideAdd=(c,n)=>{if(!c||sideTotal>=10)return;
  if(c.fx.includes("signature")&&!c.tags.includes(l.champ))return;
  let cap=Math.min(c.fx.includes("unique1")?1:3,3-(cards[c.id]||0))-(side[c.id]||0);
  if(c.fx.includes("signature"))cap=Math.min(cap,3-sig);
  n=Math.min(n,cap,10-sideTotal);
  if(n>0){side[c.id]=(side[c.id]||0)+n;sideTotal+=n;if(c.fx.includes("signature"))sig+=n}};
 const altChamp=pool.filter(c=>c.type==="unit"&&c.tags.includes(l.champ)&&(!champ||c.id!==champ.id))
  .sort((a,b)=>a.energy-b.energy)[0];
 if(altChamp)sideAdd(altChamp,1);
 const answerFx=/counter|bounce|kill|dmg|stun|debuff|flurry|unyielding|flash/;
 pool.filter(c=>c.type==="spell"&&answerFx.test(c.fx.join(",")))
  .sort((a,b)=>a.energy-b.energy).forEach(c=>sideAdd(c,2));
 for(const c of sorted){if(sideTotal>=10)break;sideAdd(c,2)}
 const bfIds=Object.keys(BFS).filter(id=>inEnvBF(BFS[id])&&!isBannedBF(BFS[id])&&id!=="baronpit"&&id!=="brushbf"),start=Object.keys(LEGENDS).indexOf(lid);
 const bfs=[0,1,2].map(i=>bfIds[(start+i*13)%bfIds.length]);
 const runes={};runes[l.domains[0]]=6;runes[l.domains[1]]=6;
 const d=deck(l.zh.split("・")[0]+"自動組牌（"+envShort()+"環境）",lid,champ?champ.id:null,cards,bfs,runes,"由"+envName()+"卡池依傳奇流派自動組建，可複製到組牌器調整。",null,side);
 d.auto=true;return d}
/* ===== 狀態 ===== */
let view="home",selLegend="jinx",selAI="viktor",difficulty="normal",playerDeckIdx=0,aiDeckIdx=1,deckPool=[],userDecks=[],builderEditId=null;
/* ===== 我的牌組長存 =====
   以前自組牌組只放喺記憶體（userDecks），一關頁就冇晒。而家每次保存／編輯／刪除／匯入
   都即刻寫入本機儲存（localStorage 同步寫 + IndexedDB 鏡像備份），開頁先讀返先砌牌組池，
   所以 Muse 空間同主屏幕 app 各自嗰份都會留低。兩個地方係分開嘅儲存、唔會自動同步，
   搬牌組要用牌組庫嘅備份碼。儲存被封鎖（私隱模式／iframe 限制）就明確提示匯出備份碼，
   唔會靜靜雞唔見。揀咗嘅環境（第一彈／第二彈／第三彈）一齊記低。 */
const STORE_KEY="fu-wen-zhan-chang-lian-xi:my-decks:v1";
const STORE_LEGACY_KEYS=["riftbound-practice:user-decks","riftbound:userDecks","fu-wen-zhan-chang-lian-xi:userDecks"];
let storageState="checking"; /* ok=localStorage 得｜idb=靠 IndexedDB｜blocked=兩邊都封鎖｜checking=未確認 */
let idbReady=false,persistSeq=0,pendingLocalSave=false;
function newDeckId(){return "d"+Date.now().toString(36)+Math.random().toString(36).slice(2,9)}
function sanitizeDeck(raw){
 if(!raw||typeof raw!=="object")return null;
 const legend=LEGENDS[raw.legend];if(!legend)return null;
 const cards={};
 if(raw.cards&&typeof raw.cards==="object")Object.entries(raw.cards).forEach(([id,n])=>{
  const q=Math.floor(Number(n));if(CARDS[id]&&q>0)cards[id]=Math.min(3,q)});
 if(!Object.keys(cards).length)return null;
 let champion=raw.champion;
 if(!CARDS[champion]||!CARDS[champion].tags.includes(legend.champ)){
  champion=Object.keys(cards).find(id=>CARDS[id].tags.includes(legend.champ))||champion;
  if(!CARDS[champion])return null}
 if(!cards[champion])cards[champion]=1;
 /* 副牌（Side Deck）：只留主牌類型卡（CARDS 入面嘅單位/法術/裝備，
    符文/傳奇/戰場唔喺 CARDS 自然入唔到），主+副同名最多3張、副牌最多10張 */
 const side={};let sideTotal=0;
 if(raw.side&&typeof raw.side==="object")Object.entries(raw.side).forEach(([id,n])=>{
  const q=Math.floor(Number(n));
  if(!CARDS[id]||q<=0||sideTotal>=10)return;
  const take=Math.min(q,3-(cards[id]||0),10-sideTotal);
  if(take>0){side[id]=take;sideTotal+=take}});
 const bfs=Array.isArray(raw.bfs)?[...new Set(raw.bfs.filter(id=>BFS[id]))].slice(0,3):[];
 const runes={};
 if(raw.runes&&typeof raw.runes==="object")Object.entries(raw.runes).forEach(([k,v])=>{
  const q=Math.floor(Number(v));if(legend.domains.includes(k)&&q>0)runes[k]=q});
 if(!Object.keys(runes).length){runes[legend.domains[0]]=6;runes[legend.domains[1]]=6}
 return{id:typeof raw.id==="string"&&raw.id?raw.id:newDeckId(),custom:true,
  name:String(raw.name||"我的牌組").replace(/[<>]/g,"").slice(0,60),legend:raw.legend,champion,cards,side,bfs,runes,
  note:String(raw.note||"自組牌組").replace(/[<>]/g,"").slice(0,300),src:null,
  updatedAt:Number(raw.updatedAt)||Date.now()}}
function deckNeedsSet3(d){return deckMinEnv(d)==="set3"}
function storePayload(){return JSON.stringify({v:1,env:formatEnv,decks:userDecks,savedAt:Date.now()})}
function applyStored(raw){
 try{const data=typeof raw==="string"?JSON.parse(raw):raw;
  const list=Array.isArray(data)?data:(data&&Array.isArray(data.decks)?data.decks:null);
  if(!list)return false;
  const seen=new Set(),clean=[];
  list.forEach(r=>{const d=sanitizeDeck(r);if(d&&!seen.has(d.id)){seen.add(d.id);clean.push(d)}});
  userDecks=clean;
  if(data&&!Array.isArray(data)&&ENV_DEFS[data.env])formatEnv=data.env;
  return true}catch(e){return false}}
function lsGet(k){try{return window.localStorage?window.localStorage.getItem(k):null}catch(e){return null}}
function lsSet(k,v){try{if(!window.localStorage)return false;
 window.localStorage.setItem(k,v);return window.localStorage.getItem(k)===v}catch(e){return false}}
function idbOpen(){return new Promise((res,rej)=>{try{
 if(typeof indexedDB==="undefined"||!indexedDB)return rej(new Error("no indexedDB"));
 const req=indexedDB.open("fu-wen-zhan-chang-lian-xi",1);
 req.onupgradeneeded=()=>{try{req.result.createObjectStore("kv")}catch(e){}};
 req.onsuccess=()=>res(req.result);req.onerror=()=>rej(req.error);
 req.onblocked=()=>rej(new Error("indexedDB blocked"))}catch(e){rej(e)}})}
async function idbGet(){const db=await idbOpen();return new Promise((res,rej)=>{try{
 const rq=db.transaction("kv","readonly").objectStore("kv").get(STORE_KEY);
 rq.onsuccess=()=>res(rq.result||null);rq.onerror=()=>rej(rq.error)}catch(e){rej(e)}})}
async function idbSet(v){const db=await idbOpen();return new Promise((res,rej)=>{try{
 const tx=db.transaction("kv","readwrite");tx.objectStore("kv").put(v,STORE_KEY);
 tx.oncomplete=()=>res(true);tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error)}catch(e){rej(e)}})}
function persistState(reason){
 const payload=storePayload(),seq=++persistSeq;
 const lsOk=lsSet(STORE_KEY,payload);
 if(lsOk)storageState="ok";
 if(!idbReady){if(reason!=="init")pendingLocalSave=true;return lsOk}
 idbSet(payload).then(()=>{if(!lsOk&&storageState!=="ok"){storageState="idb";
   if(view==="home"||view==="library")render()}})
 .catch(()=>{if(!lsOk&&seq===persistSeq&&storageState!=="blocked"){storageState="blocked";
   if(view==="home"||view==="library")render()}});
 return lsOk}
function upsertUserDeck(d){
 const clean=sanitizeDeck(d);if(!clean)return null;
 clean.updatedAt=Date.now();
 const i=userDecks.findIndex(x=>x.id===clean.id);
 if(i>=0)userDecks[i]=clean;else userDecks.push(clean);
 persistState("save");return clean}
function savedToast(name){
 if(storageState==="blocked")showToast("⚠「"+name+"」儲存被封鎖，只留在本次開啟，請去牌組庫匯出備份碼");
 else showToast("✓ 已保存「"+name+"」，下次開啟遊戲時仍可使用")}
function persistBannerHtml(){
 const n=userDecks.length,hidden=userDecks.filter(d=>!deckInEnv(d)).length;
 const hiddenEnvs=[...new Set(userDecks.filter(d=>!deckInEnv(d)).map(d=>deckMinEnv(d)))];
 const hiddenNote=hidden?` 有 ${hidden} 副牌組含${envShort()}環境不允許使用的卡牌，在此環境不會顯示，不是遺失了。${hiddenEnvs.map(e=>` <button onclick="setEnv('${e}')">切換去${envShort(e)}環境查看</button>`).join("")}`:"";
 if(storageState==="blocked")return `<div class="panel" style="border-color:var(--red)"><b>⚠ 此環境不給長存牌組</b>
  <div class="small" style="margin-top:6px;line-height:1.7">瀏覽器／app 封鎖了本機儲存，你組的牌組（${n} 副）僅供本次使用，關閉後將會遺失。請透過「匯入／備份」匯出並保存備份碼，以便日後還原。${hiddenNote}</div></div>`;
 if(storageState==="checking")return `<div class="panel"><b>我的牌組：${n} 副</b>
  <div class="small mut" style="margin-top:4px">正在檢查本機儲存…${hiddenNote}</div></div>`;
 return `<div class="panel" style="padding:14px 18px"><b>✓ 我的牌組會自動保存（${n} 副）</b>${hidden?
  `<div class="small mut" style="margin-top:4px;line-height:1.7">${hiddenNote}</div>`:""}</div>`}
function persistLineHtml(){
 if(storageState==="blocked")return `<p class="small" style="color:#ff9d9a;line-height:1.7">⚠ 此環境封鎖了本機儲存，自組牌組關閉後會遺失，請去牌組庫匯出備份碼保存。</p>`;
 return `<p class="small mut">✓ 你自己組的牌組（${userDecks.length} 副）會自動保存在此裝置，下次開啟遊戲時仍可使用。</p>`}
function initPersistence(){
 /* 先同步讀 localStorage，開頁即刻有返啲牌組；讀唔到先等 IndexedDB 備份 */
 let loaded=false;const raw=lsGet(STORE_KEY);
 if(raw)loaded=applyStored(raw);
 if(!loaded)for(const k of STORE_LEGACY_KEYS){const r=lsGet(k);
  if(r&&applyStored(r)){loaded=true;break}}
 const probeOk=lsSet(STORE_KEY+".probe","1");
 if(probeOk){try{window.localStorage.removeItem(STORE_KEY+".probe")}catch(e){}storageState="ok"}
 /* 今次 session 已有／舊格式遷移返嚟嘅牌組即刻寫返新格式（IndexedDB 等讀完先鏡像，免得覆蓋備份） */
 if(loaded||userDecks.length)persistState("init");
 idbGet().then(rawIdb=>{
  const hadPending=pendingLocalSave;idbReady=true;pendingLocalSave=false;
  if(rawIdb&&!hadPending){
   let idbSaved=0,lsSaved=0;
   try{idbSaved=JSON.parse(rawIdb).savedAt||0}catch(e){}
   try{const cur=lsGet(STORE_KEY);lsSaved=cur?JSON.parse(cur).savedAt||0:0}catch(e){}
   if(!loaded||idbSaved>lsSaved){
    if(applyStored(rawIdb)){rebuildDeckPool();
     if(view==="home"||view==="library")render()}}}
  if(storageState!=="ok")storageState="idb";
  persistState("sync") /* 兩邊對齊做最新一份 */
 }).catch(()=>{idbReady=true;pendingLocalSave=false;
  if(storageState!=="ok"){storageState="blocked";
   if(view==="home"||view==="library")render()}});
 try{window.addEventListener("storage",e=>{
  if(e.key===STORE_KEY&&e.newValue&&view!=="builder"&&view!=="game"){
   if(applyStored(e.newValue)){rebuildDeckPool();render()}}})}catch(e){}}
function rebuildDeckPool(){const keepP=deckPool[playerDeckIdx],keepA=deckPool[aiDeckIdx];
 deckPool=[...PRESETS,...META,...(formatEnv==="set3"?PRESETS3:[]),...userDecks].filter(deckInEnv);
 Object.keys(LEGENDS).filter(id=>inEnvLegend(LEGENDS[id])).forEach(id=>{
  if(!deckPool.some(d=>d.legend===id))deckPool.push(autoDeck(id))});
 const findKeep=(keep,fb)=>{if(!keep)return fb;let i=deckPool.indexOf(keep);if(i>=0)return i;
  if(keep.id){i=deckPool.findIndex(d=>d.id===keep.id);if(i>=0)return i}
  i=deckPool.findIndex(d=>d.legend===keep.legend&&d.name===keep.name);if(i>=0)return i;
  i=deckPool.findIndex(d=>d.legend===keep.legend);return i>=0?i:fb};
 playerDeckIdx=findKeep(keepP,0);aiDeckIdx=findKeep(keepA,deckPool.length>1?1:0);
 if(aiDeckIdx===playerDeckIdx&&deckPool.length>1)aiDeckIdx=playerDeckIdx===0?1:0}
function setEnv(env){if(!ENV_DEFS[env]||formatEnv===env)return;formatEnv=env;persistState("env");rebuildDeckPool();
 if(typeof libFilter!=="undefined"&&libFilter.set&&!envDef().sets.includes(libFilter.set))libFilter.set="";
 if(builder&&!deckInEnv(builder)){/* 組牌器保留但驗證會標示環境不合法 */}
 render()}
window.setEnv=setEnv;
/* Preview owns persistence. */ lsGet=()=>null;lsSet=()=>false;
rebuildDeckPool();

/* ===== 線上對戰（房號 WebRTC P2P）+ 好友 + 聊天 =====
   房主權威：房主部機跑成個規則引擎，客人只收到遮蔽快照（自己手牌可見，
   對手手牌／暗藏牌／牌堆次序全部遮蔽，只知數量），客人操作以 intent 傳返
   房主驗證執行，決策彈窗逐個轉發俾啱嗰位玩家。唔使帳號：房主開房拎短房號，
   朋友入房號加入（PeerJS 公共信令 + WebRTC 直連）。好友名單同暱稱存本機；
   聊天只存今次 session。 */
const SOCIAL_KEY="fu-wen-zhan-chang-lian-xi:social:v1";
let social={nickname:"",friendCode:"",friends:[],avatarLegend:""};
/* 語言：繁中（預設）／English，存本機；英文只譯介面，卡名卡文保留卡牌語言 */
const LANG_KEY="fu-wen-zhan-chang-lian-xi:lang:v1";
let uiLang=lsGet(LANG_KEY)==="en"?"en":"zh";
let online=null,chatMsgs=[],chatOpen=false,chatUnread=0;
function genCode(n){const ch="ABCDEFGHJKMNPQRSTUVWXYZ23456789";let s="";
 for(let i=0;i<n;i++)s+=ch[Math.floor(Math.random()*ch.length)];return s}
function saveSocial(){lsSet(SOCIAL_KEY,JSON.stringify(social))}
function loadSocial(){try{const raw=lsGet(SOCIAL_KEY);
  if(raw){const d=JSON.parse(raw);
   if(d&&typeof d==="object"){social.nickname=String(d.nickname||"").slice(0,16);
    social.avatarLegend=LEGENDS[d.avatarLegend]?String(d.avatarLegend):"";
    social.friendCode=String(d.friendCode||"").toUpperCase().slice(0,12);
    social.friends=Array.isArray(d.friends)?d.friends.filter(f=>f&&f.code)
     .map(f=>({code:String(f.code).toUpperCase().slice(0,12),name:String(f.name||"").slice(0,16)})):[]}}}catch(e){}
 if(!social.friendCode){social.friendCode=genCode(8);saveSocial()}}
/* Preview owns profile. */
function defaultPlayerName(){return uiLang==="en"?"Player":"玩家"}
function myName(){return cleanName(social.nickname)||defaultPlayerName()}
function myAvatarLegend(){return LEGENDS[social.avatarLegend]||null}
function myAvatarHtml(){const l=myAvatarLegend();
 return l?`<span class="avatarwrap"><img class="avatar legendava" src="${legendImg(l)}" alt="${esc(l.zh)}"></span>`
 :`<span class="avatarwrap"><img class="avatar" src="assets/icon-192.png" alt="符文戰場紅漩渦標誌"></span>`}
window.__riftOnline=function(){return online};
function onlineGuest(){return !!(online&&online.role==="guest"&&online.inMatch)}
function roomPeerId(code){return "riftbound-hk-room-"+String(code).toLowerCase()}
async function copyText(t,msg){try{await navigator.clipboard.writeText(t);
  showToast(msg||"已複製")}catch(e){showToast(t)}}
function onlineSend(msg){if(online&&online.conn&&online.connected){
 try{online.conn.send(msg);return true}catch(e){return false}}return false}
function chatTime(ts){const d=new Date(ts||Date.now());
 return String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")}
function pushChat(m){chatMsgs.push(m);if(chatMsgs.length>200)chatMsgs.splice(0,chatMsgs.length-200);
 if(!m.me&&!m.system&&!chatOpen)chatUnread++;
 renderChat()}
function systemChat(text){pushChat({system:true,text,ts:Date.now()})}
window.sendChat=function(fromLobby){const el=document.querySelector(fromLobby?"#lobbychatinput":"#chatinput");
 const text=el?el.value.trim().slice(0,500):"";if(!text)return;
 if(el)el.value="";
 if(!online||!online.connected){showToast("尚未連線，無法傳送訊息");return}
 pushChat({name:myName(),text,ts:Date.now(),me:true});
 onlineSend({t:"chat",text,ts:Date.now()})};
window.toggleChat=function(open){chatOpen=open===undefined?!chatOpen:open;
 if(chatOpen)chatUnread=0;renderChat();
 const el=document.querySelector("#chatinput");if(chatOpen&&el)el.focus()};
function chatListHtml(){return chatMsgs.map(m=>m.system
 ?`<div class="chatmsg sys">${esc(m.text)}<span class="chattime">${chatTime(m.ts)}</span></div>`
 :`<div class="chatmsg ${m.me?"me":""}"><b>${esc(m.name||defaultPlayerName())}</b> ${esc(m.text)}<span class="chattime">${chatTime(m.ts)}</span></div>`).join("")
 ||'<div class="chatmsg sys">尚無訊息，歡迎留言</div>'}
function renderChat(){const panel=document.querySelector("#chatpanel");
 if(panel){panel.classList.toggle("open",chatOpen);
  const list=document.querySelector("#chatlist");
  if(list){list.innerHTML=chatListHtml();list.scrollTop=list.scrollHeight}}
 const lobby=document.querySelector("#lobbychatlist");
 if(lobby){lobby.innerHTML=chatListHtml();lobby.scrollTop=lobby.scrollHeight}
 if(document.querySelectorAll)document.querySelectorAll(".chatbadge").forEach(el=>{
  el.textContent=chatUnread?String(chatUnread):"";el.style.display=chatUnread?"":"none"})}
/* --- 快照（客人視角：自己係 player 0，對手隱藏資訊遮蔽） --- */
function cloneForSnap(v){return JSON.parse(JSON.stringify(v,(k,val)=>val instanceof Set?[...val]:val))}
function snapPlayer(p,self){const c=cloneForSnap(p);
 c.mainDeck=Array(p.mainDeck.length).fill(null);
 c.runeDeck=Array(p.runeDeck.length).fill(null);
 if(!self){c.hand=Array(p.hand.length).fill(null);
  c.hidden={};Object.keys(p.hidden).forEach(bf=>{
   c.hidden[bf]=Array(hiddenIds(p,bf).length).fill(null)});
  c.def={name:p.def.name,legend:p.def.legend,champion:p.def.champion,
   bfs:p.def.bfs,runes:p.def.runes,cards:{},side:{},note:"",src:null};
  delete c.asheBanished}
 c.units.forEach(u=>{u.owner=1-u.owner;
  if(u.originalOwner!==undefined)u.originalOwner=1-u.originalOwner});
 c.isAI=false;c.remote=false;return c}
function buildSnapshot(){if(!G)return null;
 const g=cloneForSnap({turnNo:G.turnNo,log:G.log,over:G.over,phase:G.phase,
  victory:G.victory,banner:G.banner||"",busy,unitDiedThisTurn:G.unitDiedThisTurn});
 g.winner=G.winner===null||G.winner===undefined?null:1-G.winner;
 g.players=[snapPlayer(G.players[1],true),snapPlayer(G.players[0],false)];
 g.turn=1-G.turn;g.first=1-G.first;
 g.bfs=G.bfs.map(b=>{const c=cloneForSnap(b);
  c.controller=b.controller===null?null:1-b.controller;return c});
 g.combat=G.combat?{bf:G.combat.bf,attacker:1-G.combat.attacker,defender:1-G.combat.defender}:null;
g.focus=G.focus?{kind:G.focus.kind,
bf:G.focus.bf===undefined?null:G.focus.bf,
holder:1-G.focus.holder,passes:G.focus.passes||0,
passedBy:G.focus.passedBy===null||G.focus.passedBy===undefined?null:1-G.focus.passedBy,
stack:G.focus.stack||null}:null;
 g.lastExcess={0:cloneForSnap(G.lastExcess[1]),1:cloneForSnap(G.lastExcess[0])};
 g.pendingConquer=(G.pendingConquer||[]).map(x=>({pi:1-x.pi,bf:x.bf}));
 return g}
function sendSnapshot(force){if(!online||online.role!=="host"||!G||online.preMatch)return;
 const snap=buildSnapshot();if(!snap)return;
 const json=JSON.stringify(snap);
 if(!force&&json===online.lastSnapJson)return;
 online.lastSnapJson=json;
 onlineSend({t:"snapshot",snap})}
function scheduleSnapshot(){if(!online||online.role!=="host"||!online.inMatch)return;
 if(online.snapTimer)return;
 online.snapTimer=setTimeout(()=>{online.snapTimer=null;sendSnapshot()},40)}
function applySnapshot(snap){if(!snap)return;
 if(!Array.isArray(snap.players)||snap.players.length!==2)return;
 /* 客人嗰邊引擎喺房主部機跑，drawCard 唔會喺呢度觸發：
    用快照前後手牌＋主牌堆張數差推返邊啲係新抽嘅牌，
    俾客人一樣睇到抽牌飛行（回手牌主牌堆唔變，唔會誤飛）。 */
 const prevG=(typeof G!=="undefined"&&G&&Array.isArray(G.players))?G:null;
 snap.log=Array.isArray(snap.log)?snap.log.slice(0,200).map(sanitizeLogEntry):[];
 snap.players.forEach(p=>{p.scoredBF=new Set(Array.isArray(p.scoredBF)?p.scoredBF:[]);
  p.conqueredThisTurn=new Set(Array.isArray(p.conqueredThisTurn)?p.conqueredThisTurn:[]);
  p.displayName=cleanName(p.displayName)||null;
  if(p.def)p.def.name=cleanText(p.def.name,60)});
 G=snap;busy=!!snap.busy;
 if(typeof handSel!=="undefined"&&handSel&&
  (!G.players[0]||G.players[0].hand[handSel.idx]!==handSel.id))clearHandSel();
 selectedUnits=new Set([...selectedUnits].filter(uid=>{
  const u=unitByUid(uid);return u&&u.owner===0&&u.ready}));
 if(online)online.inMatch=!snap.over;
 view="game";render();
 if(prevG&&snap.phase==="setup"&&prevG.phase==="setup"&&typeof fxDrawFlight==="function"){
  /* 起手換牌：手牌/牌堆張數唔變，用 id 差推返邊啲係換入嘅新牌，
     客人一樣睇到大張全彩抽牌飛行 */
  const before=prevG.players[0],after=snap.players[0];
  if(before&&after&&Array.isArray(before.hand)&&Array.isArray(after.hand)){
   const pool=[...before.hand];
   after.hand.forEach((id,idx)=>{const k=pool.indexOf(id);
    if(k>=0)pool.splice(k,1);
    else if(id&&CARDS[id])fxDrawFlight(0,id,idx)})}}
 if(prevG&&snap.phase!=="setup"&&typeof fxDrawFlight==="function"){
  [0,1].forEach(pi=>{const before=prevG.players[pi],after=snap.players[pi];
   if(!before||!after||!Array.isArray(before.hand)||!Array.isArray(after.hand))return;
   const deckDrop=(before.mainDeck?before.mainDeck.length:0)-
    (after.mainDeck?after.mainDeck.length:0);
   const added=after.hand.length-before.hand.length;
   if(added<=0||added>3||deckDrop<added)return;
   if(pi===0){const pool=[...before.hand];
    after.hand.forEach((id,idx)=>{const k=pool.indexOf(id);
     if(k>=0)pool.splice(k,1);
     else if(id&&CARDS[id])fxDrawFlight(0,id,idx)})}
   else for(let i=0;i<added;i++)fxDrawFlight(1,null,null)})}}
/* --- 遠端決策彈窗 --- */
function remoteAsk(html){return new Promise(resolve=>{
 const id=++online.promptSeq;
 online.pendingPrompts.set(id,{id,html,resolve});
 sendSnapshot(true);
 onlineSend({t:"prompt",id,html})})}
function resendPendingPrompts(){if(!online||online.role!=="host")return;
 online.pendingPrompts.forEach(pr=>onlineSend({t:"prompt",id:pr.id,html:pr.html}))}
/* --- 連線 --- */
function peerOpts(){const base={debug:0}; /* 用 PeerJS 預設 ICE（STUN+TURN），唔好覆蓋 */
 /* 測試／自架信令時可由外面注入 host/port/path，預設用 PeerJS 公共信令 */
 if(typeof window!=="undefined"&&window.__riftPeerOpts)
  Object.assign(base,window.__riftPeerOpts);
 return base}
function wireConn(conn){conn.on("data",msg=>{try{onOnlineMsg(msg,conn)}catch(e){}});
 conn.on("close",()=>onConnDrop(conn));
 conn.on("error",()=>onConnDrop(conn))}
function onConnDrop(conn){if(!online||online.conn!==conn||!online.connected)return;
 online.connected=false;
 const who=online.oppName||"對手";
 systemChat("⚠ 與"+who+"的連線已中斷"+(online.inMatch?"，對局暫停，等待對手使用相同房號重新加入":""));
 showToast("⚠ 與"+who+"的連線已中斷");
 if(view==="online"||view==="game")render()}
function cleanupOnline(sendLeave){if(!online)return;
 if(sendLeave)onlineSend({t:"leave"});
 try{if(online.conn)online.conn.close()}catch(e){}
 try{if(online.peer)online.peer.destroy()}catch(e){}
 online=null}
window.leaveOnline=function(){cleanupOnline(true);view="online";render();
 showToast("已離開房間")};
window.createRoom=function(inviteName){if(typeof Peer==="undefined"){
  showToast("無法載入連線模組，請檢查網絡後再試");return}
 cleanupOnline(true);
 const code=genCode(6);
 online={role:"host",code,peer:null,conn:null,connected:false,oppName:"",
  env:formatEnv,hostDeck:cloneDeck(deckPool[playerDeckIdx]),guestDeck:null,
  guestEnv:null,hostReady:false,guestReady:false,inMatch:false,
  pendingPrompts:new Map(),promptSeq:0,lastSnapJson:"",snapTimer:null,error:""};
 const peer=new Peer(roomPeerId(code),peerOpts());online.peer=peer;
 peer.on("open",()=>{showToast("房間開好，房號 "+code);
  if(inviteName)copyText(code,"房號 "+code+" 已複製，傳給"+inviteName+"入房");
  render()});
 peer.on("connection",conn=>{
  if(online.conn&&online.conn!==conn){try{online.conn.close()}catch(e){}}
  online.conn=conn;wireConn(conn);
  conn.on("open",()=>{online.connected=true;render()})});
 peer.on("error",err=>{if(!online||online.peer!==peer)return;
  if(err&&err.type==="unavailable-id"){cleanupOnline(false);createRoom(inviteName);return}
  online.error="開房失敗："+(err&&err.type?err.type:"網絡錯誤")+"，請再試";
  showToast(online.error);render()});
 view="online";render()};
window.joinRoom=function(codeRaw){if(typeof Peer==="undefined"){
  showToast("無法載入連線模組，請檢查網絡後再試");return}
 const code=String(codeRaw||"").trim().toUpperCase();
 if(code.length<4){showToast("請輸入房號");return}
 const keepMatch=online&&online.role==="guest"&&online.code===code&&online.inMatch;
 cleanupOnline(false);
 online={role:"guest",code,peer:null,conn:null,connected:false,oppName:"",
  env:formatEnv,hostDeckName:"",hostLegend:"",hostReady:false,myReady:false,
  inMatch:!!keepMatch,remotePromptId:null,localPrompt:false,error:""};
 const peer=new Peer(peerOpts());online.peer=peer;
 peer.on("open",()=>{const conn=peer.connect(roomPeerId(code),{reliable:true});
  online.conn=conn;wireConn(conn);
  conn.on("open",()=>{online.connected=true;sendHello();render()})});
 peer.on("error",err=>{if(!online||online.peer!==peer)return;
  online.error=err&&err.type==="peer-unavailable"
   ?"找不到此房間。請確認房號正確，且房主仍在房間內"
   :"連線失敗："+(err&&err.type?err.type:"網絡錯誤")+"，請再試";
  online.connected=false;showToast(online.error);render()});
 view="online";render()};
function sendHello(){if(!online||online.role!=="guest")return;
 onlineSend({t:"hello",name:myName(),friendCode:social.friendCode,
  env:formatEnv,deck:cloneDeck(deckPool[playerDeckIdx])})}
function lobbyStateMsg(){return{t:"lobby",hostName:myName(),env:formatEnv,
 hostDeckName:online.hostDeck.name,hostLegend:online.hostDeck.legend,
 hostSide:sideCount(online.hostDeck),
 hostChampion:online.hostDeck.champion,hostReady:online.hostReady,
 guestReady:online.guestReady,guestName:online.oppName,
 guestDeckName:online.guestDeck?online.guestDeck.name:"",
 guestLegend:online.guestDeck?online.guestDeck.legend:"",
 guestEnv:online.guestEnv,inMatch:online.inMatch}}
function broadcastLobby(){if(online&&online.role==="host"){
 onlineSend(lobbyStateMsg());if(view==="online")render()}}
window.onlineDeckChange=function(idx){playerDeckIdx=Number(idx);
 if(online&&online.role==="host"){online.hostDeck=cloneDeck(deckPool[playerDeckIdx]);
  online.hostReady=false;broadcastLobby()}
 else if(online&&online.role==="guest"&&online.connected&&!online.inMatch){
  online.myReady=false;sendHello()}
 render()};
window.onlineEnvChange=function(env){setEnv(env);
 if(online&&online.role==="host"){online.hostDeck=cloneDeck(deckPool[playerDeckIdx]);
  online.hostReady=false;online.guestReady=false;broadcastLobby()}
 else if(online&&online.role==="guest"&&online.connected&&!online.inMatch){
  online.myReady=false;sendHello()}
 render()};
window.toggleReady=function(){if(!online)return;
 if(online.role==="host"){online.hostReady=!online.hostReady;broadcastLobby()}
 else{online.myReady=!online.myReady;
  onlineSend({t:"ready",ready:online.myReady})}render()};
window.startOnlineMatch=async function(){if(!online||online.role!=="host")return;
 if(!online.connected||!online.guestDeck){showToast("請等待好友加入房間");return}
 if(online.guestEnv!==formatEnv){showToast("環境不同：你是"+envName()+"，朋友是"+
  envName(online.guestEnv)+"，請選擇相同的環境後再開始");return}
 const errs=validateDeck(online.guestDeck);
 if(errs.length){showToast("朋友牌組不合法："+errs[0]);return}
 auInit();auIntensity=0.72;
 let hostDef=online.hostDeck,guestDef=online.guestDeck,sideNote="";
 const first=Math.random()<0.5?0:1;
 const vsHost=vsSideInfo(myName(),online.hostDeck);
 const vsGuest=vsSideInfo(online.oppName||"朋友",online.guestDeck);
 onlineSend({t:"vs",first,env:formatEnv,host:vsHost,guest:vsGuest});
 await showVsScreen({me:vsHost,foe:vsGuest,firstIsMe:first===0,env:formatEnv});
 if(await askSideDeckChoice(online.hostDeck,online.guestDeck,online.oppName||"朋友")){
  online.inMatch=true;online.preMatch=true;
  const agree=await remoteAsk(`<h3>是否進行 Side Deck（副牌換牌）？</h3>
  <p class="mut" style="line-height:1.7">房主 ${esc(myName())}・${LEGENDS[online.hostDeck.legend].zh}「${esc(online.hostDeck.name)}」想玩副牌換牌。<br>
  玩的話，開局抽牌之前雙方各自將副牌與主牌堆<b>一換一</b>（主牌堆保持 ${deckCount(online.guestDeck)} 張），也可以更換指定英雄。雙方確認後即可開始，若略過此步驟則沿用原有牌組。<br>
  你副牌 ${sideCount(online.guestDeck)} 張・房主副牌 ${sideCount(online.hostDeck)} 張。</p>
  <div class="acts"><button class="primary" onclick="answer(true)">玩，換牌</button>
  <button onclick="answer(false)">不玩，直接開始</button></div>`);
  if(agree){
   systemChat("雙方同意玩 Side Deck，各自換牌中");
   const mineP=runSideboard(0,online.hostDeck,
     {who:online.oppName||"朋友",legend:online.guestDeck.legend,deckName:online.guestDeck.name})
    .then(r=>{showToast("✓ 你已確認換牌，等待對手完成");return r});
   const theirsP=runSideboard(1,online.guestDeck,
     {who:myName(),legend:online.hostDeck.legend,deckName:online.hostDeck.name})
    .then(r=>{onlineSend({t:"toast",msg:"✓ 已確認換牌，等房主完成"});return r});
   const[mine,theirs]=await Promise.all([mineP,theirsP]);
   hostDef=mine.deck;guestDef=theirs.deck;
   sideNote=`Side Deck 換牌：${esc(myName())} 更換了 ${mine.swaps} 對，${esc(online.oppName||"朋友")} 更換了 ${theirs.swaps} 對。`;
   systemChat("雙方完成 Side Deck 換牌，開始對局")}
  else{showToast((online.oppName||"朋友")+"不玩 Side Deck，照原牌組開始");
   systemChat((online.oppName||"朋友")+"不玩 Side Deck，照原牌組開始")}
  online.preMatch=false}
 online.inMatch=true;online.hostReady=false;online.guestReady=false;
 online.pendingPrompts.clear();online.lastSnapJson="";
 newGame(hostDef,guestDef,
  {online:true,first,names:[myName(),online.oppName||"朋友"]});
 view="game";render();
 if(sideNote)log(sideNote);
 onlineSend({t:"start",env:formatEnv,hostName:myName()});
 sendSnapshot(true);
 systemChat("對局開始："+myName()+" vs "+(online.oppName||"朋友"));
 window._mull=new Set();
 const results=await Promise.all([ask(mullHtml(0)),remoteAsk(mullHtml(1))]);
 window._mull=new Set();
 applyMulligan(0,results[0]);applyMulligan(1,results[1]);
 render();sendSnapshot(true);
 await runTurns()};
window.concedeOnline=async function(){if(!online||!online.inMatch)return;
 online.localPrompt=true;
 const ok=await ask(`<h3>投降？</h3><p class="mut">確認投降後，本局將判定為落敗。</p>
 <div class="acts"><button onclick="answer(null)">不投降</button>
 <button class="primary" onclick="answer(true)">投降</button></div>`);
 if(!ok)return;
 if(online.role==="host"){systemChat(myName()+"投降");
  endMatch(1,myName()+"投降")}
 else onlineSend({t:"intent",act:"concede"})};
function onOnlineMsg(msg,conn){if(!online||!msg||typeof msg!=="object")return;
 if(msg.t==="chat"){pushChat({name:online.oppName||"對手",
   text:String(msg.text||"").slice(0,500),ts:msg.ts||Date.now()});return}
 if(online.role==="host"){
  if(msg.t==="hello"){
   online.oppName=cleanName(msg.name)||"朋友";
   online.connected=true;
   const deck=sanitizeDeck(msg.deck);
   online.guestEnv=msg.env;
   if(msg.env!==formatEnv){online.guestDeck=null;online.guestReady=false;
    onlineSend({t:"error",msg:"環境不同：房主是"+envName()+
     "，你是"+envName(msg.env)+
     "。請在大廳切換至相同的環境，再輕觸「重新加入」。"});
    systemChat(online.oppName+"入房，但環境不同（房主"+envName()+"）");
    broadcastLobby();return}
   if(!deck){onlineSend({t:"error",msg:"牌組資料有誤，請改用另一副牌組並重新加入"});
    return}
   const errs=validateDeck(deck);
   if(errs.length){online.guestDeck=null;
    onlineSend({t:"error",msg:"你的牌組不合法："+errs.join("；")});
    broadcastLobby();return}
   online.guestDeck=deck;online.guestReady=false;
   onlineSend(Object.assign(lobbyStateMsg(),{t:"welcome"}));
   systemChat(online.oppName+"加入房間（"+deck.name+"）");
   if(online.inMatch&&G&&!online.preMatch){onlineSend({t:"start",env:formatEnv,hostName:myName()});
    sendSnapshot(true);resendPendingPrompts();
    systemChat(online.oppName+"重新連線，對局繼續")}
   else if(online.inMatch&&online.preMatch){resendPendingPrompts();
    systemChat(online.oppName+"重新連線，繼續副牌換牌")}
   broadcastLobby();return}
  if(msg.t==="ready"){online.guestReady=!!msg.ready;broadcastLobby();return}
  if(msg.t==="answer"){const pr=online.pendingPrompts.get(msg.id);
   if(pr){online.pendingPrompts.delete(msg.id);pr.resolve(msg.value)}return}
  if(msg.t==="intent"){handleIntent(msg);return}
  if(msg.t==="leave"){online.connected=false;
   systemChat((online.oppName||"朋友")+"已離開房間"+
    (online.inMatch?"，對局暫停，等待對手使用相同房號重新加入":""));
   showToast((online.oppName||"朋友")+"已離開房間");render();return}
  return}
 /* guest */
 if(msg.t==="welcome"||msg.t==="lobby"){
  online.oppName=cleanName(msg.hostName)||"房主";
  online.env=msg.env;online.hostDeckName=msg.hostDeckName||"";
  online.hostLegend=msg.hostLegend||"";online.hostSide=msg.hostSide||0;
  online.hostReady=!!msg.hostReady;
  online.connected=true;if(msg.t==="welcome")online.error="";
  if(msg.t==="welcome"&&!online.inMatch)
   systemChat("已加入"+online.oppName+"的房間（"+envName()+"）");
  if(view==="online")render();return}
 if(msg.t==="error"){online.error=String(msg.msg||"加入失敗");
  showToast(online.error);if(view==="online")render();return}
 if(msg.t==="vs"){const okSide=x=>x&&LEGENDS[x.legend]&&
   (!x.champion||CARDS[x.champion]);
  if(okSide(msg.host)&&okSide(msg.guest))
   showVsScreen({me:{name:cleanName(msg.guest.name)||myName(),
     legend:msg.guest.legend,champion:msg.guest.champion,
     deckName:cleanText(msg.guest.deckName,60),side:Math.max(0,Number(msg.guest.side)||0)},
    foe:{name:cleanName(msg.host.name)||online.oppName||"房主",
     legend:msg.host.legend,champion:msg.host.champion,
     deckName:cleanText(msg.host.deckName,60),side:Math.max(0,Number(msg.host.side)||0)},
    firstIsMe:msg.first===1,env:msg.env});
  return}
 if(msg.t==="start"){dismissVsScreen();online.inMatch=true;online.oppName=cleanName(msg.hostName)||online.oppName;
  view="game";render();return}
 if(msg.t==="snapshot"){applySnapshot(msg.snap);return}
 if(msg.t==="playfx"){onRemotePlayFx(msg);return}
 if(msg.t==="prompt"){dismissVsScreen();online.remotePromptId=msg.id;window._mull=new Set();
  showModal(sanitizeRemoteHtml(msg.html));
  try{const m=document.querySelector(".modal");
   if(m&&window._modalScroll)m.scrollTop=window._modalScroll}catch(e){}
  return}
 if(msg.t==="toast"){showToast(String(msg.msg||""));return}
 if(msg.t==="gameover"){online.inMatch=false;
  const iWon=msg.winner===1;
  systemChat("對局結束："+(iWon?"你獲勝！🎉":(online.oppName||"房主")+"獲勝"));
  online.localPrompt=true;
  ask(`<h2>${iWon?"你獲勝！🎉":esc(online.oppName||"房主")+"獲勝"}</h2>
   <p>最終比分 你 ${msg.score?msg.score[1]:"?"} : ${msg.score?msg.score[0]:"?"} ${esc(online.oppName||"房主")}（${esc(msg.reason||"")}）</p>
   <div class="acts"><button class="primary" onclick="answer('again')">請求再來一局</button>
   <button onclick="answer('lobby')">返回連線大廳</button></div>`)
   .then(v=>{if(v==="again"){onlineSend({t:"intent",act:"rematch"});
     showToast("已傳給房主，等房主開新局")}
    view="online";render()});
  return}
 if(msg.t==="leave"){online.connected=false;online.inMatch=false;
  systemChat((online.oppName||"房主")+"已離開房間");
  showToast((online.oppName||"房主")+"已離開房間");
  view="online";render();return}}
function handleIntent(msg){if(!online||online.role!=="host")return;
 if(msg.act==="rematch"){showToast((online.oppName||"朋友")+"想再來一局");
  systemChat((online.oppName||"朋友")+"請求再來一局");return}
 if(!online.inMatch||!G||G.over)return;
 switch(msg.act){
  case "playHand":playHand(Number(msg.idx),1,
   typeof msg.choice==="string"?msg.choice.slice(0,12):undefined);break;
  case "flipHidden":{const bf=Number(msg.bf),id=String(msg.id||"");
   if(G.turn===1&&G.phase==="main"&&!busy&&flippableHidden(1).some(h=>h.bf===bf&&h.id===id)){
    busy=true;Promise.resolve(playHidden(1,bf,id)).catch(()=>{}).finally(()=>{busy=false;render()})}break}
  case "playChampion":playChampion(1);break;
  case "playUndying":playUndying(1);break;
  case "endTurn":endTurn(1);break;
  case "move":moveSelected(msg.dest,1,
   Array.isArray(msg.uids)?msg.uids.slice(0,10).map(Number):[]);break;
  case "unitAbility":unitAbility(Number(msg.uid),1);break;
  case "useLegend":useLegend(1);break;
  case "equip":equip(Number(msg.gi),1);break;
  case "gearAbility":gearAbility(Number(msg.gi),1);break;
  case "concede":systemChat((online.oppName||"朋友")+"投降");
   endMatch(0,(online.oppName||"朋友")+"投降");break}}
/* --- 好友 --- */
window.saveNickname=function(v){social.nickname=String(v||"").trim().slice(0,16);
 saveSocial();showToast("暱稱已保存："+myName());
 if(online&&online.role==="guest"&&online.connected&&!online.inMatch)sendHello();
 if(online&&online.role==="host")broadcastLobby();render()};
window.addFriend=function(){const codeEl=document.querySelector("#friendcodeinput");
 const nameEl=document.querySelector("#friendnameinput");
 const code=codeEl?codeEl.value.trim().toUpperCase():"";
 const name=nameEl?nameEl.value.trim().slice(0,16):"";
 if(code.length<4){showToast("請輸入朋友的好友碼");return}
 if(code===social.friendCode){showToast("此是你自己的好友碼");return}
 if(social.friends.some(f=>f.code===code)){showToast("對方已在好友名單中");return}
 social.friends.push({code,name:name||code});saveSocial();
 showToast("已加朋友 "+(name||code));render()};
window.removeFriend=function(code){
 social.friends=social.friends.filter(f=>f.code!==code);saveSocial();render()};
window.inviteFriend=function(code){const f=social.friends.find(x=>x.code===code);
 createRoom(f?f.name:code)};
let onlineMode="host";
window.setOnlineMode=function(m){onlineMode=m;render()};
window.onlineDeckPicker=function(){ask(`<div class="sheettitle">選擇我的牌組</div>
 <p class="small mut" style="text-align:center;margin-top:-8px">${envName()}・輕觸一副立即換</p>
 ${deckPool.map((d,i)=>{const l=LEGENDS[d.legend];const errs=validateDeck(d);
  return `<button class="pickrow" onclick="answer(null);onlineDeckChange(${i})"><img src="${legendImg(l)}" alt="${esc(l.zh)}" loading="lazy">
  <span class="pmain"><b>${esc(d.name)}</b><span class="psub">${l.zh}・指定英雄 ${CARDS[d.champion].zh}・副牌 ${sideCount(d)} 張${errs.length?'・<span class="err">不合法</span>':""}</span></span>
  ${i===playerDeckIdx?'<span class="check">✓</span>':""}</button>`}).join("")}
 <div class="acts"><button onclick="answer(null)">取消</button></div>`)};
function friendsHtml(){return `<div class="modecard"><h3>好友</h3>
 <div class="friendrow"><span class="fava">${myAvatarLegend()?`<img src="${legendImg(myAvatarLegend())}" alt="${esc(myAvatarLegend().zh)}">`:esc(myName()[0]||"玩")}</span>
 <div class="fmain"><b>我的好友碼</b><span class="fcode">${esc(social.friendCode)}</span></div>
 <button onclick="copyText('${esc(social.friendCode)}','好友碼已複製')">複製</button></div>
 ${social.friends.length?social.friends.map(f=>`<div class="friendrow">
   <span class="fava">${esc((f.name||"?")[0])}</span>
   <div class="fmain"><b>${esc(f.name)}</b><span class="fcode">${esc(f.code)}</span></div>
   <button class="primary" onclick="inviteFriend('${esc(f.code)}')">邀請</button>
   <button class="danger" onclick="removeFriend('${esc(f.code)}')" aria-label="刪除好友 ${esc(f.name)}">✕</button></div>`).join("")
  :'<p class="mut small" style="line-height:1.65">尚無朋友。加了之後輕觸「邀請」立即開房，房號會自動複製給你傳給該單位。</p>'}
 <h3>加朋友</h3>
 <div class="grid g2">
 <input id="friendcodeinput" placeholder="朋友好友碼" autocomplete="off" aria-label="朋友好友碼">
 <input id="friendnameinput" placeholder="暱稱（自己記認）" aria-label="朋友暱稱"></div>
 <button class="bigcta" onclick="addFriend()">加朋友</button>
 </div>`}
function onlineDeckRowHtml(){const d=deckPool[playerDeckIdx],l=LEGENDS[d.legend];
 return `<button class="deckpickrow" onclick="onlineDeckPicker()" aria-label="我的牌組 ${esc(d.name)}，輕觸以換">
 <img src="${legendImg(l)}" alt="${esc(l.zh)}">
 <span class="pmain"><b>${esc(d.name)}</b>
 <span class="psub">${l.zh}・指定英雄 ${CARDS[d.champion].zh}・副牌 ${sideCount(d)} 張</span></span>
 <span class="chev">›</span></button>`}
function onlineDeckSelectHtml(){return `<h3>我的牌組</h3>
 ${onlineDeckRowHtml()}
 <h3>環境（雙方要一致）</h3>
 ${envSegHtml("onlineEnvChange",false)}`}
function renderOnline(){
 const head=appBarHtml("連線對戰")+largeTitleHtml("連線","建立房間並取得房號給朋友，或入朋友的房號一起打，無須帳號。");
 const profile=`<div class="profilecard">
 <button class="pava" onclick="avatarSheet()" aria-label="頭像，輕觸以選擇傳奇做頭像">${myAvatarHtml()}</button>
 <div class="pmain"><button class="pnamebtn" onclick="editNameSheet()" aria-label="玩家名稱 ${esc(myName())}，輕觸以修改名稱"><b>${esc(myName())}</b></button>
 <span>好友碼 ${esc(social.friendCode)}・${social.friends.length} 位好友</span>
 <input value="${esc(social.nickname)}" placeholder="暱稱（例如 John）" aria-label="暱稱"
  onchange="saveNickname(this.value)"></div>
 <button onclick="copyText('${esc(social.friendCode)}','好友碼已複製')">複製好友碼</button></div>`;
 if(!online)return head+profile+`
 <div class="modecard">
 <div class="seg" role="tablist" aria-label="開房定入房">
 <button class="${onlineMode==="host"?"on":""}" onclick="setOnlineMode('host')">開房</button>
 <button class="${onlineMode==="join"?"on":""}" onclick="setOnlineMode('join')">入房</button></div>
 ${onlineDeckSelectHtml()}
 ${onlineMode==="join"?`<h3>房號</h3>
 <input id="roomcodeinput" style="width:100%;text-transform:uppercase;text-align:center;font-size:22px;letter-spacing:.3em;font-family:var(--serif)" placeholder="例如 K7X3P9" autocomplete="off" aria-label="房號">
 <button class="primary bigcta" onclick="joinRoom(document.querySelector('#roomcodeinput').value)">入房對戰</button>
 <p class="small mut" style="line-height:1.65;margin:12px 2px 0">請選擇與房主相同的環境。</p>`
 :`<button class="primary bigcta" onclick="createRoom()">建立房間並取得房號</button>
 <p class="small mut" style="line-height:1.65;margin:12px 2px 0">建立房間後，請將房號傳給好友。雙方準備就緒後，即可開始對戰。</p>`}
 </div>
 ${friendsHtml()}`;
 const isHost=online.role==="host";
 const oppReady=isHost?online.guestReady:online.hostReady;
 const myReady=isHost?online.hostReady:online.myReady;
 const envMismatch=isHost?online.guestEnv&&online.guestEnv!==formatEnv
  :online.env&&online.env!==formatEnv;
 return head+`
 <div class="roomcodecard"><div class="rlabel">${isHost?"我建立的房間・房號":"正在加入的房間・房號"}</div>
 <div class="roomcode">${esc(online.code)}</div>
 <button class="primary" onclick="copyText('${esc(online.code)}','房號已複製，傳給朋友入房')">複製房號</button>
 <div style="margin-top:12px"><span class="badge ${online.connected?"set":"apx"}">${online.connected?"✓ 已連線":"未連線／已斷線"}</span></div>
 ${online.error?`<p class="err" style="line-height:1.7">${esc(online.error)}</p>`:""}
 ${envMismatch?`<p class="err">⚠ 請先統一雙方的環境（你目前選擇${envName()}）。</p>`:""}
 </div>
 <div class="modecard"><h3>雙方</h3>
 <div class="grid g2">
 <div class="fighter me"><div class="who">你（${isHost?"房主":"客人"}）</div>
  <div class="fname">${esc(myName())}</div>
  <div class="fdeck">${esc(deckPool[playerDeckIdx].name)}・${LEGENDS[deckPool[playerDeckIdx].legend].zh}・副牌 ${sideCount(deckPool[playerDeckIdx])} 張</div>
  <div class="fdom">${myReady?'<span class="ok">✓ 已準備</span>':'<span class="mut">未準備</span>'}</div></div>
 <div class="fighter foe"><div class="who">${isHost?"客人":"房主"}</div>
  <div class="fname">${esc(online.oppName||"等朋友加入…")}</div>
  <div class="fdeck">${esc(isHost?(online.guestDeck?online.guestDeck.name:"未入房"):(online.hostDeckName||""))}
  ${isHost&&online.guestDeck?"・"+LEGENDS[online.guestDeck.legend].zh+"・副牌 "+sideCount(online.guestDeck)+" 張":""}
  ${!isHost&&online.hostLegend?"・"+LEGENDS[online.hostLegend].zh+"・副牌 "+(online.hostSide||0)+" 張":""}</div>
  <div class="fdom">${online.connected?(oppReady?'<span class="ok">✓ 已準備</span>':'<span class="mut">未準備</span>'):'<span class="mut">未連線</span>'}</div></div></div>
 ${onlineDeckSelectHtml()}
 <button class="${myReady?"":"primary"} bigcta" onclick="toggleReady()">${myReady?"取消準備":"準備好"}</button>
 ${isHost?`<button class="gold bigcta" ${online.connected&&online.guestDeck&&online.hostReady&&online.guestReady&&!envMismatch?"":"disabled"}
   onclick="startOnlineMatch()">開始對戰</button>`
  :`<button class="bigcta" onclick="sendHello()">重新加入（更新牌組／環境）</button>
    ${online.connected?"":`<button class="primary bigcta" onclick="joinRoom('${esc(online.code)}')">重新連線</button>`}`}
 <button class="danger bigcta" onclick="leaveOnline()">離開房間</button>
 <p class="small mut" style="line-height:1.65;margin:14px 2px 0">${isHost?"好友加入後，請雙方選擇「準備好」，再由房主選擇「開始對戰」。連線中斷時，可使用相同房號重新加入。"
  :"選好牌組及環境後，請選擇「準備好」，等待房主開始對戰。連線中斷時，可使用相同房號重新加入。"}</p></div>
 <div class="modecard"><h3>大廳聊天</h3>
 <div class="chatlist" id="lobbychatlist">${chatListHtml()}</div>
 <div class="chatrow"><input id="lobbychatinput" placeholder="輸入訊息…" maxlength="500"
  onkeydown="if(event.key==='Enter')sendChat(true)">
 <button class="primary" onclick="sendChat(true)">傳送</button></div></div>
 ${friendsHtml()}`}

let G=null,uidSeq=1,modalResolve=null,targetMode=null,selectedUnits=new Set(),busy=false;
/* 取消目標＝取消成個行動：打出法術／啟動異能之前影低成個 G，
   揀目標嗰陣撳取消就完整還原（牌返手、符文/資源/費用全退、唔入棄牌區）。
   對手已經反應過（nested action）就鎖定，唔可以反悔，必須揀目標。 */
let actionCancelStack=[];
function beginCancelable(pi,label){
 const parent=actionCancelStack[actionCancelStack.length-1];
 if(parent)parent.locked=true;
 const ctx={pi,label,snap:structuredClone(G),uidSeq,locked:false};
 actionCancelStack.push(ctx);return ctx}
function endCancelable(ctx){
 const i=actionCancelStack.indexOf(ctx);if(i>=0)actionCancelStack.splice(i,1)}
function cancelableCtx(pi){
 const ctx=actionCancelStack[actionCancelStack.length-1];
 return ctx&&ctx.pi===pi&&!ctx.locked?ctx:null}
function throwCancelCast(pi){
 const ctx=cancelableCtx(pi);if(ctx)throw{cancelCast:true,ctx}}
async function runCancelable(pi,label,fn){
 const ctx=beginCancelable(pi,label);
 try{return await fn()}
 catch(e){
  if(e&&e.cancelCast&&e.ctx===ctx){
   G=ctx.snap;uidSeq=ctx.uidSeq;targetMode=null;
   log(`取消「${label}」：卡牌及費用已完整退還，不入棄牌區。`);
   render();return false}
  throw e}
 finally{endCancelable(ctx)}}
let builder=null,builderZone="main",libFilter={q:"",domain:"",type:"",set:"",rarity:""};
let logOpen=false,toastTimer=null,libDeckQ="",lastLogHtml=null;
function showToast(msg){const t=document.querySelector("#toast");if(!t)return;t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2400)}
window.showToast=showToast;
function stripTags(x){return String(x).replace(/<[^>]*>/g,"")}
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* --- 對手傳嚟嘅內容一律當唔可信：暱稱清理、prompt HTML 白名單消毒、log 只准 <b> --- */
const cleanName=s=>String(s||"").replace(/[<>&"'`]/g,"").trim().slice(0,16);
const cleanText=(s,n)=>String(s||"").replace(/[<>&"'`]/g,"").trim().slice(0,n||60);
function sanitizeLogEntry(x){
 return esc(String(x).slice(0,600)).replace(/&lt;b&gt;/g,"<b>").replace(/&lt;\/b&gt;/g,"</b>")}
function sanitizeRemoteHtml(html){
 let src=String(html||"").slice(0,60000);
 src=src.replace(/<!--[\s\S]*?-->/g,"");
 src=src.replace(/<(script|style|iframe|object|svg|math|form|title|textarea|select|video|audio|canvas|template|noscript)\b[\s\S]*?<\/\1\s*>/gi,"");
 const OK={DIV:1,SPAN:1,P:1,H2:1,H3:1,H4:1,B:1,STRONG:1,I:1,EM:1,BR:1,BUTTON:1,IMG:1,
  UL:1,OL:1,LI:1,SMALL:1,HR:1,LABEL:1};
 const CLICK=/^(?:answer\((?:null|true|false|-?\d+|'[A-Za-z0-9_:.\- ]*')\)|mullToggle\(this,\d+\)|mullConfirm\(\))$/;
 const IMG_OK=/^(?:data:image\/gif;base64,[A-Za-z0-9+/=]+#[a-z0-9\-]+|assets\/[a-z0-9\-./]+)$/;
 const parts=src.split(/(<\/?[a-zA-Z][a-zA-Z0-9]*(?:[^>"']|"[^"]*"|'[^']*')*\/?>)/g);
 return parts.map(part=>{
  const m=part.match(/^<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:[^>"']|"[^"]*"|'[^']*')*)\/?>$/);
  if(!m)return part.replace(/</g,"&lt;").replace(/>/g,"&gt;");
  const closing=m[1]==="/",tag=m[2].toUpperCase();
  if(!OK[tag])return "";
  if(closing)return(tag==="BR"||tag==="IMG"||tag==="HR")?"":"</"+tag.toLowerCase()+">";
  let attrs="";
  const attrRe=/([a-zA-Z][a-zA-Z0-9\-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g;
  let am;const seen={};
  while((am=attrRe.exec(m[3]))){
   const name=am[1].toLowerCase(),val=am[2]!=null?am[2]:am[3]!=null?am[3]:am[4];
   if(seen[name])continue;seen[name]=1;
   if(name==="class"||name==="title"||name==="alt")
    attrs+=" "+name+'="'+esc(val.slice(0,200))+'"';
   else if(name==="onclick"&&tag==="BUTTON"&&CLICK.test(val.trim()))
    /* 對手傳嚟嘅 handler 一律唔原樣渲染：驗證後轉做 data-ract，
       由本機 delegated listener 解析固定動作（answer/mullToggle），唔執行對方程式碼 */
    attrs+=' data-ract="'+esc(val.trim())+'"';
   else if(name==="src"&&tag==="IMG"&&IMG_OK.test(val.trim()))
    attrs+=' src="'+esc(val.trim())+'"';
   else if(name==="type"&&tag==="BUTTON"&&val==="button")attrs+=' type="button"';
  }
  if(/(?:^|\s)disabled(?:\s|$)/.test(m[3]))attrs+=" disabled";
  return "<"+tag.toLowerCase()+attrs+">";
 }).join("")}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
/* ===== v1.3：動畫節奏＋提示系統＋法術對決焦點 =====
節奏播放：AI 行動、過場/橫幅、抽牌飛行、移動 FLIP、浮動傷害/分數、
焦點傳遞，全部經 animMs/animSleep 按速度檔縮放（慢/正常/快/即時，
持久保存喺本機）。提示：hintState() 由目前 G 推導下一步（階段／
焦點／堆疊／而家做到乜），renderGame 頂部 hintbar 常駐顯示。
法術對決焦點狀態存 G.focus（kind/holder/passes/passedBy/bf/stack），
會入 online snapshot 鏡像，房主同客人睇到同一個焦點。 */
const ANIM_SPEEDS=[["slow","慢",1.7],["normal","正常",1],["fast","快",0.55],["instant","即時",0]];
let animSpeed=(()=>{const v=lsGet("riftbound-anim-speed");
return ANIM_SPEEDS.some(s=>s[0]===v)?v:"normal"})();
function animFactor(){const s=ANIM_SPEEDS.find(x=>x[0]===animSpeed);return s?s[2]:1}
function animMs(ms){return Math.round(ms*animFactor())}
function animSleep(ms){const d=animMs(ms);return d>0?sleep(d):Promise.resolve()}
function animSpeedLabel(){const s=ANIM_SPEEDS.find(x=>x[0]===animSpeed);return s?s[1]:"正常"}
window.cycleAnimSpeed=function(){const i=ANIM_SPEEDS.findIndex(s=>s[0]===animSpeed);
animSpeed=ANIM_SPEEDS[(i+1)%ANIM_SPEEDS.length][0];
lsSet("riftbound-anim-speed",animSpeed);
showToast("動畫速度："+animSpeedLabel()+(animSpeed==="instant"?"（立即結算）":""));
render()};
function fxLayer(){if(typeof document==="undefined"||!document.querySelector
||typeof document.createElement!=="function")return null;
let l=document.querySelector("#fxlayer");
if(!l&&document.body&&typeof document.body.appendChild==="function"){
l=document.createElement("div");
l.id="fxlayer";l.setAttribute("aria-hidden","true");document.body.appendChild(l)}
return l&&typeof l.appendChild==="function"?l:null}
function fxReduced(){try{return!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)}catch(e){return false}}
function fxRect(el){if(!el||typeof el.getBoundingClientRect!=="function")return null;
const r=el.getBoundingClientRect();return r&&r.width?r:null}
function unitEl(uid){return typeof document!=="undefined"&&document.querySelector?
document.querySelector('.ucard[data-uid="'+uid+'"]'):null}
/* 卡牌飛行：由 fromRect 飛去 toRect（抽牌/移動共用，連續滑動＋縮放） */
function fxFly(imgSrc,fromR,toR,opts){opts=opts||{};
const layer=fxLayer();
if(!layer||!fromR||!toR||animSpeed==="instant"||fxReduced())return;
const el=document.createElement("div");el.className="fx-fly";
const w=opts.w||Math.max(34,Math.min(96,toR.width||56));
el.style.width=w+"px";
el.innerHTML=opts.back?fxBackHtml():'<img src="'+imgSrc+'" alt="">';
layer.appendChild(el);
const sx=fromR.left+fromR.width/2-w/2,sy=fromR.top+fromR.height/2-(w*1.4)/2;
const ex=toR.left+toR.width/2-w/2,ey=toR.top+toR.height/2-(w*1.4)/2;
const dur=animMs(opts.dur||520);
if(typeof el.animate==="function"){
el.animate([
{transform:"translate("+sx+"px,"+sy+"px) scale("+(opts.fromScale||0.72)+") rotate("+(opts.rot||-4)+"deg)",opacity:0.92},
{transform:"translate("+((sx+ex)/2)+"px,"+(Math.min(sy,ey)-46)+"px) scale(1.06) rotate(2deg)",opacity:1,offset:0.55},
{transform:"translate("+ex+"px,"+ey+"px) scale(1) rotate(0deg)",opacity:0.96}],
{duration:dur,easing:"cubic-bezier(.22,.9,.3,1)"}).onfinish=()=>el.remove();
}else el.remove();
setTimeout(()=>{if(el.parentNode)el.remove()},dur+140)}
/* 抽牌飛行：逐張排隊（每張隔 animMs(400) 先起飛，一張一張睇得清），
   起飛嗰刻先攞最新 DOM 位置（drawCard 之後通常即刻 re-render，
   攞舊位置會飛錯／俾 re-render 食咗）。牌背由牌堆放大飛出，
   飛到畫面中央停一停（自己抽嘅翻面露出卡面＋卡名），
   再落入手牌扇形彈一彈；飛行期間手牌原位變淡，落點先現形。
   對手抽牌以牌背飛去對手區。正常速度每張約 920ms，
   跟 animSpeed 縮放（慢檔約 1.56 秒）；即時檔唔飛。 */
let fxDrawNextAt=0;
const fxDrawHideIdx=new Set();
/* 抽牌專用最頂層（z96）：之前同其他特效共用 #fxlayer（z56），
   俾彈窗（z60）／揀牌層（z57）／放大（z80）／過場（z90）蓋住，
   手機上等於冇動畫。搬去 body 最尾＋最高 z，邊度抽都睇到。 */
function drawLayer(){
 if(typeof document==="undefined"||!document.body||!document.createElement)return null;
 let l=document.querySelector("#drawfx");
 if(!l){l=document.createElement("div");l.id="drawfx";
  l.setAttribute("aria-hidden","true")}
 if(document.body.lastElementChild!==l)document.body.appendChild(l);
 return l}
function fxDrawFlight(pi,cardId,handIdx){
 if(typeof view==="undefined"||view!=="game"||typeof document==="undefined"||!document.querySelector)return;
 /* 用戶明確要求睇到抽牌動畫：唔跟系統「減少動態」靜靜雞跳過，
    唔想睇可以喺提示列揀「即時」檔。慢檔照 animMs 放慢。 */
 if(animSpeed==="instant")return;
 const now=Date.now();
 const startAt=Math.max(now,fxDrawNextAt);
 fxDrawNextAt=startAt+animMs(400);
 if(pi===0&&typeof handIdx==="number")fxDrawHideIdx.add(handIdx);
 setTimeout(()=>fxDrawStart(pi,cardId,handIdx,0),startAt-now)}
function fxDrawLand(pi,handIdx){
 if(pi!==0||typeof handIdx!=="number")return;
 fxDrawHideIdx.delete(handIdx);
 if(typeof document!=="undefined"&&document.querySelectorAll){
 const el=document.querySelectorAll(".handstrip .hcard2")[handIdx];
 if(el&&el.classList)el.classList.remove("drawpending")}}
async function fxDrawStart(pi,cardId,handIdx,tries,faceUrl){
 /* 等戰鬥畫面真係出咗／頁面可見先起飛：轉場、調度彈窗、
    切去背景嗰陣唔好飛完先俾人睇。等唔到都唔靜靜雞放棄，
    最後用畫面座標兜底照飛。 */
 if(typeof document==="undefined"||!document.querySelector){fxDrawLand(pi,handIdx);return}
 if((typeof view!=="undefined"&&view!=="game")||document.hidden){
  if(tries<50){setTimeout(()=>fxDrawStart(pi,cardId,handIdx,tries+1,faceUrl),100);return}
  fxDrawLand(pi,handIdx);return}
 /* 卡面先裁好先起飛：圖集裁圖係非同步，唔等嘅話翻面嗰陣
    可能仲係透明佔位圖，成張卡好似消失咗。 */
 if(pi===0&&faceUrl===undefined&&CARDS[cardId]&&typeof cropCardArt==="function"){
  let url=null;
  try{url=await Promise.race([cropCardArt(CARDS[cardId].code.toLowerCase()),
   sleep(500).then(()=>null)])}catch(e){}
  return fxDrawStart(pi,cardId,handIdx,tries,url||"")}
 const vw=(typeof window!=="undefined"&&window.innerWidth)||390;
 const vh=(typeof window!=="undefined"&&window.innerHeight)||844;
 const fromEl=document.querySelector('[data-maindeck="'+pi+'"] .deckback');
 let toEl=null;
 if(pi===0){const els=document.querySelectorAll?document.querySelectorAll(".handstrip .hcard2"):[];
  toEl=(typeof handIdx==="number"&&els[handIdx])||els[els.length-1]||
   document.querySelector(".handstrip")}
 else toEl=document.querySelector(".mrow.opp1");
 let fromR=fxRect(fromEl),toR=fxRect(toEl);
 if((!fromR||!toR)&&tries<20){
  setTimeout(()=>fxDrawStart(pi,cardId,handIdx,tries+1,faceUrl),60);return}
 if(!fromR)fromR=pi===0?{left:vw-76,top:vh*0.62,width:40,height:56}
  :{left:24,top:vh*0.16,width:40,height:56};
 if(!toR)toR=pi===0?{left:vw/2-32,top:vh-150,width:64,height:90}
  :{left:vw/2-32,top:vh*0.14,width:64,height:90};
 const layer=drawLayer();if(!layer){fxDrawLand(pi,handIdx);return}
 if(fromEl&&fromEl.classList){fromEl.classList.remove("drawpulse");
  void fromEl.offsetWidth;fromEl.classList.add("drawpulse");
  setTimeout(()=>{if(fromEl.classList)fromEl.classList.remove("drawpulse")},animMs(560))}
 try{if(typeof sfx==="function")sfx("whoosh")}catch(e){}
 /* 放大到 150px+，飛到畫面中央停一停俾人睇清卡面，先落手牌 */
 const w=pi===0?Math.max(150,Math.min(178,vw*0.44)):Math.max(132,Math.min(154,vw*0.38));
 const el=document.createElement("div");el.className="fx-draw";
 el.style.width=w+"px";
 const face=pi===0&&CARDS[cardId]
  ?'<div class="fx-face front"><img src="'+(faceUrl||cardImg(CARDS[cardId]))+'" alt=""></div>':"";
 el.innerHTML='<div class="fx-halo"></div><div class="fx-flip">'
  +'<div class="fx-face back">'+fxBackHtml()+'</div>'+face+"</div>"
  +'<div class="fx-dlabel">'+(pi===0?"抽牌":"對手抽牌")
  +(pi===0&&CARDS[cardId]?"<small>"+esc(CARDS[cardId].zh)+"</small>":"")+"</div>";
 layer.appendChild(el);
 const flip=el.querySelector?el.querySelector(".fx-flip"):null;
 const sx=fromR.left+fromR.width/2-w/2,sy=fromR.top+fromR.height/2-(w*1.4)/2;
 const ex=toR.left+toR.width/2-w/2,ey=toR.top+toR.height/2-(w*1.4)/2;
 const cx=vw/2-w/2,cy=vh*(pi===0?0.42:0.38)-(w*1.4)/2;
 const startScale=Math.max(.22,(fromR.width||40)/w);
 const endScale=pi===0?Math.max(.34,Math.min(1,(toR.width||64)/w)):0.42;
 const dur=animMs(920); /* 正常約 0.92 秒，慢檔約 1.56 秒 */
 const lean=pi===0?-7:7;
 let landed=false;
 const land=()=>{if(landed)return;landed=true;el.remove();fxDrawLand(pi,handIdx)};
 const at=(x,y,sc,rot)=>"translate("+x+"px,"+y+"px) scale("+sc+") rotate("+rot+"deg)";
 if(typeof el.animate==="function"){
  const anim=el.animate([
   {transform:at(sx,sy,startScale,lean),opacity:1,offset:0},
   {transform:at(cx,cy,1.1,0),opacity:1,offset:0.3},
   {transform:at(cx,cy-9,1.13,0),opacity:1,offset:0.58},
   {transform:at(ex,ey-18,endScale*1.28,0),opacity:1,offset:0.8},
   {transform:at(ex,ey+6,endScale*0.94,0),opacity:1,offset:0.9},
   {transform:at(ex,ey,endScale,0),opacity:1,offset:1}],
   {duration:dur,easing:"cubic-bezier(.25,.85,.3,1)",fill:"forwards"});
  if(anim)anim.onfinish=land;
  if(flip&&typeof flip.animate==="function"){
   if(pi===0&&face)flip.animate([
    {transform:"rotateY(0deg)",offset:0},
    {transform:"rotateY(0deg)",offset:0.14},
    {transform:"rotateY(180deg)",offset:0.36},
    {transform:"rotateY(180deg)",offset:1}],
    {duration:dur,easing:"cubic-bezier(.3,.7,.3,1)",fill:"forwards"});
   else flip.animate([
    {transform:"rotateY(0deg)",offset:0},
    {transform:"rotateY(-26deg)",offset:0.45},
    {transform:"rotateY(0deg)",offset:1}],
    {duration:dur,easing:"ease-in-out",fill:"forwards"})}
 }else{
  /* 無 WAAPI 嘅舊瀏覽器：CSS transition 分段飛，中央一樣停一停 */
  el.style.transform=at(sx,sy,startScale,lean);
  if(flip&&pi===0&&face)flip.style.transform="rotateY(180deg)";
  requestAnimationFrame(()=>{el.style.transition="transform "+Math.round(dur*0.42)+"ms cubic-bezier(.25,.85,.3,1)";
   el.style.transform=at(cx,cy,1.12,0);
   setTimeout(()=>{el.style.transition="transform "+Math.round(dur*0.4)+"ms cubic-bezier(.25,.85,.3,1)";
    el.style.transform=at(ex,ey,endScale,0);setTimeout(land,Math.round(dur*0.42))},
    Math.round(dur*0.62))})}
 setTimeout(land,dur+450)}

function fxFloatNum(rect,text,cls){const layer=fxLayer();
if(!layer||!rect||animSpeed==="instant")return;
const el=document.createElement("div");el.className="fx-num"+(cls?" "+cls:"");
el.textContent=text;
el.style.left=(rect.left+rect.width/2)+"px";
el.style.top=(rect.top+rect.height/2)+"px";
el.style.animationDuration=Math.max(300,animMs(950))+"ms";
layer.appendChild(el);setTimeout(()=>el.remove(),Math.max(340,animMs(1000)))}
function fxDamageNum(uid,amt){fxFloatNum(fxRect(unitEl(uid)),"-"+amt)}
function fxScoreFloat(pi,bf){
if(typeof document==="undefined"||!document.querySelectorAll)return;
let el=null;
if(bf!==undefined&&bf!==null)el=document.querySelectorAll(".bfbox")[bf];
if(!el)el=document.querySelector(".scoretrack");
fxFloatNum(fxRect(el),"+1 分","score")}
function fxPhaseBanner(text){const layer=fxLayer();
if(!layer||animSpeed==="instant")return;
const el=document.createElement("div");el.className="phasebanner";
el.textContent=text;
el.style.animationDuration=Math.max(420,animMs(980))+"ms";
layer.appendChild(el);setTimeout(()=>el.remove(),Math.max(460,animMs(1040)))}
/* 焦點傳遞動畫：金色「焦點」膠囊由一方飛去另一方 */
function fxFocusPass(fromPi,toPi){const layer=fxLayer();
if(!layer||animSpeed==="instant"||fxReduced()||typeof document==="undefined"||!document.querySelector)return;
const oppRow=document.querySelector(".mrow.opp1");
const fromEl=fromPi===0?document.querySelector(".handstrip"):oppRow;
const toEl=toPi===0?document.querySelector(".handstrip"):oppRow;
const a=fxRect(fromEl),b=fxRect(toEl);if(!a||!b)return;
const el=document.createElement("div");el.className="fx-focus";
el.textContent="焦點 → "+(toPi===0?"你":oppLabel());
layer.appendChild(el);
const sx=a.left+a.width/2,sy=fromPi===0?a.top+8:a.bottom-8;
const ex=b.left+b.width/2,ey=toPi===0?b.top+8:b.bottom-8;
const dur=animMs(620);
if(typeof el.animate==="function")
el.animate([
{transform:"translate(-50%,-50%) translate("+sx+"px,"+sy+"px) scale(.8)",opacity:0},
{transform:"translate(-50%,-50%) translate("+((sx+ex)/2)+"px,"+((sy+ey)/2)+"px) scale(1.12)",opacity:1,offset:0.45},
{transform:"translate(-50%,-50%) translate("+ex+"px,"+ey+"px) scale(1)",opacity:1}],
{duration:dur,easing:"cubic-bezier(.22,.9,.3,1)"}).onfinish=()=>setTimeout(()=>el.remove(),animMs(280));
setTimeout(()=>{if(el.parentNode)el.remove()},dur+animMs(340)+90)}
/* ===== 手牌揀牌＋出牌飛行 =====
揀牌：撳手牌唔再即刻彈窗，張卡由扇形手牌升起放大（#handsel 浮層，
FLIP 由手牌原位升到手牌上方），其他手牌變暗，浮層下面出目的地／
確認／取消掣；再撳同一張或者撳浮起張卡就取消，長按照樣放大睇詳情
（唔會觸發出牌）。出牌飛行：playCardFromHand／hideCard 統一經
fxPlayFlight，張卡由手牌（自己）或者對手手牌區（AI／線上對手）飛去
目的地——單位去基地／戰場、裝備去基地裝備區、法術飛去畫面中央
展示（堆疊）結算完再飛去棄牌區、暗藏以牌背飛去戰場。速度跟
animSpeed（即時／減少動態就唔飛、即刻結算）。線上：房主打出嘅牌
經 playfx 訊息通知客人，客人喺自己畫面由對手手牌區播同一段飛行；
客人自己確認出牌嗰陣即刻喺本機飛，房主廣播返嚟嗰陣去重唔重播。 */
let handSel=null; /* {idx,id} 而家揀緊嘅手牌（只限本機玩家視角 player 0） */
let fxHideHandIdx=-1; /* 出牌飛行期間隱藏手牌原位，唔好同飛緊張卡重複 */
let lastLocalFlight={cardId:null,at:0};
function handSelLayer(){if(typeof document==="undefined"||!document.querySelector)return null;
 const l=document.querySelector("#handsel");
 return l&&typeof l.appendChild==="function"&&l.style?l:null}
function clearHandSelDom(){const l=handSelLayer();if(l)l.innerHTML=""}
function clearHandSel(){handSel=null;clearHandSelDom()}
function handSelValid(){return !!(handSel&&G&&P(0)&&P(0).hand[handSel.idx]===handSel.id)}
function rectClone(r){return r?{left:r.left,top:r.top,width:r.width,height:r.height,
 right:r.left+r.width,bottom:r.top+r.height}:null}
/* 出牌起點：自己手牌原位（揀緊嗰張用浮起位置）；對手用對手區頂部
   （對手手牌唔公開，飛行由嗰個區域出，牌背翻面變真卡） */
function playFromRect(pi,cardId,opts){opts=opts||{};
 if(opts.fromRect)return rectClone(opts.fromRect);
 if(typeof document==="undefined"||!document.querySelector)return null;
 if(opts.fromZone==="deck")return rectClone(fxRect(document.querySelector('[data-maindeck="'+pi+'"] .deckback')));
 if(opts.fromZone==="trash")return rectClone(fxRect(document.querySelector('[data-trash="'+pi+'"]')));
 if(opts.fromZone==="champion")return rectClone(fxRect(document.querySelector('[data-champ="'+pi+'"]')));
 if(opts.fromHidden&&typeof opts.bf==="number"&&document.querySelectorAll)
  return rectClone(fxRect(document.querySelectorAll(".bfbox")[opts.bf]));
 if(pi===0){
  if(handSel&&handSel.id===cardId){
   const c=document.querySelector("#handsel .hs-card");
   const r=fxRect(c);if(r)return rectClone(r)}
  const idx=G?P(0).hand.indexOf(cardId):-1;
  const els=document.querySelectorAll?document.querySelectorAll(".handstrip .hcard2"):[];
  if(idx>=0&&els[idx])return rectClone(fxRect(els[idx]));
  return rectClone(fxRect(document.querySelector(".handstrip")))}
 const row=fxRect(document.querySelector(".mrow.opp1"));
 if(!row)return null;
 const w=54,h=w*1.4;
 return{left:row.left+row.width/2-w/2,top:row.top+2,width:w,height:h,
  right:row.left+row.width/2+w/2,bottom:row.top+2+h}}
/* 出牌目的地矩形：單位／裝備落點係一張單位卡咁大嘅矩形，
   飛行卡先會由放大狀態縮細「落」入位置，唔係成張大卡消失 */
function unitSizedRect(r){if(!r)return null;
 const u=typeof document!=="undefined"&&document.querySelector?
  fxRect(document.querySelector(".ucard")):null;
 const w=Math.max(38,Math.min(64,u?u.width:52));
 const left=r.left+r.width/2-w/2,top=r.top+r.height/2-(w*1.4)/2;
 return{left,top,width:w,height:w*1.4,right:left+w,bottom:top+w*1.4}}
function playDestRect(pi,kind,loc){
 if(typeof document==="undefined"||!document.querySelector)return null;
 if(kind==="spell"){const vw=(typeof window!=="undefined"&&window.innerWidth)||390;
  const vh=(typeof window!=="undefined"&&window.innerHeight)||700;
  const w=Math.min(150,Math.max(116,vw*0.38));
  return{left:vw/2-w/2,top:vh*0.28,width:w,height:w*1.4,
   right:vw/2+w/2,bottom:vh*0.28+w*1.4}}
 if((kind==="unit"||kind==="hide")&&typeof loc==="number"&&document.querySelectorAll){
  const bf=document.querySelectorAll(".bfbox")[loc];
  const side=bf&&bf.querySelector?bf.querySelector(pi===0?".bfside.me":".bfside.foe"):null;
  return unitSizedRect(rectClone(fxRect(side||bf)))}
 if(kind==="trash")return rectClone(fxRect(document.querySelector('[data-trash="'+pi+'"]')));
 const base=document.querySelector('[data-base="'+pi+'"]');
 if(kind==="gear"&&base&&base.querySelector){
  const gr=base.querySelector(".gearrow");if(gr)return unitSizedRect(rectClone(fxRect(gr)))}
 return unitSizedRect(rectClone(fxRect(base)))}
/* 卡牌由 fromRect 飛去 toRect（弧線＋縮放＋微旋轉；對手出牌先牌背後翻面）。
   回傳 Promise<{el,rect}>，el 留俾法術中央展示後再飛去棄牌區。
   即時檔／減少動態／無 DOM：即刻 resolve，唔阻結算。 */
function fxPlayFlight(pi,card,opts){opts=opts||{};
 const done={el:null,rect:null};
 const layer=fxLayer();
 const fromR=opts.fromRect||playFromRect(pi,card.id,opts);
 const toR=opts.toRect||playDestRect(pi,opts.kind||card.type,opts.loc);
 if(!layer||!fromR||!toR||animSpeed==="instant"||fxReduced())return Promise.resolve(done);
 if(pi===0)lastLocalFlight={cardId:card.id,at:Date.now()};
 const el=document.createElement("div");el.className="fx-play";
 /* 飛行卡一律放大到睇得清（AI 由對手區出都一樣），
    起點用縮放還原原位大小，半路放大，落點縮返做單位大小 */
 const w=Math.max(104,Math.min(152,(fromR.width||64)*1.15));
 el.style.width=w+"px";
 const face='<img src="'+cardImg(card)+'" alt="">';
 el.innerHTML=(opts.back||pi!==0?fxBackHtml():face)
  +(opts.label?'<div class="fx-plabel">'+esc(opts.label)+'「'+esc(card.zh)+'」</div>':"");
 layer.appendChild(el);
 const sx=fromR.left+fromR.width/2-w/2,sy=fromR.top+fromR.height/2-(w*1.4)/2;
 const ex=toR.left+toR.width/2-w/2,ey=toR.top+toR.height/2-(w*1.4)/2;
 const startScale=Math.max(.34,Math.min(1.05,(fromR.width||w)/w));
 const endScale=Math.max(.3,Math.min(1.05,(toR.width||w)/w));
 const dur=animMs(opts.dur||600);
 const arcY=Math.min(sy,ey)-(opts.kind==="spell"?30:52);
 if((opts.back||pi!==0)&&!opts.back)setTimeout(()=>{if(el.parentNode)el.innerHTML=face
  +(opts.label?'<div class="fx-plabel">'+esc(opts.label)+'「'+esc(card.zh)+'」</div>':"")},
  Math.round(dur*0.38));
 return new Promise(resolve=>{
  let settled=false;
  const finish=()=>{if(settled)return;settled=true;
   if(opts.hold){el.style.transform="translate("+ex+"px,"+ey+"px) scale("+endScale+")";
    resolve({el,rect:{left:ex,top:ey,width:w*endScale,height:w*1.4*endScale,
     right:ex+w*endScale,bottom:ey+w*1.4*endScale}})}
   else{el.remove();resolve(done)}};
  if(typeof el.animate==="function"){
   const anim=el.animate([
    {transform:"translate("+sx+"px,"+sy+"px) scale("+startScale+") rotate("+(pi===0?-4:4)+"deg)",opacity:1},
    {transform:"translate("+((sx+ex)/2)+"px,"+arcY+"px) scale(1.08) rotate(0deg)",opacity:1,offset:0.5},
    {transform:"translate("+ex+"px,"+ey+"px) scale("+endScale+") rotate(0deg)",opacity:opts.hold?1:0.97}],
    {duration:dur,easing:"cubic-bezier(.22,.9,.3,1)",fill:"forwards"});
   if(anim)anim.onfinish=finish;
  }
  setTimeout(finish,dur+160)})}
/* 法術中央展示完：由中央飛去棄牌區收尾 */
function fxSpellToTrash(pi,card,handle){
 if(!handle||!handle.el)return;
 const el=handle.el;
 const toR=playDestRect(pi,"trash")||rectClone(fxRect(
  typeof document!=="undefined"&&document.querySelector?
  document.querySelector('[data-trash="'+pi+'"]'):null));
 if(!toR||animSpeed==="instant"||fxReduced()){el.remove();return}
 const fromR=handle.rect||rectClone(fxRect(el));
 if(!fromR){el.remove();return}
 const w=fromR.width;
 const sx=fromR.left,sy=fromR.top;
 const ex=toR.left+toR.width/2-w/2,ey=toR.top+toR.height/2-(w*1.4)/2;
 const dur=animMs(460);
 if(typeof el.animate==="function"){
  const anim=el.animate([
   {transform:"translate("+sx+"px,"+sy+"px) scale(1) rotate(0deg)",opacity:1},
   {transform:"translate("+((sx+ex)/2)+"px,"+(Math.min(sy,ey)-34)+"px) scale(.72) rotate("+(pi===0?5:-5)+"deg)",opacity:1,offset:0.55},
   {transform:"translate("+ex+"px,"+ey+"px) scale(.34) rotate("+(pi===0?9:-9)+"deg)",opacity:0.25}],
   {duration:dur,easing:"cubic-bezier(.3,.7,.3,1)",fill:"forwards"});
  if(anim)anim.onfinish=()=>el.remove();
 }
 setTimeout(()=>{if(el.parentNode)el.remove()},dur+160)}
/* 線上廣播：房主打出／暗藏，客人播同一段飛行（暗藏唔公開邊張牌） */
function broadcastPlayFx(pi,card,kind,loc){
 if(typeof online==="undefined"||!online||online.role!=="host"||!online.inMatch)return;
 onlineSend({t:"playfx",pi,cardId:kind==="hide"?null:card.id,kind,
  loc:loc===undefined?null:loc})}
function onRemotePlayFx(msg){
 if(!msg||typeof msg!=="object")return;
 const pi=msg.pi===0?1:0; /* 房主視角 pi 翻轉做客人視角 */
 const card=msg.cardId?CARDS[msg.cardId]:null;
 if(msg.kind==="hide"){
  const back={id:"hidden",zh:"暗藏"};
  fxPlayFlight(pi,back,{kind:"hide",loc:typeof msg.loc==="number"?msg.loc:null,back:true});
  return}
 if(!card)return;
 /* 自己啱啱喺本機飛過（確認出牌即刻飛）就唔好重播房主廣播 */
 if(pi===0&&lastLocalFlight.cardId===card.id&&Date.now()-lastLocalFlight.at<1800)return;
 const loc=msg.loc==="base"?"base":typeof msg.loc==="number"?msg.loc:undefined;
 if(msg.kind==="spell"){
  fxPlayFlight(pi,card,{kind:"spell",label:"法術",hold:true}).then(async h=>{
   await animSleep(950);fxSpellToTrash(pi,card,h)});
  return}
 fxPlayFlight(pi,card,{kind:msg.kind||card.type,loc,
  label:msg.kind==="gear"?"裝備":"召喚"})}
/* --- 揀牌浮層 --- */
function handSelPanelHtml(idx){const p=P(0),id=p.hand[idx],card=CARDS[id];
 const myTurn=G.turn===0&&G.phase==="main"&&!G.over&&!busy;
 const cost=cardCost(p,card),pw=cardPowerCost(p,card),afford=canAffordCard(p,card);
 const canHide=myTurn&&card.timing.includes("hidden")&&[0,1,2].some(i=>G.bfs[i]&&G.bfs[i].controller===0&&hiddenIds(p,i).length<(G.bfs[i].id==="ognbf278"?2:1));
 const locOpts=card.type==="unit"?playLocOptions(0,card):null;
 const anyLoc=!locOpts||locOpts.some(o=>o.ok);
 let note,noteCls="";
 if(G.over){note="對局已結束。";noteCls="err"}
 else if(busy){note="正在處理，請稍候。"}
 else if(G.turn!==0||G.phase!=="main"){note="目前是對手的回合。長按卡牌即可放大查看。"}
 else if(afford&&anyLoc){note="<b>費用足夠</b>："+cost+"能量"+(pw?" + "+pw+"符能":"")
  +"。<b>拉張卡去發光的"+(card.type==="unit"?"戰場／基地":card.type==="spell"?"中央施放區":"基地")
  +"放手打出</b>，或輕觸下面掣：";noteCls="ok"}
 else if(afford&&!anyLoc){note="<b>目前無合法打出位置</b>："
  +esc(locOpts.map(o=>o.reason).filter(Boolean)[0]||"");noteCls="err"}
 else{note="<b>費用不足</b>：需要 "+cost+"能量"+(pw?" + "+pw+"符能":"")
  +"，你目前有活躍符文 "+readyRunes(p)+" 張"+(canHide?"；可以改為暗藏":"")+"。";noteCls="err"}
 let acts="";
 if(myTurn&&afford&&locOpts&&anyLoc)
  acts+=locOpts.map(o=>'<button class="'+(o.ok?"primary":"")+'" '
   +(o.ok?'onclick="handSelConfirm(\'loc:'+o.loc+'\')"':"disabled")
   +'>打出到'+esc(o.label)+'<span class="locsub">'
   +esc(o.ok?o.sub:o.reason)+'</span></button>').join("");
 else if(myTurn&&afford&&anyLoc)
  acts+='<button class="primary" onclick="handSelConfirm(\'play\')">打出（'
   +cost+'能量'+(pw?"+"+pw+"符能":"")+'）</button>';
 if(canHide)acts+='<button onclick="handSelConfirm(\'hide\')">暗藏到戰場'
  +'<span class="locsub">付任意符能，之後免費以反應打出</span></button>';
 acts+='<button onclick="showZoom(\'card\',\''+id+'\')">詳情</button>'
  +'<button class="hs-cancel" onclick="handSelCancel()">取消</button>';
 return '<div class="hs-head"><span class="hs-name">'+esc(card.zh)+'</span>'
  +'<span class="hs-meta">'+esc(card.en)+'・'+cost+'能量'+(pw?" + "+pw+"符能":"")
  +'・'+(card.type==="unit"?"單位・戰力"+card.might:card.type==="spell"?"法術":"裝備")+'</span></div>'
  +'<div class="hs-text">'+esc(card.text)+'</div>'
  +legionHintHtml(p,card)
  +'<div class="hs-note '+noteCls+'">'+note+'</div>'
  +'<div class="hs-acts">'+acts+'</div>'}
function showHandSelOverlay(){const layer=handSelLayer();
 if(!layer||!handSelValid())return;
 const idx=handSel.idx,id=handSel.id,card=CARDS[id];
 const handEl=document.querySelector(".handstrip");
 const cardEls=document.querySelectorAll?document.querySelectorAll(".handstrip .hcard2"):[];
 const fromR=rectClone(fxRect(cardEls[idx]))||rectClone(fxRect(handEl));
 const handR=fxRect(handEl);
 layer.innerHTML="";
 layer.classList.remove("dragging");
 const vw=(typeof window!=="undefined"&&window.innerWidth)||390;
 const vh=(typeof window!=="undefined"&&window.innerHeight)||700;
 const dim=document.createElement("div");dim.className="hs-dim";
 layer.appendChild(dim);
 const panel=document.createElement("div");
 panel.className="hs-panel"+(vh<920?" compact":"");
 panel.setAttribute("role","dialog");
 panel.setAttribute("aria-label","已選擇「"+card.zh+"」，拉去目的地或輕觸掣打出");
 panel.innerHTML=handSelPanelHtml(idx);
 layer.appendChild(panel);
 const clone=document.createElement("div");clone.className="hs-card";
 clone.setAttribute("data-zoom","card:"+id);
 clone.setAttribute("role","button");
 clone.setAttribute("aria-label","已選擇「"+card.zh+"」，拉去戰場打出，輕觸取消選擇，長按放大");
 clone.innerHTML='<img src="'+cardImg(card)+'" alt="'+esc(card.zh)+' 真卡圖">';
 layer.appendChild(clone);
 /* 浮起張卡要夠大睇得清技能，好似真係喺手上舉起咁 */
 const w=Math.min(160,Math.max(126,vw*0.40)),h=w*1.4;
 const panelH=panel.offsetHeight||120;
 const handTop=handR?handR.top:vh-170;
 const panelTop=Math.max(8,handTop-panelH-8);
 panel.style.top=panelTop+"px";
 const cx=fromR?fromR.left+fromR.width/2:vw/2;
 const left=Math.max(8,Math.min(vw-w-8,cx-w/2));
 const top=Math.max(8,panelTop-h-8);
 clone.style.width=w+"px";clone.style.left=left+"px";clone.style.top=top+"px";
 /* FLIP：由手牌原位升起放大到浮層位置，少少 overshoot 停低 */
 if(fromR&&animSpeed!=="instant"&&!fxReduced()&&typeof clone.animate==="function"){
  const dx=(fromR.left+fromR.width/2)-(left+w/2);
  const dy=(fromR.top+fromR.height/2)-(top+h/2);
  const s=Math.max(.3,(fromR.width||w)/w);
  clone.animate([
   {transform:"translate("+dx+"px,"+dy+"px) scale("+s+") rotate(-5deg)",opacity:.95},
   {transform:"translate(0px,-16px) scale(1.07) rotate(1.5deg)",opacity:1,offset:.66},
   {transform:"translate(0px,0px) scale(1) rotate(0deg)",opacity:1}],
   {duration:animMs(440),easing:"cubic-bezier(.2,1.25,.32,1)"})}}
function selectHandCard(idx){if(!G||!P(0))return;
 const id=P(0).hand[idx];if(!id)return;
 if(handSel&&handSel.idx===idx&&handSel.id===id){clearHandSel();render();return}
 handSel={idx,id};render();showHandSelOverlay()}
window.handSelCancel=function(){if(!handSel)return;clearHandSel();render()};
window.handSelConfirm=async function(choice,opts){opts=opts||{};
 if(!handSelValid()){clearHandSel();return}
 const idx=handSel.idx,id=handSel.id,card=CARDS[id];
 const cloneEl=typeof document!=="undefined"&&document.querySelector?
  document.querySelector("#handsel .hs-card"):null;
 /* 拖拽放手：飛行由放手位置接力，唔好跳返去浮起位置 */
 const fromRect=opts.fromRect||rectClone(fxRect(cloneEl))||playFromRect(0,id,{});
 clearHandSel();fxHideHandIdx=idx;
 const loc=typeof choice==="string"&&choice.startsWith("loc:")
  ?(choice.slice(4)==="base"?"base":Number(choice.slice(4))):undefined;
 const hideBf=typeof choice==="string"&&choice.startsWith("hide:")
  ?Number(choice.slice(5)):undefined;
 const isHide=choice==="hide"||hideBf!==undefined;
 if(onlineGuest()){
  /* 客人：即刻喺本機播飛行，操作以 intent 傳房主驗證執行 */
  if(isHide)fxPlayFlight(0,card,{kind:"hide",loc:hideBf,back:true,fromRect});
  else if(card.type==="spell")
   fxPlayFlight(0,card,{kind:"spell",label:"法術",hold:true,fromRect})
    .then(async h=>{await animSleep(950);fxSpellToTrash(0,card,h)});
  else fxPlayFlight(0,card,{kind:card.type,loc,fromRect,
   label:card.type==="gear"?"裝備":"召喚"});
  onlineSend({t:"intent",act:"playHand",idx,choice});
  render();
  setTimeout(()=>{if(fxHideHandIdx===idx){fxHideHandIdx=-1;render()}},
   Math.max(80,animMs(700)));
  return}
 if(busy||G.over||G.turn!==0||G.phase!=="main"){
  fxHideHandIdx=-1;render();return}
 busy=true;render();
 try{
  if(isHide)await hideCard(0,id,{fromRect,bf:hideBf});
  else await playCardFromHand(0,id,{loc,fromRect});
 }finally{busy=false;fxHideHandIdx=-1;render()}};
/* ===== 手牌拖拽出牌 =====
撳一下：浮起放大（上面 handSel 浮層，留喺手上睇技能），再撳目的地掣
打出（tap-tap 後備）。撳住拉：張卡放大跟手指／滑鼠走（傾斜＋陰影），
合法目的地（戰場／基地／法術中央施放區）發青光＋標籤，唔打得嘅
戰場／基地變暗；放喺合法位置，飛行卡由放手位置接力飛入目的地
（fxPlayFlight，正常速度 600ms）；放喺唔啱位或者取消，張卡飛返手牌
並講明原因。長按照樣放大睇詳情，唔會誤出牌。 */
let handDrag=null,handDragSuppressUntil=0;
function handDragLayer(){if(typeof document==="undefined"||!document.querySelector)return null;
 const l=document.querySelector("#handdrag");
 return l&&typeof l.appendChild==="function"&&l.style?l:null}
function handDropZones(idx,id){
 const p=P(0),card=CARDS[id];
 const myTurn=G.turn===0&&G.phase==="main"&&!G.over&&!busy;
 const afford=canAffordCard(p,card);
 const canHide=myTurn&&card.timing.includes("hidden")
  &&[0,1,2].some(i=>G.bfs[i]&&G.bfs[i].controller===0
   &&hiddenIds(p,i).length<(G.bfs[i].id==="ognbf278"?2:1));
 let reason="";
 if(G.over)reason="對局已結束";
 else if(busy)reason="正在處理，請稍候";
 else if(G.turn!==0||G.phase!=="main")reason="目前並非你的回合，暫時無法打出";
 else if(!afford&&!canHide)reason="費用不足：需要 "+cardCost(p,card)+" 能量"
  +(cardPowerCost(p,card)?" + "+cardPowerCost(p,card)+" 符能":"");
 const bfEls=document.querySelectorAll?document.querySelectorAll(".bfbox"):[];
 const zones=[];
 bfIdxs().forEach(i=>{const el=bfEls[i]||null;
  zones.push({zone:"bf",loc:i,el,rect:rectClone(fxRect(el)),
   label:BFS[G.bfs[i].id].zh,ok:false,choice:null,reason:"不可打到此處"})});
 const baseEl=document.querySelector('[data-base="0"]');
 zones.push({zone:"base",loc:"base",el:baseEl,rect:rectClone(fxRect(baseEl)),
  label:"基地",ok:false,choice:null,reason:"不可打到基地"});
 const matEl=document.querySelector(".mat");
 const matR=rectClone(fxRect(matEl));
 zones.push({zone:"centre",el:null,rect:matR?{
   left:matR.left+matR.width*0.10,top:matR.top+matR.height*0.16,
   width:matR.width*0.80,height:matR.height*0.52,
   right:matR.left+matR.width*0.90,bottom:matR.top+matR.height*0.68}:null,
  matRect:matR,label:"施放法術",ok:false,choice:null,reason:""});
 if(myTurn&&afford){
  if(card.type==="unit"){
   playLocOptions(0,card).forEach(o=>{
    const z=zones.find(z=>z.loc===o.loc);if(!z)return;
    z.ok=o.ok;z.choice=o.ok?"loc:"+o.loc:null;
    z.label=o.loc==="base"?"打出到基地":"打出到"+o.label;
    z.reason=o.ok?"":o.reason})}
  else if(card.type==="spell"){
   const z=zones.find(z=>z.zone==="centre");
   z.ok=true;z.choice="play";z.label="放手施放「"+card.zh+"」"}
  else{const z=zones.find(z=>z.zone==="base");
   z.ok=true;z.choice="play";z.label="打出裝備到基地"}}
 if(myTurn&&canHide&&!afford){
  bfIdxs().forEach(i=>{
   if(G.bfs[i].controller!==0
    ||hiddenIds(p,i).length>=(G.bfs[i].id==="ognbf278"?2:1))return;
   const z=zones.find(z=>z.loc===i);
   z.ok=true;z.choice="hide:"+i;z.label="暗藏到"+BFS[G.bfs[i].id].zh})}
 return{zones,reason,myTurn,afford}}
function handDragCleanup(d){
 if(d&&d.zones)d.zones.forEach(z=>{if(z.el&&z.el.classList){
  z.el.classList.remove("dropok","dropover");
  const tag=z.el.querySelector?z.el.querySelector(".droptag"):null;
  if(tag)tag.remove()}});
 if(typeof document!=="undefined"&&document.body&&document.body.classList)
  document.body.classList.remove("hand-dragging");
 const layer=handSelLayer();if(layer&&layer.classList)layer.classList.remove("dragging");
 const dl=handDragLayer();if(dl)dl.innerHTML="";
 document.querySelectorAll&&document.querySelectorAll(".handstrip .hcard2.dragsrc")
  .forEach(el=>el.classList&&el.classList.remove("dragsrc"))}
function handDragZoneAt(d,x,y){
 const inR=r=>r&&x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;
 /* 戰場／基地優先，法術就成個牌桌都算施放區 */
 const spot=d.zones.find(z=>z.zone!=="centre"&&inR(z.rect));
 if(spot)return spot;
 const centre=d.zones.find(z=>z.zone==="centre");
 if(centre&&centre.ok&&inR(centre.matRect))return centre;
 if(centre&&inR(centre.rect))return centre;
 return null}
function handDragTransform(d,x,y,tilt,scale){
 const cx=x,cy=y-26;
 return"translate("+(cx-d.w/2)+"px,"+(cy-(d.w*1.4)/2)+"px) rotate("
  +tilt+"deg) scale("+scale+")"}
function startHandDrag(d,x,y){
 const layer=handDragLayer();if(!layer)return false;
 const card=CARDS[d.id];
 const vw=(typeof window!=="undefined"&&window.innerWidth)||390;
 d.w=Math.min(158,Math.max(124,vw*0.40));
 d.active=true;
 handSel={idx:d.idx,id:d.id};
 const info=handDropZones(d.idx,d.id);
 d.zones=info.zones;d.reason=info.reason;d.hover=null;d.lastX=x;
 layer.innerHTML="";
 const centre=info.zones.find(z=>z.zone==="centre");
 if(centre&&centre.ok&&centre.rect){
  const c=document.createElement("div");c.className="dropcentre";
  c.textContent="放手施放法術";
  c.style.left=centre.rect.left+"px";c.style.top=centre.rect.top+"px";
  c.style.width=centre.rect.width+"px";c.style.height=centre.rect.height+"px";
  layer.appendChild(c);d.centreEl=c}
 const el=document.createElement("div");el.className="hd-card";
 el.style.width=d.w+"px";
 el.innerHTML='<img src="'+cardImg(card)+'" alt="">'
  +'<div class="hd-label">'+esc(card.zh)+'</div>';
 layer.appendChild(el);d.el=el;d.labelEl=el.querySelector(".hd-label");
 /* 由手牌原位升起：先貼住原位細卡，再彈去手指位置放大 */
 const home=d.homeRect;
 if(home&&animSpeed!=="instant"&&!fxReduced()){
  el.style.transition="transform .2s cubic-bezier(.2,1.3,.32,1)";
  el.style.transform=handDragTransform(d,
   home.left+home.width/2,home.top+home.height/2+26,-4,
   Math.max(.34,(home.width||d.w)/d.w));
  d.liftUntil=Date.now()+210;
  void el.offsetWidth; /* 逼瀏覽器記住起點，先有升起過渡 */
  requestAnimationFrame(()=>{if(d.el===el&&d.active)
   el.style.transform=handDragTransform(d,d.x||x,d.y||y,0,1.04)});
  setTimeout(()=>{if(d.el===el)el.style.transition=""},230)}
 else el.style.transform=handDragTransform(d,x,y,0,1.04);
 info.zones.forEach(z=>{if(z.ok&&z.el&&z.el.classList){
  z.el.classList.add("dropok");
  const tag=document.createElement("div");tag.className="droptag";
  tag.textContent=z.label;z.el.appendChild(tag)}});
 if(document.body&&document.body.classList)
  document.body.classList.add("hand-dragging");
 const selLayer=handSelLayer();
 if(selLayer&&selLayer.classList)selLayer.classList.add("dragging");
 const src=document.querySelectorAll?
  document.querySelectorAll(".handstrip .hcard2")[d.idx]:null;
 if(src&&src.classList)src.classList.add("dragsrc");
 moveHandDrag(d,x,y);
 return true}
function moveHandDrag(d,x,y){
 if(!d.active||!d.el)return;
 d.x=x;d.y=y;
 const tilt=Math.max(-13,Math.min(13,(x-(d.lastX===undefined?x:d.lastX))*0.9));
 d.lastX=x;
 const zone=handDragZoneAt(d,x,y);
 d.hover=zone;
 d.zones.forEach(z=>{if(z.el&&z.el.classList)
  z.el.classList.toggle("dropover",z===zone&&z.ok)});
 if(d.centreEl&&d.centreEl.classList)
  d.centreEl.classList.toggle("over",!!zone&&zone.zone==="centre"&&zone.ok);
 const bad=!!zone&&!zone.ok;
 if(d.el.classList)d.el.classList.toggle("bad",bad);
 if(d.labelEl)d.labelEl.textContent=zone
  ?(zone.ok?zone.label:(zone.reason||d.reason||"無法在此處打出"))
  :(d.reason||"拉去發光位置放手");
 if(!(d.liftUntil&&Date.now()<d.liftUntil))
  d.el.style.transform=handDragTransform(d,x,y,tilt,zone&&zone.ok?1.12:1.04)}
function flyBackHandDrag(d,msg){
 const home=d.homeRect,el=d.el;
 const finish=()=>{handDragCleanup(d);handDrag=null;
  clearHandSel();render();if(msg)showToast(msg)};
 if(!el||!home||animSpeed==="instant"||fxReduced()
  ||typeof el.animate!=="function"){finish();return}
 const cur=handDragTransform(d,d.x,d.y,0,1.04);
 const back=handDragTransform(d,home.left+home.width/2,
  home.top+home.height/2+26,-3,Math.max(.34,(home.width||d.w)/d.w));
 const anim=el.animate([
  {transform:cur,opacity:1},
  {transform:handDragTransform(d,(d.x+home.left+home.width/2)/2,
    Math.min(d.y,home.top)-40,3,1.08),opacity:1,offset:.45},
  {transform:back,opacity:.96}],
  {duration:animMs(440),easing:"cubic-bezier(.3,.8,.3,1)",fill:"forwards"});
 let done=false;const once=()=>{if(!done){done=true;finish()}};
 if(anim)anim.onfinish=once;
 setTimeout(once,animMs(440)+160)}
function endHandDrag(d,x,y,cancelled){
 clearTimeout(d.lpTimer);
 handDragSuppressUntil=Date.now()+600;
 if(d.longPressed){handDrag=null;return}
 if(!d.active){
  handDrag=null;
  if(cancelled)return;
  if(d.fromRaised)handSelCancel();
  else selectHandCard(d.idx);
  return}
 const zone=cancelled?null:handDragZoneAt(d,x,y);
 if(zone&&zone.ok&&zone.choice){
  const fromRect={left:x-d.w/2,top:y-26-(d.w*1.4)/2,width:d.w,
   height:d.w*1.4,right:x+d.w/2,bottom:y-26+(d.w*1.4)/2};
  const choice=zone.choice;
  handDragCleanup(d);handDrag=null;
  handSelConfirm(choice,{fromRect});
  return}
 const msg=cancelled?null
  :(zone?(zone.reason||d.reason):d.reason)
   ||"拉去發光的戰場／基地放手先打得出";
 flyBackHandDrag(d,msg)}
if(typeof document!=="undefined"&&typeof document.addEventListener==="function"){
 document.addEventListener("pointerdown",e=>{
  const t=e.target;
  const raised=t&&t.closest?t.closest("#handsel .hs-card"):null;
  const handEl=t&&t.closest?t.closest(".handstrip .hcard2"):null;
  if(!raised&&!handEl)return;
  if(view!=="game"||!G||handDrag)return;
  if(e.button!==undefined&&e.button!==0)return;
  const idx=raised?(handSel?handSel.idx:-1)
   :Number(handEl.getAttribute("data-hidx"));
  const id=P(0)&&P(0).hand[idx];
  if(!id)return;
  e.preventDefault();e.stopPropagation();
  const homeEl=handEl||(document.querySelectorAll?
   document.querySelectorAll(".handstrip .hcard2")[idx]:null);
  const homeRect=rectClone(fxRect(homeEl||raised));
  const d={pointerId:e.pointerId,idx,id,fromRaised:!!raised,
   startX:e.clientX,startY:e.clientY,x:e.clientX,y:e.clientY,
   active:false,longPressed:false,homeRect,el:null,zones:[]};
  handDrag=d;
  d.lpTimer=setTimeout(()=>{if(handDrag===d&&!d.active){
   d.longPressed=true;handDragSuppressUntil=Date.now()+700;
   showZoom("card",id)}},500);
 },true);
 document.addEventListener("pointermove",e=>{
  const d=handDrag;
  if(!d||e.pointerId!==d.pointerId||d.longPressed)return;
  if(!d.active){
   if(Math.hypot(e.clientX-d.startX,e.clientY-d.startY)<11)return;
   clearTimeout(d.lpTimer);
   if(!startHandDrag(d,e.clientX,e.clientY)){handDrag=null;return}}
  e.preventDefault();
  moveHandDrag(d,e.clientX,e.clientY);
 },{passive:false});
 const handDragUp=e=>{
  const d=handDrag;
  if(!d||e.pointerId!==d.pointerId)return;
  endHandDrag(d,e.clientX,e.clientY,e.type==="pointercancel")};
 document.addEventListener("pointerup",handDragUp,true);
 document.addEventListener("pointercancel",handDragUp,true);
 document.addEventListener("click",e=>{
  if(Date.now()<handDragSuppressUntil&&e.target&&e.target.closest
   &&e.target.closest(".handstrip .hcard2,#handsel .hs-card")){
   e.stopPropagation();e.preventDefault()}},true);
 document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){
   if(handDrag&&handDrag.active){endHandDrag(handDrag,handDrag.x,handDrag.y,true)}
   else if(handSel)handSelCancel();
   return}
  const el=e.target&&e.target.closest?e.target.closest(".handstrip .hcard2"):null;
  if(el&&(e.key==="Enter"||e.key===" ")){
   e.preventDefault();selectHandCard(Number(el.getAttribute("data-hidx")))}})}
function bfMight(bi,pi){
const ctx=G.combat&&G.combat.bf===bi?(G.combat.attacker===pi?"atk":"def"):null;
return bfUnits(bi,pi).reduce((s,u)=>s+might(u,ctx),0)}
function bfContested(bi){return bfUnits(bi,0).length>0&&bfUnits(bi,1).length>0}
function hintState(){if(!G)return null;
const foe=oppLabel(); /* oppLabel 已 escape，可安全入 HTML */
if(G.over)return{phase:"對局結束",main:"對局結束，輕觸「再來一局」或返回大廳。",cls:""};
const f=G.focus;
if(f&&(f.kind==="showdown"||f.kind==="reaction"||f.kind==="chain")){
const bfName=f.bf!==undefined&&f.bf!==null&&G.bfs[f.bf]?BFS[G.bfs[f.bf].id].zh:"";
const mine=f.holder===0;
const what=f.kind==="showdown"?"法術對決":f.kind==="reaction"?"反應窗口":"連鎖";
const endWhat=f.kind==="showdown"?"結束對決、結算戰鬥":"結算";
let main;
if(mine)main="<b>你持有焦點</b>：打出行動／反應牌，或輕觸「傳遞焦點」給"+foe+"。"
+(f.passes?"對方已經傳遞，你再傳遞就會"+endWhat+"。":"");
else main="<b>焦點在"+foe+"手</b>：請等待對手出牌或交回焦點。"
+(f.passes?"你已經傳遞，該單位再傳遞就會"+endWhat+"。":"");
const stack=f.kind==="showdown"&&f.bf!==undefined&&f.bf!==null
?bfName+" 你 "+bfMight(f.bf,0)+" vs "+foe+" "+bfMight(f.bf,1)
:(f.stack?"「"+f.stack+"」結算前":null);
return{phase:what+(bfName?"・"+bfName:""),main,cls:"focus"+(mine?"":" foe"),
stack,focus:f}}
if(G.phase==="setup")return{phase:"起手換牌",main:"選擇最多2張放到一旁換走，或保留手牌開始對局。",cls:""};
if(G.phase==="beginning"||G.phase==="start")
return{phase:"起始階段",
main:(G.turn===0?"<b>你</b>回合":"<b>"+foe+"</b>回合")+"開始：喚醒、據守計分、導引符文、抽牌。",
cls:G.turn===0?"":"foe"};
if(G.turn!==0)return{phase:"主階段",
main:"<b>"+foe+"</b>正在行動，請留意對手打出的卡牌；當對方進入我方控制的戰場時，將展開法術對決。請留意焦點的轉移。",
cls:"foe"};
const sel=[...selectedUnits].map(unitByUid).filter(Boolean);
if(sel.length)return{phase:"主階段・移動",
main:"已選 <b>"+sel.length+" 名單位</b>（總戰力 "+sel.reduce((t,u)=>t+might(u,"atk"),0)
+"）：輕觸發光的戰場／基地移動，入有人的戰場會開法術對決。",cls:""};
const p=P(0);
const playable=p.hand.filter(id=>canAffordCard(p,CARDS[id])).length;
const ready=p.units.filter(u=>u.ready).length;
const parts=[];
if(playable)parts.push("<b>"+playable+" 張手牌</b>可打出（以青光標示）");
if(ready)parts.push("<b>"+ready+" 名活躍單位</b>可移動（輕觸單位選擇）");
if(!parts.length)parts.push("沒有可打出的手牌、無單位可移動，可以<b>結束回合</b>");
return{phase:"主階段・你的回合",main:parts.join("；")+"。",cls:""}}
function hintBarHtml(){const h=hintState();if(!h)return"";
const f=h.focus;
const dots=f?'<span class="focusdots" title="焦點持有者（左：對手，右：你）">'
+'<i class="'+(f.holder===1?"on foe":"")+(f.passedBy===1?" passed":"")+'"></i>'
+'<i class="'+(f.holder===0?"on me":"")+(f.passedBy===0?" passed":"")+'"></i></span>':"";
return '<div class="hintbar '+h.cls+'" role="status" aria-live="polite">'
+'<span class="hphase">'+esc(h.phase)+'</span>'+dots
+'<span class="hmain">'+h.main+'</span>'
+(h.stack?'<span class="hstack">堆疊：'+esc(h.stack)+'</span>':"")
+'<button class="hspeed" onclick="cycleAnimSpeed()" title="動畫速度：慢／正常／快／即時" aria-label="動畫速度，目前'+animSpeedLabel()+'">動畫・'+animSpeedLabel()+'</button></div>'}

function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function cloneDeck(d){return JSON.parse(JSON.stringify(d))}
function deckCount(d){return Object.values(d.cards).reduce((a,b)=>a+b,0)}
function sideCount(d){return Object.values(d.side||{}).reduce((a,b)=>a+b,0)}
function domChips(ds){return ds.map(d=>`<span class="dom d-${d}">${DOM[d]}</span>`).join("")}
function log(msg){if(!G)return;G.log.unshift(msg);const el=$("#log");if(el){el.innerHTML=G.log.map(x=>`<div>${x}</div>`).join("");lastLogHtml=null}const tk=$("#ablatest");if(tk)tk.textContent=stripTags(msg)}
function showModal(html){$("#modal").innerHTML=`<div class="modalbg"><div class="modal">${html}</div></div>`}
function closeModal(){$("#modal").innerHTML="";if(modalResolve){const r=modalResolve;modalResolve=null;r(null)}}
function ask(html){return new Promise(res=>{modalResolve=res;showModal(html)})}
function answer(v){
 try{const m=document.querySelector(".modal");if(m)window._modalScroll=m.scrollTop}catch(e){}
 if(typeof online!=="undefined"&&online&&online.role==="guest"&&online.remotePromptId!=null&&!online.localPrompt){
  const id=online.remotePromptId;online.remotePromptId=null;$("#modal").innerHTML="";
  onlineSend({t:"answer",id,value:v});return}
 if(typeof online!=="undefined"&&online)online.localPrompt=false;
 const r=modalResolve;modalResolve=null;$("#modal").innerHTML="";if(r)r(v)}
/* 線上對戰：邊個玩家做決定就問邊個。房主跑引擎，客人嘅彈窗經 WebRTC 轉發，
   客人手牌之類嘅選擇唔會喺房主畫面出現。whoOf 令 log 用玩家名而唔係「你/AI」。 */
function whoOf(p){return (p&&p.displayName)?esc(p.displayName):(p&&p.isAI?"AI":"你")}
function oppLabel(){if(typeof tutorial!=="undefined"&&tutorial)return "陪練蓋倫";
 /* 對手名係遠端輸入：回傳前一律 escape，插去邊個 HTML/屬性位都安全
    （入嚟嗰陣已 cleanName，呢度再封多層） */
 return esc((typeof online!=="undefined"&&online&&online.oppName)?online.oppName:"AI")}
function isRemotePi(pi){return typeof online!=="undefined"&&online&&online.role==="host"&&pi===1&&online.inMatch}
function askP(pi,html){if(isRemotePi(pi))return remoteAsk(html);return ask(html)}
/* 遠端 prompt 按鈕：只解析消毒器驗證過嘅固定動作，唔用 eval／唔執行對方 handler */
if(typeof document!=="undefined"&&document.addEventListener)
 document.addEventListener("click",e=>{
  const el=e.target&&e.target.closest?e.target.closest("[data-ract]"):null;
  if(!el)return;
  const act=el.getAttribute("data-ract")||"";
  let m=act.match(/^mullToggle\(this,(\d+)\)$/);
  if(m){if(typeof mullToggle==="function")mullToggle(el,Number(m[1]));return}
  if(act==="mullConfirm()"){if(typeof mullConfirm==="function")mullConfirm();return}
  m=act.match(/^answer\((null|true|false|-?\d+|'([A-Za-z0-9_:.\- ]*)')\)$/);
  if(!m)return;
  const v=m[2]!==undefined?m[2]:m[1]==="null"?null:m[1]==="true"?true:m[1]==="false"?false:Number(m[1]);
  answer(v)});
function showToastP(pi,msg){if(isRemotePi(pi)){onlineSend({t:"toast",msg});return}showToast(msg)}

/* ===== 2.5D 真卡圖企牌演出（全張卡圖企牌；只做演出，唔改規則） =====
   觸發：對決開場、戰鬥結算、傳奇異能、英雄登場、專屬法術/裝備、征服成功、據守成功。
   撳任何位置／跳過掣／Esc 即刻跳過；頂欄可開關；WebGL 唔可用自動退回 2D 橫幅，永不阻礙對局。 */
let csEnabled=true,csQueue=Promise.resolve(),csRenderer=null,csWebglFailed=false;
const CS_COL={Fury:0xe0524d,Calm:0x3fae6a,Mind:0x4d9de0,Body:0xe08a3c,Chaos:0x9b6dd6,Order:0xd8b93c};
const CS_HEX={Fury:"#e0524d",Calm:"#3fae6a",Mind:"#4d9de0",Body:"#e08a3c",Chaos:"#9b6dd6",Order:"#d8b93c"};
function csReduced(){try{return !!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)}catch(e){return false}}
let csEnvTex=null,csShadowTex=null;
function csApplyEnv(renderer,scene){try{
 if(!csEnvTex&&THREE.RoomEnvironment&&THREE.PMREMGenerator){
  const pm=new THREE.PMREMGenerator(renderer);
  csEnvTex=pm.fromScene(new THREE.RoomEnvironment(),0.04).texture;pm.dispose()}
 if(csEnvTex){scene.environment=csEnvTex;
  if("environmentIntensity" in scene)scene.environmentIntensity=0.5}}catch(e){}}
function csSoftShadowTex(){if(csShadowTex)return csShadowTex;
 const c=document.createElement("canvas");c.width=c.height=128;
 const x=c.getContext("2d"),gr=x.createRadialGradient(64,64,4,64,64,62);
 gr.addColorStop(0,"rgba(0,0,0,.85)");gr.addColorStop(0.55,"rgba(0,0,0,.42)");
 gr.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=gr;x.fillRect(0,0,128,128);
 csShadowTex=new THREE.CanvasTexture(c);return csShadowTex}
function csCanShow(){return csEnabled&&typeof window!=="undefined"&&!!window.innerWidth&&
 typeof document!=="undefined"&&!!document.body&&typeof document.body.appendChild==="function"&&
 typeof document.querySelector==="function"&&!!document.querySelector("#cutscene")}

/* ===== 原創 LoL 風背景音樂＋音效（WebAudio 即時合成，唔用任何官方音軌） =====
   史詩管弦電子風：弦樂墊＋鋼琴琶音＋低鼓，D 小調進行；音效全合成。
   用戶第一次撳掣先啟動（跟手機 autoplay 規則），頂欄／主頁可調音量或靜音。 */
let auCtx=null,auMaster=null,auMusic=null,auSfx=null,auVerb=null,auNoiseBuf=null;
let auVol=2; /* 2=高 1=低 0=靜音 */
let auStep=0,auNextT=0,auTimer=null,auIntensity=0.45;
const AU_VOL=[0,0.45,1];
function auLabel(){return auVol===2?"音量：高":auVol===1?"音量：低":"靜音"}
window.toggleAudio=function(){auVol=(auVol+2)%3;auInit();
 if(auMaster)auMaster.gain.setTargetAtTime(AU_VOL[auVol],auCtx.currentTime,0.05);
 showToast(auVol===0?"已靜音":"音樂同音效"+auLabel());render()};
function auInit(){
 if(auCtx){if(auCtx.state==="suspended")auCtx.resume();return true}
 try{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
  auCtx=new AC();
  auMaster=auCtx.createGain();auMaster.gain.value=AU_VOL[auVol];
  const comp=auCtx.createDynamicsCompressor();
  auMaster.connect(comp);comp.connect(auCtx.destination);
  auMusic=auCtx.createGain();auMusic.gain.value=0.5;auMusic.connect(auMaster);
  auSfx=auCtx.createGain();auSfx.gain.value=0.9;auSfx.connect(auMaster);
  /* 生成式混響 */
  auVerb=auCtx.createConvolver();
  const len=Math.floor(auCtx.sampleRate*2.2),imp=auCtx.createBuffer(2,len,auCtx.sampleRate);
  for(let ch=0;ch<2;ch++){const d=imp.getChannelData(ch);
   for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
  auVerb.buffer=imp;
  const verbGain=auCtx.createGain();verbGain.gain.value=0.5;
  auVerb.connect(verbGain);verbGain.connect(auMaster);
  auNoiseBuf=auCtx.createBuffer(1,auCtx.sampleRate,auCtx.sampleRate);
  const nd=auNoiseBuf.getChannelData(0);
  for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
  auNextT=auCtx.currentTime+0.08;auStep=0;
  auTimer=setInterval(auSchedule,90);
  return true;
 }catch(e){return false}}
function auSend(node,wet){node.connect(auSfx);
 if(wet>0){const g=auCtx.createGain();g.gain.value=wet;node.connect(g);g.connect(auVerb)}}
function auTone(freq,t0,dur,type,vol,slideTo,dest,wet){
 const o=auCtx.createOscillator(),g=auCtx.createGain();
 o.type=type||"sine";o.frequency.setValueAtTime(freq,t0);
 if(slideTo)o.frequency.exponentialRampToValueAtTime(Math.max(20,slideTo),t0+dur);
 g.gain.setValueAtTime(0,t0);
 g.gain.linearRampToValueAtTime(vol,t0+Math.min(0.02,dur*0.2));
 g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
 o.connect(g);
 if(dest){g.connect(dest);if(wet){const wg=auCtx.createGain();wg.gain.value=wet;g.connect(wg);wg.connect(auVerb)}}
 else auSend(g,wet||0);
 o.start(t0);o.stop(t0+dur+0.05)}
function auNoise(t0,dur,vol,filterFreq,type,wet){
 const src=auCtx.createBufferSource();src.buffer=auNoiseBuf;src.loop=true;
 const f=auCtx.createBiquadFilter();f.type=type||"bandpass";f.frequency.value=filterFreq;f.Q.value=0.8;
 const g=auCtx.createGain();
 g.gain.setValueAtTime(vol,t0);
 g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
 src.connect(f);f.connect(g);auSend(g,wet||0);
 src.start(t0);src.stop(t0+dur+0.05)}
/* 背景音樂排程：92 BPM，每小節一和弦 Dm–B♭–F–C（原創進行） */
const AU_CHORDS=[
 {root:73.42,pad:[146.83,174.61,220,293.66],arp:[293.66,349.23,440,587.33,440,349.23]},
 {root:58.27,pad:[116.54,146.83,174.61,233.08],arp:[233.08,293.66,349.23,466.16,349.23,293.66]},
 {root:87.31,pad:[174.61,220,261.63,349.23],arp:[349.23,440,523.25,698.46,523.25,440]},
 {root:65.41,pad:[130.81,164.81,196,261.63],arp:[261.63,329.63,392,523.25,392,329.63]}];
function auSchedule(){
 if(!auCtx||auVol===0){if(auCtx)auNextT=Math.max(auNextT,auCtx.currentTime+0.05);return}
 const spb=60/92/2; /* 八分音符 */
 while(auNextT<auCtx.currentTime+0.28){
  const t=auNextT,step=auStep%32,bar=Math.floor(auStep/8)%4,ch=AU_CHORDS[bar];
  const inten=auIntensity;
  if(step%8===0){ /* 弦樂墊 */
   ch.pad.forEach(fr=>{[-4,4].forEach(det=>{
    const o=auCtx.createOscillator(),g=auCtx.createGain(),f=auCtx.createBiquadFilter();
    o.type="sawtooth";o.frequency.value=fr;o.detune.value=det;
    f.type="lowpass";f.frequency.value=900+inten*700;
    g.gain.setValueAtTime(0,t);
    g.gain.linearRampToValueAtTime(0.028+inten*0.02,t+0.7);
    g.gain.setValueAtTime(0.028+inten*0.02,t+spb*8-0.6);
    g.gain.linearRampToValueAtTime(0,t+spb*8+0.15);
    o.connect(f);f.connect(g);g.connect(auMusic);
    const wg=auCtx.createGain();wg.gain.value=0.6;g.connect(wg);wg.connect(auVerb);
    o.start(t);o.stop(t+spb*8+0.2)})});
   auTone(ch.root,t,spb*8,"triangle",0.16,null,auMusic,0.15); /* 低音根音 */
  }
  if(step%2===0){ /* 鋼琴式琶音 */
   const fr=ch.arp[(step/2)%6];
   auTone(fr,t,0.55,"triangle",0.05+inten*0.035,null,auMusic,0.5);
   auTone(fr*2,t,0.3,"sine",0.016,null,auMusic,0.5);
  }
  if(inten>0.55){ /* 戰鬥鼓：低鼓＋軍鼓噪聲 */
   if(step%8===0||step%8===3||step%8===6)
    auTone(120,t,0.22,"sine",0.22*inten,42,auMusic,0.1);
   if(step%8===2||step%8===6){
    const src=auCtx.createBufferSource();src.buffer=auNoiseBuf;src.loop=true;
    const f=auCtx.createBiquadFilter();f.type="highpass";f.frequency.value=1400;
    const g=auCtx.createGain();g.gain.setValueAtTime(0.05*inten,t);
    g.gain.exponentialRampToValueAtTime(0.0001,t+0.13);
    src.connect(f);f.connect(g);g.connect(auMusic);src.start(t);src.stop(t+0.16)}
  }
  auStep++;auNextT+=spb;
 }
}
/* 音效 */
function sfx(name){
 if(auVol===0||!auCtx||auCtx.state!=="running")return;
 const t=auCtx.currentTime+0.01;
 try{
  if(name==="click"){auTone(1250,t,0.07,"triangle",0.06,900,null,0.15);
   auNoise(t,0.04,0.025,3200,"highpass",0)}
  else if(name==="summon"){auNoise(t,0.5,0.1,500,"bandpass",0.4);
   [293.66,440,587.33,880].forEach((fr,i)=>auTone(fr,t+i*0.07,0.6,"triangle",0.09,null,null,0.6));
   auTone(73.42,t,0.7,"sine",0.16,146.83,null,0.3)}
  else if(name==="spell"){auNoise(t,0.45,0.12,2400,"bandpass",0.5);
   auTone(880,t,0.45,"sawtooth",0.035,1760,null,0.6);
   auTone(1320,t+0.12,0.4,"triangle",0.07,660,null,0.6)}
  else if(name==="gear"){auTone(520,t,0.16,"square",0.045,380,null,0.3);
   auNoise(t,0.12,0.07,2600,"highpass",0.2);
   auTone(780,t+0.09,0.25,"triangle",0.07,null,null,0.4)}
  else if(name==="whoosh"){auNoise(t,0.4,0.14,900,"bandpass",0.3);
   auTone(220,t,0.35,"sine",0.05,90,null,0.2)}
  else if(name==="hit"){auTone(150,t,0.28,"sine",0.32,45,null,0.25);
   auNoise(t,0.2,0.2,700,"lowpass",0.2);
   auNoise(t,0.09,0.12,3400,"highpass",0.3);
   auTone(196,t,0.4,"sawtooth",0.05,98,null,0.4)}
  else if(name==="death"){auTone(392,t,0.7,"triangle",0.1,130,null,0.7);
   auNoise(t,0.6,0.08,420,"lowpass",0.5);
   auTone(98,t+0.08,0.8,"sine",0.14,49,null,0.5)}
  else if(name==="conquer"){[293.66,369.99,440,587.33,739.99].forEach((fr,i)=>{
    auTone(fr,t+i*0.11,0.85,"sawtooth",0.045,null,null,0.7);
    auTone(fr/2,t+i*0.11,0.85,"triangle",0.09,null,null,0.5)});
   auTone(73.42,t,1.1,"sine",0.2,null,null,0.4);
   auNoise(t+0.44,0.5,0.06,5200,"highpass",0.6)}
  else if(name==="hold"){[587.33,880,1174.66].forEach((fr,i)=>
    auTone(fr,t+i*0.13,1.0,"sine",0.09,null,null,0.85));
   auTone(293.66,t,1.2,"triangle",0.07,null,null,0.7)}
  else if(name==="skill"){auTone(196,t,0.7,"sawtooth",0.05,784,null,0.6);
   auNoise(t,0.7,0.1,1600,"bandpass",0.6);
   auTone(1174.66,t+0.42,0.7,"triangle",0.1,null,null,0.8)}
  else if(name==="turn"){auTone(587.33,t,0.35,"triangle",0.07,null,null,0.6);
   auTone(880,t+0.13,0.5,"triangle",0.07,null,null,0.6)}
  else if(name==="turnFoe"){auTone(440,t,0.35,"triangle",0.05,null,null,0.6);
   auTone(349.23,t+0.13,0.5,"triangle",0.05,null,null,0.6)}
  else if(name==="victory"){[293.66,440,587.33,880,1174.66,880,1174.66].forEach((fr,i)=>{
    auTone(fr,t+i*0.16,1.1,"sawtooth",0.05,null,null,0.8);
    auTone(fr/2,t+i*0.16,1.1,"triangle",0.1,null,null,0.6)});
   auTone(73.42,t,1.8,"sine",0.22,null,null,0.5)}
  else if(name==="defeat"){[440,349.23,293.66,220].forEach((fr,i)=>{
    auTone(fr,t+i*0.3,1.0,"triangle",0.1,null,null,0.8);
    auTone(fr/2,t+i*0.3,1.0,"sine",0.09,null,null,0.6)});
   auTone(73.42,t+0.9,1.6,"sine",0.16,55,null,0.6)}
 }catch(e){}}
if(typeof document!=="undefined"&&document.addEventListener){
 document.addEventListener("pointerdown",e=>{
  auInit();
  const el=e.target&&e.target.closest?e.target.closest("button,.ucard,.hcard2,.legendpick"):null;
  if(el)sfx("click");
 },true);
}

window.toggleCutscene=function(){csEnabled=!csEnabled;
 if(document.body&&document.body.classList)document.body.classList.toggle("no3d",!csEnabled);
 showToast(csEnabled?"半3D牌桌＋2.5D企牌已開啟":"企牌已關閉（平面牌桌，戰鬥直接結算）");render();boardSync()};
function csFig(u,ctx,dmg,dies){const c=u.token?null:CARDS[u.cardId];
 const dom=c?c.domains[0]:P(u.owner).legend.domains[0];
 return{name:unitName(u),en:c?c.en:unitName(u),cardId:c?c.id:"token",type:c?c.type:"unit",
  code:c?c.code:"",might:Math.max(0,might(u,ctx)),domain:dom,
  domain2:c&&c.domains[1]?c.domains[1]:P(u.owner).legend.domains[1],
  owner:u.owner,champion:!!(c&&c.tags.includes(P(u.owner).legend.champ)),
  legendChamp:P(u.owner).legend.champ,tags:c?c.tags:[],token:!!u.token,
  tokenKind:u.token||null,stunned:!!u.stunned,dmg:dmg||0,dies:!!dies}}
function csLegendFig(pi){const l=P(pi).legend;
 return{name:l.zh,en:l.en,cardId:"legend:"+l.id,type:"legend",code:l.code,might:6,
  domain:l.domains[0],domain2:l.domains[1],owner:pi,champion:true,legend:true,
  legendChamp:l.champ,tags:[l.champ],dmg:0,dies:false}}
function csCardFig(pi,card){return{name:card.zh,en:card.en,cardId:card.id,type:card.type,code:card.code,
 might:Math.max(3,card.might||5),domain:card.domains[0],
 domain2:card.domains[1]||P(pi).legend.domains[1],owner:pi,champion:card.type==="unit",
 legendChamp:P(pi).legend.champ,tags:card.tags||[],dmg:0,dies:false}}
function csHeroFig(pi){const champ=P(pi).units.find(u=>!u.token&&CARDS[u.cardId].tags.includes(P(pi).legend.champ));
 return champ?csFig(champ):csLegendFig(pi)}
const EB_KINDS={skill:1,legend:1,champion:1,conquer:1,hold:1};
function playCutscene(spec){sfx(spec.kind==="combat"||spec.kind==="showdown"?"whoosh":spec.kind==="conquer"?"conquer":spec.kind==="hold"?"hold":"skill");
 if(animSpeed==="instant")return Promise.resolve(); /* 即時檔：跳過過場，結果照入 log 同浮動分數 */
 if(!csCanShow())return Promise.resolve();
 csQueue=csQueue.then(()=>EB_KINDS[spec.kind]?ebRun(spec):csRun(spec)).catch(()=>{});return csQueue}
/* 事件橫幅：圖標＋清晰文字，唔遮牌桌；撳任何位置／Esc 即跳過 */
const EB_ICONS={
 conquer:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l11 11"/><path d="M20 4L9 15"/><path d="M14.5 14.5L19 19"/><path d="M9.5 14.5L5 19"/><path d="M17.5 12.5l2 2"/><path d="M6.5 12.5l-2 2"/></svg>',
 hold:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 2.6v5.2c0 4.6-3 7.8-7 9.7-4-1.9-7-5.1-7-9.7V5.6z"/><path d="M9 11.6l2.2 2.2L15.4 9.4"/></svg>',
 skill:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z"/><path d="M18.6 15.8l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/></svg>',
 legend:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17.5h16"/><path d="M5 17.5L3.8 8.2 9 12l3-6.4L15 12l5.2-3.8L19 17.5z"/></svg>',
 champion:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 2.6v5.2c0 4.6-3 7.8-7 9.7-4-1.9-7-5.1-7-9.7V5.6z"/><path d="M12 7v7"/><path d="M9.4 9.6h5.2"/></svg>'};
function ebRun(spec){return new Promise(resolve=>{
 const ov=document.querySelector("#eventbanner");
 if(!ov||!csEnabled){resolve();return}
 const accent=spec.kind==="conquer"?"#f0d9a0":spec.kind==="hold"?"#37e0d4":
  (spec.left&&spec.left[0]?CS_HEX[spec.left[0].domain]:"#c8aa6e");
 const title=spec.kind==="conquer"?"征服戰場":spec.kind==="hold"?"據守戰場":(spec.title||"");
 const sub=spec.kind==="conquer"||spec.kind==="hold"?(spec.result||spec.subtitle||""):
  spec.kind==="legend"?(spec.result||spec.subtitle||""):(spec.subtitle||spec.result||"");
 const chips=(spec.kind==="conquer"||spec.kind==="hold")?(spec.left||[]).slice(0,5):[];
 /* 停留夠耐先睇得清：征服/據守 3.2 秒起、技能/傳奇/英雄 2.8 秒起，
    文字愈長／單位愈多再加，封頂 3.8 秒；撳任何位置即跳過，多個橫幅經 csQueue 逐個排隊顯示。
    減少動態模式都保留足夠閱讀時間，只係唔做淡入淡出動畫。 */
  const dur=Math.min(5400,Math.round(Math.min(3800,(spec.kind==="conquer"||spec.kind==="hold"?3200:2800)
+Math.min(700,Math.max(0,sub.length-16)*30+chips.length*100))*animFactor()));
 ov.style.setProperty("--eb-accent",accent);
 ov.innerHTML=`<div class="eb-wrap"><div class="eb-row"><div class="eb-icon">${EB_ICONS[spec.kind]||EB_ICONS.skill}</div>
  <div class="eb-main"><div class="eb-kind">${esc(spec.kindLabel||"")}</div>
  <div class="eb-title">${esc(title)}</div>
  ${sub?`<div class="eb-sub">${esc(sub)}</div>`:""}
  ${chips.length?`<div class="eb-chips">${chips.map(f=>`<span class="eb-chip">${esc(f.name)} <b>${f.might}</b></span>`).join("")}</div>`:""}
  </div>
  ${spec.scoreDelta?`<div class="eb-score"><b>+${spec.scoreDelta}</b><span>分</span></div>`:""}
  </div><div class="eb-foot"><div class="eb-progress"><i style="animation-duration:${dur}ms"></i></div>
  <div class="eb-hint">輕觸任何位置跳過</div></div></div>`;
 ov.className="on";ov.setAttribute("aria-hidden","false");
 let done=false,timer=0,outTimer=0;
 const finish=()=>{if(done)return;done=true;
  clearTimeout(timer);clearTimeout(outTimer);
  ov.removeEventListener("pointerdown",onTap);
  document.removeEventListener("keydown",onKey,true);
  ov.className="";ov.innerHTML="";ov.setAttribute("aria-hidden","true");resolve()};
 const dismiss=()=>{if(done)return;ov.classList.add("out");
  clearTimeout(timer);outTimer=setTimeout(finish,csReduced()?60:360)};
 const onTap=()=>dismiss();
 const onKey=e=>{if(e.key==="Escape"||e.key===" "||e.key==="Enter"){e.preventDefault();dismiss()}};
 ov.addEventListener("pointerdown",onTap);
 document.addEventListener("keydown",onKey,true);
 timer=setTimeout(dismiss,dur);
})}
const csClamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const csSmooth=v=>{v=csClamp(v,0,1);return v*v*(3-2*v)};
const csLerp=(a,b,t)=>a+(b-a)*t;
function csOverlayHtml(spec){
 const chip=f=>`<span class="cs-chip">${esc(f.name)} <b>${f.might}</b>${f.stunned?"・暈眩":""}</span>`;
 const left=(spec.left||[]),right=(spec.right||[]);
 return `<div class="cs-stage"></div><div class="cs-bar top"></div><div class="cs-bar bottom"></div>
 <div class="cs-head"><span class="cs-kind">${esc(spec.kindLabel||"")}</span>
 <div class="cs-title">${esc(spec.title||"")}</div>
 ${spec.subtitle?`<div class="cs-sub">${esc(spec.subtitle)}</div>`:""}</div>
 <div class="cs-labels"></div>
 ${spec.scoreDelta?`<div class="cs-score">+${spec.scoreDelta}</div>`:""}
 ${spec.result?`<div class="cs-result">${esc(spec.result)}</div>`:""}
 <div class="cs-foot"><div class="cs-side left">${left.map(chip).join("")}</div>
 ${right.length?`<div class="cs-vs">VS</div><div class="cs-side right">${right.map(chip).join("")}</div>`:""}</div>
 <div class="cs-actions"><button type="button" class="cs-off">關閉企牌</button>
 <button type="button" class="cs-skip">跳過 ▸</button></div>
 <div class="cs-hint">輕觸任何位置跳過</div>`}
function csRun(spec){return new Promise(resolve=>{
 const ov=document.querySelector("#cutscene");
 if(!ov||!csEnabled){resolve();return}
 const a=(spec.left&&spec.left[0])?CS_HEX[spec.left[0].domain]:"#0ac8b9";
 const b=(spec.right&&spec.right[0])?CS_HEX[spec.right[0].domain]:
  (spec.left&&spec.left[0]?CS_HEX[spec.left[0].domain2||spec.left[0].domain]:"#e0524d");
 ov.className="on "+spec.kind;ov.style.setProperty("--cs-a",a);ov.style.setProperty("--cs-b",b);
 ov.innerHTML=csOverlayHtml(spec);
 let done=false,raf=0,timer=0,scene=null;
 const dur=(spec.duration||2200)*(csReduced()?0.55:1)*animFactor();
 const finish=()=>{if(done)return;done=true;
  cancelAnimationFrame(raf);clearTimeout(timer);
  ov.removeEventListener("pointerdown",onTap);
  document.removeEventListener("keydown",onKey,true);
  if(scene)scene.traverse(o=>{if(o.geometry)o.geometry.dispose();
   if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(m.map&&!(m.map.userData&&m.map.userData.shared))m.map.dispose();m.dispose()})});
  ov.className="";ov.innerHTML="";resolve()};
 const onTap=e=>{if(e.target.closest&&e.target.closest(".cs-off"))return;finish()};
 const onKey=e=>{if(e.key==="Escape"||e.key===" "||e.key==="Enter"){e.preventDefault();finish()}};
 ov.addEventListener("pointerdown",onTap);
 document.addEventListener("keydown",onKey,true);
 const offBtn=ov.querySelector(".cs-off");
 if(offBtn)offBtn.addEventListener("pointerdown",e=>{e.stopPropagation();csEnabled=false;
  if(document.body&&document.body.classList)document.body.classList.add("no3d");
  showToast("企牌已關閉（頂欄可再開）");finish();render()});
 timer=setTimeout(finish,dur+900);
 const fallback=()=>{const stage=ov.querySelector(".cs-stage");if(!stage)return;
  const names=list=>(list||[]).map(f=>`<span class="fb-name">${esc(f.name)}・戰力${f.might}</span>`).join("");
  stage.innerHTML=`<div class="cs-fallback"><div><div class="fb-vs">${names(spec.left)}
   ${(spec.right||[]).length?`<span class="cs-vs">VS</span>${names(spec.right)}`:""}</div></div></div>`;
  const sc=ov.querySelector(".cs-score");if(sc)setTimeout(()=>sc.classList.add("pop"),260);
  const rs=ov.querySelector(".cs-result");if(rs)setTimeout(()=>rs.classList.add("show"),420);
  clearTimeout(timer);timer=setTimeout(finish,Math.min(dur,1500))};
 if(typeof THREE==="undefined"||csWebglFailed){fallback();return}
 try{
  const stage=ov.querySelector(".cs-stage");
  if(!csRenderer){csRenderer=new THREE.WebGLRenderer({antialias:true,powerPreference:"high-performance"});
   csRenderer.shadowMap.enabled=true;csRenderer.shadowMap.type=THREE.PCFSoftShadowMap;
   csRenderer.outputColorSpace=THREE.SRGBColorSpace;
   csRenderer.toneMapping=THREE.ACESFilmicToneMapping;csRenderer.toneMappingExposure=1.08}
  stage.appendChild(csRenderer.domElement);
  const W=()=>Math.max(320,ov.clientWidth||window.innerWidth),H=()=>Math.max(320,ov.clientHeight||window.innerHeight);
  csRenderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));
  csRenderer.setSize(W(),H());
  const built=csBuildScene(spec,ov);
  scene=built.scene;csApplyEnv(csRenderer,scene);
  const cam=built.camera;
  cam.aspect=W()/H();cam.updateProjectionMatrix();
  let last=null,elapsed=0,hitDone=false;
  const frame=now=>{if(done)return;
   if(last==null)last=now;
   const stepMs=Math.min(50,Math.max(0,now-last));last=now;elapsed+=stepMs;
   const t=csClamp(elapsed/dur,0,1),dt=stepMs/1000;
   try{built.update(t,now/1000,dt);
    if(!hitDone&&t>=built.hitT){hitDone=true;built.onHit();
     sfx(spec.kind==="conquer"?"conquer":spec.kind==="hold"?"hold":spec.kind==="combat"||spec.kind==="showdown"?"hit":"skill");
     ov.querySelectorAll(".cs-dmg").forEach(el=>el.classList.add("pop"));
     const sc=ov.querySelector(".cs-score");if(sc)sc.classList.add("pop")}
    if(t>0.66){const rs=ov.querySelector(".cs-result");if(rs)rs.classList.add("show")}
    csRenderer.render(scene,cam);
    built.updateLabels(cam,W(),H());
   }catch(e){csWebglFailed=true;fallback();return}
   if(t<1)raf=requestAnimationFrame(frame);else finish()};
  raf=requestAnimationFrame(frame);
 }catch(e){csWebglFailed=true;fallback()}
})}
/* ===== 2.5D 真卡圖企牌：全張卡圖做有厚度嘅企牌，垂直企喺卡座上面 =====
   人物就係官方卡圖本身；鏡頭移動有視差同側邊厚度，唔再用程式砌公仔。 */
function csHash(s){let h=2166136261;const str=String(s||"");for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
const csTexCache=new Map();
function csArtTexture(f){
 const key=f.code?f.code.toLowerCase():"token:"+(f.tokenKind||f.name);
 if(csTexCache.has(key))return csTexCache.get(key);
 let tex=null;
 if(f.code){
  /* 全張卡圖企牌：成張卡（卡名、費用、卡文、戰力）完整顯示，唔裁走一半 */
  tex=atlasTexture(key,0,0,1,1);
 }else if(f.tokenKind&&["recruit","sand","sprite","bird","mech","reflection","gold"].includes(f.tokenKind)){
  /* 衍生物全張卡圖企牌：侍從／沙兵／精靈／戰鷹／機甲／映像（UNL-T06）／金幣 */
  tex=atlasTexture("token-"+f.tokenKind,0,0,1,1);
 }
 if(!tex){
  /* 未知衍生物先用流派色＋名稱做企牌面 */
  const c=document.createElement("canvas");c.width=384;c.height=536;
  const x=c.getContext("2d"),col=CS_HEX[f.domain]||"#c8aa6e";
  const gr=x.createLinearGradient(0,0,0,536);gr.addColorStop(0,col);gr.addColorStop(1,"#0a1420");
  x.fillStyle=gr;x.fillRect(0,0,384,536);
  x.strokeStyle="rgba(240,217,160,.85)";x.lineWidth=6;x.strokeRect(14,14,356,508);
  x.fillStyle="rgba(255,255,255,.92)";x.textAlign="center";
  x.font="900 120px serif";x.fillText("符",192,245);
  x.font="900 54px sans-serif";x.fillText(f.name||"衍生物",192,385);
  x.font="800 34px sans-serif";x.fillStyle="#ffe9b8";x.fillText("戰力 "+(f.might||1),192,455);
  tex=new THREE.CanvasTexture(c);
 }
 tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
 tex.userData.shared=true;
 csTexCache.set(key,tex);return tex}
function csNameTexture(f){
 const c=document.createElement("canvas");c.width=512;c.height=84;
 const x=c.getContext("2d");
 const gr=x.createLinearGradient(0,0,512,0);
 gr.addColorStop(0,"rgba(5,12,22,.96)");gr.addColorStop(0.5,"rgba(16,30,50,.96)");gr.addColorStop(1,"rgba(5,12,22,.96)");
 x.fillStyle=gr;x.fillRect(0,0,512,84);
 x.fillStyle=CS_HEX[f.domain]||"#c8aa6e";x.fillRect(0,0,512,5);x.fillRect(0,79,512,5);
 x.textAlign="center";x.fillStyle="#f4e8c8";
 x.font="900 40px sans-serif";
 const label=(f.name||"")+(f.might!=null?"　戰力 "+f.might:"");
 x.fillText(label,256,56,484);
 const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;return tex}
function csAnimateParts(fig,now,amp){
 const a=amp==null?1:amp;
 if(fig.panel)fig.panel.rotation.z=(fig.panelBaseZ||0)+Math.sin(now*1.6+fig.phase)*0.007*a;
 if(fig.ringMat)fig.ringMat.emissiveIntensity=0.85+Math.sin(now*2.8+fig.phase)*0.3*a;
}
let csBackTex=null;
function csCardBackTexture(){
 if(csBackTex)return csBackTex;
 /* 企牌背面用真實卡背（圖集 card-back），載入前先深藍底 */
 const c=document.createElement("canvas");c.width=384;c.height=536;
 const x=c.getContext("2d");x.fillStyle="#132c40";x.fillRect(0,0,384,536);
 csBackTex=new THREE.CanvasTexture(c);csBackTex.colorSpace=THREE.SRGBColorSpace;
 csBackTex.userData.shared=true;
 if(typeof cropCardArt==="function")cropCardArt("card-back").then(url=>{
  if(!url)return;const im=new Image();
  im.onload=()=>{csBackTex.image=im;csBackTex.needsUpdate=true};im.src=url});
 return csBackTex}
function csBuildFigure(f,opts){
 const T=THREE;
 const g=new T.Group(),face=new T.Group(),body=new T.Group();
 g.add(face);face.add(body);
 const mats=[];
 const reg=m=>{m.transparent=true;m.userData.baseOpacity=m.opacity==null?1:m.opacity;mats.push(m);return m};
 const domCol=CS_COL[f.domain]||0xc8aa6e;
 const ownerCol=f.owner===1?0xe0524d:0x0ac8b9;
 /* 企牌本體：全張卡圖（63:88 卡比例）企直喺卡座入面，微微後傾對住鏡頭 */
 const W=1.16,H=1.62,baseTop=0.1;
 const panel=new T.Group();panel.position.y=baseTop;panel.rotation.x=-0.1;body.add(panel);
 const frameMat=reg(new T.MeshStandardMaterial({color:0xc8aa6e,roughness:0.3,metalness:0.9}));
 const frame=new T.Mesh(new T.BoxGeometry(W+0.055,H+0.055,0.035),frameMat);
 frame.position.set(0,H/2,-0.026);frame.castShadow=true;panel.add(frame);
 const artTex=csArtTexture(f);
 const artMat=reg(new T.MeshStandardMaterial({map:artTex,roughness:0.42,metalness:0.05,
  emissive:0x000000,emissiveIntensity:0}));
 const backMat=reg(new T.MeshStandardMaterial({map:csCardBackTexture(),roughness:0.5,metalness:0.15}));
 const edgeMat=reg(new T.MeshStandardMaterial({color:0x2a1f10,roughness:0.45,metalness:0.6,
  emissive:domCol,emissiveIntensity:0.18}));
 const board=new T.Mesh(new T.BoxGeometry(W,H,0.045),
  [edgeMat,edgeMat,edgeMat,edgeMat,artMat,backMat]);
 board.position.set(0,H/2,0);board.castShadow=true;board.receiveShadow=true;panel.add(board);
 /* 透明支撐腳（亞克力企牌感），由卡背斜撐落卡座後緣 */
 const strutMat=reg(new T.MeshStandardMaterial({color:0xbfe8ff,roughness:0.15,metalness:0.1,
  opacity:0.3,emissive:0x9fe8ff,emissiveIntensity:0.22}));
 const strut=new T.Mesh(new T.BoxGeometry(0.3,0.66,0.03),strutMat);
 strut.position.set(0,0.28,-0.19);strut.rotation.x=0.58;panel.add(strut);
 /* 卡座：貼住牌桌平面嘅扁腳座＋前唇＋隊色橢圓光圈＋接觸影（全部同桌面同平面） */
 const shadowMat=reg(new T.MeshBasicMaterial({map:csSoftShadowTex(),opacity:0.55,depthWrite:false}));
 const shadow=new T.Mesh(new T.PlaneGeometry(2.05,1.15),shadowMat);
 shadow.rotation.x=-Math.PI/2;shadow.position.set(0,0.012,-0.04);g.add(shadow);
 const plinthMat=reg(new T.MeshStandardMaterial({color:0x141f33,roughness:0.38,metalness:0.6}));
 const foot=new T.Mesh(new T.BoxGeometry(W*1.14,baseTop,0.56),plinthMat);
 foot.position.set(0,baseTop/2,0);foot.castShadow=true;foot.receiveShadow=true;g.add(foot);
 const lip=new T.Mesh(new T.BoxGeometry(W*1.14,0.16,0.05),frameMat);
 lip.position.set(0,0.08,0.26);lip.castShadow=true;g.add(lip);
 const trim=new T.Mesh(new T.BoxGeometry(W*1.16,0.028,0.58),frameMat);
 trim.position.set(0,0.016,0);g.add(trim);
 const glowMat=reg(new T.MeshBasicMaterial({color:domCol,opacity:0.2,depthWrite:false}));
 const glowDisc=new T.Mesh(new T.CircleGeometry(0.72,40),glowMat);
 glowDisc.rotation.x=-Math.PI/2;glowDisc.scale.set(1.12,0.58,1);
 glowDisc.position.y=0.02;g.add(glowDisc);
 const ringMat=reg(new T.MeshStandardMaterial({color:ownerCol,roughness:0.3,metalness:0.15,
  emissive:ownerCol,emissiveIntensity:0.95}));
 const ring=new T.Mesh(new T.RingGeometry(0.66,0.735,48),ringMat);
 ring.rotation.x=-Math.PI/2;ring.scale.set(1.12,0.58,1);ring.position.y=0.026;g.add(ring);
 const mightScale=0.9+Math.min(f.might||3,10)*0.028;
 const scale=mightScale*(f.champion?1.1:1)*(f.legend?1.14:1)*(f.token?0.92:1);
 g.scale.setScalar(scale);
 const dummy=()=>new T.Group();
 return{group:g,face:face,body:body,panel:panel,panelBaseZ:0,foot:foot,lip:lip,trim:trim,
  glowDisc:glowDisc,ring:ring,shadow:shadow,strut:strut,
  armR:dummy(),armL:dummy(),cape:null,head:dummy(),
  mats:mats,armor:artMat,glow:ringMat,ringMat:ringMat,fig:f,scale:scale,baseScale:scale,
  labelH:baseTop+H+0.16,widthFactor:1,profile:{},parts:[],home:new T.Vector3(),
  phase:(csHash((f.cardId||f.name)+"|"+(f.owner||0))%628)/100,side:0};
}
function csSpriteTexture(){const c=document.createElement("canvas");c.width=c.height=64;
 const x=c.getContext("2d"),gr=x.createRadialGradient(32,32,2,32,32,30);
 gr.addColorStop(0,"rgba(255,255,255,1)");gr.addColorStop(0.4,"rgba(255,255,255,.75)");
 gr.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=gr;x.fillRect(0,0,64,64);
 return new THREE.CanvasTexture(c)}
function csBuildScene(spec,ov){
 const T=THREE,scene=new T.Scene();
 scene.background=new T.Color(0x050a13);
 scene.fog=new T.Fog(0x050a13,16,34);
 const camera=new T.PerspectiveCamera(46,1.6,0.1,80);
 const left=(spec.left||[]).slice(0,5),right=(spec.right||[]).slice(0,5);
 const solo=!right.length;
 const colA=new T.Color(CS_COL[left[0]?left[0].domain:"Order"]);
 const colB=new T.Color(CS_COL[right[0]?right[0].domain:(left[0]?left[0].domain2:"Chaos")]);
 const ownerCol=spec.owner===1?new T.Color(0xe0524d):new T.Color(0x0ac8b9);
 /* 燈光 */
 scene.add(new T.HemisphereLight(0xbdd8f2,0x1a1408,0.95));
 const key=new T.DirectionalLight(0xfff1d6,2.4);key.position.set(5,9,6);
 key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-0.0004;key.shadow.normalBias=0.025;
 key.shadow.camera.left=-9;key.shadow.camera.right=9;key.shadow.camera.top=9;key.shadow.camera.bottom=-9;
 scene.add(key);
 const rimA=new T.PointLight(colA,60,22);rimA.position.set(-7,3.4,-3);scene.add(rimA);
 const rimB=new T.PointLight(colB,60,22);rimB.position.set(7,3.4,-3);scene.add(rimB);
 const centerLight=new T.PointLight(0xf0d9a0,0,18);centerLight.position.set(0,3.2,1.5);scene.add(centerLight);
 /* 競技場平台 */
 const stone=new T.MeshStandardMaterial({color:0x16263c,roughness:0.72,metalness:0.35,flatShading:false});
 const stone2=new T.MeshStandardMaterial({color:0x0c1828,roughness:0.85,metalness:0.2,flatShading:false});
 const goldM=new T.MeshStandardMaterial({color:0xc8aa6e,roughness:0.32,metalness:0.9,flatShading:false});
 const platform=new T.Mesh(new T.CylinderGeometry(7.4,8.1,0.42,72),stone);
 platform.position.y=-0.21;platform.receiveShadow=true;scene.add(platform);
 const floor=new T.Mesh(new T.CircleGeometry(7.35,48),stone2);
 floor.rotation.x=-Math.PI/2;floor.position.y=0.005;floor.receiveShadow=true;scene.add(floor);
 [7.35,5.6,3.4].forEach((r,i)=>{const ring=new T.Mesh(new T.TorusGeometry(r,0.045,8,72),
   i===1?new T.MeshBasicMaterial({color:0xc8aa6e,transparent:true,opacity:0.55}):goldM);
  ring.rotation.x=Math.PI/2;ring.position.y=0.03;scene.add(ring)});
 /* 雙方半場光暈 */
 const half=(col,x)=>{const m=new T.Mesh(new T.CircleGeometry(3.1,36,0,Math.PI),
   new T.MeshBasicMaterial({color:col,transparent:true,opacity:0.13,depthWrite:false,side:T.DoubleSide}));
  m.rotation.x=-Math.PI/2;m.rotation.z=x<0?Math.PI/2:-Math.PI/2;m.position.set(x,0.02,0);scene.add(m);return m};
 const halfA=half(colA,-2.7),halfB=solo?null:half(colB,2.7);
 /* 符文刻線 */
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;
  const rune=new T.Mesh(new T.OctahedronGeometry(0.17),
   new T.MeshBasicMaterial({color:i%2?colA:colB,transparent:true,opacity:0.75}));
  rune.scale.set(0.55,0.22,1.6);
  rune.position.set(Math.cos(a)*6.45,0.045,Math.sin(a)*6.45);rune.rotation.y=-a;scene.add(rune)}
 /* 石柱＋浮空碎片＋星塵 */
 const shards=[];
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2+0.4,x=Math.cos(a)*9.6,z=Math.sin(a)*9.6;
  const pillar=new T.Mesh(T.RoundedBoxGeometry?
   new T.RoundedBoxGeometry(0.85,4.6+(i%3),0.85,3,0.16):new T.BoxGeometry(0.85,4.6+(i%3),0.85),stone);
  pillar.position.set(x,1.9,z);pillar.rotation.y=a;pillar.castShadow=true;
  pillar.receiveShadow=true;scene.add(pillar);
  const capital=new T.Mesh(new T.CylinderGeometry(0.62,0.46,0.34,24),goldM);
  capital.position.set(x,4.05+(i%3),z);capital.castShadow=true;scene.add(capital);
  const tip=new T.Mesh(new T.OctahedronGeometry(0.3),
   new T.MeshStandardMaterial({color:i%2?colA:colB,emissive:i%2?colA:colB,emissiveIntensity:1.6,roughness:0.3}));
  tip.position.set(x,4.6+(i%3),z);scene.add(tip);shards.push(tip)}
 for(let i=0;i<16;i++){const a=Math.random()*6.28,r=5+Math.random()*6;
  const shard=new T.Mesh(new T.OctahedronGeometry(0.09+Math.random()*0.16),
   new T.MeshStandardMaterial({color:0x8fb6d8,emissive:i%2?colA:colB,emissiveIntensity:0.7,roughness:0.35,metalness:0.5,flatShading:false}));
  shard.position.set(Math.cos(a)*r,1.4+Math.random()*4.2,Math.sin(a)*r);
  scene.add(shard);shards.push(shard)}
 const starGeo=new T.BufferGeometry(),starPos=[];
 for(let i=0;i<420;i++){const a=Math.random()*6.28,r=15+Math.random()*16;
  starPos.push(Math.cos(a)*r,Math.random()*13-1,Math.sin(a)*r)}
 starGeo.setAttribute("position",new T.Float32BufferAttribute(starPos,3));
 scene.add(new T.Points(starGeo,new T.PointsMaterial({color:0xa8c8e8,size:0.09,map:csSpriteTexture(),
  transparent:true,opacity:0.8,depthWrite:false})));
 /* 人物排位 */
 const figs=[];
 const place=(list,side)=>{list.forEach((f,i)=>{
  const fig=csBuildFigure(f);fig.side=side;
  const n=list.length,spread=(i-(n-1)/2);
  if(spec.kind==="conquer"||spec.kind==="hold"){
   fig.home.set(-1.9+Math.abs(spread)*0.55,0,spread*1.5);fig.face.rotation.y=0.38}
  else if(solo&&side<0){fig.home.set(left.length===1?0:-1.6+Math.abs(spread)*0.4,0,spread*1.55);
   fig.face.rotation.y=0.22}
  else{fig.home.set(side*(2.75+Math.abs(spread)*0.42),0,spread*1.5);
   fig.face.rotation.y=side<0?0.52:-0.52}
  fig.group.position.copy(fig.home);scene.add(fig.group);figs.push(fig)})};
 place(left,-1);place(right,1);
 /* 征服：旗幟；據守：護盾＋符文環 */
 let flag=null,flagCloth=null,dome=null,runeRing=null,beam=null;
 if(spec.kind==="conquer"){
  flag=new T.Group();flag.position.set(0.9,0,0);scene.add(flag);
  const pole=new T.Mesh(new T.CylinderGeometry(0.05,0.07,4.4,10),goldM);
  pole.position.y=2.2;pole.castShadow=true;flag.add(pole);
  const finial=new T.Mesh(new T.OctahedronGeometry(0.22),
   new T.MeshStandardMaterial({color:ownerCol,emissive:ownerCol,emissiveIntensity:1.8,roughness:0.3}));
  finial.position.y=4.55;flag.add(finial);shards.push(finial);
  flagCloth=new T.Mesh(new T.PlaneGeometry(1.9,1.15,8,3),
   new T.MeshStandardMaterial({color:ownerCol,emissive:ownerCol,emissiveIntensity:0.35,
    roughness:0.75,side:T.DoubleSide,flatShading:false}));
  flagCloth.position.set(1.0,3.75,0);flagCloth.castShadow=true;flag.add(flagCloth);
  const emblem=new T.Mesh(new T.OctahedronGeometry(0.3),
   new T.MeshBasicMaterial({color:0xf0d9a0}));
  emblem.position.set(1.0,3.75,0.06);emblem.scale.set(1,1,0.25);flag.add(emblem);
  flag.position.y=-4.6;
 }
 if(spec.kind==="hold"){
  dome=new T.Mesh(new T.SphereGeometry(4.1,36,20,0,Math.PI*2,0,Math.PI/2),
   new T.MeshBasicMaterial({color:0x37e0d4,transparent:true,opacity:0,side:T.DoubleSide,
    depthWrite:false,blending:T.AdditiveBlending}));
  dome.position.set(-0.6,0,0);scene.add(dome);
  runeRing=new T.Group();runeRing.position.set(-0.6,0.12,0);scene.add(runeRing);
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2;
   const glyph=new T.Mesh(new T.OctahedronGeometry(0.17),
    new T.MeshStandardMaterial({color:0x37e0d4,emissive:0x37e0d4,emissiveIntensity:1.7,roughness:0.3}));
   glyph.position.set(Math.cos(a)*3.7,0.25,Math.sin(a)*3.7);runeRing.add(glyph)}
  const ringMesh=new T.Mesh(new T.TorusGeometry(3.7,0.045,8,72),
   new T.MeshBasicMaterial({color:0x37e0d4,transparent:true,opacity:0.75}));
  ringMesh.rotation.x=Math.PI/2;runeRing.add(ringMesh);
 }
 if(solo||spec.kind==="conquer"||spec.kind==="hold"){
  beam=new T.Mesh(new T.CylinderGeometry(0.55,1.15,7,24,1,true),
   new T.MeshBasicMaterial({color:spec.kind==="hold"?0x37e0d4:0xf0d9a0,transparent:true,opacity:0,
    side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}));
  beam.position.set(spec.kind==="conquer"?0.9:spec.kind==="hold"?-0.6:0,3.5,0);scene.add(beam)}
 /* 斬擊弧＋衝擊波＋粒子 */
 const slashes=[];
 for(let i=0;i<3;i++){const s=new T.Mesh(new T.TorusGeometry(1.5+i*0.35,0.06,8,40,Math.PI*0.9),
   new T.MeshBasicMaterial({color:i%2?colB:colA,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending}));
  s.position.set(0,1.45,0);s.rotation.set(0.4,0.3,i*1.05);scene.add(s);slashes.push(s)}
 const shock=new T.Mesh(new T.TorusGeometry(1,0.07,8,64),
  new T.MeshBasicMaterial({color:0xf0d9a0,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending}));
 shock.rotation.x=Math.PI/2;shock.position.y=0.09;scene.add(shock);
 const P_COUNT=260,pGeo=new T.BufferGeometry(),pPos=new Float32Array(P_COUNT*3),pVel=[];
 for(let i=0;i<P_COUNT;i++){pPos[i*3+1]=-50;pVel.push(new T.Vector3())}
 pGeo.setAttribute("position",new T.BufferAttribute(pPos,3));
 const points=new T.Points(pGeo,new T.PointsMaterial({color:0xffe2a0,size:0.17,map:csSpriteTexture(),
  transparent:true,opacity:0.95,depthWrite:false,blending:T.AdditiveBlending}));
 scene.add(points);
 let burstAt=-1;const burstOrigin=new T.Vector3(
  spec.kind==="conquer"?0.9:spec.kind==="hold"?-0.6:0,1.5,0);
 const onHit=()=>{burstAt=performance.now()/1000;centerLight.intensity=90;
  for(let i=0;i<P_COUNT;i++){const a=Math.random()*6.28,up=Math.random()*3.4+0.6,sp=1+Math.random()*4.6;
   pPos[i*3]=burstOrigin.x;pPos[i*3+1]=burstOrigin.y;pPos[i*3+2]=burstOrigin.z;
   pVel[i].set(Math.cos(a)*sp,up,Math.sin(a)*sp)}
  pGeo.attributes.position.needsUpdate=true};
 /* 名牌＋傷害數字 */
 const labelLayer=ov.querySelector(".cs-labels");
 const labels=figs.map(fig=>{const el=document.createElement("div");
  el.className="cs-label "+(fig.fig.owner===0?"me":"foe");
  el.innerHTML=esc(fig.fig.name)+" <b>"+fig.fig.might+"</b>"+(fig.fig.stunned?"・暈眩":"");
  labelLayer.appendChild(el);
  let dmgEl=null;
  if(fig.fig.dmg>0||fig.fig.dies){dmgEl=document.createElement("div");
   dmgEl.className="cs-dmg"+(fig.fig.dies?" kill":"");
   dmgEl.textContent=fig.fig.dies?"擊殺 −"+fig.fig.dmg:"−"+fig.fig.dmg;
   labelLayer.appendChild(dmgEl)}
  return{fig,el,dmgEl}});
 const v3=new T.Vector3();
 const updateLabels=(cam,W,H)=>{labels.forEach(({fig,el,dmgEl})=>{
   v3.copy(fig.group.position);v3.y+=(fig.labelH||2.55)*fig.scale;v3.project(cam);
   const vis=v3.z<1;
   el.style.display=vis?"block":"none";
   if(vis){el.style.left=((v3.x*0.5+0.5)*W)+"px";el.style.top=((-v3.y*0.5+0.5)*H)+"px"}
   if(dmgEl){dmgEl.style.display=vis?"block":"none";
    if(vis){dmgEl.style.left=((v3.x*0.5+0.5)*W+34)+"px";
     dmgEl.style.top=((-v3.y*0.5+0.5)*H+26)+"px"}}})};
 /* 鏡頭軌跡（關鍵幀：時間、位置、注視點） */
 const K=(t,x,y,z,lx,ly,lz)=>({t,p:new T.Vector3(x,y,z),l:new T.Vector3(lx,ly,lz)});
 let keys,hitT=0.52;
 if(spec.kind==="combat"||spec.kind==="showdown"){
  keys=[K(0,0,5.4,13,0,1.1,0),K(0.2,-6.2,2.1,5.6,-2.7,1.25,0),
   K(0.4,6.2,2.1,5.6,2.7,1.25,0),K(0.56,0,3.5,9.6,0,1.15,0),
   K(0.78,-4.4,2.7,8.8,0,1.05,0),K(1,4.2,3.1,9.4,0,1.05,0)];
  hitT=spec.kind==="combat"?0.52:0.62;
 }else if(spec.kind==="conquer"){
  keys=[K(0,-8.5,2.2,8.5,-1,1.2,0),K(0.34,-3.4,2.4,7.6,0.4,1.6,0),
   K(0.58,3.8,3.4,8.6,0.7,1.9,0),K(0.82,7.6,4.6,6.4,0.4,1.5,0),
   K(1,0,5.6,12.4,0,1.2,0)];hitT=0.42;
 }else if(spec.kind==="hold"){
  keys=[K(0,7.8,2.4,8.8,-0.6,1.3,0),K(0.36,3.2,2.2,8.2,-0.6,1.35,0),
   K(0.62,-3.6,3.2,8.6,-0.6,1.4,0),K(0.84,-7.4,4.4,6.8,-0.6,1.3,0),
   K(1,0,5.2,12,-0.4,1.2,0)];hitT=0.4;
 }else{ /* skill / legend / champion：推近主角再環繞 */
  keys=[K(0,5.2,2.8,9,0,1.35,0),K(0.34,2.3,1.95,4.9,0,1.45,0),
   K(0.55,-2.5,2.2,5.4,0,1.4,0),K(0.78,-4.6,3,8.4,0,1.25,0),
   K(1,0,3.6,10.6,0,1.2,0)];hitT=0.52;
 }
 const camAt=t=>{let i=0;while(i<keys.length-2&&t>keys[i+1].t)i++;
  const a=keys[i],b=keys[i+1],u=csSmooth((t-a.t)/Math.max(0.0001,b.t-a.t));
  camera.position.lerpVectors(a.p,b.p,u);
  v3.lerpVectors(a.l,b.l,u);camera.lookAt(v3)};
 const reduced=csReduced();
 const update=(t,now,dt)=>{
  camAt(t);
  if(!reduced&&burstAt>0){const age=now-burstAt;
   if(age<0.32){const s=(0.32-age)*0.16;
    camera.position.x+=(Math.random()-0.5)*s;camera.position.y+=(Math.random()-0.5)*s}}
  shards.forEach((s,i)=>{s.rotation.y+=dt*(0.6+i*0.03);s.rotation.x+=dt*0.3;
   s.position.y+=Math.sin(now*1.6+i)*0.0016});
  if(halfA)halfA.material.opacity=0.1+Math.sin(now*2.4)*0.045;
  if(halfB)halfB.material.opacity=0.1+Math.cos(now*2.4)*0.045;
  centerLight.intensity=Math.max(0,centerLight.intensity-dt*160);
  /* 企牌動作：召喚升起現形、待機浮沉搖擺、衝鋒前傾、受擊震動閃光、倒下淡出 */
  figs.forEach(fig=>{
   const f=fig.fig,bob=Math.sin(now*2.3+fig.phase)*0.04;
   const enter=reduced?1:csSmooth(t/0.2);
   fig.group.position.copy(fig.home);
   fig.group.position.y=bob-(1-enter)*0.85;
   fig.body.rotation.x=0;
   fig.body.rotation.z=Math.sin(now*1.7+fig.phase)*0.022;
   let op=enter;
   fig.armor.emissive.setHex(CS_COL[f.domain]||0xc8aa6e);
   fig.armor.emissiveIntensity=(1-enter)*0.55;
   if(spec.kind==="combat"||spec.kind==="showdown"){
    const adv=csSmooth((t-0.38)/0.14),back=csSmooth((t-0.56)/0.18);
    const lunge=(spec.kind==="combat"?1.3:0.75)*adv-(spec.kind==="combat"?0.55:0.28)*back;
    fig.group.position.x+=fig.side<0?lunge:-lunge;
    fig.group.position.y+=Math.sin(adv*Math.PI)*0.2;
    fig.body.rotation.z+=fig.side*adv*0.17*(1-back*0.6);
    fig.face.rotation.y=(fig.side<0?0.52:-0.52)*(1-adv*0.55);
    if(f.dmg>0){const hit=csSmooth((t-0.52)/0.07)*(1-csSmooth((t-0.74)/0.2));
     fig.group.position.x+=(fig.side<0?-hit*0.45:hit*0.45)+
      (reduced?0:Math.sin(now*72+fig.phase)*0.05*hit);
     fig.body.rotation.z+=-fig.side*hit*0.26;
     fig.armor.emissive.setHex(0xff2a1e);fig.armor.emissiveIntensity=hit*0.9}
    if(f.dies){const fall=csSmooth((t-0.6)/0.26);
     fig.body.rotation.x=-fall*1.38;fig.group.position.y-=fall*0.1;
     op*=1-csSmooth((t-0.8)/0.18)*0.85}
   }else if(spec.kind==="conquer"){
    const cheer=csSmooth((t-0.42)/0.16);
    fig.group.position.y+=Math.abs(Math.sin(now*5+fig.phase))*0.15*cheer;
    fig.body.rotation.z+=Math.sin(now*5+fig.phase)*0.05*cheer;
    fig.face.rotation.y=0.38+Math.sin(now*2+fig.phase)*0.14*cheer;
   }else if(spec.kind==="hold"){
    const brace=csSmooth((t-0.3)/0.2);
    fig.body.rotation.x=brace*0.1;
    fig.group.position.y+=Math.sin(now*3+fig.phase)*0.02;
    fig.glow.emissiveIntensity=0.95+brace*(0.8+Math.sin(now*4+fig.phase)*0.3);
   }else{ /* 技能／傳奇／英雄：企牌升起蓄力→釋放落返 */
    const charge=csSmooth((t-0.16)/0.3),release=csSmooth((t-0.48)/0.12),settle=csSmooth((t-0.72)/0.22);
    fig.group.position.y+=charge*0.38*(1-release)-release*0.08*(1-settle);
    fig.body.rotation.x=-charge*0.09*(1-release)+release*0.12*(1-settle);
    fig.face.rotation.y=0.22+Math.sin(t*Math.PI)*0.5;
    fig.glow.emissiveIntensity=0.95+charge*1.6;
    fig.armor.emissiveIntensity=Math.max(fig.armor.emissiveIntensity,charge*0.3*(1-release));
   }
   fig.mats.forEach(m=>m.opacity=(m.userData.baseOpacity==null?1:m.userData.baseOpacity)*op);
   csAnimateParts(fig,now,spec.kind==="combat"||spec.kind==="showdown"?1.5:
    spec.kind==="hold"?0.7:1.15);
  });
  /* 征服旗幟升起＋旗面飄動 */
  if(flag){const rise=csSmooth((t-0.16)/0.3);
   flag.position.y=csLerp(-4.6,0,rise);
   const pos=flagCloth.geometry.attributes.position;
   for(let i=0;i<pos.count;i++){const x=pos.getX(i);
    pos.setZ(i,Math.sin(now*6+x*2.6)*0.09*(x+0.95)/1.9)}
   pos.needsUpdate=true;flagCloth.geometry.computeVertexNormals();
   flag.rotation.y=Math.sin(now*0.9)*0.14}
  /* 據守護盾＋符文環 */
  if(dome){const up=csSmooth((t-0.22)/0.3);
   dome.scale.setScalar(0.55+up*0.45);
   dome.material.opacity=up*(0.14+Math.sin(now*3.4)*0.045)*(1-csSmooth((t-0.88)/0.12)*0.6)}
  if(runeRing){runeRing.rotation.y+=dt*0.85;
   runeRing.position.y=0.12+csSmooth((t-0.3)/0.4)*0.55+Math.sin(now*2.2)*0.06;
   runeRing.children.forEach((g,i)=>{if(g.geometry&&g.geometry.type==="OctahedronGeometry")g.rotation.y+=dt*2.4})}
  if(beam){const bp=csSmooth((t-(hitT-0.14))/0.16)*(1-csSmooth((t-0.8)/0.18));
   beam.material.opacity=bp*0.34;beam.rotation.y+=dt*1.6;
   beam.scale.x=beam.scale.z=1+Math.sin(now*7)*0.08}
  /* 斬擊／衝擊波／粒子 */
  const slashP=csSmooth((t-(hitT-0.05))/0.1)*(1-csSmooth((t-(hitT+0.16))/0.16));
  slashes.forEach((s,i)=>{s.material.opacity=slashP*0.85;
   s.scale.setScalar(0.7+csSmooth((t-(hitT-0.05))/0.22)*0.9);
   s.rotation.z+=dt*(2.2+i);s.visible=slashP>0.01});
  const shockP=csSmooth((t-hitT)/0.34);
  shock.scale.setScalar(0.6+shockP*5.6);
  shock.material.opacity=(t>hitT?1-shockP:0)*0.75;
  shock.position.x=burstOrigin.x;shock.position.z=burstOrigin.z;
  if(burstAt>0){for(let i=0;i<P_COUNT;i++){
    pVel[i].y-=dt*4.4;
    pPos[i*3]+=pVel[i].x*dt;pPos[i*3+1]+=pVel[i].y*dt;pPos[i*3+2]+=pVel[i].z*dt;
    if(pPos[i*3+1]<0.05){pPos[i*3+1]=0.05;pVel[i].y*=-0.42;pVel[i].x*=0.8;pVel[i].z*=0.8}}
   pGeo.attributes.position.needsUpdate=true;
   points.material.opacity=Math.max(0,0.95-(now-burstAt)*0.85)}
 };
 return{scene,camera,update,updateLabels,onHit,hitT};
}

window.answer=answer;window.closeModal=closeModal;
/* ===== 遊戲引擎 ===== */

/* ===== 半3D牌桌常駐層：真卡圖企牌只企喺基地／戰場單位卡前（傳奇區只係卡）＋出牌動畫＋鏡頭移位 ===== */
const seenUnitUids=new Set();
let boardRenderer=null,boardScene=null,boardCamera=null,boardFigs=new Map(),
 boardRaf=0,boardFailed=false,lastBoardTransform="rotateX(0deg) scale(1)",boardLastNow=0;
function showPlayFx(card,label){sfx(label==="召喚"?"summon":label==="裝備"?"gear":"spell");
if(!csEnabled||animSpeed==="instant"||typeof document==="undefined")return;
const layer=document.querySelector("#playfx");
if(!layer||typeof layer.appendChild!=="function")return;
const el=document.createElement("div");
el.style.setProperty("--pfdur",animMs(1050)+"ms");
el.innerHTML=`<div class="pf-card"><img src="${cardImg(card)}" alt=""></div>
<div class="pf-label">${esc(label)}「${esc(card.zh)}」</div>`;
layer.appendChild(el);setTimeout(()=>el.remove(),animMs(1120))}
function boardCamTransform(){
 if(!csEnabled||!G)return"rotateX(0deg) scale(1)";
 /* 手機減傾斜：投影唔好令戰場壓住基地，立牌照樣企得起 */
 if(typeof window!=="undefined"&&window.innerWidth&&window.innerWidth<=640){
  if(G.combat)return"rotateX(7deg) scale(1.01)";
  return G.turn===1?"rotateX(9deg)":"rotateX(8deg)"}
 if(G.combat)return G.combat.bf===0?
  "rotateX(14deg) rotateY(3.2deg) translateX(1.4%) scale(1.04)":
  "rotateX(14deg) rotateY(-3.2deg) translateX(-1.4%) scale(1.04)";
 if(G.phase==="start")return"rotateX(20deg) scale(.99)";
 if(G.turn===1)return"rotateX(22deg) rotateY(-2.4deg) translateY(-4px) scale(1.005)";
 return"rotateX(19deg) rotateY(0deg) scale(1.01)"}
function boardInit(){
 if(boardRenderer||boardFailed)return !!boardRenderer;
 if(typeof THREE==="undefined"){boardFailed=true;return false}
 try{
  const layer=document.querySelector("#boardfx");
  boardRenderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:"high-performance"});
  boardRenderer.setClearColor(0x000000,0);
  boardRenderer.outputColorSpace=THREE.SRGBColorSpace;
  boardRenderer.toneMapping=THREE.ACESFilmicToneMapping;
  boardRenderer.toneMappingExposure=1.1;
  boardRenderer.shadowMap.enabled=true;
  boardRenderer.shadowMap.type=THREE.PCFSoftShadowMap;
  layer.appendChild(boardRenderer.domElement);
  boardScene=new THREE.Scene();
  boardCamera=new THREE.PerspectiveCamera(46,1.6,0.1,60);
  boardCamera.position.set(0,3.44,10);boardCamera.lookAt(0,0,0);
  csApplyEnv(boardRenderer,boardScene);
  boardScene.add(new THREE.HemisphereLight(0xbdd8f2,0x1a1408,0.85));
  const key=new THREE.DirectionalLight(0xfff1d6,2.5);key.position.set(4,7,7);
  key.castShadow=true;key.shadow.mapSize.set(1024,1024);
  key.shadow.camera.left=-8;key.shadow.camera.right=8;
  key.shadow.camera.top=8;key.shadow.camera.bottom=-8;
  key.shadow.bias=-0.0004;key.shadow.normalBias=0.02;boardScene.add(key);
  const fill=new THREE.DirectionalLight(0x9fc4e8,0.55);fill.position.set(-5,2,6);boardScene.add(fill);
  const rim=new THREE.PointLight(0x0ac8b9,36,24);rim.position.set(-6,3,4);boardScene.add(rim);
  const rim2=new THREE.PointLight(0xe0524d,30,24);rim2.position.set(6,3,4);boardScene.add(rim2);
  return true;
 }catch(e){boardFailed=true;return false}}
function boardDisposeFig(entry){
 boardScene.remove(entry.fig.group);
 entry.fig.group.traverse(o=>{if(o.geometry)o.geometry.dispose();
  if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose())})}
function boardSync(){auIntensity=(typeof G!=="undefined"&&G&&G.combat)?1:(typeof view!=="undefined"&&view==="game"?0.72:0.45);
 const layer=typeof document!=="undefined"?document.querySelector("#boardfx"):null;
 const active=csEnabled&&view==="game"&&!!G&&!boardFailed&&
  !(document.querySelector("#cutscene")&&document.querySelector("#cutscene").classList.contains("on"));
 if(layer&&layer.classList)layer.classList.toggle("on",!!active);
 if(!active){if(boardRaf)cancelAnimationFrame(boardRaf);boardRaf=0;return}
 if(!boardInit())return;
 if(boardRaf)return;
 const frame=nowMs=>{
  boardRaf=0;
  const still=csEnabled&&view==="game"&&!!G&&
   !(document.querySelector("#cutscene")&&document.querySelector("#cutscene").classList.contains("on"));
  if(!still){const l=document.querySelector("#boardfx");if(l)l.classList.remove("on");return}
  try{
   const W=window.innerWidth,H=window.innerHeight,now=nowMs/1000;
   const dt=boardLastNow?Math.min(0.05,Math.max(0.001,now-boardLastNow)):0.016;boardLastNow=now;
   if(boardRenderer.domElement.width!==Math.round(W*Math.min(window.devicePixelRatio||1,1.6))){
    boardRenderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));
    boardRenderer.setSize(W,H);boardCamera.aspect=W/H;boardCamera.updateProjectionMatrix()}
   const dist=10,visH=2*Math.tan(boardCamera.fov*Math.PI/360)*dist,visW=visH*W/H;
   /* 立牌層裁到牌桌範圍（頂留28px俾企牌頭）：唔會伸落手牌／操作列，遮住最新戰況嗰行字 */
   const matEl=document.querySelector(".mat");
   if(matEl&&matEl.getBoundingClientRect&&layer&&layer.style){const mr=matEl.getBoundingClientRect();
    layer.style.clipPath="inset("+Math.max(0,Math.round(mr.top-28))+"px 0px "+Math.max(0,Math.round(H-mr.bottom-4))+"px 0px)"}
   boardCamera.position.x=Math.sin(now*0.32)*0.1+(G.combat?(G.combat.bf===0?-0.22:0.22):0);
   boardCamera.position.y=3.44+Math.sin(now*0.24)*0.05;
   boardCamera.lookAt(0,0,0);
   const seen=new Set();
   /* 企牌只企喺基地／戰場嘅單位卡上面；傳奇區長期只係卡牌，企牌只喺異能過場出現 */
   document.querySelectorAll(".ucard[data-uid]").forEach(el=>{
    const uid=Number(el.getAttribute("data-uid"));
    const u=unitByUid(uid);
    if(!u)return;
    const figData=csFig(u);
    const key="unit:"+uid;
    const identity=figData.cardId+"|"+figData.owner+"|"+(figData.tokenKind||"");
    seen.add(key);
    const exhausted=el.classList.contains("exh");
    let entry=boardFigs.get(key);
    if(entry&&entry.identity!==identity){boardDisposeFig(entry);boardFigs.delete(key);entry=null}
    if(!entry){const fig=csBuildFigure(figData,{detail:"board"});boardScene.add(fig.group);
     entry={fig:fig,identity:identity,born:now,exhT:exhausted?1:0};boardFigs.set(key,entry)}
    const r=el.getBoundingClientRect();
    if(r.width<8)return;
    const fig=entry.fig,figOwner=figData.owner;
    const widthTrim=fig.widthFactor>1?1/Math.sqrt(fig.widthFactor):1;
    const desiredH=(r.height*1.12*widthTrim)/H*visH;
    const pop=csSmooth((now-entry.born)/0.55);
    const z=(r.bottom/H-0.5)*0.6;
    const cosT=0.946,sinT=0.326; /* 牌桌斜度 19°：鏡頭仰角同 DOM 牌桌一致 */
    fig.group.scale.setScalar(Math.max(0.02,
     desiredH/(fig.labelH||1.88)/cosT*fig.scale*(0.42+0.58*pop)*((dist-z)/dist)));
    const sel=selectedUnits.has(uid);
    const screenUp=(0.5-(r.bottom-3)/H)*visH;
    fig.group.position.set((r.left+r.width/2)/W*visW-visW/2,
     (screenUp+z*sinT)/cosT+(sel?0.14+Math.sin(now*6)*0.03:0),z);
    /* 企牌正面對住玩家、垂直企喺牌桌平面上；只留極輕微隊向角度 */
    fig.face.rotation.y=(figOwner===0?0.05:-0.05)+boardCamera.position.x*0.14+(sel?0.06:0);
    fig.group.position.y+=-(1-pop)*0.42;
    fig.body.position.y=0;
    /* 休眠立牌：成塊企牌平滑打橫 90°（exhT 0→1），卡座／光圈跟住拉闊，
       牌面中心留喺自己格入面，成張卡睇得晒；活躍企返直 */
    entry.exhT+=((exhausted?1:0)-entry.exhT)*Math.min(1,dt*7);
    if(Math.abs((exhausted?1:0)-entry.exhT)<0.002)entry.exhT=exhausted?1:0;
    const et=entry.exhT;
    fig.panelBaseZ=-et*Math.PI/2;
    fig.panel.position.set(-0.81*et,0.1+0.58*et,0);
    if(fig.foot)fig.foot.scale.x=1+0.38*et;
    if(fig.lip)fig.lip.scale.x=1+0.38*et;
    if(fig.trim)fig.trim.scale.x=1+0.38*et;
    if(fig.ring)fig.ring.scale.set(1.12+0.34*et,0.58,1);
    if(fig.glowDisc)fig.glowDisc.scale.set(1.12+0.34*et,0.58,1);
    if(fig.shadow)fig.shadow.scale.x=1+0.3*et;
    fig.body.rotation.z=Math.sin(now*1.7+fig.phase)*0.01*(1-et);
    fig.body.rotation.x=sel?-0.07:0;
    fig.armor.color.setRGB(1-0.46*et,1-0.42*et,1-0.38*et);
    fig.armor.emissive.setHex(CS_COL[figData.domain]||0xc8aa6e);
    fig.armor.emissiveIntensity=(1-pop)*0.6+(sel?0.16+Math.sin(now*6)*0.06:0);
    csAnimateParts(fig,now,1-0.6*et);
    fig.glow.emissiveIntensity=(0.9+Math.sin(now*2.8+fig.phase)*0.3)*(1-0.45*et)+(sel?1.1:0);
    const opacity=pop;
    fig.mats.forEach(m=>m.opacity=(m.userData.baseOpacity==null?1:m.userData.baseOpacity)*opacity);
   });
   for(const[key,entry]of[...boardFigs])if(!seen.has(key)){boardDisposeFig(entry);boardFigs.delete(key)}
   boardRenderer.render(boardScene,boardCamera);
  }catch(e){boardFailed=true;const l=document.querySelector("#boardfx");if(l)l.classList.remove("on");return}
  boardRaf=requestAnimationFrame(frame)};
 boardRaf=requestAnimationFrame(frame)}

function mkPlayer(def,isAI,displayName){const legend=LEGENDS[def.legend];let main=[];Object.entries(def.cards).forEach(([id,n])=>{for(let i=0;i<n;i++)main.push(id)});
 const champIdx=main.indexOf(def.champion);if(champIdx>=0)main.splice(champIdx,1);
 let runes=[];Object.entries(def.runes).forEach(([d,n])=>{for(let i=0;i<n;i++)runes.push(d)});
 return{def,legend,isAI,displayName:displayName||null,remote:false,score:0,hand:[],mainDeck:shuffle(main),trash:[],championZone:def.champion,runeDeck:shuffle(runes),runes:[],units:[],gear:[],hidden:{},legendReady:true,playedThisTurn:0,discardedThisTurn:false,confront:false,imperial:false,unyielding:false,targonReady:0,scoredBF:new Set(),gold:0,goldExh:0,energyPool:0,energyPoolSpell:0,powerPool:{},powerPoolSpell:0,powerPoolGear:0,nextSpellDiscount:0,nextSpellBonus:0,nextUnitReady:false,unitsEnterReady:false,cantPlay:false,hideFree:false,buffExtra:false,rallyBuff:false,extraTurns:0,spentPowerThisTurn:0,enemyDiedThisTurn:false,friendlyDiedThisTurn:false,firstFriendlyDeathDone:false,scoredHoldThisTurn:0,conqueredThisTurn:new Set(),playedEquipmentThisTurn:false,chosenEnemyThisTurn:0,banished:[],tempRepeatNext:false,gearFreeEnergy:false,turnsTaken:0,firstBeginningDone:false,xp:0,xpGainedThisTurn:false,spentSpell4ThisTurn:false,playedSpellThisTurn:false,drawnThisTurn:0,friendlyDiedInBeginning:false,cantPlaySpells:false,vaultsTax:0,poolShowdown:0,banishedSpells:[],jewelDone:false}}
function newGame(pDef,aDef,opts){opts=opts||{};uidSeq=1;seenUnitUids.clear();const first=(opts.first===0||opts.first===1)?opts.first:(Math.random()<0.5?0:1);
 G={players:[mkPlayer(cloneDeck(pDef),false,opts.names&&opts.names[0]),
  mkPlayer(cloneDeck(aDef),!opts.online,opts.names&&opts.names[1])],
  turn:first,first,turnNo:1,log:[],over:false,winner:null,phase:"setup",combat:null,focus:null,lastExcess:{0:0,1:0},victory:8,
 pendingConquer:[],unitDiedThisTurn:false,bfs:[{id:pDef.bfs[Math.floor(Math.random()*3)],controller:null},{id:aDef.bfs[Math.floor(Math.random()*3)],controller:null}]};
 if(G.bfs[0].id===G.bfs[1].id){const alt=aDef.bfs.find(b=>b!==G.bfs[0].id);if(alt)G.bfs[1].id=alt}
 G.players.forEach(p=>{for(let i=0;i<4;i++)drawCard(p,true)});
 if(opts.online)G.players[1].remote=true;
 G.victory=8+G.bfs.filter(b=>b.id==="ognbf276").length;
 log(`對局開始：${whoOf(G.players[0])}用「${esc(pDef.name)}」，${whoOf(G.players[1])}用「${esc(aDef.name)}」。${whoOf(G.players[first])}先攻（後攻首回合導引3張符文）。戰場：${BFS[G.bfs[0].id].zh}、${BFS[G.bfs[1].id].zh}。先到 ${G.victory} 分獲勝。`);
}
function P(i){return G.players[i]}function opp(i){return 1-i}
function allUnits(){return[...P(0).units,...P(1).units]}
function unitByUid(uid){return allUnits().find(u=>u.uid===uid)}
function isMech(u){const c=CARDS[u.cardId];return (c&&c.tags.includes("Mech"))||u.token==="mech"||P(u.owner).gear.some(g=>g.attached===u.uid&&g.cardId==="sfd073")}
function hasFx(u,f){const c=CARDS[u.cardId];return c&&c.fx.includes(f)}
/* 軍團（Legion）：本回合（邊個回合都計）打過「另一張」卡先觸發。
   打出流程會喺結算前先將呢張卡計入 playedThisTurn，所以：
   - 打出前檢查（費用減免、傳奇/裝備異能）用 legionReady：已打 >=1 張；
   - 打出時觸發用 legionTriggered：連自己計 >=2 張，即之前打過另一張。
   暗藏唔係打出，唔計；衍生物同異能唔係卡，唔計；翻開暗藏牌先計。 */
function isLegionCard(card){return !!card&&(card.fx.some(f=>f.startsWith("legion")||f.startsWith("playL:"))||card.id==="ogn021"||card.id==="ogn254")}
function legionReady(p){return p.playedThisTurn>0}
function legionTriggered(p){return p.playedThisTurn>1}
function legionHintHtml(p,card){if(!isLegionCard(card))return "";
 return legionReady(p)
  ?`<p class="ok"><b>軍團已滿足</b>：你本回合已打出 ${p.playedThisTurn} 張牌，目前打出會觸發軍團效果。</p>`
  :`<p class="err"><b>軍團未滿足</b>：你本回合未打過其他牌，目前打出<b>不會</b>觸發軍團效果。想觸發就先打另一張牌（暗藏不視為）。</p>`}
function bfUnits(bi,pi){return allUnits().filter(u=>u.loc===bi&&(pi===undefined||u.owner===pi))}
/* A base is private to its controller; battlefields are shared locations.
   Keep loc unchanged for all existing state, saves and presentation bridges. */
function locationKey(u){return u.loc==="base"?"base:"+u.owner:u.loc}
function sameLocation(a,b){return !!a&&!!b&&locationKey(a)===locationKey(b)}
function heroicTargetOk(pi,u){return u.owner===pi&&allUnits().some(x=>x.owner!==pi&&sameLocation(x,u)&&!protectedFromChoice(pi,x))}
function locationKeys(){return ["base:0","base:1",...G.bfs.map((_,i)=>i)]}
function locationLabel(pi,key){return typeof key==="number"?BFS[G.bfs[key].id].zh:key==="base:"+pi?"我方基地":"敵方基地"}
function unitsAtLocation(key){return allUnits().filter(u=>locationKey(u)===key)}
/* 過量傷害只屬於啱啱嗰場戰鬥嗰個戰場；唔可以攞舊戰鬥/舊回合嘅數字嚟派征服獎勵 */
function excessAt(pi,bf){const e=G&&G.lastExcess&&G.lastExcess[pi];
 return e&&e.bf===bf&&e.stamp===G.turnNo*2+G.turn?e.amt:0}
function might(u,ctx){ /* ctx: 'atk'|'def'|null */
 let m=u.tokenMight!=null?u.tokenMight:(CARDS[u.cardId]?CARDS[u.cardId].might:0);m+=u.buffs+(u.temp||0)+(u.equip||0);
 const c=CARDS[u.cardId]||{fx:[],tags:[]};
 if(c.fx.includes("mightPoints"))m+=P(u.owner).score;
 const bb=c.fx.find(f=>f.startsWith("buffedBonus"));if(bb&&u.buffs>0)m+=+bb.slice(11);
 const ab=c.fx.find(f=>f.startsWith("aloneBonus"));
 if(ab&&ctx&&typeof u.loc==="number"&&bfUnits(u.loc,u.owner).length===1)m+=+ab.slice(10);
 const gearFx=P(u.owner).gear.filter(g=>g.attached===u.uid).flatMap(g=>CARDS[g.cardId].fx);
 if(ctx==="atk"){let a=u.assaultBonus||0;c.fx.forEach(f=>{const mm=f.match(/^assault(\d)$/);if(mm)a+=+mm[1]});
  /* 裝備授予強攻（鋸齒匕首強攻2 等）：讀已裝備牌嘅 assaultN */
  gearFx.forEach(f=>{const mm=f.match(/^assault(\d)$/);if(mm)a+=+mm[1]});
  if(gearFx.includes("equipAssault"))a+=1;
  /* 路西恩傳奇：每件裝備各俾強攻1 */
  if(P(u.owner).legend.id==="lucian")
   a+=P(u.owner).gear.filter(g=>g.attached===u.uid&&isEquipment(CARDS[g.cardId])).length;
  if(c.fx.includes("ragingSoul")&&P(u.owner).discardedThisTurn)a+=1;
  if(P(u.owner).units.some(x=>x.loc===u.loc&&x.uid!==u.uid&&hasFx(x,"farron")))a+=1;
  if(P(u.owner).units.some(x=>hasFx(x,"rumbleHot"))&&isMech(u))a+=1;
  if(c.fx.includes("duneDrake")&&typeof u.loc==="number"&&bfUnits(u.loc,opp(u.owner)).some(x=>x.ready))m+=2;
  m+=a}
 if(ctx==="def"){let s=u.shieldBonus||0;c.fx.forEach(f=>{const mm=f.match(/^shield(\d)$/);if(mm)s+=+mm[1]});
  /* 裝備授予堅守（布甲堅守2 等）：讀已裝備牌嘅 shieldN */
  gearFx.forEach(f=>{const mm=f.match(/^shield(\d)$/);if(mm)s+=+mm[1]});
  if(gearFx.includes("equipShield"))s+=1;
  if(c.fx.includes("fioraVict")&&m>=5)s+=1;
  if(P(u.owner).legend.id==="rumble"&&isMech(u))s+=1;m+=s}
 if(c.fx.includes("yiMeditative")&&P(u.owner).runes.length>=8)m+=4;
 if(P(u.owner).units.some(x=>x.uid!==u.uid&&x.loc===u.loc&&hasFx(x,"garenCommander")))m+=1;
 if(P(u.owner).legend.id==="masteryi"&&typeof u.loc==="number"&&bfUnits(u.loc,u.owner).length===1&&
  (ctx==="def"||(G.combat&&G.combat.bf===u.loc&&G.combat.defender===u.owner)))m+=2;
 if(c.fx.includes("wizened")&&u.buffs>0)m+=1;
 if(P(u.owner).units.some(x=>x.loc===u.loc&&x.uid!==u.uid&&hasFx(x,"leeCentered"))&&u.buffs>0&&typeof u.loc==="number")m+=2;
 if(P(u.owner).units.some(x=>hasFx(x,"rumbleScrap"))&&isMech(u))m+=1;
 if(c.fx.includes("wielder")&&ctx&&typeof u.loc==="number"&&bfUnits(u.loc,u.owner).length===1)m+=2;
 if(c.fx.includes("fioraPeerless")&&ctx&&typeof u.loc==="number"&&bfUnits(u.loc,u.owner).length===1&&bfUnits(u.loc,opp(u.owner)).length===1)m*=2;
 if(c.fx.includes("mundo"))m+=P(u.owner).trash.length;
 if(c.fx.includes("settKingpin")&&typeof u.loc==="number")m+=bfUnits(u.loc,u.owner).filter(x=>x.buffs>0).length;
 if(typeof u.loc==="number")m+=P(u.owner).units.filter(x=>x.uid!==u.uid&&x.loc===u.loc&&x.cardId==="ogn243").length;
 if(c.fx.includes("ornnForge"))m+=gearCount(u.owner);
 if(c.fx.includes("sivirMerc")&&P(u.owner).spentPowerThisTurn>=2)m+=2;
 if(c.fx.includes("trusty")&&P(u.owner).units.some(x=>x.uid!==u.uid&&x.loc===u.loc))m+=1;
 if(c.fx.includes("gearhead"))m+=(u.equip||0);
 P(u.owner).gear.filter(g=>g.attached===u.uid).forEach(g=>{if(g.cardId==="sfd042"&&g.attachedTurn===G.turnNo&&g.attachedBy===G.turn)m+=2});
 if(ctx==="atk"&&c.fx.includes("warmonger")&&typeof u.loc==="number")m+=bfUnits(u.loc,opp(u.owner)).length;
 if(ctx==="def"&&typeof u.loc==="number"&&P(u.owner).units.some(x=>x.uid!==u.uid&&x.loc===u.loc&&x.cardId==="ogn074"))m+=1;
 if(u.stunned&&typeof u.loc==="number"&&P(opp(u.owner)).units.some(x=>x.loc===u.loc&&x.cardId==="ogn079"))m=Math.max(1,m-8);
 if(typeof u.loc==="number"&&G.bfs[u.loc].id==="warcamp")m+=1;
 /* ===== 潛能怒放：等級/經驗相關戰力 ===== */
 c.fx.forEach(f=>{const mm=f.match(/^levelMight:(\d+):(\d+)$/);if(mm&&P(u.owner).xp>=+mm[1])m+=+mm[2]});
 if(c.fx.includes("neophyte")&&P(u.owner).spentSpell4ThisTurn)m+=4;
 if(c.fx.includes("petalPixie")&&typeof u.loc==="number")m+=bfUnits(u.loc,u.owner).filter(x=>x.temporary).length;
 if(u.token&&P(u.owner).units.some(x=>hasFx(x,"soulShepherd")))m+=1;
 if(c.fx.includes("wilyNewtfish")&&P(u.owner).xpGainedThisTurn)m+=1;
 if(ctx==="atk"&&c.fx.includes("crimsonPigeons")&&typeof u.loc==="number"&&bfUnits(u.loc,u.owner).length>1)m+=2;
 if(P(u.owner).units.some(x=>x.uid!==u.uid&&hasFx(x,"baron")))m+=2;
 if(typeof u.loc==="number"&&G.bfs[u.loc].brush&&(isAnimalUnit(u)||unitTags(u).includes("Ivern")))m+=1;
 if(ctx==="def"&&typeof u.loc==="number"&&G.bfs[u.loc].id==="unlbf210"&&bfUnits(u.loc,u.owner).length===1)m-=2;
 if(ctx==="def"&&u.temporary&&typeof u.loc==="number"&&G.bfs[u.loc].id==="unlbf208")m+=1;
 if(P(u.owner).legend.id==="masteryi3"&&P(u.owner).xp>=6)m+=1;
 return Math.max(0,m)}
function combatCtx(u){return G&&G.combat&&typeof u.loc==="number"&&G.combat.bf===u.loc?(G.combat.attacker===u.owner?"atk":"def"):null}
function currentMight(u){return might(u,combatCtx(u))}
function isMighty(u){return might(u)>=5}
function hasGanking(u){const c=CARDS[u.cardId]||{fx:[]};return c.fx.includes("ganking")||(c.fx.includes("sivirMerc")&&P(u.owner).spentPowerThisTurn>=2)||(typeof u.loc==="number"&&G.bfs[u.loc].id==="ognbf297")||P(u.owner).units.some(x=>x.loc===u.loc&&P(u.owner).gear.some(g=>g.attached===x.uid&&g.cardId==="sfd192"))||u.tempGanking||P(u.owner).gear.some(g=>g.attached===u.uid&&(CARDS[g.cardId].fx.includes("ganking")||CARDS[g.cardId].fx.includes("equipGanking")))||(c.fx.includes("ragingSoul")&&P(u.owner).discardedThisTurn)||(c.fx.includes("bilgeBully")&&u.buffs>0)||(c.fx.includes("fioraVict")&&isMighty(u))||(isMech(u)&&P(u.owner).units.some(x=>hasFx(x,"breakneck")))||c.fx.some(f=>{const mm=f.match(/^levelGanking:(\d+)$/);return mm&&P(u.owner).xp>=+mm[1]})||(c.fx.includes("wilyNewtfish")&&P(u.owner).xpGainedThisTurn)}
function hasTank(u){return hasFx(u,"tank")||(u.token&&P(u.owner).units.some(x=>hasFx(x,"lilliaProtector")))||P(u.owner).gear.some(g=>g.attached===u.uid&&CARDS[g.cardId].fx.includes("tank"))||u.tempTank||P(u.owner).gear.some(g=>g.attached===u.uid&&CARDS[g.cardId].fx.includes("equipTank"))}
function deflectAmt(u){let a=0;const c=CARDS[u.cardId]||{fx:[]};
 if(c.fx.includes("deflect2"))a=Math.max(a,2);else if(c.fx.includes("deflect"))a=Math.max(a,1);
 if(hasFx(u,"fioraVict")&&isMighty(u))a=Math.max(a,1);
 if(isMech(u)&&P(u.owner).units.some(x=>hasFx(x,"breakneck")))a=Math.max(a,1);
 if(P(u.owner).gear.some(g=>g.cardId==="sfd104"))a=Math.max(a,1);
 if(u.buffs>0&&P(u.owner).gear.some(g=>g.cardId==="ogn063"))a=Math.max(a,1);
 if(P(u.owner).gear.some(g=>g.attached===u.uid&&CARDS[g.cardId].fx.includes("deflect")))a=Math.max(a,1);
 c.fx.forEach(f=>{const mm=f.match(/^levelDeflect:(\d+)$/);if(mm&&P(u.owner).xp>=+mm[1])a=Math.max(a,1)});
 if(typeof u.loc==="number"&&P(u.owner).units.some(x=>x.uid!==u.uid&&x.loc===u.loc&&typeof x.loc==="number"&&hasFx(x,"allay")))a=Math.max(a,1);
 if(u.token==="bird")a=Math.max(a,1);
 return a}
function hasDeflect(u){return deflectAmt(u)>0}
function assignedLast(u){return u.cardId==="ogn068"||u.cardId==="sfd173"||hasFx(u,"backline")}
function gearCount(pi){return P(pi).gear.length+P(pi).gold+P(pi).goldExh}
function addGold(pi,n,exhausted){const p=P(pi);if(exhausted===false)p.gold+=n;else p.goldExh+=n;sfx("goldGain");log(`${whoOf(p)}打出金幣衍生物×${n}${exhausted===false?"":"（休眠）"}。`)}
/* 從正面朝下打出牌時嘅觸發（黑市掮客 sfd121、卡特蓮娜 unl023、ember）：
   所有打出路徑（翻暗藏、暗藏反制）都要行，唔好只寫喺 playHiddenInner。
   每隻掮客各觸發一次，生休眠金幣。 */
async function faceDownPlayTriggers(pi){const p=P(pi);
 for(const kat of[...p.units.filter(u=>u.cardId==="unl023")]){
  const t=await chooseUnit(pi,x=>x.owner!==pi,"卡特蓮娜・暗裡藏刀：對一名敵方單位造成2點傷害");
  if(t)await dealDamage(t,2,pi,true)}
 p.units.filter(u=>hasFx(u,"ember")).forEach(u=>u.temp=(u.temp||0)+2);
 const brokers=p.units.filter(u=>u.cardId==="sfd121").length;
 if(brokers){log(`黑市掮客觸發${brokers>1?"×"+brokers:""}：從正面朝下打出牌。`);addGold(pi,brokers)}}
function drawCard(p,silent){
 if(!G||G.over||p._burning)return null;
 let burns=0;
 while(!p.mainDeck.length&&!G.over){
  p.mainDeck=shuffle(p.trash.filter(id=>CARDS[id]));p.trash=[];
  const other=opp(G.players.indexOf(p));
  log(`<b>燃盡！</b>${whoOf(p)}主牌堆抽空，回收棄牌，對手得1分。`);
  p._burning=true;try{gainPoint(other,"燃盡",undefined,burns++>0)}finally{p._burning=false}
 }
 if(G.over||!p.mainDeck.length)return null;
 const id=p.mainDeck.pop();p.hand.push(id);p.drawnThisTurn=(p.drawnThisTurn||0)+1;
 fxDrawFlight(G.players.indexOf(p),id,p.hand.length-1);if(!silent)log(`${whoOf(p)}抽1張牌。`);
 if(p.drawnThisTurn===2&&p.gear.some(g=>g.cardId==="unl074")&&!p.jewelDone){p.jewelDone=true;
  G.pendingTriggers=G.pendingTriggers||[];G.pendingTriggers.push({type:"jewel",pi:G.players.indexOf(p)})}
 return id}
async function weaponmasterPrompt(pi,u){const p=P(pi);
 const gs=p.gear.filter(g=>isEquipment(CARDS[g.cardId]));
 if(!gs.length)return;
 if(p.isAI){ /* AI：有未裝備嘅裝備先裝，唔搶已裝喺其他單位嘅 */
  const g=gs.find(g=>!g.attached);if(!g)return;
  const cost=EQUIP_COST[g.cardId]||[0,"any"];
  if(canPay(p,cost[0],0,cost[1])){await pay(p,cost[0],0,cost[1]);await attachGear(pi,g,u,true)}
  return}
 if(!await askYes(pi,"武器大師",`將一件裝備以少1符能裝備到「${unitName(u)}」？（可以不用，之後自行付符能裝備）`))return;
 const x=await chooseGear(pi,(g,q)=>q===pi&&isEquipment(CARDS[g.cardId]),"武器大師：選擇裝備");
 if(!x)return;
 const cost=EQUIP_COST[x.g.cardId]||[0,"any"];
 if(canPay(p,cost[0],0,cost[1])){await pay(p,cost[0],0,cost[1]);await attachGear(pi,x.g,u,true)}
 else log("武器大師：能量不足，沒有裝備。")}
async function flushPendingTriggers(){if(!G||!G.pendingTriggers)return;
 while(G.pendingTriggers.length){const t=G.pendingTriggers.shift();
  if(t.type==="jewel"){const u=await chooseUnit(t.pi,x=>x.owner===t.pi,"冰封寶石：本回合抽第二張牌，令友方單位本回合戰力+2");
   if(u)await tempMight(t.pi,u,2)}
  if(t.type==="weaponmaster"){const u=unitByUid(t.uid);
   if(u&&u.owner===t.pi)await weaponmasterPrompt(t.pi,u)}
  if(t.type==="zilean"&&await askYes(t.pi,"極靈・時間魔法師","額外打出該衍生物單位的一名複製體？（每回合一次）",true)){
   const conf={recruit:{n:"侍從",m:1},sprite:{n:"精靈",m:3},mech:{n:"機甲",m:3},sand:{n:"沙兵",m:2},bird:{n:"戰鷹",m:1}}[t.kind];
   P(t.pi).units.push({uid:uidSeq++,cardId:"token",token:t.kind,tokenName:conf.n,tokenMight:conf.m,owner:t.pi,loc:t.loc,ready:t.ready,damage:0,buffs:0,temp:0,equip:0,stunned:false,temporary:t.temporary,zileanCopy:true});
   log("極靈・時間魔法師複製衍生物單位。");updateControl()}}}
function gainPoint(pi,why,bf,unpreventable=false){if(G.over)return false;const p=P(pi),who=whoOf(p);
 if(!unpreventable&&P(opp(pi)).units.some(u=>u.cardId==="sfd060"&&typeof u.loc==="number")){log(`${who}沒有得分（${why}）：蒂安娜・冕衛在戰場，對手不能得分。`);return false}
 if(!unpreventable&&bf!==undefined&&G.bfs[bf].id==="sfdbf209"&&p.turnsTaken<3){log(`${who}沒有得分（${why}）：失落紀念碑第三回合前不能在此得分。`);return false}
 p.score++;log(`<b>${who}得1分（${why}），現為 ${p.score} 分。</b>`);fxScoreFloat(pi,bf);
 if(unpreventable||why==="燃盡")checkWin();
 const sw=P(opp(pi)).gear.find(g=>g.cardId==="unl085");if(sw&&!G.over){drawCard(P(opp(pi)));log("沉底工坊：對手得分，你抽1張牌。")}
 checkWin();return true}
function checkWin(){if(G.over)return;const[a,b]=G.players;if((a.score>=G.victory&&a.score>b.score)||(b.score>=G.victory&&b.score>a.score)){
 endMatch(a.score>b.score?0:1,"先到"+G.victory+"分")}}
function endMatch(w,reason){if(!G||G.over)return;G.over=true;G.winner=w;const[a,b]=G.players;
 sfx(w===0?"victory":"defeat");
 log(`<b>遊戲結束：${whoOf(G.players[w])}獲勝！🎉</b>（${reason||""}）比分 ${whoOf(a)} ${a.score} : ${b.score} ${whoOf(b)}`);
 if(endTurnResolve){const r=endTurnResolve;endTurnResolve=null;r()}
 render();
 if(typeof tutorial!=="undefined"&&tutorial){
  if(tutLevel()&&tutLevel().final&&tutorial.phase==="scenario"&&w===0){tutScenarioWon();return}
  if(tutorial.phase==="full"&&w===0){tutorial.flags.fullWon=true;return}
  if(tutorial.phase==="full"&&w!==0){tutorial.failing=true;
   ask(`<div class="tutdone"><img src="${legendImg(LEGENDS.masteryi)}" alt="易大師・無極劍聖"><div><h2>練習賽落敗</h2><p>比分 你 ${a.score} : ${b.score} 陪練蓋倫。請善用征服與據守得分。保留防守單位，下一回合便有機會再得一分。</p></div></div><div class="acts"><button class="primary" onclick="answer('full')">重新挑戰練習賽</button><button onclick="answer('list')">返回教學列表</button></div>`)
   .then(v=>{if(!tutorial)return;tutorial.failing=false;
    if(v==="full")tutRetry();else tutExit()});return}
  return}
 if(typeof online!=="undefined"&&online&&online.role==="host"&&online.inMatch){
  online.inMatch=false;sendSnapshot(true);
  onlineSend({t:"gameover",winner:w,reason:reason||"",score:[a.score,b.score]});
  ask(`<h2>${w===0?"你獲勝！🎉":esc(online.oppName||"對手")+"獲勝"}</h2><p>最終比分 你 ${a.score} : ${b.score} ${esc(online.oppName||"對手")}（${esc(reason||"")}）</p><div class="acts"><button class="primary" onclick="answer('again')">再來一局（同房）</button><button onclick="answer('lobby')">返回連線大廳</button></div>`)
   .then(v=>{if(v==="again")startOnlineMatch();else{view="online";render()}});
  return}
 if(typeof online!=="undefined"&&online&&online.role==="guest")return; /* 客人等房主 gameover 訊息 */
 ask(`<h2>${w===0?"你獲勝！🎉":"AI 獲勝"}</h2><p>最終比分 你 ${a.score} : ${b.score} AI（先到${G.victory}分）</p><div class="acts"><button class="primary" onclick="answer('again')">再來一局</button><button onclick="answer('home')">返回主頁</button></div>`).then(v=>{if(v==="again")startGame();else{view="home";render()}})}
function channel(p,n,exhausted){let c=0;for(let i=0;i<n&&p.runeDeck.length;i++){p.runes.push({domain:p.runeDeck.pop(),ready:!exhausted});c++}return c}
function readyRunes(p){return p.runes.filter(r=>r.ready).length}
function powerSources(p,domain){let n=p.gold+(p.powerPool.any||0)+(domain!=="any"?(p.powerPool[domain]||0):Object.values(p.powerPool).reduce((a,b)=>a+b,0)- (p.powerPool.any||0));
 p.runes.forEach(r=>{if(domain==="any"||r.domain===domain)n++});return n}
function poolPower(p,domain){let n=(p.powerPool.any||0)+(p._payPurpose==='spell'?(p.powerPoolSpell||0):0)+(p._payPurpose==='gear'?(p.powerPoolGear||0):0);if(domain==="any")n+=Object.entries(p.powerPool).filter(([k])=>k!=="any").reduce((a,[,v])=>a+v,0);
 else n+=p.powerPool[domain]||0;return n}
function canPay(p,energy,power,domain){energy=Math.max(0,energy-(p.energyPool||0)-(p._payPurpose==="spell"?(p.energyPoolSpell||0):0)-((G&&G.combat)?(p.poolShowdown||0):0));
 if(readyRunes(p)<energy)return false;
 if(power>0&&(p.runes.filter(r=>domain==="any"||r.domain===domain).length+p.gold+poolPower(p,domain))<power)return false;
 const domainRunes=p.runes.filter(r=>domain==="any"||r.domain===domain);
 const exhDomain=domainRunes.filter(r=>!r.ready).length;
 const needFromReady=Math.max(0,power-exhDomain-p.gold-poolPower(p,domain));
 return readyRunes(p)>=energy&&needFromReady<=readyRunes(p)}
function spendGold(p){p.gold--;p.spentPowerThisTurn++;
 if(p.legend.id==="renataglasc"&&p.score>=G.victory-3){p.energyPool++;log("睿娜妲傳奇：金幣額外產生1能量。")}
 sfx("gold");log(`${whoOf(p)}消耗金幣產生符能。`)}
/* Gold is an optional alternative source of Wild Power. Preview the entire choice
   before committing payment; pool resources are already generated and used first. */
function goldPaymentRange(p,power,domain){
 const need=Math.max(0,power-poolPower(p,domain));
 const eligible=p.runes.filter(r=>domain==="any"||r.domain===domain).length;
 return {need,eligible,min:Math.max(0,need-eligible),max:Math.min(need,p.gold||0)};
}
async function pay(p,energy,power,domain){
 const {need,eligible,min,max}=goldPaymentRange(p,power,domain);
 let goldCount=min;
 if(max>min){
  const pi=G.players.indexOf(p),d=domain==="any"?"任意":(DOM[domain]||domain);
  if(p.isAI){goldCount=max} // Preserve reusable runes when a ready Gold can cover the cost.
  else {
   const options=Array.from({length:max-min+1},(_,i)=>min+i);
   const selected=await askP(pi,`<h3>選擇符能支付方式</h3><p>需支付 ${power} 符能（${d}）；扣除已有符能後尚需 ${need}。</p><p class="mut">可回收符文 ${eligible} 張 · 活躍金幣 ${p.gold} 枚 · 休眠金幣 ${p.goldExh||0} 枚（不可使用）</p><div class="acts gold-payment">${options.map(n=>`<button class="${n===max?'primary':''}" onclick="answer('gold:${n}')">${n?`消耗 ${n} 枚金幣`:''}${n&&need-n?' ＋ ':''}${need-n?`回收 ${need-n} 張符文`:''}</button>`).join("")}</div>`);
   const chosen=typeof selected==="string"&&/^gold:\d+$/.test(selected)?Number(selected.slice(5)):min;
   if(options.includes(chosen))goldCount=chosen;
  }
 }
 return payNow(p,energy,power,domain,goldCount);
}
function payNow(p,energy,power,domain,goldCount=0){
 let e=energy;
 if(G&&G.combat&&p.poolShowdown){const u=Math.min(e,p.poolShowdown);p.poolShowdown-=u;e-=u}
 if(p._payPurpose==="spell"&&p.energyPoolSpell){const u=Math.min(e,p.energyPoolSpell);p.energyPoolSpell-=u;e-=u}
 const fromPool=Math.min(e,p.energyPool||0);p.energyPool-=fromPool;e-=fromPool;
 const sorted=[...p.runes].sort((a,b)=>((domain!=="any"&&a.domain===domain)?1:0)-((domain!=="any"&&b.domain===domain)?1:0));
 for(const r of sorted){if(e<=0)break;if(r.ready){r.ready=false;e--}}
 let pw=power;
 /* 先用符能池（指定流派先，後任意） */
 if(pw>0&&domain!=="any"&&p.powerPool[domain]){const u=Math.min(pw,p.powerPool[domain]);p.powerPool[domain]-=u;pw-=u;p.spentPowerThisTurn+=u}
 if(pw>0&&p._payPurpose==='spell'&&p.powerPoolSpell){const u=Math.min(pw,p.powerPoolSpell);p.powerPoolSpell-=u;pw-=u;p.spentPowerThisTurn+=u}
 if(pw>0&&p._payPurpose==='gear'&&p.powerPoolGear){const u=Math.min(pw,p.powerPoolGear);p.powerPoolGear-=u;pw-=u;p.spentPowerThisTurn+=u}
 if(pw>0&&p.powerPool.any){const u=Math.min(pw,p.powerPool.any);p.powerPool.any-=u;pw-=u;p.spentPowerThisTurn+=u}
 if(pw>0&&domain==="any"){for(const k of Object.keys(p.powerPool)){if(pw<=0)break;if(k==="any")continue;const u=Math.min(pw,p.powerPool[k]);p.powerPool[k]-=u;pw-=u;p.spentPowerThisTurn+=u}}
 while(pw>0&&goldCount>0&&p.gold>0){spendGold(p);pw--;goldCount--}
 const cand=p.runes.filter(r=>domain==="any"||r.domain===domain).sort((a,b)=>(a.ready?1:0)-(b.ready?1:0));
 let recycled=0;
 for(const r of cand){if(pw<=0)break;if(r.ready){p.energyPool=(p.energyPool||0)+1;log(`回收活躍符文，先產生1能量（能量池 ${p.energyPool}）。`)}p.runes.splice(p.runes.indexOf(r),1);p.runeDeck.unshift(r.domain);pw--;recycled++;p.spentPowerThisTurn++}
 while(pw>0&&p.gold>0){spendGold(p);pw--}
 if(recycled&&p.legend.id==="sivir"&&p.legendReady){p.legendReady=false;addGold(G.players.indexOf(p),1);log("希維爾傳奇：回收符文，休眠打出金幣。")}}
function cardCost(p,card,opts){opts=opts||{};let e=card.energy;const fx=card.fx;const pi=G?G.players.indexOf(p):0;
 if(fx.includes("legionCheap")&&legionReady(p))e-=2;
 if(fx.includes("production")&&p.units.some(isMech))e-=2;
 if(fx.includes("findCenter")&&G&&P(opp(pi)).score>=5)e-=2;
 if(card.type==="spell"&&p.units.some(u=>hasFx(u,"eager")&&typeof u.loc==="number"))e=Math.max(1,e-1);
 if(card.id==="ogn014")e-=p.units.reduce((m,u)=>Math.max(m,might(u)),0);
 if(card.tags.includes("Dragon")&&p.units.some(u=>u.cardId==="ogn140"))e=Math.max(1,e-2);
 if(card.id==="ogn195")e-=p.trash.length;
 if(card.id==="sfd012")e=Math.max(1,e-p.playedThisTurn);
 if(card.id==="sfd103")e-=2*p.units.filter(isMighty).length;
 if(card.id==="sfd055")e-=2*p.scoredHoldThisTurn;
 if(card.id==="ogn144"&&p.enemyDiedThisTurn)e-=2;
 if((card.id==="sfd010"||card.id==="sfd164")&&opts.fromZone&&opts.fromZone!=="hand")e-=2;
 if(card.type==="spell"&&p.nextSpellDiscount)e-=p.nextSpellDiscount;
 if(card.type==="gear"&&p.gearFreeEnergy&&card.energy<=7)e=0;
 if(card.type==="gear"&&G&&[0,1].some(i=>G.bfs[i].id==="sfdbf213"&&G.bfs[i].controller===pi)&&!p.playedEquipmentThisTurn&&!card.tags.includes("Equipment"))e-=1;
 if(card.type==="spell"&&G&&G.combat){const vexMine=p.units.some(u=>u.cardId==="sfd146"&&u.loc===G.combat.bf);
  const vexFoe=P(opp(pi)).units.some(u=>u.cardId==="sfd146"&&u.loc===G.combat.bf);
  if(vexMine)e=Math.max(1,e-1);if(vexFoe)e+=1}
 if(card.id==="unl059"){const x=p.xp||0;e-=x>=11?6:x>=6?4:x>=3?2:0}
 if(card.id==="unl091"){const x=p.xp||0;e-=x>=11?4:x>=6?2:0}
 if(card.id==="unl035"&&G&&P(opp(pi)).units.some(u=>u.stunned))e-=2;
 if(card.id==="unl089"&&p.spentSpell4ThisTurn)e=0;
 if(card.id==="unl168"&&opts.loyaltyAnimal)e-=2;
 if(card.id==="unl178"&&opts.spendXP)e-=3;
 if(card.type==="unit"&&!card.fx.includes("token")&&p.vaultsTax)e+=p.vaultsTax;
 if(opts.reduction)e-=opts.reduction;
 if(opts.freeEnergy)e=0;
 return Math.max(0,e)}
function cardPowerCost(p,card,opts){opts=opts||{};let pw=card.power;
 if(card.id==="sfd055")pw=Math.max(0,pw-p.scoredHoldThisTurn);
 if(card.id==="unl059"){const x=p.xp||0;pw=Math.max(0,pw-(x>=11?3:x>=6?2:x>=3?1:0))}
 if(card.id==="unl089"&&p.spentSpell4ThisTurn)pw=1;
 if(card.fx.includes("sentinelPower")&&G&&G.bfs.some((b,i)=>b.id==="unlbf217"&&b.controller===G.players.indexOf(p)))pw=Math.max(0,pw-1);
 if(opts.freePower)pw=0;
 if(opts.powerReduction)pw=Math.max(0,pw-opts.powerReduction);
 return pw}
function powerDomain(card){return card.domains.length===1?card.domains[0]:"any"}
/* OGN-150 海怪獵人：打出時可消耗任意數量增益作額外費用，每個減1身軀符能（減總費用，含急速） */
function krakenBuffsAvailable(p){return p.units.reduce((s,u)=>s+(u.buffs||0),0)}
function minPowerCost(p,card,opts){let pw=cardPowerCost(p,card,opts);
 if(card.fx.includes("krakenBuffPowerCost"))pw=Math.max(0,pw-Math.min(pw,krakenBuffsAvailable(p)));
 return pw}
const SEAL_DOMAINS={ogn040:"Fury",ogn081:"Calm",ogn120:"Mind",ogn163:"Body",ogn204:"Chaos",ogn245:"Order"};
function sealFor(p,domain){return p.gear.find(g=>g.ready&&SEAL_DOMAINS[g.cardId]&&(domain==="any"||SEAL_DOMAINS[g.cardId]===domain))}
function legendPowerFor(p,card){return p.legendReady&&((card.type==="spell"&&p.legend.id==="kaisa")||(card.type==="gear"&&p.legend.id==="ornn"))?1:0}
function canAffordCard(p,card,opts){const prev=p._payPurpose;p._payPurpose=card.type;
 const poolKey=card.type==="spell"?"powerPoolSpell":card.type==="gear"?"powerPoolGear":null;
 if(poolKey&&legendPowerFor(p,card))p[poolKey]=(p[poolKey]||0)+1;
 let ok=canPay(p,cardCost(p,card,opts),Math.max(0,minPowerCost(p,card,opts)-(sealFor(p,powerDomain(card))?1:0)),powerDomain(card));
 if(poolKey&&legendPowerFor(p,card))p[poolKey]--;
 if(!ok&&card.id==="unl089"&&p.spentSpell4ThisTurn)ok=canPay(p,card.energy,card.power,"Mind");
 p._payPurpose=prev;return ok}
async function discardCards(pi,n,reason){const p=P(pi);let done=0;
 while(done<n&&p.hand.length){let idx;
  if(p.isAI){idx=p.hand.indexOf([...p.hand].sort((a,b)=>CARDS[b].energy-CARDS[a].energy)[0])}
  else{idx=await askP(pi,`<h3>棄牌（${reason}）</h3><p class="mut">輕觸一張牌棄置（${done+1}/${n}）</p><div class="pickgrid">${p.hand.map((id,i)=>`<button class="pickcard" onclick="answer(${i})"><img src="${cardImg(CARDS[id])}" alt="${esc(CARDS[id].zh)}"><span class="plabel">${esc(CARDS[id].zh)}・${CARDS[id].energy}費</span></button>`).join("")}</div>`)}
  if(idx===null||idx===undefined)break;
  const[id]=p.hand.splice(idx,1);p.trash.push(id);done++;p.discardedThisTurn=true;
  log(`${whoOf(p)}棄置「${CARDS[id].zh}」。`);if(id==="ogn182")drawCard(p);
  p.units.filter(u=>hasFx(u,"jinxRebel")).forEach(u=>{u.ready=true;u.temp=(u.temp||0)+1;log(`「${CARDS[u.cardId].zh}」因棄牌活躍，戰力+1。`)});
  if(id==="flame"&&canPay(p,0,1,"Fury")){let yes=p.isAI?true:await askP(pi,`<h3>咬咬燃燒彈</h3><p>付狂怒符能（回收一張狂怒符文）打出該單位？</p><div class="acts"><button class="primary" onclick="answer(true)">打出</button><button onclick="answer(false)">不打出</button></div>`);
   if(yes){await pay(p,0,1,"Fury");p.trash.splice(p.trash.indexOf(id),1);p.playedThisTurn++;await playUnit(pi,id,"base",{});await afterPlayCard(pi,CARDS[id])}}}
 return done}
async function vision(pi){const p=P(pi);if(!p.mainDeck.length)return;await lookTop(pi,1);if(!p.mainDeck.length)return;const top=p.mainDeck[p.mainDeck.length-1];
 let rec=p.isAI?CARDS[top].energy>=6:await askP(pi,`<h3>預見</h3><p>主牌堆頂是「${CARDS[top].zh}」（${CARDS[top].energy}費）。回收該單位（放回牌堆底）？</p><div class="acts"><button onclick="answer(true)">回收</button><button class="primary" onclick="answer(false)">留在頂</button></div>`);
 if(rec){p.mainDeck.pop();p.mainDeck.unshift(top);log(`${whoOf(p)}預見後回收牌堆頂。`);await onRecycle(pi)}}
async function onRecycle(pi,n){if(n!==undefined&&n<=0)return;const p=P(pi);const k=p.units.find(u=>hasFx(u,"karma"));if(k){const t=await chooseUnit(pi,x=>x.owner===pi,"卡瑪：增益一名友方單位");if(t)await buffUnit(t)}}
function bestFriendly(pi){const us=P(pi).units;return us.sort((a,b)=>might(b)-might(a))[0]}
async function buffUnit(u){if(!u||!unitByUid(u.uid))return false;
 if(u.buffs>0){log(`「${unitName(u)}」已有增益，不再疊加。`);return false}
 const before=isMighty(u);u.buffs=1;
 log(`「${unitName(u)}」獲得增益（戰力+1）。`);
 if(P(u.owner).buffExtra){u.temp=(u.temp||0)+1;log("團結一致：增益額外+1戰力。")}
 await mightyCheck(u,before);
 if(u.cardId==="sfd047")await readyUnit(u.owner,u,true);
 const mist=P(u.owner).gear.find(g=>g.cardId==="ogn152"&&g.ready);
 if(mist&&canPay(P(u.owner),0,1,"Body")&&await askYes(u.owner,"霧落","付身軀符能並休眠霧落，活躍被增益單位？",false)){
  await pay(P(u.owner),0,1,"Body");mist.ready=false;await readyUnit(u.owner,u,true)}return true}
async function mightyCheck(u,before){if(before||!isMighty(u))return;const p=P(u.owner);
 if(p.legend.id==="fiora"&&p.legendReady){let yes=p.isAI?true:await askP(u.owner,`<h3>菲歐拉傳奇</h3><p>「${unitName(u)}」變為威猛。休眠傳奇，休眠導引1張符文？</p><div class="acts"><button class="primary" onclick="answer(true)">導引</button><button onclick="answer(false)">不使用</button></div>`);
  if(yes){p.legendReady=false;channel(p,1,true);log("菲歐拉傳奇休眠導引1張符文。")}}
 const w=p.units.find(x=>hasFx(x,"fioraWorthy"));if(w&&canPay(p,0,1,"Order")&&!u.ready&&
  await askYes(u.owner,"菲歐拉・配得榮耀",`付秩序符能令「${unitName(u)}」活躍？`,true)){
  await pay(p,0,1,"Order");u.ready=true;log("菲歐拉・配得榮耀令威猛單位活躍。")}}
function spawnToken(pi,kind,loc,ready){const conf={recruit:{n:"侍從",m:1},sprite:{n:"精靈",m:3},mech:{n:"機甲",m:3},sand:{n:"沙兵",m:2},bird:{n:"戰鷹",m:1},reflection:{n:"映像",m:0}}[kind];
 const u={uid:uidSeq++,cardId:"token",token:kind,tokenName:conf.n,tokenMight:conf.m,owner:pi,loc,ready:!!ready,damage:0,buffs:0,temp:0,equip:0,stunned:false,temporary:kind==="sprite"};
 if(P(pi).units.some(x=>x.cardId==="sfd171"))u.ready=true;
 if(P(pi).legend.id==="masteryi3"&&P(pi).xp>=11)u.ready=true;
 P(pi).units.push(u);log(`${whoOf(P(pi))}打出${conf.m}戰力${conf.n}衍生物。`);updateControl();
 for(const lil of P(pi).units.filter(x=>hasFx(x,"lilliaProtector")&&x.uid!==u.uid)){
  lil.temp=(lil.temp||0)+1;log("莉莉亞・夢境守護者：打出衍生物單位，本回合戰力+1。")}
 const zil=P(pi).units.find(x=>hasFx(x,"zilean")&&typeof x.loc==="number"&&!x.zileanUsed&&x.uid!==u.uid);
 if(zil&&kind!=="reflection"&&!u.zileanCopy){zil.zileanUsed=true;
  G.pendingTriggers=G.pendingTriggers||[];
  G.pendingTriggers.push({type:"zilean",pi,kind,loc,ready:u.ready,temporary:u.temporary})}
 if(kind==="sand"&&P(pi).legend.id==="azir"&&P(pi).gear.some(g=>isEquipment(CARDS[g.cardId]))){
  /* 沙兵有武器大師：係「可以」裝備，俾玩家揀用唔用，唔自動裝 */
  G.pendingTriggers=G.pendingTriggers||[];
  G.pendingTriggers.push({type:"weaponmaster",pi,uid:u.uid})}
 return u}
/* ===== 潛能怒放：經驗 / 等級 / 預知 / 動物標籤 ===== */
function gainXP(pi,n){const p=P(pi);p.xp=(p.xp||0)+n;p.xpGainedThisTurn=true;
 log(`${whoOf(p)}獲得 ${n} 經驗（現有 ${p.xp}）。`)}
function unitTags(u){const c=CARDS[u.cardId];const t=c?[...c.tags]:[];
 if(u.token==="bird"&&!t.includes("鳥類"))t.push("鳥類");
 if(u.extraTags)u.extraTags.forEach(x=>{if(!t.includes(x))t.push(x)});return t}
const ANIMAL_TAGS=["鳥類","貓科","犬形","普羅"];
function animalTagsOf(u){return unitTags(u).filter(t=>ANIMAL_TAGS.includes(t))}
function isAnimalUnit(u){return animalTagsOf(u).length>0}
function isAnimalCard(c){return c.tags.some(t=>ANIMAL_TAGS.includes(t))}
function distinctAnimalTags(pi){const s=new Set();P(pi).units.forEach(u=>animalTagsOf(u).forEach(t=>s.add(t)));return s}
async function predict(pi,n){const p=P(pi);if(!p.mainDeck.length)return;
 const top=p.mainDeck.splice(-n).reverse();const rec=[],keep=[];
 for(const id of top){let yes;
  if(p.isAI)yes=CARDS[id].energy>=6;
  else yes=await askP(pi,`<h3>預知 ${n}</h3><p>牌堆頂附近有「${CARDS[id].zh}」（${CARDS[id].energy}費）。回收該單位（放牌堆底）定留在頂？</p><div class="acts"><button onclick="answer(true)">回收</button><button class="primary" onclick="answer(false)">留在頂</button></div>`);
  (yes?rec:keep).push(id)}
 keep.reverse().forEach(id=>p.mainDeck.push(id));
 rec.forEach(id=>p.mainDeck.unshift(id));
 log(`${whoOf(p)}預知 ${n}${rec.length?"，回收 "+rec.length+" 張":"，全部留在頂"}。`);
 if(rec.length)await onRecycle(pi)}
function spawnCopy(pi,src,loc,ready){const u={uid:uidSeq++,cardId:src.cardId,token:"reflection",tokenName:"映像・"+unitName(src),
 tokenMight:might(src),owner:pi,loc,ready:!!ready,damage:0,buffs:0,temp:0,equip:0,stunned:false,temporary:true,extraTags:src.extraTags};
 P(pi).units.push(u);log(`${whoOf(P(pi))}打出映像複製「${unitName(src)}」（${u.tokenMight}戰力，瞬息）。`);updateControl();return u}
async function tokenLocAsk(pi,title){const p=P(pi);const ctr=[0,1,2].filter(i=>G.bfs[i]&&G.bfs[i].controller===pi);
 if(!ctr.length||p.isAI)return ctr.length?ctr[0]:"base";
 const v=await askP(pi,`<h3>${title}</h3><p class="mut">衍生物打出到邊？</p><div class="acts"><button class="primary" onclick="answer('base')">基地</button>${ctr.map(i=>`<button onclick="answer(${i})">${BFS[G.bfs[i].id].zh}</button>`).join("")}</div>`);
 return v===undefined||v===null?"base":v}
async function killUnit(u,cause,opts){opts=opts||{};const p=P(u.owner);const idx=p.units.indexOf(u);if(idx<0)return false;
 /* 替代效應 */
 const ga=p.gear.find(g=>g.cardId==="sfd051"&&g.attached===u.uid);
 if(ga){await killGear(u.owner,ga,"守護天使代替死亡");u.damage=0;await recallUnit(u,true);
  log(`守護天使代替「${unitName(u)}」死亡，治療休眠召回。`);return false}
 const zh=p.gear.find(g=>g.cardId==="ogn077");
 if(zh&&!opts.noReplace){await killGear(u.owner,zh,"中婭沙漏代替死亡");u.damage=0;await recallUnit(u,true);
  log(`中婭沙漏代替「${unitName(u)}」死亡，休眠召回。`);return false}
 if(u.armoryGuard&&canPay(p,0,1,"Fury")&&await askYes(u.owner,"無牌照軍械庫",`付狂怒符能，召回「${unitName(u)}」代替死亡？`)){
  await pay(p,0,1,"Fury");u.armoryGuard=false;u.damage=0;await recallUnit(u,true);return false}
 if(p.legend.id==="sett"&&p.legendReady&&u.buffs>0&&canPay(p,0,1,"any")&&
  await askYes(u.owner,"賽特傳奇",`付任意符能並休眠傳奇，消耗增益召回「${unitName(u)}」代替死亡？`)){
  await pay(p,0,1,"any");p.legendReady=false;await spendBuff(u);u.damage=0;await recallUnit(u,true);return false}
 const soraka=p.units.find(x=>x.cardId==="sfd173"&&x.uid!==u.uid&&x.loc===u.loc&&typeof u.loc==="number"&&might(u)<might(x));
 if(soraka&&!opts.noReplace){u.damage=0;await recallUnit(u,true);
  log(`索拉卡代替「${unitName(u)}」死亡，治療休眠召回。`);return false}
 if(u.highlander){u.highlander=false;u.damage=0;await recallUnit(u,true);
  log(`高原血統代替「${unitName(u)}」死亡，休眠召回基地。`);return false}
 if(u.tactical){u.tactical=false;u.damage=0;await recallUnit(u,true);
  log(`戰術撤退代替「${unitName(u)}」死亡，治療休眠召回。`);return false}
 if(opts.inCombat&&typeof u.loc==="number"&&G.bfs[u.loc].id==="unlbf206"&&canPay(p,0,3,"any")&&
  await askYes(u.owner,"破曉喘息","付3任意符能，治療休眠召回代替戰鬥死亡？",true)){
  await pay(p,0,3,"any");u.damage=0;await recallUnit(u,true);
  log(`破曉喘息代替「${unitName(u)}」戰鬥死亡。`);return false}
 const diedAlone=p.units.filter(x=>x.loc===u.loc).length===1;
 const wasBuffed=u.buffs>0,loc=u.loc,owner=u.owner;
 const zeroDrive=p.gear.find(g=>g.cardId==="sfd090"&&g.attached===u.uid);
 /* 神聖巨剪：亡語係被裝備單位嘅文字，單位死亡時抽1（裝備本身留喺基地） */
 const shears=p.gear.filter(g=>g.cardId==="sfd172"&&g.attached===u.uid).length;
 p.units.splice(idx,1);
 for(let i=0;i<shears;i++){drawCard(p);log("神聖巨剪亡語：抽1張。")}
 p.gear.forEach(g=>{if(g.attached===u.uid)detachGear(g)});
 const name=unitName(u);sfx("death");log(`「${name}」被消滅${cause?"（"+cause+"）":""}。`);
 G.unitDiedThisTurn=true;
 if(!u.token){if(zeroDrive||u.banishInstead){p.banished.push(u.cardId);u.deathZone="banished";log(`「${name}」被放逐代替進入棄牌區。`)}
  else{u.deathZone="trash";p.trash.push(u.cardId)}}
 if(u.goldOnDeath){u.goldOnDeath=false;addGold(opp(owner),1);log("致命華彩：該單位死亡，你打出金幣（休眠）。")}
 if(opts.killerPi!==undefined&&opts.killerPi!==owner){P(opts.killerPi).enemyDiedThisTurn=true;
  const kp=P(opts.killerPi);
  if(kp.legend.id==="sivir"&&!kp.legendReady){kp.legendReady=true;log("希維爾傳奇：敵方單位死亡，傳奇活躍。")}
  if(u.stunned){const shrine=kp.gear.find(g=>g.cardId==="ogn072"&&g.ready);
   if(shrine&&await askYes(opts.killerPi,"索拉里神殿","休眠神殿抽1張？")){shrine.ready=false;drawCard(kp)}}}
 p.friendlyDiedThisTurn=true;
 if(G.phase==="beginning")p.friendlyDiedInBeginning=true;
 for(const x of[...p.units]){if(hasFx(x,"centaur")){x.temp=(x.temp||0)+2;log("不屈半人馬因友方單位死亡戰力+2。")}
  if(hasFx(x,"snapjaws"))gainXP(owner,1)}
 if(u.cardId==="unl172"){drawCard(p);if(G.phase==="beginning"&&G.turn===owner)drawCard(p);
  log("勒布朗・殘影之殤亡語抽牌。")}
 const fx=(u.token&&u.token!=="reflection")?[]:CARDS[u.cardId].fx; /* 映像複製體複製埋規則文字，亡語照觸發（808.1）；其他衍生物無卡面 fx */
 const deathFx=async()=>{
  if(fx.includes("deathDraw"))drawCard(p);
  if(fx.includes("deathGold"))addGold(owner,1);
  if(fx.includes("deathChannel"))channel(p,1,true);
  if(fx.includes("deathLoot")){await discardCards(owner,2,"臥底特工亡語");drawCard(p);drawCard(p)}
  if(fx.includes("deathMech2")){spawnToken(owner,"mech","base");spawnToken(owner,"mech","base")}
  if(fx.includes("deathRecruit3")){for(let i=0;i<3;i++)spawnToken(owner,"recruit","base")}
  if(fx.includes("deathMightyDraw")&&u.wasMighty){drawCard(p);drawCard(p)}
 };
 await deathFx();
 if((!u.token||u.token==="reflection")&&p.units.some(x=>x.cardId==="ogn236")&&fx.some(f=>f.startsWith("death"))){log("卡爾瑟斯：亡語額外觸發。");await deathFx()}
 if(p.units.some(x=>hasFx(x,"viktorLeader"))&&u.token!=="recruit")spawnToken(owner,"recruit","base");
 await deathTriggers(Object.assign(u,{buffs:wasBuffed?1:0,loc}),Object.assign({},opts,{diedAlone}));
 /* 不死鳳凰：法術擊殺（Core Rules 383.2.c.1：觸發喺入棄牌區之後評估，
    所以鳳凰自己被自己法術消滅都觸發；棄牌區每隻鳳凰各自觸發） */
 if(opts.bySpell&&opts.killerPi!==undefined){
  const kp=P(opts.killerPi);
  for(let n=kp.trash.filter(id=>id==="ogn037").length;n>0;n--){
   if(!kp.trash.includes("ogn037")||!canPay(kp,1,1,"Fury"))break;
   if(!await askYes(opts.killerPi,"不死鳳凰","付1能量狂怒符能，由棄牌區打出不死鳳凰？"))break;
   await pay(kp,1,1,"Fury");kp.trash.splice(kp.trash.indexOf("ogn037"),1);
   await playFromZone(opts.killerPi,"ogn037",{freeEnergy:true,freePower:true,fromZone:"trash"})}}
 /* 阿克尚奪取裝備：離場歸還 */
 for(const g of[...p.gear])if(g.stolenBy===u.uid){
  detachGear(g);p.gear.splice(p.gear.indexOf(g),1);P(g.stolenFrom).gear.push(g);
  delete g.stolenBy;delete g.stolenFrom;log(`「${CARDS[g.cardId].zh}」歸還原控制者。`)}
 updateControl();await flushPendingConquers();return true}
/* Open-state cleanup: a player who no longer has units at a battlefield
   loses control unless a Showdown/Combat is ongoing there. Unleashed FAQ 187.4.c / 323.6.
   Hidden cards that no longer belong to the controller go to their owner's Trash. */
let chainDepth=0;
async function withChain(fn){chainDepth++;try{return await fn()}
 finally{chainDepth--;if(chainDepth===0&&G)updateControl()}}
function cleanupBattlefieldControl(i){
 const bf=G.bfs[i];
 /* Core Rules 187.4.c：連鎖上有項目結算期間唔可以失去戰場控制權，
    所以誘餌鉤殺走唯一單位後打出嘅單位仍然可以落返該戰場。 */
 if(!bf||(typeof chainDepth!=="undefined"&&chainDepth>0)||G.focus||G.combat?.bf===i||(G._entryStages||[]).some(s=>s.bf===i))return;
 if(bf.controller!==null&&!bfUnits(i,bf.controller).length){
  log(`${whoOf(P(bf.controller))}失去${BFS[bf.id].zh}控制權：已無單位留守。`);
  bf.controller=null;
 }
 for(const pi of [0,1])if(bf.controller!==pi){
  const p=P(pi),ids=hiddenIds(p,i);
  if(ids.length){p.trash.push(...ids);delete p.hidden[i];if(p.hiddenSince)delete p.hiddenSince[i];
   log(`${whoOf(p)}在${BFS[bf.id].zh}的${ids.length}張暗藏牌因失去控制權進入棄牌區。`)}
 }
}
function stageEntryShowdown(pi,bf){
 if(typeof bf!=="number"||!G.bfs[bf]||G.over||G.combat||
    (G._entryStages||[]).some(s=>s.bf===bf))return null;
 cleanupBattlefieldControl(bf); // repair stale control before a new entrant arrives
 if(G.bfs[bf].controller===pi&&!bfUnits(bf,opp(pi)).length)return null;
 const stage={pi,bf};(G._entryStages||(G._entryStages=[])).push(stage);return stage}
function releaseEntryShowdown(stage){if(stage&&G._entryStages)G._entryStages=G._entryStages.filter(s=>s!==stage)}
async function finishEntryShowdown(stage){
 releaseEntryShowdown(stage);
 if(stage&&!G.over&&bfUnits(stage.bf,stage.pi).length)await showdown(stage.pi,stage.bf);
 else{updateControl();await flushPendingConquers()}}
function updateControl(){if(!G)return;G.pendingConquer=G.pendingConquer||[];
 G.bfs.forEach((bf,i)=>{if((G._entryStages||[]).some(s=>s.bf===i)||(G.combat?.bf===i&&G.focus))return;cleanupBattlefieldControl(i);const a=bfUnits(i,0).length,b=bfUnits(i,1).length;
  const sole=a&&!b?0:b&&!a?1:null;
  if(sole!==null&&bf.controller!==sole){if(G.combat?.bf===i)bf.controller=sole;
   /* 控制權轉手＝征服事件：先登記，喺結算點派分，唔好俾之後嘅 conquer() 誤判「繼續控制」。
      戰鬥/對決/征服觸發進行中唔即刻結算（同時傷害、雙方同歸於盡唔應該得分）。 */
   if(!G.pendingConquer.some(x=>x.pi===sole&&x.bf===i))G.pendingConquer.push({pi:sole,bf:i,needsFocus:!G.combat||G.combat.bf!==i})}})}
/* 結算所有待派嘅征服：仍然獨佔戰場先算征服；結算前已唔再獨佔（例如戰鬥同歸於盡）就取消。 */
async function flushPendingConquers(opts){opts=opts||{};
 if(!G||G._flushingConquer)return;
 if((G._entryStages||[]).length)return;
 if((G.combat||G._conquering)&&!opts.force)return;
 G._flushingConquer=true;
 try{while(G.pendingConquer&&G.pendingConquer.length&&!G.over){
   const {pi,bf}=G.pendingConquer[0];
   if((!G.pendingConquer[0].needsFocus&&G.bfs[bf].controller!==pi)||!bfUnits(bf,pi).length||bfUnits(bf,opp(pi)).length){
    G.pendingConquer.shift();continue}
   if(G.pendingConquer[0].needsFocus){if(G.combat)break;await showdown(pi,bf)}else await conquer(pi,bf)}}
 finally{G._flushingConquer=false}}
/* Imperial Decree OGN-221 creates a turn-long delayed kill trigger. It does
   not alter lethal damage, and the spell's controller owns the resulting kill. */
function imperialSources(){
 const sources=[];
 for(const pi of [opp(G.turn),G.turn])for(let n=Number(P(pi).imperial)||0;n>0;n--)sources.push(pi);
 return sources;
}
async function resolveImperialDamage(uid,sources,inCombat=false){
 for(const pi of sources){
  const u=unitByUid(uid);if(!u||G.over)break;
  log(`帝王聖旨觸發：${whoOf(P(pi))}將消滅實際受到傷害的「${unitName(u)}」。`);
  await temporaryChainWindow(pi,[u],[],{label:"帝王聖旨觸發",description:`${whoOf(P(pi))}的帝王聖旨：消滅受到傷害的「${unitName(u)}」。`});
  const live=unitByUid(uid);
  if(live&&!G.over)await killUnit(live,"帝王聖旨",{killerPi:pi,bySpell:true,inCombat});
 }
}
async function dealDamage(u,amt,srcPi,isSpellAbility,opts){opts=opts||{};
 if(amt<=0||!unitByUid(u.uid))return false;
 if(isSpellAbility&&P(u.owner).unyielding){log("不滅之靈防止法術/異能傷害。");return false}
 if(u.preventDamage){u.preventDamage=false;log(`「${unitName(u)}」防止了傷害。`);return false}
 if(u.cardId==="ogn189"&&(u.movesThisTurn||0)>=2){log("凱隱本回合已移動兩次，不受傷害。");return false}
 if(isSpellAbility)amt+=bonusDamage(srcPi,opts.fromSpell);
 if(u.doubleDamageTaken)amt*=2;
 if(isSpellAbility&&typeof u.loc==="number"&&G.bfs[u.loc].id==="void")amt+=1;
 u.damage+=amt;log(`「${unitName(u)}」受到 ${amt} 點傷害（累計 ${u.damage}/${currentMight(u)}）。`);fxDamageNum(u.uid,amt);
 const decree=imperialSources(); // capture only effects active when positive damage was dealt
 if(!opts.deferLethal){
  if(u.guillotine){u.guillotine=false;await killUnit(u,"諾克薩斯斷頭台",{killerPi:srcPi,bySpell:opts.fromSpell})}
  else if(P(srcPi).units.some(x=>hasFx(x,"elderDragon"))&&srcPi!==u.owner&&amt>0)
   await killUnit(u,"遠古巨龍：任意傷害即消滅敵方單位",{killerPi:srcPi,bySpell:opts.fromSpell});
  else if(u.damage>=currentMight(u))await killUnit(u,null,{killerPi:srcPi,bySpell:opts.fromSpell});
 }
 if(decree.length)await resolveImperialDamage(u.uid,decree,!!G.combat);
 return true}
async function healAll(){allUnits().forEach(u=>u.damage=0)}
/* Falling Star / Icathian Rain: choose every target up front (the same unit
   may be chosen repeatedly, Deflect is paid per choice), then deal each hit
   with no death cleanup in between, so one lone unit can take every hit. */
async function resolveMultiHit(pi,count,amount,label){
 const targets=[];
 for(let i=0;i<count;i++){
  const t=await chooseUnit(pi,u=>true,`${label}（${i+1}/${count}）：對一名單位造成${amount}點傷害（可選擇同一單位）`,{spell:true});
  if(!t)break;
  targets.push(t);
 }
 for(const t of targets)if(unitByUid(t.uid))await dealDamage(t,amount,pi,true,{fromSpell:true,deferLethal:true});
 for(const t of [...new Map(targets.map(x=>[x.uid,x])).values()]){
  if(!unitByUid(t.uid))continue;
  if(t.guillotine){t.guillotine=false;await killUnit(t,"諾克薩斯斷頭台",{killerPi:pi,bySpell:true})}
  else if(P(pi).units.some(x=>hasFx(x,"elderDragon"))&&pi!==t.owner)
   await killUnit(t,"遠古巨龍：任意傷害即消滅敵方單位",{killerPi:pi,bySpell:true});
  else if(t.damage>=currentMight(t))await killUnit(t,null,{killerPi:pi,bySpell:true});
 }
}
function protectedFromChoice(pi,u){return u.owner!==pi&&(u.cardId==="sfd105"||hasFx(u,"baron")||
 (u.cardId==="unl059"&&P(u.owner).xp>=16)||
 (typeof u.loc==="number"&&P(u.owner).units.some(x=>x.uid!==u.uid&&x.loc===u.loc&&hasFx(x,"wildclawGuard")&&might(u)<might(x))))}
function bloodMoneyTargets(pi){return allUnits().filter(u=>typeof u.loc==="number"&&might(u)<=2&&!protectedFromChoice(pi,u))}
async function chooseUnit(pi,filter,title,opts){opts=opts||{};
 let list=allUnits().filter(filter);
 const scope=G._hiddenSpellScope;if(scope&&scope.pi===pi)list=list.filter(u=>u.loc===scope.bf);
 /* 廢墟奔跑者不能被敵方法術/異能選擇 */
 if(opts.spell||opts.ability!==false)list=list.filter(u=>!(u.owner!==pi&&u.cardId==="sfd105"));
 if(opts.spell||opts.ability!==false)list=list.filter(u=>!(u.owner!==pi&&hasFx(u,"baron")));
 if(opts.spell||opts.ability!==false)list=list.filter(u=>!(u.owner!==pi&&u.cardId==="unl059"&&P(u.owner).xp>=16));
 if(opts.spell||opts.ability!==false)list=list.filter(u=>!(u.owner!==pi&&typeof u.loc==="number"&&
  P(u.owner).units.some(x=>x.uid!==u.uid&&x.loc===u.loc&&hasFx(x,"wildclawGuard")&&might(u)<might(x))));
 if(opts.spell||opts.ability!==false)list=list.filter(u=>u.owner===pi||canPay(P(pi),0,deflectAmt(u)+(u.tempDeflect||0),"any"));
 if(!list.length)return null;
 let chosen=null;
 if(P(pi).isAI)chosen=list.find(u=>u.uid===(opts.preferred??spellPreferredUid))||[...list].sort((a,b)=>might(b)-might(a))[0];
  else{targetMode=new Set(list.map(u=>u.uid));render();
const optionalPick=!!opts.optional||!!opts.finishLabel||/取消則不/.test(title);
  const canCancel=!optionalPick&&!!cancelableCtx(pi);
  const inAction=actionCancelStack.length&&actionCancelStack[actionCancelStack.length-1].pi===pi;
  const cancelBtn=opts.finishLabel?`<button onclick="answer(null)">${opts.finishLabel}</button>`
   :canCancel?`<button onclick="answer(null)">取消（退還卡牌及費用）</button>`
   :optionalPick||!inAction?`<button onclick="answer(null)">取消</button>`:"";
const uid=await askP(pi,`<h3>${title}</h3><p class="mut">請選擇一個合法目標${canCancel?"；取消後會退還卡牌及費用":""}</p><div class="pickgrid">${list.map(u=>`<button class="pickcard targetcard" onclick="answer(${u.uid})">${u.token&&TOKEN_INFO[u.token]?`<img src="${tokenImg(u.token)}" alt="${esc(unitName(u))}衍生物卡圖">`:`<img src="${cardImg(CARDS[u.cardId])}" alt="${esc(unitName(u))}">`}<span class="plabel">${esc(unitName(u))}<br>${u.owner===pi?"我方":"敵方"}・戰力${currentMight(u)}${typeof u.loc==="number"&&!combatCtx(u)&&might(u,"def")>might(u)?"・防守+"+(might(u,"def")-might(u)):""}${u.damage?"・傷"+u.damage:""}<br>${u.loc==="base"?"基地":BFS[G.bfs[u.loc].id].zh}${u.owner!==pi&&deflectAmt(u)?"・偏折"+deflectAmt(u):""}</span></button>`).join("")}</div><div class="acts">${cancelBtn}</div>`);
  targetMode=null;render();
  if((uid===null||uid===undefined)&&canCancel)throwCancelCast(pi);
chosen=uid&&list.some(u=>u.uid===uid)?unitByUid(uid):null}
 if(!chosen)return null;
 /* 偏折：敵方選擇須付符能 */
 if(chosen.owner!==pi&&(opts.spell||opts.ability!==false)){
  const d=deflectAmt(chosen)+(chosen.tempDeflect||0);
  if(d>0){if(!canPay(P(pi),0,d,"any")){log(`偏折${d}：符能不足，無法選擇「${unitName(chosen)}」。`);return null}
   await pay(P(pi),0,d,"any");log(`偏折：付${d}任意符能選擇「${unitName(chosen)}」。`)}}
 /* 選擇觸發 */
 if(chosen.owner===pi){
  if(chosen.cardId==="sfd057")await tempMight(pi,chosen,1);
  if(opts.spell&&chosen.cardId==="sfd142"){drawCard(P(pi));log("傑・梅達達被法術選擇，抽1。")}
  const wheel=P(pi).gear.find(g=>g.cardId==="sfd144"&&g.ready);
  if(wheel&&canPay(P(pi),1,0,"any")&&await askYes(pi,"靈魂之輪","付1能量休眠靈魂之輪抽1？",false)){
   await pay(P(pi),1,0,"any");wheel.ready=false;drawCard(P(pi))}
  if(P(pi).legend.id==="irelia"&&P(pi).legendReady&&canPay(P(pi),0,1,"any")&&!chosen.ready&&
   await askYes(pi,"伊瑞莉雅傳奇","休眠傳奇付任意符能，活躍被選擇單位？",false)){
   await pay(P(pi),0,1,"any");P(pi).legendReady=false;await readyUnit(pi,chosen,true)}
  if(opts.spell&&typeof chosen.loc==="number"&&G.bfs[chosen.loc].id==="ognbf292"&&!P(pi).dreamTreeTurn){
   P(pi).dreamTreeTurn=true;drawCard(P(pi));log("夢境之樹：首次選擇此處友方單位，抽1。")}
 }else{
  P(pi).chosenEnemyThisTurn++;
  if(P(pi).legend.id==="ezreal"&&P(pi).chosenEnemyThisTurn>=2&&P(pi).legendReady){
   /* 伊澤瑞爾傳奇可喺主階段用異能抽牌 */}}
 return chosen}
async function playUnit(pi,cardId,loc,opts){const p=P(pi),card=CARDS[cardId];
 opts=opts||{};
 let ready=!!opts.ready||p.confront||p.unitsEnterReady||p.nextUnitReady||card.fx.includes("enterReady")||p.units.some(u=>hasFx(u,"magma"));
 if(p.nextUnitReady)p.nextUnitReady=false;
 if(card.fx.includes("xin")&&p.units.filter(u=>u.loc==="base").length>=2)ready=true;
 if(card.fx.includes("breakneck")&&p.units.some(isMech))ready=true;
 if(cardId==="ogn035"&&[0,1].some(i=>G.bfs[i].controller===opp(pi)))ready=true;
 if(cardId==="ogn079"&&P(opp(pi)).score>=G.victory-3)ready=true;
 if(cardId==="sfd027"&&p.hand.length<=2)ready=true;
 if(cardId==="sfd094"&&p.units.some(u=>CARDS[u.cardId]&&CARDS[u.cardId].tags.includes("Dragon")))ready=true;
 card.fx.forEach(f=>{const mm=f.match(/^levelEnterReady:(\d+)$/);if(mm&&p.xp>=+mm[1])ready=true});
 if(p.legend.id==="masteryi3"&&p.xp>=11)ready=true;
 if(card.fx.includes("shadowWatcher")&&p.friendlyDiedInBeginning)ready=true;
 if(card.fx.includes("monch")&&P(opp(pi)).units.some(u=>u.stunned))ready=true;
 if(card.fx.includes("poppyParagon")&&P(opp(pi)).score>=G.victory-3){ready=true;gainXP(pi,3)}
 if(card.fx.includes("assault1")&&card.id==="unl008"&&G.unitDiedThisTurn)ready=true;
 if(opts.paidExtra&&card.id==="unl028")ready=true;
 if(opts.paidExtra&&card.id==="unl122")ready=true;
 let namiBuff=false;
 if(p.namiNextReady&&card.type==="unit"){ready=true;namiBuff=true;p.namiNextReady=false;
  log("娜米・移海之志：本回合下一個單位活躍進場並獲得增益。")}
 if(cardId==="unl194"&&typeof loc==="number")ready=true;
 if(cardId==="unl144")ready=false;
 if(!opts.accelDecided&&opts.fromZone&&opts.fromZone!=="hand"&&p.units.some(u=>u.cardId==="sfd029")&&card.fx.includes("accel")===false&&canPay(p,1,1,powerDomain(card))){
  if(await askYes(pi,"雷珂煞・破門者","此單位由非手牌打出獲得急速，額外付1能量1符能活躍進場？",true)){
   await pay(p,1,1,powerDomain(card));ready=true}}
 const u={uid:uidSeq++,cardId,owner:pi,loc,ready,damage:0,buffs:0,temp:0,equip:0,stunned:false,temporary:card.fx.includes("temporary")};
 p.units.push(u);log(`${whoOf(p)}打出「${card.zh}」到${loc==="base"?"基地":"戰場"+(loc+1)}${ready?"（活躍）":"（休眠）"}。`);
 if(card.tags.includes(p.legend.champ))await playCutscene({kind:"champion",kindLabel:"英雄登場",title:card.zh,
  subtitle:(whoOf(p))+"・"+p.legend.zh,left:[csFig(u)],right:[],duration:1750,result:card.zh+" 參戰！"});
 else if(!opts.flew)showPlayFx(card,"召喚");
 if(namiBuff)await buffUnit(u);
 await onPlayUnit(pi,u,opts);updateControl();render();return u}
async function onPlayUnit(pi,u,opts){opts=opts||{};const p=P(pi),card=CARDS[u.cardId],fx=card.fx;
 if(p.rallyBuff)await buffUnit(u);
 for(const c of p.units.filter(x=>x.cardId==="ogn139"&&x.uid!==u.uid))await buffUnit(c);
 if(fx.includes("vision")||p.units.some(x=>x.cardId==="ogn100"&&x.uid!==u.uid)||(isMech(u)&&p.units.some(x=>hasFx(x,"forecaster"))))await vision(pi);
 if(fx.includes("discard1"))await discardCards(pi,1,card.zh);
 if(fx.includes("discard2"))await discardCards(pi,2,card.zh);
 if(fx.includes("draw1"))drawCard(p);
 if(fx.includes("recruitHere"))spawnToken(pi,"recruit",u.loc);
 if(fx.includes("legionRecruit2")&&legionTriggered(p)){log(`軍團觸發：「${card.zh}」在此處打出兩名侍從。`);spawnToken(pi,"recruit",u.loc);spawnToken(pi,"recruit",u.loc)}
 if(fx.includes("legionLoot")&&legionTriggered(p)){log(`軍團觸發：「${card.zh}」棄2張，然後抽2張。`);await discardCards(pi,2,card.zh);drawCard(p);drawCard(p)}
 if(fx.includes("spriteToken"))spawnToken(pi,"sprite",u.loc,true);
 if(fx.includes("buffOther")){const t=await chooseUnit(pi,x=>x.owner===pi&&x.uid!==u.uid,"選擇友方單位增益");if(t)await buffUnit(t)}
 if(fx.includes("buffTwo")){for(let i=0;i<2;i++){const t=await chooseUnit(pi,x=>x.owner===pi&&x.uid!==u.uid&&x.buffs===0,"增益友方單位");if(t)await buffUnit(t);else break}}
 if(fx.includes("readyOther")){const t=await chooseUnit(pi,x=>x.owner===pi&&x.uid!==u.uid&&!x.ready,"讓友方單位活躍");if(t)await readyUnit(pi,t,true)}
 if(fx.includes("readyMech")){const t=await chooseUnit(pi,x=>x.owner===pi&&x.uid!==u.uid&&isMech(x)&&!x.ready,"泡泡機器人：讓另一名友方機甲活躍");if(t)await readyUnit(pi,t,true)}
 if(fx.includes("legionBuff2")&&legionTriggered(p)){const t=await chooseUnit(pi,x=>true,"軍團：令一名單位戰力+2");if(t){const b=isMighty(t);t.temp+=2;await mightyCheck(t,b)}}
 if(fx.includes("giveGanking")){const t=await chooseUnit(pi,x=>x.owner===pi,"令友方單位本回合遊走");if(t)t.tempGanking=true}
 if(fx.includes("stunOnPlay")){const t=await chooseUnit(pi,x=>x.owner!==pi,"暈眩一名敵方單位");if(t)await stunUnit(t,pi)}
 if(fx.includes("returnTrashUnit")){const units=p.trash.filter(id=>CARDS[id]&&CARDS[id].type==="unit");
  if(units.length){let id=p.isAI?units[units.length-1]:await askP(pi,`<h3>墓園侍從</h3><p>將棄牌區一名單位返回手牌</p><div class="acts">${[...new Set(units)].map(x=>`<button onclick="answer('${x}')">${CARDS[x].zh}</button>`).join("")}</div>`);
   if(id){p.trash.splice(p.trash.indexOf(id),1);p.hand.push(id);log(`「${CARDS[id].zh}」返回手牌。`)}}}
 if(fx.includes("bounceOther")){const t=await chooseUnit(pi,x=>x.uid!==u.uid&&typeof x.loc==="number","將戰場另一名單位返回手牌");if(t)await bounceUnit(t)}
 if(fx.includes("clockwork")&&canPay(p,0,1,"Calm")){let yes=p.isAI?p.hand.length<4:await askP(pi,`<h3>發條管理員</h3><p>額外支付 1 點止靜符能，抽一張牌嗎？</p><div class="acts"><button class="primary" onclick="answer(true)">抽牌</button><button onclick="answer(false)">不抽牌</button></div>`);
  if(yes){await pay(p,0,1,"Calm");drawCard(p)}}
 if(fx.includes("poroHerder")&&p.units.some(x=>x.uid!==u.uid&&CARDS[x.cardId]&&CARDS[x.cardId].tags.includes("Poro"))){await buffUnit(u);drawCard(p)}
 if(fx.includes("wildclaw")&&p.units.some(x=>x.buffs>0)&&
  await askYes(pi,"狂爪薩滿","消耗一個增益，增益狂爪薩滿並讓該單位活躍？",true)){
  const src=await chooseUnit(pi,x=>x.owner===pi&&x.buffs>0,"狂爪薩滿：消耗哪個單位的增益？");
  if(src){await spendBuff(src);await buffUnit(u);u.ready=true}}
 if(fx.includes("channelExh"))channel(p,1,true);
 if(fx.includes("sett"))await buffUnit(u);
 if(fx.includes("snapvine")){const t=await chooseUnit(pi,x=>x.owner!==pi&&typeof x.loc==="number","選擇戰場敵方單位互相傷害");if(t){const a=might(u),b=might(t);await dealDamage(t,a,pi,true);await dealDamage(u,b,opp(pi),true)}}
 if(fx.includes("cruel")){/* 費用已在打出前處理 */}
 if(p.legend.id==="rengar"){const t=await chooseUnit(pi,x=>true,"雷葛爾傳奇：令一名單位本回合戰力+1");
  if(t)await tempMight(pi,t,1)}
 if(typeof u.loc==="number"&&G.bfs[u.loc].id==="unlbf215"&&!G.bfs[u.loc].starUsedTurn){
  G.bfs[u.loc].starUsedTurn=true;
  const others=bfUnits(u.loc,pi).filter(x=>x.uid!==u.uid);
  if(others.length&&await askYes(pi,"燦星之泉","將你在此處另一名單位移動回基地？",false)){
   const t=await chooseUnit(pi,x=>x.owner===pi&&x.loc===u.loc&&x.uid!==u.uid,"燦星之泉：選擇單位回基地");
   if(t)await moveUnitTo(pi,t,"base",{noShowdown:true})}}
 if(typeof u.loc==="number"&&G.bfs[u.loc].id==="unlbf218"&&canPay(p,1,0,"any")&&
  await askYes(pi,"哨兵崗哨","付1能量增益此單位？",true)){await pay(p,1,0,"any");await buffUnit(u)}
 if(fx.includes("walkingRoost")){spawnToken(opp(pi),"bird","base");
  log("步行鳥巢：對手打出戰鷹衍生物到基地。")}
 {const vx=P(opp(pi)).units.find(x=>hasFx(x,"vexApathetic")&&typeof x.loc==="number");
  if(vx){await stunUnit(u,opp(pi));u.cantMove=true;
   log("薇可絲・冷眼旁觀暈眩新打出單位，本回合不能移動。")}}

 if(fx.includes("sergeant"))gainXP(pi,p.units.length);
 if(fx.includes("gemdragon")||(card.tags.includes("Dragon")&&p.units.some(x=>x.uid!==u.uid&&hasFx(x,"gemdragon")))){
  let n=0;for(const r of p.runes){if(n>=2)break;if(!r.ready){r.ready=true;n++}}
  if(n)log(`溫馴的寶石龍活躍 ${n} 枚符文。`)}
 if(fx.includes("kinkou")&&p.units.filter(x=>x.uid!==u.uid).reduce((s,x)=>s+might(x),0)>=5)drawCard(p);
 if(fx.includes("nami")&&opts.paidExtra){const t=await chooseUnit(pi,x=>x.owner!==pi,"娜米：暈眩一名敵方單位");
  if(t)await stunUnit(t,pi)}
 if(opts.paidExtra&&card.id==="unl028")u.temp=(u.temp||0)+2;
 await execOps(pi,fxOps(card,"play"),u);
 if(legionTriggered(p))await execOps(pi,fxOps(card,"playL"),u);
 if(isLegionCard(card)&&!legionTriggered(p))log(`「${card.zh}」軍團未觸發：本回合未打過其他卡牌（先打另一張牌再打該單位先有軍團效果，暗藏不視為）。`);
 if(FULL_PLAY[card.id])await FULL_PLAY[card.id](pi,u,opts);
 if(fx.includes("weaponmaster"))await weaponmasterPrompt(pi,u);
 if(p.legend.id==="volibear"&&p.legendReady&&isMighty(u)){p.legendReady=false;channel(p,1,true);log("弗力貝爾傳奇：打出威猛單位，休眠導引1張符文。")}}
/* ===== 通用效果（全卡池） ===== */
function fxOps(card,prefix){return card.fx.filter(f=>f.startsWith(prefix+":")).map(f=>f.slice(prefix.length+1))}
async function execOps(pi,ops,self,opts){for(const op of ops)await execOp(pi,op,self,opts);await flushPendingConquers()}
async function execOp(pi,op,self,opts){const p=P(pi);const[kind,a,b]=op.split(":");
 const pick=async(filter,title)=>chooseUnit(pi,filter,title,opts);
 const enemyBF=u=>u.owner!==pi&&typeof u.loc==="number";
 if(kind==="dmgBF"||kind==="dmgAny"){const t=await pick(kind==="dmgBF"?u=>typeof u.loc==="number":u=>u.owner!==pi,"造成"+a+"點傷害");if(t)await dealDamage(t,+a,pi,true,{fromSpell:!!(opts&&opts.spell)})}
 else if(kind==="dmgAllBF"){for(const u of[...allUnits().filter(u=>typeof u.loc==="number")])await dealDamage(u,+a,pi,true,{fromSpell:!!(opts&&opts.spell)})}
 else if(kind==="draw"){for(let i=0;i<+a;i++)drawCard(p)}
 else if(kind==="discard")await discardCards(pi,+a,"卡牌效果");
 else if(kind==="buffSelf"&&self)await buffUnit(self);
 else if(kind==="buffOther"){const t=await pick(u=>u.owner===pi&&(!self||u.uid!==self.uid),"增益友方單位");if(t)await buffUnit(t)}
 else if(kind==="tempSelf"&&self){const bf=isMighty(self);self.temp=(self.temp||0)+ +a;await mightyCheck(self,bf)}
 else if(kind==="tempAny"||kind==="tempFriendly"){const t=await pick(u=>kind==="tempFriendly"||p.isAI?u.owner===pi:true,"令單位本回合戰力+"+a);if(t){const bf=isMighty(t);t.temp=(t.temp||0)+ +a;await mightyCheck(t,bf)}}
 else if(kind==="debuffAny"){const t=await pick(u=>true,"令一名單位本回合戰力-"+a+"（最低1）");if(t)await tempMight(pi,t,-Math.min(+a,Math.max(0,might(t)-1)))}
 else if(kind==="stunAny"||kind==="stunEnemy"){const t=await pick(u=>kind==="stunAny"||u.owner!==pi,"暈眩單位");if(t)await stunUnit(t,pi)}
 else if(kind==="killBF"||kind==="killAny"||kind==="killEnemy"){const t=await pick(u=>u.owner!==pi&&(kind!=="killBF"||typeof u.loc==="number"),"消滅敵方單位");if(t)await killUnit(t,"卡牌效果",opts&&opts.spell?{killerPi:pi,bySpell:true}:{})}
 else if(kind==="killGear"){const x=await chooseGear(pi,(g,q)=>q===opp(pi),"消滅敵方裝備");if(x)await killGear(x.q,x.g,"卡牌效果")}
 else if(kind==="killAllGear"){for(const q of[0,1])for(const g of[...P(q).gear])await killGear(q,g,"卡牌效果")}
 else if(kind==="bounceBF"||kind==="bounceAny"||kind==="bounceSmall"){const t=await pick(u=>u.owner!==pi&&typeof u.loc==="number"&&(kind!=="bounceSmall"||might(u)<=+a),"將敵方單位返回手牌");if(t)await bounceUnit(t)}
 else if(kind==="readyFriendly"){const t=await pick(u=>u.owner===pi&&!u.ready,"讓友方單位活躍");if(t)await readyUnit(pi,t,true)}
 else if(kind==="readySelf"&&self)self.ready=true;
 else if(kind==="readyAll"){for(const t of p.units)await readyUnit(pi,t,true)}
 else if(kind==="moveEnemyBase"||kind==="moveAnyBase"){
  /* 傾城：移動一名敵方單位（基地或戰場都得）去自選合法目的地，
     唔係淨係戰場召回基地。moveAnyBase 同理（任何單位）。 */
  /* AI 只會用傾城將戰場敵方單位拉返基地；唔會將基地敵方單位送入
     戰場俾對方征服／據守得分（玩家自己揀目標同目的地不受影響）。 */
  const charmPlan=p.isAI&&kind==="moveEnemyBase"&&typeof aiCharmPlan==="function"?aiCharmPlan(pi):null;
  const t=await pick(u=>kind==="moveEnemyBase"?(u.owner!==pi&&(!p.isAI||typeof u.loc==="number"||(charmPlan&&u===charmPlan.target))):true,
   kind==="moveEnemyBase"?"傾城：移動一名敵方單位":"移動一名單位",{spell:true});
  if(t){const dests=["base",...bfIdxs()].filter(d=>d!==t.loc);
   let dest=P(pi).isAI?(t.loc==="base"?(charmPlan&&t===charmPlan.target?charmPlan.dest:dests.find(d=>typeof d==="number")):"base")
    :await askP(pi,`<h3>${kind==="moveEnemyBase"?"傾城":"移動單位"}</h3><p>將「${unitName(t)}」移動到邊？</p><div class="acts">${dests.map(d=>`<button onclick="answer('${d}')">${d==="base"?(t.owner===pi?"基地":"其基地"):BFS[G.bfs[d].id].zh}</button>`).join("")}${cancelableCtx(pi)?'<button onclick="answer(null)">取消（退還卡牌及費用）</button>':""}</div>`);
   if(dest===null||dest===undefined)throwCancelCast(pi);
   else await moveUnitTo(pi,t,dest==="base"?"base":Number(dest))}}
 else if(kind==="channel")channel(p,+a,true);
 else if(kind==="gold"){addGold(pi,+a)}
 else if(kind==="token")spawnToken(pi,a,self?self.loc:"base",a==="sprite");
 else if(kind==="tokenM"){const u=spawnToken(pi,"recruit",self?self.loc:"base");u.tokenName=b;u.tokenMight=+a;u.temporary=false}
 else if(kind==="score")gainPoint(pi,"卡牌效果");
 else if(kind==="giveAssault"){const t=await pick(u=>p.isAI?u.owner===pi:true,"令一名單位本回合獲得強攻"+a);if(t)t.assaultBonus=(t.assaultBonus||0)+ +a}
 else if(kind==="giveShieldTank"){const t=await pick(u=>u.owner===pi,"令友方單位具有堅守"+a+"與坦克");if(t){t.shieldBonus=(t.shieldBonus||0)+ +a;t.tempTank=true}}
 else if(kind==="ekkoRecycleReadyRunes"&&self){/* OGN-110 艾克・回溯亡語：回收艾克係費用，活躍所有符文係結算效果 */
  const i=p.trash.lastIndexOf(self.cardId);
  if(self.deathZone==="banished"||i<0)log("艾克・回溯亡語：艾克不在棄牌區，無法付回收費用，符文不活躍。");
  else if(await askYes(pi,"艾克・回溯（亡語）","付回收艾克作費用，結算時活躍你所有符文？（不支付＝艾克留在棄牌區，符文不活躍）")){
   p.trash.splice(i,1);p.mainDeck.unshift(self.cardId);
   log("艾克・回溯亡語：回收艾克到主牌堆底作費用。");
   await onRecycle(pi);
   p.runes.forEach(r=>r.ready=true);
   log("艾克・回溯亡語結算：你所有符文活躍。")}
  else log("艾克・回溯亡語：選擇不支付回收費用，艾克留在棄牌區，符文不活躍。")}
 else if(kind==="xp")gainXP(pi,+a);
 else if(kind==="predict")await predict(pi,+a);
 else if(kind==="birdHere"||kind==="birdBase"){const loc=kind==="birdBase"?"base":(self?self.loc:await tokenLocAsk(pi,"戰鷹衍生物"));
  for(let i=0;i<+a;i++)spawnToken(pi,"bird",loc)}
 else if(kind==="spriteHere")spawnToken(pi,"sprite",self?self.loc:"base",true);
 else if(kind==="spriteTokens"){const loc=await tokenLocAsk(pi,"精靈衍生物");
  for(let i=0;i<+a;i++)spawnToken(pi,"sprite",loc,true)}
 else if(kind==="buffFriendly"){const t=await pick(u=>u.owner===pi,"增益友方單位");if(t)await buffUnit(t)}
 else if(kind==="buffAllHere"&&self){for(const t of allUnits().filter(x=>sameLocation(x,self)))await buffUnit(t)}
 else if(kind==="readyAny"){const t=await pick(u=>true,"讓一名單位變為活躍狀態");if(t)await readyUnit(pi,t,true)}
 else if(kind==="giveGanking"){const t=await pick(u=>p.isAI?u.owner===pi:true,"令一名單位本回合獲得遊走");if(t)t.tempGanking=true}
 else if(kind==="mana"){p.energyPool=(p.energyPool||0)+ +a;p.powerPool.any=(p.powerPool.any||0)+1;
  log(`${whoOf(p)}產生${a}能量同任意符能。`)}
 else if(kind==="levelDraw"){if(p.xp>=+a)drawCard(p)}
 else if(kind==="counterAny"||kind==="counterSmall")log("反制法術須在對手法術打出時使用。");
}
async function stunUnit(u,srcPi){if(!u||!unitByUid(u.uid)||u.stunned)return false;u.stunned=true;log(`「${unitName(u)}」被暈眩，本回合戰鬥傷害為0。`);
 if(P(srcPi).legend.id==="leona"&&u.owner!==srcPi){const t=await chooseUnit(srcPi,x=>x.owner===srcPi,"雷歐娜傳奇：增益一名友方單位");if(t)await buffUnit(t)}
 const e=P(opp(u.owner)).units.find(x=>hasFx(x,"eclipseHerald"));if(e){e.ready=true;e.temp=(e.temp||0)+1}
 if(typeof u.loc==="number"&&u.owner!==srcPi){const vx=P(srcPi).units.find(x=>hasFx(x,"vexMocking")&&x.loc!==u.loc);
  if(vx&&await askYes(srcPi,"薇可絲・玩世不恭","將薇可絲移動到被暈眩單位所在戰場？",true)){
   vx.loc=u.loc;log("薇可絲移動到暈眩單位所在戰場。");updateControl()}}return true}
async function bounceUnit(u){if(!u||!unitByUid(u.uid))return false;
 const owner=u.originalOwner!==undefined?u.originalOwner:u.owner;
 const wasLoc=u.loc;
 const p=P(u.owner);p.units.splice(p.units.indexOf(u),1);
 p.gear.forEach(g=>{if(g.attached===u.uid)detachGear(g)});
 if(!u.token)P(owner).hand.push(u.cardId);
 log(`「${unitName(u)}」返回擁有者手牌。`);
 if(typeof wasLoc==="number"&&G.bfs[wasLoc]&&G.bfs[wasLoc].id==="unlbf214"&&canPay(P(owner),1,0,"any")&&
  await askYes(owner,"幽冥碼頭","付1能量休眠導引1張符文？",false)){
  await pay(P(owner),1,0,"any");channel(P(owner),1,true);log("幽冥碼頭：休眠導引1符文。")}
 updateControl();await flushPendingConquers();return true}
/* ===== 全效果引擎（268張原簡化卡 + 傳奇 + 戰場，逐張跟真卡文） ===== */
function unitName(u){return u.tokenName||(CARDS[u.cardId]?CARDS[u.cardId].zh:"衍生物")}
function isEquipment(card){return card&&card.tags.includes("Equipment")}
const EQUIP_COST={sfd009:[0,"Fury"],sfd016:[0,"Fury"],longSword:[0,"Fury"],sfd030:[1,"Fury"],
 sfd033:[0,"Calm"],sfd042:[0,"Calm"],sfd051:[0,"Calm"],sfd056:[0,"Calm"],sfd059:[1,"Calm"],
 sfd064:[0,"Mind"],sfd073:[0,"Mind"],sfd086:[0,"Mind"],sfd090:[1,"Mind"],
 sfd095:[0,"Body"],sfd102:[0,"Body"],sfd108:[0,"Body"],sfd115:[0,"Body"],sfd118:[1,"Body"],
 sfd124:[0,"Chaos"],sfd133:[0,"Chaos"],sfd134:[0,"Chaos"],sfd139:[0,"Chaos"],sfd150:[0,"Chaos"],
 sfd153:[0,"Order"],bfSword:[0,"Order"],sfd172:[0,"Order"],sfd178:[0,"Order"],
 sfd186:[0,"any"],sfd190:[0,"any"],sfd191:[0,"any"],sfd192:[0,"any"],
 unl019:[1,"Fury"],unl039:[0,"Calm"],unl096:[0,"Body"],unl158:[0,"any"],unl188:[3,"any"]};
async function askYes(pi,title,body,aiDefault){const p=P(pi);
 if(p.isAI)return aiDefault!==false;
 const v=await askP(pi,`<h3>${title}</h3><p>${body||""}</p><div class="acts"><button class="primary" onclick="answer(true)">確認使用</button><button onclick="answer(false)">不使用</button></div>`);
 return !!v}
/* 展示對手手牌：除咗寫入紀錄，仲要彈窗俾玩家真係睇到啲牌，
   唔好淨係喺紀錄度出現一行字（玩家會以為效果冇觸發）。 */
async function revealOpponentHand(pi,title,includeHidden){const o=P(opp(pi));
 const hidden=includeHidden?allHidden(o):[];
 log(`對手手牌：${o.hand.map(id=>CARDS[id]?CARDS[id].zh:id).join("、")||"（無）"}${includeHidden?`；暗藏：${hidden.map(x=>CARDS[x.id]?CARDS[x.id].zh:x.id).join("、")||"（無）"}`:""}`);
 if(P(pi).isAI)return;
 const cell=(id,label)=>CARDS[id]?`<div class="pickcard"><img src="${cardImg(CARDS[id])}" alt="${esc(CARDS[id].zh)}"><span class="plabel">${label}<br>${esc(CARDS[id].zh)}</span></div>`:"";
 await askP(pi,`<h3>${title}</h3><p class="mut">對手展示手牌${includeHidden?"，本回合你亦可以查看其正面朝下的卡牌":""}。</p>${o.hand.length||hidden.length?`<div class="pickgrid">${o.hand.map(id=>cell(id,"手牌")).join("")}${hidden.map(x=>cell(x.id,"暗藏")).join("")}</div>`:'<p>對手無手牌。</p>'}<div class="acts"><button class="primary" onclick="answer(true)">知道</button></div>`)}
async function chooseCardId(pi,ids,title,allowNone){if(!ids.length)return null;const p=P(pi);
 if(p.isAI)return [...ids].sort((a,b)=>(CARDS[b]?CARDS[b].energy:0)-(CARDS[a]?CARDS[a].energy:0))[0];
 return await askP(pi,`<h3>${title}</h3><div class="pickgrid">${ids.map(id=>`<button class="pickcard" onclick="answer('${id}')"><img src="${cardImg(CARDS[id])}" alt="${esc(CARDS[id].zh)}"><span class="plabel">${esc(CARDS[id].zh)}<br>${CARDS[id].energy}費${CARDS[id].power?"+"+CARDS[id].power+"符能":""}${CARDS[id].type==="unit"?"・戰力"+CARDS[id].might:""}</span></button>`).join("")}</div>${allowNone?'<div class="acts"><button onclick="answer(null)">不選擇</button></div>':""}`)}
async function chooseGear(pi,filter,title){const list=[];[0,1].forEach(q=>P(q).gear.forEach(g=>{if(filter(g,q))list.push({g,q})}));
 if(!list.length)return null;
 if(P(pi).isAI)return list[0];
 const idx=await askP(pi,`<h3>${title}</h3><div class="pickgrid">${list.map((x,i)=>`<button class="pickcard" onclick="answer(${i})"><img src="${cardImg(CARDS[x.g.cardId])}" alt="${esc(CARDS[x.g.cardId].zh)}"><span class="plabel">${x.q===pi?"我方":"敵方"}・${esc(CARDS[x.g.cardId].zh)}${x.g.attached?"<br>（已裝備）":""}</span></button>`).join("")}</div><div class="acts"><button onclick="answer(null)">取消</button></div>`);
 return idx===null||idx===undefined?null:list[idx]}
function detachGear(g){if(g.attached){const u=unitByUid(g.attached);if(u)u.equip-=g.might;g.attached=null}}
async function killGear(pi,g,cause){const owner=P(pi);const idx=owner.gear.indexOf(g);if(idx<0)return false;
 detachGear(g);owner.gear.splice(idx,1);
 const card=CARDS[g.cardId];log(`裝備「${card.zh}」被消滅${cause?"（"+cause+"）":""}。`);
 if(g.cardId==="sfd090"){owner.banished.push(g.cardId);log("零號驅動被放逐，其下單位可再打出。")}
 else owner.trash.push(g.cardId);
 if(g.cardId==="ogn182")drawCard(owner);
 if(g.cardId==="ogn186"){drawCard(owner);channel(owner,1,true);log("寶藏庫離場：抽1，休眠導引1符文。")}
 if(g.cardId==="sfd172")drawCard(owner);
 if(g.cardId==="unl078")spawnToken(pi,"sprite","base",true);
 updateControl();return true}
async function bounceGear(pi,g){const owner=P(pi);if(!g||!owner.gear.includes(g))return false;detachGear(g);owner.gear.splice(owner.gear.indexOf(g),1);
 owner.hand.push(g.cardId);log(`「${CARDS[g.cardId].zh}」返回擁有者手牌。`);
 if(g.cardId==="ogn186"){drawCard(owner);channel(owner,1,true)}return true}
async function readyUnit(pi,u,bySpellAbility){if(!u||u.ready)return;if(hasFx(u,"maduli")){log("馬杜利不能被活躍。");return}
 if(bySpellAbility&&P(opp(u.owner)).units.some(x=>x.cardId==="ogn070"&&typeof x.loc==="number")){log("禁魔者典獄長阻止法術/異能讓敵方單位活躍。");return}
 u.ready=true;log(`「${unitName(u)}」活躍。`);
 if(u.cardId==="sfd057"){u.temp=(u.temp||0)+1;log("伊瑞莉雅・熱誠被活躍，戰力+1。")}
 if(P(u.owner).gear.some(g=>g.cardId==="ogn143")){u.temp=(u.temp||0)+1;log("海盜避風港：活躍單位戰力+1。")}}
async function spendBuff(u){if(!u||u.buffs<=0)return false;u.buffs--;
 if(P(u.owner).units.some(x=>x.cardId==="sfd101"))addGold(u.owner,1);
 return true}
function recycleToBottom(pi,ids){const p=P(pi);ids.forEach(id=>p.mainDeck.unshift(id))}
/* 揀走一張之後嘅其餘牌：只移除被揀嗰一張，同名重複牌要保留（R-J5HHGQUJ） */
function restAfterPick(ids,pick){const rest=[...ids];if(pick){const i=rest.indexOf(pick);if(i>=0)rest.splice(i,1)}return rest}
async function lookTop(pi,n,what){const p=P(pi);
 /* 虛空幼體：展示前先睇頂，可回收 */
 if(p.units.some(u=>u.cardId==="sfd018")&&p.mainDeck.length){
  const top=p.mainDeck[p.mainDeck.length-1];
  const rec=await askYes(pi,"虛空幼體",`牌堆頂是「${CARDS[top].zh}」，是否先回收此牌，再展示下一張牌？`,CARDS[top].energy>=6);
  if(rec){p.mainDeck.pop();p.mainDeck.unshift(top);await onRecycle(pi)}}
 const ids=p.mainDeck.slice(-n).reverse();
 ids.forEach(id=>{if(id==="sfd175"){p.energyPool+=2;log("地底泰坦被展示，產生2能量。")}});
 /* 諾克頓：睇牌時見到可付符能打出 */
 if(ids.includes("ogn194")&&canPay(p,0,1,"any")){
  const yes=await askYes(pi,"諾克頓・恐怖",`你查看牌時見到諾克頓，付任意符能打出該單位？`,true);
  if(yes){const i=p.mainDeck.lastIndexOf("ogn194");p.mainDeck.splice(i,1);p.hand.push("ogn194");
   await playCardFromHand(pi,"ogn194",{freeEnergy:true,powerOverride:1,powerDomainOverride:"any",fromZone:"deck"});
   return p.mainDeck.slice(-n).reverse()}}
 return ids}
async function playFromZone(pi,cardId,opts){opts=opts||{};const p=P(pi);
 p.hand.push(cardId);
 const ok=await playCardFromHand(pi,cardId,Object.assign({fromZone:opts.fromZone||"trash"},opts));
 if(!ok){const i=p.hand.indexOf(cardId);if(i>=0)p.hand.splice(i,1)}
 return ok}
async function playUnitFromTrash(pi,filter,opts){opts=opts||{};const p=P(pi);
 const ids=[...new Set(p.trash.filter(id=>CARDS[id]&&CARDS[id].type==="unit"&&(!filter||filter(CARDS[id]))))];
 if(!ids.length)return false;
 const id=await chooseCardId(pi,ids,opts.title||"由棄牌區打出單位",opts.optional);
 if(!id)return false;
 p.trash.splice(p.trash.indexOf(id),1);
 const ok=await playFromZone(pi,id,opts);
 if(!ok)p.trash.push(id);
 return ok}
async function playSpellFromTrash(pi,filter,opts){opts=opts||{};const p=P(pi);
 const ids=[...new Set(p.trash.filter(id=>CARDS[id]&&CARDS[id].type==="spell"&&(!filter||filter(CARDS[id]))))];
 if(!ids.length)return false;
 const id=await chooseCardId(pi,ids,opts.title||"由棄牌區打出法術",opts.optional);
 if(!id)return false;
 p.trash.splice(p.trash.indexOf(id),1);
 const ok=await playFromZone(pi,id,opts);
 if(ok&&opts.recycleAfter){const i=p.trash.lastIndexOf(id);if(i>=0){p.trash.splice(i,1);p.mainDeck.unshift(id);log(`「${CARDS[id].zh}」打出後回收。`)}}
 if(!ok)p.trash.push(id);
 return ok}
async function revealPlayTop(pi,n,opts){opts=opts||{};const p=P(pi);
 const ids=await lookTop(pi,n);
 if(!ids.length)return false;
 log(`${whoOf(p)}展示牌堆頂：${ids.map(id=>CARDS[id].zh).join("、")}。`);
 const playable=ids.filter(id=>{const c=CARDS[id];
  const e=opts.freeEnergy?0:Math.max(0,cardCost(p,c,{fromZone:"deck"})-(opts.reduction||0));
  const pw=opts.freePower?0:cardPowerCost(p,c);
  return canPay(p,e,minPowerCost(p,c,opts),powerDomain(c))});
 let pick=null;
 if(playable.length&&await askYes(pi,opts.title||"展示打出",`可以打出：${playable.map(id=>CARDS[id].zh).join("、")}。打出其中一張？`,true))
  pick=await chooseCardId(pi,playable,"選擇要打出的牌",true);
 const rest=restAfterPick(ids,pick);
 rest.forEach(id=>{const i=p.mainDeck.lastIndexOf(id);if(i>=0)p.mainDeck.splice(i,1)});
 if(opts.drawRest)rest.forEach(id=>p.hand.push(id));else recycleToBottom(pi,rest);
 if(rest.length&&!opts.drawRest)await onRecycle(pi);
 if(pick){const i=p.mainDeck.lastIndexOf(pick);if(i>=0)p.mainDeck.splice(i,1);
  return await playFromZone(pi,pick,Object.assign({fromZone:"deck"},opts))}
 return false}
function bonusDamage(pi,fromSpell){let b=0;const p=P(pi);
 b+=p.units.filter(u=>hasFx(u,"annieFiery")).length;
 if(p.gear.some(g=>g.cardId==="sfd191"&&g.attached))b+=3;
 if(fromSpell&&p.nextSpellBonus)b+=p.nextSpellBonus;
 return b}
async function tempMight(pi,u,amt){if(!u||!unitByUid(u.uid))return false;const before=isMighty(u);
 u.temp=(u.temp||0)+amt;log(`「${unitName(u)}」本回合戰力${amt>=0?"+":""}${amt}（現 ${might(u)}）。`);
 if(amt<0&&u.damage>0&&u.damage>=might(u))await killUnit(u,"戰力降低");
 else await mightyCheck(u,before)}
async function moveUnitTo(pi,u,dest,opts){opts=opts||{};if(!u||!unitByUid(u.uid)||u.loc===dest)return false;
 if(dest==="base"&&allUnits().some(x=>x.cardId==="sfd014")){log("牛頭人清算者：單位不能移動回基地。");return false}
 if(dest==="base"&&typeof u.loc==="number"&&G.bfs[u.loc].id==="ognbf295"){log("威洛魔巢穴：不能移動回基地。");return false}
 if(dest==="base"&&hasFx(u,"cantMoveBase")){log("「"+unitName(u)+"」不能移動回基地。");return false}
 if(u.cantMove){log("「"+unitName(u)+"」本回合不能移動。");return false}
 const from=u.loc,entryStage=opts.noShowdown?null:stageEntryShowdown(u.owner,dest);
 try{u.loc=dest;
 if(typeof from==="number")cleanupBattlefieldControl(from);
 log(`「${unitName(u)}」移動到${dest==="base"?"基地":BFS[G.bfs[dest].id].zh}。`);
 await moveTriggers(u.owner,[u],dest,from);
 {const bc=pi!==u.owner?P(pi).gear.find(g=>g.cardId==="unl133"&&g.ready):null;
  if(bc&&await askYes(pi,"噴射球果","休眠噴射球果，暈眩被你移動的敵方單位？",true)){
   bc.ready=false;await stunUnit(u,pi)}}
 await finishEntryShowdown(entryStage);
 return true}finally{releaseEntryShowdown(entryStage)}}
async function recallUnit(u,exhausted){u.loc="base";if(exhausted)u.ready=false;u.damage=0;
 log(`「${unitName(u)}」被召回基地${exhausted?"（休眠）":""}。`);updateControl();await flushPendingConquers()}
function hiddenIds(p,bf){const h=p.hidden[bf];return h?(Array.isArray(h)?h:[h]):[]}
function allHidden(p){return[0,1,2].filter(bf=>G.bfs[bf]).flatMap(bf=>hiddenIds(p,bf).map((id,idx)=>({bf,id,idx})))}
/* 暗藏時機（Core Rules 811.1.b/811.6）：暗藏嗰個回合未有【反應】，
   由下一個回合開始先可以免費翻開。hiddenSince 同 hidden 平行記錄
   暗藏時嘅回合印記；無印記（教學預置）當已就緒。 */
function turnStamp(){return G.turnNo*2+G.turn}
function hiddenReady(p,bf,idx){const st=p.hiddenSince&&p.hiddenSince[bf]&&p.hiddenSince[bf][idx];
 return st===undefined||st===null||turnStamp()>st}
function flippableHidden(pi){const p=P(pi);return allHidden(p).filter(h=>
 hiddenReady(p,h.bf,h.idx)&&scopedHiddenOk(pi,h.id,h.bf)&&
 !bfUnits(h.bf,opp(pi)).some(u=>u.cardId==="ogn018"))}
function removeHidden(p,bf,id){const ids=hiddenIds(p,bf),i=ids.indexOf(id);if(i<0)return false;
 ids.splice(i,1);if(ids.length)p.hidden[bf]=ids;else delete p.hidden[bf];
 if(p.hiddenSince&&Array.isArray(p.hiddenSince[bf])){p.hiddenSince[bf].splice(i,1);
  if(!p.hiddenSince[bf].length)delete p.hiddenSince[bf]}return true}
const FULL_PLAY={
 ogn026:async pi=>{P(opp(pi)).cantPlay=true;log("布琳希爾・雷歌：對手本回合不能打牌。")},
 ogn031:async pi=>{P(pi).nextSpellDiscount=5;log("怒焰龍怪：下一張法術費用-5能量。")},
 ogn038:async pi=>{const n=P(pi).units.filter(isMighty).length;for(let i=0;i<n;i++)drawCard(P(pi));log(`卡卓格林：威猛單位${n}名，抽${n}張。`)},
 ogn060:async()=>{},
 ogn063:async pi=>{const t=await chooseUnit(pi,u=>u.owner===pi,"靈魂庇護所：增益友方單位");if(t)await buffUnit(t)},
 ogn067:async(pi,u)=>{if(typeof u.loc!=="number")return;
  const t=await chooseUnit(pi,x=>x.owner!==pi&&!sameLocation(x,u),"布里茨：可移動一名敵方單位到此處（取消則不移動）");
  if(t)await moveUnitTo(pi,t,u.loc)},
 ogn077:async()=>{},ogn098:async()=>{},ogn099:async()=>{},ogn101:async()=>{},
 ogn082:async pi=>{const t=await chooseUnit(pi,u=>P(pi).isAI?u.owner===pi:true,"白焰守護者：令一名單位戰力+8");if(t)await tempMight(pi,t,8)},
 ogn092:async pi=>{const t=await chooseUnit(pi,u=>u.owner!==pi&&typeof u.loc==="number","激流雷克斯：對戰場敵方單位造成6傷");if(t)await dealDamage(t,6,pi,true)},
 ogn097:async pi=>{const t=await chooseUnit(pi,u=>true,"爆破錐精靈：令一名單位戰力-2（最低1）");if(t)await tempMight(pi,t,-Math.min(2,Math.max(0,might(t)-1)))},
 ogn107:async()=>{},ogn109:async()=>{},ogn111:async()=>{},
 ogn116:async pi=>{for(const t of[...P(opp(pi)).units])await tempMight(pi,t,-Math.min(3,Math.max(0,might(t)-1)))},
 ogn121:async(pi,u,opts)=>{if(opts&&opts.fromHidden)await teemoStrategist(pi,u)},
 ogn124:async()=>{},ogn139:async()=>{},ogn140:async()=>{},ogn143:async()=>{},ogn152:async()=>{},
 ogn160:async()=>{},ogn161:async()=>{},ogn162:async()=>{},
 ogn181:async()=>{},
 ogn182:async pi=>{drawCard(P(pi))},
 ogn184:async()=>{},ogn186:async()=>{},ogn189:async()=>{},ogn190:async()=>{},
 ogn191:async pi=>{const t=await chooseUnit(pi,u=>typeof u.loc==="number","瘋狂掠奪者：移動一名單位回基地");if(t)await moveUnitTo(pi,t,"base")},
 ogn192:async pi=>{const o=P(opp(pi));if(!o.hand.length)return;
  log(`AI/對手手牌公開：${o.hand.map(id=>CARDS[id].zh).join("、")}`);
  const id=await chooseCardId(pi,[...new Set(o.hand)],"心智撕裂者：選擇對手一張手牌棄置");
  if(id){o.hand.splice(o.hand.indexOf(id),1);o.trash.push(id);o.discardedThisTurn=true;log(`對手棄置「${CARDS[id].zh}」。`);
   if(id==="ogn182")drawCard(o)}} ,
 ogn193:async()=>{},ogn194:async()=>{},ogn195:async()=>{},
 ogn196:async pi=>{await playUnitFromTrash(pi,null,{freeEnergy:true,optional:true,title:"噬魂者：可由棄牌區打出單位（免能量）"})},
 ogn199:async(pi,u)=>{const t=await chooseUnit(pi,x=>x.owner===pi&&x.uid!==u.uid,"潮汐轉換者：可與友方單位交換位置（取消則不交換）");
  if(t){const a=u.loc;u.loc=t.loc;t.loc=a;log(`「${unitName(u)}」與「${unitName(t)}」交換位置。`);updateControl();
   if(typeof u.loc==="number"&&bfUnits(u.loc,opp(pi)).length)await showdown(pi,u.loc);
   else await flushPendingConquers()}} ,
 ogn200:async()=>{},ogn205:async()=>{},
 ogn212:async pi=>{spawnToken(pi,"recruit","base")},
 ogn222:async()=>{},
 ogn223:async(pi,u)=>{await buffUnit(u);
  if(typeof u.loc==="number")for(const t of bfUnits(u.loc,pi).filter(x=>x.uid!==u.uid))await buffUnit(t)},
 ogn225:async pi=>{const t=await chooseUnit(pi,u=>u.owner!==pi,"索拉里首領：選擇敵方單位（暈眩則消滅，否則暈眩）");
  if(t){if(t.stunned)await killUnit(t,"索拉里首領");else await stunUnit(t,pi)}},
 ogn226:async pi=>{await playUnitFromTrash(pi,c=>c.energy<=3&&c.power<=1,{freeEnergy:true,freePower:true,optional:true,title:"幽靈主母：可打出棄牌區3費內單位（免費用）"})},
 ogn227:async()=>{},ogn228:async()=>{},
 ogn230:async pi=>{let n=0;for(const u of P(pi).units){while(u.buffs>0&&(P(pi).isAI||await askYes(pi,"阿爾布斯・費羅斯",`消耗「${unitName(u)}」的增益，休眠導引1符文？`))){await spendBuff(u);n++}}
  if(n){channel(P(pi),n,true);log(`阿爾布斯消耗${n}個增益，休眠導引${n}符文。`)}},
 ogn231:async()=>{},ogn234:async pi=>{const t=await chooseUnit(pi,u=>u.owner!==pi,"駕馭之龍：消滅一名敵方單位");if(t)await killUnit(t,"駕馭之龍")},
 ogn236:async()=>{},ogn240:async()=>{},ogn242:async()=>{},
 ogn243:async(pi,u)=>{if(legionTriggered(P(pi)))await readyUnit(pi,u,true)},
 sfd001:async()=>{},
 sfd010:async()=>{},sfd012:async()=>{},
 sfd013:async(pi,u,opts)=>{if(opts&&opts.paidExtra){const t=await chooseUnit(pi,x=>typeof x.loc==="number","爆破軍團學員：對戰場單位造成2傷");if(t)await dealDamage(t,2,pi,true)}},
 sfd014:async()=>{},sfd015:async()=>{},sfd016:async()=>{},sfd018:async()=>{},sfd019:async()=>{},sfd020:async()=>{},
 sfd024:async()=>{},sfd025:async()=>{},sfd027:async()=>{},sfd028:async()=>{},sfd029:async()=>{},sfd030:async()=>{},
 sfd032:async pi=>{const x=await chooseGear(pi,()=>true,"解除武裝耙：可消滅一件裝備（取消則不消滅）");if(x)await killGear(x.q,x.g,"解除武裝耙")},
 sfd035:async()=>{},sfd036:async()=>{},sfd038:async()=>{},
 sfd039:async pi=>{const mine=await askYes(pi,"皇家隨從","活躍你的傳奇？（否＝休眠對手傳奇）",!P(pi).legendReady);
  if(mine)P(pi).legendReady=true;else P(opp(pi)).legendReady=false;log("皇家隨從：傳奇狀態改變。")},
 sfd041:async()=>{},sfd042:async()=>{},
 sfd044:async()=>{},sfd046:async pi=>{drawCard(P(pi))},sfd047:async()=>{},sfd048:async()=>{},sfd049:async()=>{},
 sfd050:async()=>{},sfd051:async()=>{},
 sfd053:async(pi,u)=>{if(typeof u.loc==="number"){bfUnits(u.loc,pi).forEach(x=>x.damage=0);log("珍娜：治療此處友方單位。");
   const t=await chooseUnit(pi,x=>x.owner!==pi&&sameLocation(x,u),"珍娜：移動此處敵方單位回基地");if(t)await moveUnitTo(pi,t,"base")}},
 sfd054:async()=>{},sfd055:async()=>{},sfd057:async()=>{},
 sfd058:async pi=>{await ornnLook(pi)},
 sfd059:async()=>{},sfd060:async()=>{},
 sfd061:async pi=>{const ids=[...new Set(P(pi).trash.filter(id=>CARDS[id]&&CARDS[id].type==="gear"))];
  const id=await chooseCardId(pi,ids,"有抱負工程師：將棄牌區裝備返回手牌",true);
  if(id){P(pi).trash.splice(P(pi).trash.indexOf(id),1);P(pi).hand.push(id)}},
 sfd063:async()=>{},
 sfd067:async(pi,u,opts)=>{if(opts&&opts.paidExtra){const t=await chooseUnit(pi,x=>true,"霜毛幼獸：令一名單位戰力-2");if(t)await tempMight(pi,t,-2)}},
 sfd068:async()=>{},sfd073:async()=>{},
 sfd072:async(pi,u)=>{if(gearCount(pi)>=2)await readyUnit(pi,u,true)},
 sfd074:async pi=>{const x=await chooseGear(pi,g=>CARDS[g.cardId].energy<=1,"扒手：可消滅1費或以下裝備（取消則不消滅）");
  if(x&&await killGear(x.q,x.g,"扒手"))addGold(pi,1)},
 sfd075:async()=>{},sfd078:async()=>{},
 sfd079:async(pi,u,opts)=>{if(opts&&opts.paidExtra){const open=[0,1].filter(i=>!bfUnits(i).length);
   if(open.length){const dest=open[0];
    for(const t of[...P(pi).units.filter(x=>x.loc!==dest)]){
     if(P(pi).isAI||await askYes(pi,"巴德・反覆無常",`移動「${unitName(t)}」到${BFS[G.bfs[dest].id].zh}？`))t.loc=dest}
    updateControl();await conquer(pi,dest)}}},
 sfd081:async pi=>{
  const other=opp(pi),owner=P(pi),rival=P(other);
  const own=await askYes(pi,"老千","你可以打出 1 枚休眠金幣。是否打出？",true);
  if(own)addGold(pi,1);else log(`${whoOf(owner)}選擇不打出老千的金幣。`);
  // An opponent may benefit from Gold, but doing so also gives the controller one.
  const aiWantsGold=(rival.gold+rival.goldExh)<2&&rival.hand.some(id=>(CARDS[id]?.power||0)>0)&&(owner.score<G.victory-1||rival.score>=owner.score);
  const yes=await askYes(other,"老千：對手選擇","你可以打出 1 枚休眠金幣；如果接受，老千的操控者也會額外打出 1 枚。是否打出？",aiWantsGold);
  if(yes){addGold(other,1);addGold(pi,1)}else log(`${whoOf(rival)}拒絕老千的金幣。`);
 },
 sfd082:async()=>{},sfd083:async()=>{},
 sfd084:async pi=>{const x=await chooseGear(pi,(g,q)=>q===pi,"杰西：可消滅友方裝備，之後本回合打出7費內裝備免能量（取消則不消滅）");
  if(x&&await killGear(pi,x.g,"杰西")){P(pi).gearFreeEnergy=true;log("杰西：本回合可免能量打裝備。")}},
 sfd085:async()=>{},sfd086:async()=>{},sfd088:async()=>{},sfd090:async()=>{},
 sfd091:async(pi,u)=>{const draw=await askYes(pi,"布魯船長","抽1張？（否＝增益自己）",P(pi).hand.length<4);
  if(draw)drawCard(P(pi));else await buffUnit(u)},
 sfd093:async()=>{},
 sfd094:async(pi,u)=>{if(P(pi).units.some(x=>x.uid!==u.uid&&CARDS[x.cardId]&&CARDS[x.cardId].tags.includes("Dragon")))u.ready=true},
 sfd096:async()=>{},
 sfd098:async(pi,u,opts)=>{if(opts&&opts.paidExtra)await buffUnit(u)},
 sfd100:async()=>{},
 sfd101:async pi=>{let n=0;for(const t of P(pi).units.filter(x=>x.buffs===0)){
   if(n>=4)break;if(P(pi).isAI||await askYes(pi,"妖精龍",`增益「${unitName(t)}」？`)){await buffUnit(t);n++}}},
 sfd103:async()=>{},sfd104:async()=>{},sfd105:async()=>{},
 sfd109:async(pi,u,opts)=>{if(opts&&opts.paidExtra){const x=await chooseGear(pi,(g,q)=>q!==pi,"阿克尚：移動敵方裝備到你基地並控制");
   if(x){const g=x.g;detachGear(g);P(opp(pi)).gear.splice(P(opp(pi)).gear.indexOf(g),1);
    g.stolenFrom=opp(pi);g.stolenBy=u.uid;P(pi).gear.push(g);
    log(`阿克尚奪取「${CARDS[g.cardId].zh}」。`);
    if(isEquipment(CARDS[g.cardId]))await attachGear(pi,g,u,true)}}},
 sfd112:async()=>{},sfd113:async()=>{},sfd115:async()=>{},sfd116:async()=>{},sfd117:async()=>{},sfd118:async()=>{},sfd119:async()=>{},sfd120:async()=>{},sfd121:async()=>{},
 sfd123:async()=>{},sfd124:async()=>{},sfd125:async()=>{},sfd126:async()=>{},sfd128:async()=>{},sfd130:async()=>{},sfd131:async()=>{},
 sfd132:async(pi,u)=>{const a=await chooseUnit(pi,x=>x.owner===pi&&x.uid!==u.uid,"深淵巨獸：將另一名友方單位返回手牌");
  if(a)await bounceUnit(a);
  const b=await chooseUnit(pi,x=>x.owner!==pi,"深淵巨獸：將一名敵方單位返回手牌");
  if(b)await bounceUnit(b)},
 sfd134:async()=>{},sfd137:async()=>{},
 sfd138:async(pi,u)=>{const t=await chooseUnit(pi,x=>x.uid!==u.uid&&typeof x.loc==="number"&&might(x)<=3,"風語者：可將戰場3戰力或以下單位返回手牌（取消則不回手）");
  if(t)await bounceUnit(t)},
 sfd139:async(pi,u,opts)=>{if(opts&&opts.fromHidden&&opts.gear){const t=await chooseUnit(pi,x=>x.owner===pi&&x.loc===opts.bf,"夜幕邊緣：裝備到此處友方單位");
   if(t)await attachGear(pi,opts.gear,t,true)}},
 sfd140:async pi=>{await playSpellFromTrash(pi,c=>c.energy<=3,{freeEnergy:true,optional:true,recycleAfter:true,title:"飛斯：可打出棄牌區3費內法術（免能量，之後回收）"})},
 sfd141:async()=>{},sfd142:async()=>{},sfd143:async()=>{},sfd144:async()=>{},sfd146:async()=>{},
 sfd148:async()=>{},
 sfd149:async pi=>{await discardCards(pi,1,"伊澤瑞爾・神童");drawCard(P(pi));drawCard(P(pi))},
 sfd150:async()=>{},sfd152:async()=>{},sfd153:async()=>{},sfd157:async(pi,u)=>{spawnToken(pi,"sand",u.loc)},
 sfd158:async pi=>{const t=await chooseUnit(pi,u=>u.owner!==pi&&might(u)<=3,"沙移者：消滅3戰力或以下敵方單位");if(t)await killUnit(t,"沙移者")},
 sfd159:async()=>{},
 sfd160:async(pi,u,opts)=>{if(opts&&opts.paidExtra){const x=await chooseGear(pi,()=>true,"佐恩龐克：消滅一件裝備");if(x)await killGear(x.q,x.g,"佐恩龐克")}},
 sfd165:async()=>{},sfd168:async()=>{},sfd169:async()=>{},sfd170:async()=>{},sfd171:async()=>{},sfd173:async()=>{},
 sfd174:async pi=>{addGold(pi,4)},
 sfd175:async(pi,u)=>{for(const t of P(pi).units.filter(x=>x.uid!==u.uid))await tempMight(pi,t,2)},
 sfd177:async()=>{},sfd178:async()=>{},sfd179:async()=>{},
 sfd190:async()=>{},sfd191:async()=>{},
 sfd192:async pi=>{for(const t of P(pi).units)await readyUnit(pi,t,true)},
 ogs010:async pi=>{const ids=[...new Set(P(pi).trash.filter(id=>CARDS[id]&&CARDS[id].type==="spell"))];
  if(!ids.length){log("安妮・固執：棄牌區無法術牌。");return}
  const id=await chooseCardId(pi,ids,"安妮・固執：將棄牌區法術返回手牌");
  if(id){P(pi).trash.splice(P(pi).trash.indexOf(id),1);P(pi).hand.push(id);
   log(`「${CARDS[id].zh}」返回手牌。`)}},
 ogs018:async pi=>{log("泰貝爾：對所有戰場上的單位各造成3點傷害。");
  for(const t of[...allUnits().filter(u=>typeof u.loc==="number")])
   await dealDamage(t,3,pi,true)},
};
async function teemoStrategist(pi,u){if(typeof u.loc!=="number")return;const p=P(pi);
 const ids=await lookTop(pi,5);const n=ids.filter(id=>CARDS[id].timing.includes("hidden")).length;
 log(`提摩・戰略家展示${ids.length}張，其中暗藏${n}張。`);
 ids.forEach(id=>{const i=p.mainDeck.lastIndexOf(id);if(i>=0)p.mainDeck.splice(i,1)});
 recycleToBottom(pi,ids);await onRecycle(pi,ids.length);
 for(let i=0;i<n;i++){const t=await chooseUnit(pi,x=>x.owner!==pi&&sameLocation(x,u),"提摩：對此處敵方單位造成1傷");
  if(t)await dealDamage(t,1,pi,true);else break}}
async function ornnLook(pi){const p=P(pi);const ids=await lookTop(pi,4);log(`鄂爾・鐵匠：查看牌堆頂${ids.length}張（${ids.map(id=>CARDS[id].zh).join("、")}）。`);
 const gears=ids.filter(id=>CARDS[id].type==="gear");
 let pick=null;
 if(gears.length)pick=await chooseCardId(pi,gears,"鄂爾：可展示並抽取其中一件裝備",true);
 ids.forEach(id=>{const i=p.mainDeck.lastIndexOf(id);if(i>=0)p.mainDeck.splice(i,1)});
 if(pick)p.hand.push(pick);
 recycleToBottom(pi,restAfterPick(ids,pick));await onRecycle(pi,restAfterPick(ids,pick).length)}
const FULL_SPELL={
 ogn014:async pi=>{const t=await chooseUnit(pi,u=>typeof u.loc==="number","裂天者：對戰場單位造成5傷",{spell:true});if(t)await dealDamage(t,5,pi,true,{fromSpell:true})},
 ogn025:async pi=>{const o=P(opp(pi));const ids=await lookTop(opp(pi),1);
  if(!ids.length)return;const id=ids[0];log(`盲目怒火展示對手牌堆頂「${CARDS[id].zh}」。`);
  const i=o.mainDeck.lastIndexOf(id);o.mainDeck.splice(i,1);o.banished.push(id);
  await playFromZone(pi,id,{freeEnergy:true,freePower:true,fromZone:"banish"})},
 ogn033:async pi=>{const t=await chooseUnit(pi,u=>u.owner!==pi,"勒索：選擇敵方單位",{spell:true});if(!t)return;
  const draw=await askYes(opp(pi),"勒索",`讓對手抽2張，還是「${unitName(t)}」受6傷？（是＝抽2）`,might(t)<=6);
  if(draw){drawCard(P(pi));drawCard(P(pi))}else await dealDamage(t,6,pi,true,{fromSpell:true})},
 ogn053:async pi=>{const t=await chooseUnit(pi,u=>u.owner===pi,"團結一致：增益友方單位",{spell:true});
  if(t)await buffUnit(t);P(pi).buffExtra=true;log("本回合增益額外+1戰力。")},
 ogn062:async pi=>{const p=P(pi);const ids=await lookTop(pi,5);
  const units=ids.filter(id=>CARDS[id].type==="unit");
  let pick=null;
  if(units.length&&await askYes(pi,"增援",`看到：${ids.map(id=>CARDS[id].zh).join("、")}。放逐並打出其中一名單位（費用-5）？`))
   pick=await chooseCardId(pi,units,"選擇單位打出",true);
  ids.forEach(id=>{const i=p.mainDeck.lastIndexOf(id);if(i>=0)p.mainDeck.splice(i,1)});
  recycleToBottom(pi,restAfterPick(ids,pick));await onRecycle(pi,restAfterPick(ids,pick).length);
  if(pick){p.banished.push(pick);await playFromZone(pi,pick,{reduction:5,fromZone:"banish"})}},
 ogn069:async pi=>{const t=await chooseUnit(pi,u=>u.owner===pi,"背水一戰：友方單位戰力翻倍並瞬息",{spell:true});
  if(t){await tempMight(pi,t,might(t));t.temporary=true}},
 ogn071:async pi=>{const cards=await askYes(opp(pi),"派對禮物","選擇「牌」（雙方抽1）定「符文」（雙方休眠導引1）？是＝牌",P(opp(pi)).hand.length<4);
  if(cards){drawCard(P(pi));drawCard(P(opp(pi)))}else{channel(P(pi),1,true);channel(P(opp(pi)),1,true)}},
 ogn080:async()=>{log("神秘逆轉須在對手法術打出時反制窗口使用。")},
 ogn102:async pi=>{const t=await chooseUnit(pi,u=>u.owner===pi,"傳送門救援：放逐友方單位再打出到基地",{spell:true});
  if(!t)return;const id=t.cardId,wasToken=t.token;
  P(pi).units.splice(P(pi).units.indexOf(t),1);
  P(pi).gear.forEach(g=>{if(g.attached===t.uid)detachGear(g)});
  updateControl();
  if(wasToken){spawnToken(pi,t.token,"base");return}
  P(pi).banished.push(id);
  await playFromZone(pi,id,{freeEnergy:true,freePower:true,loc:"base",fromZone:"banish"})},
 ogn104:async pi=>{const t=await chooseUnit(pi,u=>u.owner===pi,"撤退：友方單位返回手牌",{spell:true});
  if(t){const owner=t.owner;if(await bounceUnit(t))channel(P(owner),1,true)}},
 ogn108:async pi=>{const a=await chooseUnit(pi,u=>u.owner===pi,"趨同突變：選擇要提升戰力的友方單位",{spell:true});
  const b=await chooseUnit(pi,u=>u.owner===pi&&(!a||u.uid!==a.uid),"趨同突變：選擇參照戰力的另一友方單位",{spell:true});
  if(a&&b&&might(b)>might(a))await tempMight(pi,a,might(b)-might(a))},
 ogn115:async pi=>{const picks={};
  for(const q of[pi,opp(pi)]){const p=P(q);const ids=await lookTop(q,5);
   const pick=await chooseCardId(q,ids,"美好未來：選擇1張之後打出（免能量）");
   picks[q]=pick;
   ids.forEach(id=>{const i=p.mainDeck.lastIndexOf(id);if(i>=0)p.mainDeck.splice(i,1)});
   recycleToBottom(q,restAfterPick(ids,pick));await onRecycle(q,restAfterPick(ids,pick).length)}
  for(const q of[opp(pi),pi]){if(picks[q])await playFromZone(q,picks[q],{freeEnergy:true,fromZone:"deck"})}},
 ogn122:async pi=>{P(pi).extraTurns++;P(pi).banished.push("ogn122");log("時間扭曲：本回合後再行一回合，此牌放逐。")},
 ogn123:async pi=>{P(pi).units.forEach(u=>u.ready=false);
  for(const t of[...allUnits().filter(u=>typeof u.loc==="number")])await dealDamage(t,12,pi,true,{fromSpell:true})},
 ogn127:async pi=>{const bf=G.combat?G.combat.bf:null;
  const targets=allUnits().filter(u=>u.owner!==pi&&(bf===null?typeof u.loc==="number":u.loc===bf));
  for(const t of targets)await dealDamage(t,2,pi,true,{fromSpell:true})},
 ogn138:async pi=>{const n=channel(P(pi),2,true);if(n<2)drawCard(P(pi));log(`永恆催化劑：休眠導引${n}符文。`)},
 ogn144:async pi=>{drawCard(P(pi));drawCard(P(pi))},
 ogn153:async pi=>{for(const t of[...P(pi).units]){if(t.buffs>0&&(P(pi).isAI||await askYes(pi,"壓倒性行動",`消耗「${unitName(t)}」增益令該單位活躍？`))){await spendBuff(t);await readyUnit(pi,t,true)}}
  for(const t of P(pi).units)await buffUnit(t)},
 ogn156:async pi=>{const o=P(opp(pi));const ids=[...new Set(o.hand.filter(id=>CARDS[id].type!=="unit"))];
  log(`破壞：對手手牌公開：${o.hand.map(id=>CARDS[id].zh).join("、")}`);
  const id=await chooseCardId(pi,ids,"破壞：選擇對手一張非單位手牌回收");
  if(id){o.hand.splice(o.hand.indexOf(id),1);o.mainDeck.unshift(id);await onRecycle(opp(pi))}},
 ogn170:async pi=>{const ids=[...new Set(P(pi).trash.filter(id=>CARDS[id]&&CARDS[id].type==="unit"))];
  const id=await chooseCardId(pi,ids,"病態歸還：棄牌區單位返回手牌");
  if(id){P(pi).trash.splice(P(pi).trash.indexOf(id),1);P(pi).hand.push(id)}},
 ogn173:async pi=>{const t=await chooseUnit(pi,u=>u.owner===pi,"乘風而行：移動友方單位並活躍",{spell:true});if(!t)return;
  const dests=t.loc==="base"?[0,1]:["base",1-t.loc];
  let dest=P(pi).isAI?dests[0]:await askP(pi,`<h3>乘風而行</h3><div class="acts">${dests.map(d=>`<button onclick="answer('${d}')">${d==="base"?"基地":BFS[G.bfs[d].id].zh}</button>`).join("")}</div>`);
  if(await moveUnitTo(pi,t,dest==="base"?"base":Number(dest)))await readyUnit(pi,t,true)
  else log("乘風而行：單位無移動到，不活躍。")},
 ogn180:async pi=>{const useGear=await askYes(pi,"消逝記憶","令一件裝備瞬息？（否＝戰場單位）",false);
  if(useGear){const x=await chooseGear(pi,()=>true,"消逝記憶：選擇裝備");if(x)x.g.temporary=true}
  else{const t=await chooseUnit(pi,u=>typeof u.loc==="number","消逝記憶：令戰場單位瞬息",{spell:true});if(t)t.temporary=true}},
 ogn187:async pi=>{for(const q of[opp(pi),pi]){
   const t=await chooseUnit(q,u=>true,"旋風：可將一名單位返回擁有者手牌（取消則不回手）",{spell:true});
   if(t)await bounceUnit(t)}},
 ogn198:async pi=>{await playUnitFromTrash(pi,null,{freeEnergy:true,title:"亡者大軍：由棄牌區打出單位（免能量）"})},
 ogn201:async pi=>{for(const q of[0,1]){const p=P(q);const n=p.hand.length;
   p.hand.forEach(id=>{p.trash.push(id);if(id==="ogn182")drawCard(p)});p.hand=[];
   if(n)p.discardedThisTurn=true;for(let i=0;i<4;i++)drawCard(p,true)}
  log("時間線倒置：雙方棄手牌，抽4張。")},
 ogn203:async pi=>{const t=await chooseUnit(pi,u=>u.owner!==pi&&typeof u.loc==="number","附身：奪取戰場敵方單位並召回",{spell:true});
  if(t)await takeControl(pi,t,"base")},
 ogn207:async pi=>{const t=await chooseUnit(pi,u=>P(pi).isAI?u.owner===pi:true,"榮耀召喚：令一名單位戰力+3",{spell:true});if(t)await tempMight(pi,t,3)},
 ogn233:async pi=>{for(const t of[...P(pi).units])await tempMight(pi,t,5)},
 ogn237:async pi=>{const chosen=new Set();
  const t=await chooseUnit(opp(pi),u=>u.owner!==pi&&!chosen.has(u.uid),"國王敕令：對手選擇一名你不控制的單位消滅",{spell:true});
  if(t)await killUnit(t,"國王敕令",{killerPi:pi,bySpell:true})},
 ogn244:async pi=>{for(const q of[0,1]){const p=P(q);
   while(p.units.length>2){const t=await chooseUnit(q,u=>u.owner===q,"神聖審判：選擇要回收的單位（保留2名）");
    if(!t)break;p.units.splice(p.units.indexOf(t),1);
    p.gear.forEach(g=>{if(g.attached===t.uid)detachGear(g)});
    if(!t.token)p.mainDeck.unshift(t.cardId)}
   while(p.gear.length>2){const x=await chooseGear(q,(g,qq)=>qq===q,"神聖審判：選擇要回收的裝備（保留2件）");
    if(!x)break;detachGear(x.g);p.gear.splice(p.gear.indexOf(x.g),1);p.mainDeck.unshift(x.g.cardId)}
   while(p.runes.length>2){const r=p.runes.pop();p.runeDeck.unshift(r.domain)}
   while(p.hand.length>2){const id=p.hand.pop();p.mainDeck.unshift(id)}}
  updateControl();log("神聖審判：雙方各保留2單位/2裝備/2符文/2手牌，其餘回收。")},
 ogn248:async pi=>{await resolveMultiHit(pi,6,2,"艾卡西亞暴雨")},
 ogn250:async pi=>{const a=await chooseUnit(pi,u=>u.owner===pi&&u.loc==="base","風暴使者：選擇基地友方單位",{spell:true});if(!a)return;
  let bf=P(pi).isAI?0:await askP(pi,`<h3>風暴使者</h3><p>選擇戰場</p><div class="acts"><button onclick="answer(0)">${BFS[G.bfs[0].id].zh}</button><button onclick="answer(1)">${BFS[G.bfs[1].id].zh}</button></div>`);
  bf=Number(bf);const amt=might(a);
  for(const t of[...bfUnits(bf,opp(pi))])await dealDamage(t,amt,pi,true,{fromSpell:true});
  if(unitByUid(a.uid))await moveUnitTo(pi,a,bf)},
 ogn254:async pi=>{const t=await chooseUnit(pi,u=>true,"諾克薩斯斷頭台：選擇一名單位",{spell:true});if(!t)return;
  if(legionTriggered(P(pi))){log("軍團觸發：諾克薩斯斷頭台即時消滅目標。");await killUnit(t,"諾克薩斯斷頭台（軍團）",{killerPi:pi,bySpell:true})}
  else{t.guillotine=true;log(`「${unitName(t)}」本回合下次受傷即被消滅（軍團未觸發：本回合未打過其他卡牌）。`)}},
 ogn256:async(pi,opts)=>{const picked=(opts?.repeat?null:opts?.scopedTargets?.[0])??await selectScopedTargets(pi,"foxfire",opts);
  await resolveScopedTargets(pi,"foxfire",picked)},
 ogn260:async pi=>{const a=await chooseUnit(pi,u=>u.owner===pi,"最後一息：活躍友方單位",{spell:true});if(!a)return;
  await readyUnit(pi,a,true);
  const b=await chooseUnit(pi,u=>u.owner!==pi&&typeof u.loc==="number","最後一息：對戰場敵方單位造成等同戰力傷害",{spell:true});
  if(b)await dealDamage(b,might(a),pi,true)},
 ogn262:async pi=>{const t=await chooseUnit(pi,u=>u.owner!==pi&&typeof u.loc==="number","天頂之刃：暈眩戰場敵方單位",{spell:true});if(!t)return;
  const bf=t.loc;await stunUnit(t,pi);
  const a=await chooseUnit(pi,u=>u.owner===pi&&u.loc!==bf,"天頂之刃：可移動友方單位到該戰場（取消則不移動）",{spell:true});
  if(a)await moveUnitTo(pi,a,bf)},
 ogn264:async pi=>{const ids=P(pi).trash.filter(id=>CARDS[id]&&CARDS[id].timing.includes("hidden"));
  for(let i=0;i<2&&ids.length;i++){const id=await chooseCardId(pi,[...new Set(ids)],"游擊戰：暗藏牌返回手牌",true);
   if(!id)break;P(pi).trash.splice(P(pi).trash.indexOf(id),1);P(pi).hand.push(id);
   ids.splice(ids.indexOf(id),1)}
  P(pi).hideFree=true;log("本回合暗藏免費用。")},
 ogn268:async pi=>{const max=powerSources(P(pi),"any");
  let n=P(pi).isAI?Math.min(max,3):await askP(pi,`<h3>槍林彈雨</h3><p>付多少任意符能？（最多${max}，對所有戰場敵方單位造成等量傷害）</p><div class="acts">${Array.from({length:max+1},(_,i)=>`<button onclick="answer(${i})">${i}</button>`).join("")}</div>`);
  n=Number(n||0);if(n>0)await pay(P(pi),0,n,"any");
  if(n>0)for(const t of[...allUnits().filter(u=>u.owner!==pi&&typeof u.loc==="number")])
   await dealDamage(t,n,pi,true,{fromSpell:true})},
 ogn270:async pi=>{const a=await chooseUnit(pi,u=>u.owner===pi&&u.loc==="base","表演終結者：增益基地友方單位",{spell:true});if(!a)return;
  await buffUnit(a);
  let bf=P(pi).isAI?0:await askP(pi,`<h3>表演終結者</h3><div class="acts"><button onclick="answer(0)">${BFS[G.bfs[0].id].zh}</button><button onclick="answer(1)">${BFS[G.bfs[1].id].zh}</button></div>`);
  await moveUnitTo(pi,a,Number(bf))},
 sfd001:async pi=>{const t=await chooseUnit(pi,u=>u.owner===pi&&typeof u.loc==="number","以寡敵眾：選擇戰場友方單位",{spell:true});
  if(t)await tempMight(pi,t,2*bfUnits(t.loc,opp(pi)).length)},
 sfd004:async pi=>{P(pi).unitsEnterReady=true;addGold(pi,1);log("本回合友方單位活躍進場。")},
 sfd005:async pi=>{const x=await chooseGear(pi,()=>true,"引爆：消滅一件裝備");if(x&&await killGear(x.q,x.g,"引爆")){drawCard(P(x.q));drawCard(P(x.q))}},
 sfd011:async pi=>{const x=await chooseGear(pi,g=>isEquipment(CARDS[g.cardId]),"角度射擊：選擇一件裝備");
  if(x){const g=x.g;
   if(g.attached){detachGear(g);log(`「${CARDS[g.cardId].zh}」被卸下。`)}
   else{const t=await chooseUnit(pi,u=>u.owner===x.q,"角度射擊：裝備到同控制者單位",{spell:true});
    if(t)await attachGear(x.q,g,t,true)}}
  drawCard(P(pi))},
 sfd017:async pi=>{const t=await chooseUnit(pi,u=>typeof u.loc==="number","驟雨：對戰場單位造成2傷（進攻中4傷）",{spell:true});
  if(t){const attacking=G.combat&&t.owner===G.combat.attacker&&t.loc===G.combat.bf;
   await dealDamage(t,attacking?4:2,pi,true,{fromSpell:true})}},
 sfd023:async pi=>{const a=await chooseUnit(pi,u=>typeof u.loc==="number","穿透之光：對戰場單位造成2傷",{spell:true});
  if(a)await dealDamage(a,2,pi,true,{fromSpell:true});
  const b=await chooseUnit(pi,u=>!a||u.uid!==a.uid,"穿透之光：可對另一單位造成2傷（取消則不使用）",{spell:true});
  if(b)await dealDamage(b,2,pi,true,{fromSpell:true});
  await maybeRepeat(pi,CARDS.sfd023,2,1,"Fury")},
 sfd040:async pi=>{const t=await chooseUnit(pi,u=>G.combat?u.owner===G.combat.attacker&&u.loc===G.combat.bf:u.owner!==pi&&typeof u.loc==="number","重擊！：暈眩進攻單位",{spell:true});
  if(t)await stunUnit(t,pi);
  await maybeRepeat(pi,CARDS.sfd040,2,0,"any")},
 sfd043:async(pi,opts)=>{const picked=(opts?.repeat?null:opts?.scopedTargets?.[0])??await selectScopedTargets(pi,"recall",opts);
  await resolveScopedTargets(pi,"recall",picked)},
 sfd045:async()=>{log("休想須在對手法術打出時反制窗口使用。")},
 sfd077:async pi=>{const gearMode=await askYes(pi,"火箭彈幕","消滅一件裝備？（否＝對基地單位造成4傷）",false);
  if(gearMode){const x=await chooseGear(pi,()=>true,"火箭彈幕：消滅裝備");if(x)await killGear(x.q,x.g,"火箭彈幕")}
  else{const t=await chooseUnit(pi,u=>u.loc==="base","火箭彈幕：對基地單位造成4傷",{spell:true});
   if(t)await dealDamage(t,4,pi,true,{fromSpell:true})}
  await maybeRepeat(pi,CARDS.sfd077,4,1,"Mind")},
 sfd106:async pi=>{const n=P(pi).units.filter(isMighty).length;for(let i=0;i<n;i++)drawCard(P(pi));log(`力量展示：威猛${n}名，抽${n}張。`)},
 sfd107:async pi=>{const a=await chooseUnit(pi,u=>u.owner===pi&&P(pi).gear.some(g=>g.attached===u.uid),"擊落：選擇已裝備友方單位",{spell:true});if(!a)return;
  const b=await chooseUnit(pi,u=>u.owner!==pi,"擊落：對敵方單位造成等同戰力傷害",{spell:true});
  if(b)await dealDamage(b,might(a),pi,true,{fromSpell:true});
  const g=P(pi).gear.find(g=>g.attached===a.uid);if(g)detachGear(g)},
 sfd111:async pi=>{const ids=P(pi).hand.filter(id=>CARDS[id].type==="unit");
  const controlled=bfIdxs().filter(i=>G.bfs[i].controller===pi);
  if(!ids.length||!controlled.length)return;
  const id=await chooseCardId(pi,ids,"前來支援：可打出單位到你控制戰場（費用-3）",true);
  if(id){P(pi).hand.splice(P(pi).hand.indexOf(id),1);
   await playFromZone(pi,id,{reduction:3,loc:controlled[0],fromZone:"hand"})}},
 sfd114:async pi=>{const a=await chooseUnit(pi,u=>u.owner===pi,"進軍命令：選擇友方單位",{spell:true});
  const b=await chooseUnit(pi,u=>u.owner!==pi&&typeof u.loc==="number","進軍命令：選擇戰場敵方單位",{spell:true});
  if(a&&b){const ma=might(a),mb=might(b);
   await dealDamage(b,ma,pi,true);
   if(unitByUid(a.uid))await dealDamage(a,mb,opp(pi),true)}
  await maybeRepeat(pi,CARDS.sfd114,3,0,"any")},
 sfd122:async pi=>{const p=P(pi);const ids=await lookTop(pi,2);
  if(ids.length){const pick=await chooseCardId(pi,ids,"精準射擊：抽1張，另一張回收");
   ids.forEach(id=>{const i=p.mainDeck.lastIndexOf(id);if(i>=0)p.mainDeck.splice(i,1)});
   if(pick)p.hand.push(pick);
   recycleToBottom(pi,restAfterPick(ids,pick));await onRecycle(pi,restAfterPick(ids,pick).length)}
  const[,repPw]=ezOptionalCost(pi,0,1);
  if(canPay(p,0,repPw,"Chaos")&&await askYes(pi,"精準射擊重複",repPw?"付渾沌符能重複？":"免費重複（伊澤瑞爾減費）？",false)){await pay(p,0,repPw,"Chaos");await FULL_SPELL.sfd122(pi)}},
 sfd129:async pi=>{const t=await chooseUnit(pi,u=>u.owner!==pi,"誘惑：移動敵方單位",{spell:true});if(!t)return;
  const dests=["base",0,1].filter(d=>d!==t.loc&&allUnits().some(u=>u.owner===t.owner&&u.loc===d));
  if(!dests.length)return;
  let dest=P(pi).isAI?dests[0]:await askP(pi,`<h3>誘惑</h3><div class="acts">${dests.map(d=>`<button onclick="answer('${d}')">${d==="base"?"其基地":BFS[G.bfs[d].id].zh}</button>`).join("")}</div>`);
  await moveUnitTo(pi,t,dest==="base"?"base":Number(dest));
  await maybeRepeat(pi,CARDS.sfd129,2,0,"any")},
 sfd135:async pi=>{const x=await chooseGear(pi,()=>true,"工廠召回：裝備返回擁有者手牌");if(x)await bounceGear(x.q,x.g)},
 sfd136:async()=>{log("強硬交易須在對手法術打出時反制窗口使用。")},
 sfd145:async pi=>{const a=await chooseUnit(pi,u=>typeof u.loc==="number","交換位置：選擇第一名單位",{spell:true});if(!a)return;
  const b=await chooseUnit(pi,u=>sameLocation(u,a)&&u.uid!==a.uid,"交換位置：選擇同戰場第二名單位",{spell:true});if(!b)return;
  const ma=might(a),mb=might(b);a.temp=(a.temp||0)+(mb-ma);b.temp=(b.temp||0)+(ma-mb);
  log(`「${unitName(a)}」與「${unitName(b)}」交換戰力。`)},
 sfd147:async pi=>{for(const u of[...allUnits()])await bounceUnit(u);
  for(const q of[0,1])for(const g of[...P(q).gear])await bounceGear(q,g);
  log("下沉：所有單位與裝備返回擁有者手牌。")},
 sfd154:async pi=>{const u=spawnToken(pi,"sand",G.combat?G.combat.bf:"base");
  if(canPay(P(pi),0,1,"Order")&&await askYes(pi,"衛兵！","付秩序符能令沙兵活躍？")){await pay(P(pi),0,1,"Order");u.ready=true}},
 sfd162:async pi=>{const t=await chooseUnit(pi,u=>typeof u.loc==="number"&&might(u)<=2,"血錢：消滅戰場2戰力或以下單位",{spell:true});
  if(!t){log("血錢：無合法目標（戰場上無2戰力或以下、可以選擇的單位），無單位被消滅，所以不打出出金幣。");return}
  if(!unitByUid(t.uid)||typeof t.loc!=="number"||might(t)>2){
   log(`血錢：目標「${unitName(t)}」結算時已不再是合法目標（離開戰場或戰力超過2），無單位被消滅，所以不打出出金幣。`);return}
  const enemy=t.owner!==pi;
  const killed=await killUnit(t,"血錢",{killerPi:pi,bySpell:true});
  if(killed)addGold(pi,enemy?1:2);
  else log(`血錢：「${unitName(t)}」未被消滅（死亡被防止或被替代效果救回），所以不打出出金幣。`)},
 sfd163:async pi=>{const weak=P(pi).isAI?[...P(pi).units].sort((x,y)=>might(x)-might(y))[0]:null;
  const a=await chooseUnit(pi,u=>u.owner===pi,"死亡之握：消滅友方單位",{spell:true,preferred:weak?.uid});
  if(a){const amt=might(a);const killed=await killUnit(a,"死亡之握",{killerPi:pi,bySpell:true});
   if(killed){const b=await chooseUnit(pi,u=>u.owner===pi&&u.uid!==a.uid,"死亡之握：另一友方單位戰力+"+amt,{spell:true});
    if(b)await tempMight(pi,b,amt)}
   else log(`死亡之握：「${unitName(a)}」未被消滅（死亡被防止或被替代），所以無單位獲得戰力。`)}
  drawCard(P(pi))},
 sfd164:async pi=>{const t=await chooseUnit(pi,u=>typeof u.loc==="number","拖入深淵：消滅戰場單位",{spell:true});
  if(t)await killUnit(t,"拖入深淵",{killerPi:pi,bySpell:true})},
 sfd166:async pi=>{P(pi).rallyBuff=true;drawCard(P(pi));log("本回合打出的友方單位會被增益。")},
 sfd184:async pi=>{const a=await chooseUnit(pi,u=>u.owner===pi,"無情追擊：移動友方單位",{spell:true});if(!a)return;
  const dests=a.loc==="base"?[0,1]:["base",1-a.loc];
  let dest=P(pi).isAI?dests[0]:await askP(pi,`<h3>無情追擊</h3><div class="acts">${dests.map(d=>`<button onclick="answer('${d}')">${d==="base"?"基地":BFS[G.bfs[d].id].zh}</button>`).join("")}</div>`);
  const moved=await moveUnitTo(pi,a,dest==="base"?"base":Number(dest));
  const x=await chooseGear(pi,(g,q)=>q===pi&&isEquipment(CARDS[g.cardId]),"無情追擊：可裝備一件裝備到該單位（取消不裝）");
  if(x&&unitByUid(a.uid))await attachGear(pi,x.g,a,true);
  if(moved&&unitByUid(a.uid))a.pursuit=true},
 sfd188:async pi=>{await revealPlayTop(pi,2,{reduction:2,drawRest:true,title:"虛空衝刺"})},
 sfd194:async pi=>{const t=await chooseUnit(pi,u=>true,"反擊風暴：選擇單位，下次受傷防止",{spell:true});
  if(t){t.preventDamage=true;log(`「${unitName(t)}」下次受傷會被防止。`)}
  drawCard(P(pi))},
 sfd196:async pi=>{const a=await chooseUnit(pi,u=>P(pi).isAI?u.owner===pi:true,"不屈祕舞：令一名單位戰力+2",{spell:true});
  if(a)await tempMight(pi,a,2);
  const b=await chooseUnit(pi,u=>!a||u.uid!==a.uid,"不屈祕舞：令另一單位戰力-2",{spell:true});
  if(b)await tempMight(pi,b,-2)},
 sfd198:async pi=>{const n=P(pi).gear.filter(g=>isEquipment(CARDS[g.cardId])).length;
  const toks=[];for(let i=0;i<n;i++)toks.push(spawnToken(pi,"sand","base"));
  toks.slice(0,2).forEach(u=>u.ready=true);log(`崛起！打出${n}名沙兵，活躍其中2名。`)},
 sfd200:async pi=>{const a=await chooseUnit(pi,u=>u.owner===pi,"奧術躍遷：放逐友方單位再打出",{spell:true});
  if(a){const id=a.cardId,origLoc=a.loc;
   /* 唔好喺重打之前 updateControl：唯一單位被放逐後戰場即失控制，
      重打位置變非法，單位會留喺放逐區消失（玩家反映）。
      規則上單位 pending 喺連鎖，戰場控制未轉移，擁有者可揀返原戰場。 */
   const controlled=bfIdxs().filter(i=>G.bfs[i].controller===pi);
   P(pi).units.splice(P(pi).units.indexOf(a),1);
   P(pi).gear.forEach(g=>{if(g.attached===a.uid)detachGear(g)});
   if(a.token){log(`奧術躍遷放逐「${unitName(a)}」：衍生物被放逐即消失，無法再打出。`);updateControl()}
   else{const locs=[...new Set([origLoc,"base",...controlled])];
    let loc=origLoc;
    if(locs.length>1&&!P(pi).isAI){
     const v=await askP(pi,`<h3>奧術躍遷</h3><p class="mut">擁有者免費打出「${CARDS[id].zh}」到何處？</p><div class="acts">${locs.map(l=>`<button onclick="answer('${l}')">${l==="base"?"基地":BFS[G.bfs[l].id].zh}</button>`).join("")}</div>`);
     loc=v==="base"?"base":Number(v);if(!locs.includes(loc))loc=origLoc}
    P(pi).playedThisTurn++;
    await playUnit(pi,id,loc,{});
    await afterPlayCard(pi,CARDS[id]);
    if(typeof loc==="number"&&!G.combat&&bfUnits(loc,opp(pi)).length)await showdown(pi,loc);
    else await flushPendingConquers()}}
  const b=await chooseUnit(pi,u=>u.owner!==pi&&typeof u.loc==="number","奧術躍遷：對戰場敵方單位造成3傷",{spell:true});
  if(b)await dealDamage(b,3,pi,true,{fromSpell:true});
  P(pi).banished.push("sfd200")},
 sfd202:async pi=>{const t=await chooseUnit(pi,u=>u.owner!==pi&&typeof u.loc==="number","惡意收購：奪取戰場敵方單位",{spell:true});
  if(t){const bf=t.loc;await takeControl(pi,t,bf,{untilEOT:true});await readyUnit(pi,t,true);
   if(bfUnits(bf,opp(pi)).length)await showdown(pi,bf);
   else await flushPendingConquers()}},
 ogs002:async pi=>{let bi=P(pi).isAI?(bfUnits(0,opp(pi)).length>=bfUnits(1,opp(pi)).length?0:1)
   :await askP(pi,`<h3>火焰風暴</h3><p>選擇戰場：對該處所有敵方單位各造成3點傷害。</p><div class="acts"><button onclick="answer(0)">${BFS[G.bfs[0].id].zh}（敵方${bfUnits(0,opp(pi)).length}名）</button><button onclick="answer(1)">${BFS[G.bfs[1].id].zh}（敵方${bfUnits(1,opp(pi)).length}名）</button></div>`);
  bi=Number(bi);
  for(const t of[...bfUnits(bi,opp(pi))])await dealDamage(t,3,pi,true,{fromSpell:true})},
 ogs003:async pi=>{const t=await chooseUnit(pi,u=>typeof u.loc==="number","烈焰衝擊：對戰場單位造成2點傷害",{spell:true});
  if(t)await dealDamage(t,2,pi,true,{fromSpell:true})},
 ogs008:async pi=>{const a=await chooseUnit(pi,u=>u.owner===pi,"紳士決鬥：友方單位本回合戰力+3",{spell:true});if(!a)return;
  await tempMight(pi,a,3);
  const b=await chooseUnit(pi,u=>u.owner!==pi,"紳士決鬥：選擇敵方單位互相傷害",{spell:true});if(!b)return;
  const ma=might(a),mb=might(b);
  await dealDamage(b,ma,pi,true);
  if(unitByUid(a.uid))await dealDamage(a,mb,opp(pi),true)},
 ogs011:async pi=>{const a=await chooseUnit(pi,u=>u.owner===pi&&typeof u.loc==="number","閃現：將友方單位從戰場移動到基地（最多兩名）",{spell:true});
  if(!a)return;const bf=a.loc;await moveUnitTo(pi,a,"base",{noShowdown:true});
  const b=await chooseUnit(pi,u=>u.owner===pi&&u.loc===bf,"閃現：可再移動同一戰場另一名友方單位（取消則不移動）",{spell:true});
  if(b)await moveUnitTo(pi,b,"base",{noShowdown:true});
  updateControl();await flushPendingConquers()},
 ogs012:async pi=>{const t=await chooseUnit(pi,u=>typeof u.loc==="number","爆能衝擊：摧毀戰場一名單位",{spell:true});
  if(t)await killUnit(t,"爆能衝擊",{killerPi:pi,bySpell:true})},
 ogs015:async pi=>{const controlled=[0,1].filter(i=>G.bfs[i].controller===pi);
  for(let i=0;i<4;i++){let loc="base";
   if(!P(pi).isAI&&controlled.length){
    const v=await askP(pi,`<h3>招募先鋒（${i+1}/4）</h3><p>侍從衍生物打到邊？</p><div class="acts"><button class="primary" onclick="answer('base')">基地</button>${controlled.map(b=>`<button onclick="answer(${b})">${BFS[G.bfs[b].id].zh}</button>`).join("")}</div>`);
    loc=v==="base"?"base":Number(v)}
   spawnToken(pi,"recruit",loc)}
  updateControl();await flushPendingConquers()},
 ogs020:async pi=>{const t=await chooseUnit(pi,u=>u.owner===pi,"高原血統：選擇友方單位（本回合將被摧毀時改為休眠召回）",{spell:true});
  if(t){t.highlander=true;log(`「${unitName(t)}」獲得高原血統保護（本回合）。`)}},
 ogs022:async pi=>{const t=await chooseUnit(pi,u=>true,"終極閃光：對一名單位造成8點傷害",{spell:true});
  if(t)await dealDamage(t,8,pi,true,{fromSpell:true})},
 ogs024:async pi=>{for(const t of[...P(pi).units])await tempMight(pi,t,2);
  log("致命打擊：所有友方單位本回合戰力+2。")},
};
async function takeControl(pi,u,loc,opts){opts=opts||{};const from=u.owner;
 P(from).units.splice(P(from).units.indexOf(u),1);
 u.originalOwner=from;u.owner=pi;u.loc=loc;u.damage=0;
 if(opts.untilEOT)u.controlUntilEOT=true;
 P(pi).units.push(u);
 log(`${whoOf(P(pi))}奪取「${unitName(u)}」控制權。`);updateControl()}
async function conquerUnitTriggers(pi,bf,svell){const p=P(pi);
 for(const u of[...bfUnits(bf,pi)]){if(!unitByUid(u.uid)||u.loc!==bf)continue;
  if(u.pursuit){u.pursuit=false;
   if(await askYes(pi,"無情追擊",`「${unitName(u)}」征服後移動回基地？`,false))await moveUnitTo(pi,u,"base",{noShowdown:true})}
  switch(u.cardId){
   case "ogn034":if(excessAt(pi,bf)>=5)gainPoint(pi,"泰達米爾過量傷害",bf);break;
   case "ogn035":if(canPay(p,1,0,"any")&&await askYes(pi,"汎・獵人","付1能量將汎返回手牌？",false)){await pay(p,1,0,"any");await bounceUnit(u)}break;
   case "ogn039":drawCard(p);break;
   case "ogn112":{await playSpellFromTrash(pi,c=>c.energy<p.score,{freeEnergy:true,optional:true,recycleAfter:true,title:"凱莎・進化：可打出棄牌區法術（能量小於分數，免能量）"});break}
   case "ogn155":{const draw=await askYes(pi,"奇亞娜・勝利者","抽1張？（否＝休眠導引1符文）",p.hand.length<4);
     if(draw)drawCard(p);else channel(p,1,true);break}
   case "sfd113":if(!u.conqueredReadyTurn||u.conqueredReadyTurn!==G.turnNo*2+G.turn){u.conqueredReadyTurn=G.turnNo*2+G.turn;await readyUnit(pi,u,true)}break;
   case "sfd116":if(bfUnits(bf,opp(pi)).length===0){const t=await chooseUnit(pi,x=>x.owner!==pi&&x.loc==="base","犽凝：對基地敵方單位造成等同戰力傷害");
     if(t)await dealDamage(t,might(u),pi,true)}break;
   case "sfd120":if(excessAt(pi,bf)>=5){const ex=excessAt(pi,bf);const t=await chooseUnit(pi,x=>x.owner!==pi,"希維爾・野心：可造成"+ex+"傷");
     if(t)await dealDamage(t,ex,pi,true)}break;
  }
  {const hunt=CARDS[u.cardId]&&CARDS[u.cardId].fx.find(f=>/^hunt\d$/.test(f));
   if(hunt)gainXP(pi,+hunt.slice(4))}
  if(u.cardId==="unl018"&&excessAt(pi,bf)>=3){addGold(pi,2);log("雪人騎手過量征服，打出兩枚金幣（休眠）。")}
  if(u.cardId==="unl177"&&distinctAnimalTags(pi).size>=4)gainPoint(pi,"埃爾文・萬物之友集齊四種動物",bf);
  /* 裝備征服效果 */
  for(const g of p.gear.filter(g=>g.attached===u.uid)){
   const skyfall=p.gear.some(x=>x.attached===u.uid&&x.cardId==="sfd030");
   await equipConqHold(pi,u,g,"conq");
   if(skyfall)await equipConqHold(pi,u,g,"hold");
   if(g.cardId==="sfd150")await lastRites(pi);
  }
 }
 if(!svell&&bfUnits(bf,pi).some(u=>p.gear.some(g=>g.attached===u.uid&&g.cardId==="sfd059"))){
  log("斯弗頌歌爾複製單位文字：征服效果額外觸發。");await conquerUnitTriggers(pi,bf,true)}
 if(p.legend.id==="sett"&&!p.legendReady){p.legendReady=true;log("賽特傳奇：征服後活躍。")}
 if(p.legend.id==="irelia"&&!p.legendReady&&canPay(p,1,0,"any")&&await askYes(pi,"伊瑞莉雅傳奇","付1能量活躍傳奇？")){await pay(p,1,0,"any");p.legendReady=true}
 if(p.legend.id==="vi"&&excessAt(pi,bf)>=3&&p.legendReady&&
  await askYes(pi,"菲艾傳奇","過量征服≥3：休眠傳奇，活躍一名單位？",true)){
  p.legendReady=false;const t=await chooseUnit(pi,x=>!x.ready,"菲艾傳奇：讓一名單位變為活躍狀態");
  if(t)await readyUnit(pi,t,true)}
 if(p.legend.id==="leblanc")await leblancLegendCopy(pi,bf);
 if(p.legend.id==="ivern")await ivernBrush(pi,bf);
 if(p.legend.id==="reksai"&&p.legendReady&&await askYes(pi,"雷珂煞傳奇","休眠傳奇，展示牌堆頂2張並可打出1張？")){
  p.legendReady=false;await revealPlayTop(pi,2,{title:"雷珂煞傳奇"})}
}
async function holdUnitTriggers(pi,bf,svell){const p=P(pi);
 for(const u of[...bfUnits(bf,pi)]){if(!unitByUid(u.uid)||u.loc!==bf)continue;
  switch(u.cardId){
   case "ogn067":await bounceUnit(u);log("布里茨據守後返回手牌。");break;
   case "sfd027":drawCard(p);drawCard(p);break;
   case "sfd035":{const ids=[...new Set(p.trash.filter(id=>CARDS[id]&&(CARDS[id].type==="unit"||CARDS[id].type==="gear")))];
     const id=await chooseCardId(pi,ids,"通道守護者：可將棄牌區單位/裝備返回手牌",true);
     if(id){p.trash.splice(p.trash.indexOf(id),1);p.hand.push(id)}break}
   case "sfd058":await ornnLook(pi);break;
   case "sfd152":addGold(pi,2);break;
  }
  {const hunt=CARDS[u.cardId]&&CARDS[u.cardId].fx.find(f=>/^hunt\d$/.test(f));
   if(hunt)gainXP(pi,+hunt.slice(4))}
  if(u.cardId==="unl051")await ivernLook(pi,u);
  if(u.cardId==="unl052"){p.namiNextReady=true;
   log("娜米・移海之志據守：你本回合下一次打出一名單位時，讓其活躍並給予增益。")}
  if(u.cardId==="unl050")p.iascyllaPending=bf;
  if(u.cardId==="unl177"&&distinctAnimalTags(pi).size>=4)gainPoint(pi,"埃爾文・萬物之友集齊四種動物",bf);
  for(const g of p.gear.filter(g=>g.attached===u.uid)){
   const skyfall=p.gear.some(x=>x.attached===u.uid&&x.cardId==="sfd030");
   await equipConqHold(pi,u,g,"hold");
   if(skyfall)await equipConqHold(pi,u,g,"conq");
   if(g.cardId==="sfd150")await lastRites(pi);
  }
 }
 if(!svell&&bfUnits(bf,pi).some(u=>p.gear.some(g=>g.attached===u.uid&&g.cardId==="sfd059"))){
  log("斯弗頌歌爾複製單位文字：據守效果額外觸發。");await holdUnitTriggers(pi,bf,true)}
 if(p.legend.id==="vex"&&p.legendReady&&await askYes(pi,"薇可絲傳奇","據守：休眠傳奇抽1張？",true)){
  p.legendReady=false;drawCard(p)}
 if(p.legend.id==="poppy")gainXP(pi,1);
 if(p.legend.id==="leblanc")await leblancLegendCopy(pi,bf);
 if(p.legend.id==="ivern")await ivernBrush(pi,bf);
 if(p.legend.id==="renataglasc"&&p.legendReady&&await askYes(pi,"睿娜妲傳奇","據守：休眠傳奇打出金幣？")){
  p.legendReady=false;addGold(pi,1)}
}
async function leblancLegendCopy(pi,bf){const p=P(pi);
 if(!p.legendReady||!p.hand.length)return;
 const others=bfUnits(bf);
 if(!others.length)return;
 if(!await askYes(pi,"勒布朗傳奇","棄置一張手牌並休眠傳奇，在此處打出活躍映像複製另一名單位？",true))return;
 if(await discardCards(pi,1,"勒布朗傳奇")<1){
  log("勒布朗傳奇：未棄牌，不打出出映像，傳奇不休眠。");return}
 p.legendReady=false;
 const t=await chooseUnit(pi,x=>x.loc===bf,"勒布朗傳奇：選擇此處另一名單位複製");
 if(t)spawnCopy(pi,t,bf,true)}
async function ivernBrush(pi,bf){const p=P(pi);const b=G.bfs[bf];
 if(b.brush||!p.legendReady)return;
 if(!await askYes(pi,"埃爾文傳奇","休眠傳奇，將此戰場換成草叢？（動物同埃爾文單位在草叢戰力+1）",false))return;
 p.legendReady=false;b.origId=b.id;b.id="brushbf";b.brush=true;
 log(`埃爾文傳奇：${BFS[b.origId].zh}換成草叢。`)}
async function lastRites(pi){const p=P(pi);
 const ids=[...new Set(p.trash.filter(id=>CARDS[id]&&CARDS[id].type==="unit"))];
 const id=await chooseCardId(pi,ids,"最後儀式：可由棄牌區打出單位（照付費用）",true);
 if(id&&canPay(p,cardCost(p,CARDS[id],{fromZone:"trash"}),cardPowerCost(p,CARDS[id]),powerDomain(CARDS[id]))){
  p.trash.splice(p.trash.indexOf(id),1);
  const ok=await playFromZone(pi,id,{fromZone:"trash"});
  if(!ok)p.trash.push(id)}}
async function equipConqHold(pi,u,g,kind){const p=P(pi);
 if(kind==="conq"){
  if(g.cardId==="sfd118")channel(p,1,true);
  if(g.cardId==="sfd124"){await discardCards(pi,1,"多蘭之戒");drawCard(p)}
  if(g.cardId==="sfd134")addGold(pi,1);
  if(g.cardId==="sfd108")await buffUnit(u);
  if(g.cardId==="unl188"&&excessAt(pi,u.loc)>=3){log("「海克斯科技護手」：征服時分配了3點或以上過量傷害，抽1張牌。");drawCard(p)}
 }else{
  if(g.cardId==="sfd086")addGold(pi,2);
  if(g.cardId==="sfd115")gainPoint(pi,"三相之力據守");
 }}
async function deathTriggers(u,opts){return withChain(()=>deathTriggersInner(u,opts))}
async function deathTriggersInner(u,opts){opts=opts||{};const pi=u.owner,p=P(pi),loc=u.loc;
 const run=async()=>{
  switch(u.cardId){
   case "ogn075":channel(p,2,true);drawCard(p);break;
   case "ogn190":if(typeof loc==="number")for(const t of[...bfUnits(loc)])await dealDamage(t,4,pi,true);break;
   case "sfd036":if(opts.diedAlone)drawCard(p);break;
   case "sfd148":if(opts.inCombat)gainPoint(opp(pi),"達瑞文戰鬥死亡");break;
   case "sfd165":await playUnitFromTrash(pi,c=>c.energy<=3&&c.power<=1,{freeEnergy:true,freePower:true,optional:true,title:"格拉斯調酒師亡語：可打出3費內單位（免費用）"});break;
  }
  if(u.cardId==="unl053")await revealOpponentHand(pi,"迅捷蟹亡語 — 對手展示手牌",true);
  if(u.cardId==="unl156"&&!opts.diedAlone)drawCard(p);
  if(u.cardId==="unl179"&&p.hand.length){
   const units=[...new Set(p.hand.filter(id=>CARDS[id].type==="unit"))];
   if(units.length){const id=await chooseCardId(pi,units,"峽谷先鋒亡語：可打出單位到基地（免能量）",true);
    if(id){p.hand.splice(p.hand.indexOf(id),1);
     await playFromZone(pi,id,{freeEnergy:true,fromZone:"hand",loc:"base"})}}}
  if(!u.token||u.token==="reflection")await execOps(pi,fxOps(CARDS[u.cardId],"death"),u);
 };
 await run();
 if((!u.token||u.token==="reflection")&&p.units.some(x=>x.cardId==="ogn236")&&u.cardId!=="ogn236"){log("卡爾瑟斯：亡語額外觸發一次。");await run()}
 /* 其他單位/裝備監看死亡 */
 if(!p.firstFriendlyDeathDone){p.firstFriendlyDeathDone=true;
  if(p.units.some(x=>x.cardId==="ogn118")){drawCard(p);log("迴響怨靈：本回合首名友方單位死亡，抽1。")}}
 if(u.buffs>0&&p.gear.some(g=>g.cardId==="ogn228")){
  const t=await chooseUnit(pi,x=>x.owner===pi,"先鋒頭盔：增益另一友方單位");if(t)await buffUnit(t)}
 const altar=p.gear.find(g=>g.cardId==="sfd169"&&g.ready);
 if(altar&&await askYes(pi,"記憶祭壇","休眠祭壇抽1，再將手牌放牌堆頂/底？",p.hand.length<5)){
  altar.ready=false;drawCard(p);
  if(p.hand.length){const id=await chooseCardId(pi,[...new Set(p.hand)],"選擇手牌放回牌堆");
   if(id){p.hand.splice(p.hand.indexOf(id),1);
    const top=await askYes(pi,"記憶祭壇","放牌堆頂？（否＝底）",false);
    if(top)p.mainDeck.push(id);else p.mainDeck.unshift(id)}}}
 if(G.phase==="beginning"&&G.turn===pi&&!p.shardDone&&p.gear.some(g=>g.cardId==="unl174")){
  p.shardDone=true;const o=opp(pi);
  const t=await chooseUnit(o,x=>x.owner===o,"毀滅碎片：消滅自己一名單位");
  if(t)await killUnit(t,"毀滅碎片")}
 {const foe=P(opp(pi));const pk=foe.units.find(x=>hasFx(x,"pykeReturned")&&typeof x.loc==="number"&&!x.pykeGoldTurn);
  if(pk){pk.pykeGoldTurn=true;addGold(opp(pi),1);log("派克・深淵再臨：敵方單位死亡，打出金幣（休眠）。")}}
 if(p.legend.id==="sivir"&&!p.legendReady&&opts.killerPi!==undefined&&opts.killerPi!==pi){
  /* 希維爾傳奇：敵方單位死亡時活躍 — 由擊殺方視角處理在 killUnit */
 }
}
async function moveTriggers(pi,units,dest,from){const p=P(pi);
 for(const u of units){if(!unitByUid(u.uid))continue;
  const uFrom=from instanceof Map?from.get(u.uid):from;
  u.movesThisTurn=(u.movesThisTurn||0)+1;
  if(typeof dest==="number"&&G.bfs[dest].id==="ognbf277"){}
  if(typeof uFrom==="number"&&G.bfs[uFrom].id==="ognbf277")await tempMight(pi,u,1);
  switch(u.cardId){
   case "ogn162":if(u.movesThisTurn===1){const t=await chooseUnit(pi,x=>x.owner===pi&&x.uid!==u.uid&&!x.ready,"好運姐・船長：可活躍另一休眠單位/裝備（取消則不使用）");
     if(t)await readyUnit(pi,t,true);
     else if(p.gear.some(g=>!g.ready)&&await askYes(pi,"好運姐・船長","活躍一件休眠裝備？")){
      const x=await chooseGear(pi,(g,q)=>q===pi&&!g.ready,"好運姐・船長：活躍哪件裝備？");
      if(x)x.g.ready=true}}break;
   case "ogn205":if(u.movesThisTurn===3)gainPoint(pi,"犽宿第三次移動");break;
   case "ogn222":if(typeof dest==="number")spawnToken(pi,"recruit",dest);break;
   case "sfd038":if(typeof dest==="number"){const t=await chooseUnit(pi,x=>x.owner===pi&&x.uid!==u.uid,"緞帶舞者：另一友方單位戰力+1");
     if(t)await tempMight(pi,t,1)}break;
   case "sfd041":{const ids=await lookTop(pi,1);
     if(ids.length){const id=ids[0];const i=p.mainDeck.lastIndexOf(id);p.mainDeck.splice(i,1);
      if(CARDS[id].type==="gear"){p.hand.push(id);log(`學徒鐵匠展示裝備「${CARDS[id].zh}」入手。`)}
      else{p.mainDeck.unshift(id);log("學徒鐵匠展示非裝備，回收。");await onRecycle(pi)}}break}
   case "sfd048":drawCard(p);break;
   case "sfd112":if(typeof dest==="number"){const t=await chooseUnit(pi,x=>x.owner===pi,"加藤之臂：友方單位獲得其關鍵字與戰力");
     if(t){await tempMight(pi,t,might(u));t.tempTank=true;t.tempGanking=true;
      const d=deflectAmt(u);if(d)t.tempDeflect=d}}break;
   case "sfd123":if(typeof dest==="number")await discardCards(pi,1,"腐敗執法者");break;
   case "sfd125":if(typeof dest==="number"&&canPay(p,0,1,"Chaos")&&await askYes(pi,"妖精搬運工","付渾沌符能移動另一單位到此戰場？")){
     await pay(p,0,1,"Chaos");const t=await chooseUnit(pi,x=>x.owner===pi&&x.uid!==u.uid&&x.loc!==dest,"妖精搬運工：選擇單位移動");
     if(t)await moveUnitTo(pi,t,dest)}break;
   case "sfd130":addGold(pi,1);break;
   case "sfd137":if(typeof uFrom==="number")await tempMight(pi,u,2);break;
   case "sfd179":if(typeof dest==="number"){spawnToken(pi,"recruit",dest);spawnToken(pi,"recruit",dest);spawnToken(pi,"recruit",dest)}break;
  }
  await execOps(pi,CARDS[u.cardId]?fxOps(CARDS[u.cardId],"move"):[],u);
  if(u.cardId==="unl127"&&typeof dest==="number")gainXP(pi,2);
  if(u.cardId==="unl082")spawnToken(pi,"sprite",uFrom,false);
  if(u.cardId==="unl112"&&typeof dest==="number"){
   const t=await chooseUnit(pi,x=>x.owner!==pi&&x.loc!==dest,"誘人仙靈：可將一名敵方單位移動到此戰場（取消則不使用）");
   if(t)await moveUnitTo(pi,t,dest,{noShowdown:true})}
  if(u.cardId==="unl105"&&typeof dest==="number"){
   const t=await chooseUnit(pi,x=>x.owner!==pi&&x.loc===dest&&might(x)<might(u),"氣勢逼人的挑戰者：可將此處戰力較低的敵方單位移動到另一處戰場（取消則不使用）");
   if(t){const d2=await chooseBFIdx(pi,"移動到哪處戰場",i=>i!==dest);
    if(d2!==null)await moveUnitTo(pi,t,d2,{noShowdown:true})}}
  if(u.cardId==="unl080"){drawCard(p);const handBefore=[...p.hand];
   await discardCards(pi,1,"赫威・焚心繪華");
   const discarded=handBefore.find(id=>p.hand.filter(x=>x===id).length<handBefore.filter(x=>x===id).length);
   if(discarded&&CARDS[discarded]){const ty=CARDS[discarded].type;
    if(ty==="spell")drawCard(p);
    else if(ty==="gear"){let n=0;for(const r of p.runes){if(n>=2)break;if(!r.ready){r.ready=true;n++}}}
    else await tempMight(pi,u,3)}}
  if(u.cardId==="unl179"&&typeof dest==="number"){const ids=await lookTop(pi,3);
   const units=ids.filter(id=>CARDS[id].type==="unit");let pick=null;
   if(units.length)pick=await chooseCardId(pi,units,"峽谷先鋒：可展示並抽取其中一名單位",true);
   ids.forEach(id=>{const i=p.mainDeck.lastIndexOf(id);if(i>=0)p.mainDeck.splice(i,1)});
   if(pick)p.hand.push(pick);
   recycleToBottom(pi,restAfterPick(ids,pick));await onRecycle(pi,restAfterPick(ids,pick).length)}
  for(const g of p.gear.filter(g=>g.attached===u.uid&&g.cardId==="sfd153"))
   spawnToken(pi,"recruit",dest);
 }
 /* 弗力貝爾・威壓：對手移動到其他戰場 */
 const foe=P(opp(pi));
 if(typeof dest==="number"&&foe.units.some(x=>x.cardId==="ogn158"&&x.loc!==dest)){drawCard(foe);log("弗力貝爾・威壓：對手移動到其他戰場，抽1。")}
}
async function attackDefendTriggers(attacker,bf){const defender=opp(attacker);
 /* 防守方移動入場類 */
 for(const u of[...P(defender).units.filter(x=>x.cardId==="sfd126"&&x.loc!==bf)]){
  if(await askYes(defender,"忠誠幼犬",`移動忠誠幼犬到${BFS[G.bfs[bf].id].zh}防守？`)){u.loc=bf;log("忠誠幼犬移動到戰場防守。")}}
 for(const u of[...bfUnits(bf,defender).filter(x=>x.cardId==="sfd128")]){
  if(await askYes(defender,"過熱粉絲","消滅自己，移動一名進攻單位回基地？",false)){
   const t=await chooseUnit(defender,x=>x.owner===attacker&&x.loc===bf,"過熱粉絲：選擇進攻單位");
   const killed=await killUnit(u,"過熱粉絲");
   if(killed&&t)await moveUnitTo(defender,t,"base",{noShowdown:true});
   else if(!killed)log("過熱粉絲：未被消滅（死亡被防止或被替代），不移動進攻單位。")}}
 const sides=[[attacker,"atk"],[defender,"def"]];
 for(const[pi,ctx]of sides){
  const mine=bfUnits(bf,pi),theirs=bfUnits(bf,opp(pi));
  if(!mine.length)continue;
  if(mine.length===1&&P(pi).gear.some(g=>g.cardId==="ogn060"))await tempMight(pi,mine[0],1);
  if(ctx==="def"&&G.bfs[bf].id==="ognbf279"){const t=await chooseUnit(pi,x=>x.owner===pi&&x.loc===bf,"堅固陣地：選擇單位獲得堅守2");
   if(t)t.shieldBonus=(t.shieldBonus||0)+2}
  if(ctx==="def"&&G.bfs[bf].id==="ognbf285"){const t=await chooseUnit(pi,x=>x.owner===pi&&x.loc===bf,"掠奪者船頭：可移動友方單位回基地（取消則不移動）");
   if(t)await moveUnitTo(pi,t,"base",{noShowdown:true})}
  for(const u of[...bfUnits(bf,pi)]){
   if(!unitByUid(u.uid))continue;
   /* 裝備進攻/防守 */
   for(const g of P(pi).gear.filter(g=>g.attached===u.uid)){
    if(g.cardId==="sfd016"){const t=await chooseUnit(pi,x=>x.owner!==pi&&x.loc===bf,"反曲弓：對此處敵方單位造成2傷");
     if(t)await dealDamage(t,2,pi,true)}
    if(g.cardId==="sfd190")for(const t of[...bfUnits(bf,opp(pi))])await dealDamage(t,2,pi,true);
   }
   if(u.cardId==="unl065"&&ctx==="atk"&&canPay(P(pi),1,0,"any")&&
    await askYes(pi,"冰谷弓箭手","支付1能量，讓此處一名單位本回合戰力-1？",true)){
    await pay(P(pi),1,0,"any");
    const t=await chooseUnit(pi,x=>x.loc===bf,"冰谷弓箭手：選擇此處一名單位本回合戰力-1");
    if(t)await tempMight(pi,t,-1)}
   if(u.cardId==="unl056"){const t=await chooseUnit(pi,x=>x.owner===pi&&x.loc===bf&&x.uid!==u.uid,"悠咪・魔法靈貓：讓你在此處的另一名單位本回合戰力+3並獲得坦克");
    if(t){await tempMight(pi,t,3);t.tempTank=true}}
   if(u.cardId==="unl079"&&canPay(P(pi),1,0,"any")&&
    await askYes(pi,"黛安娜・皎月化身","付1能量預知1，展示牌堆頂法術可抽取？",true)){
    await pay(P(pi),1,0,"any");await predict(pi,1);
    const top=P(pi).mainDeck[P(pi).mainDeck.length-1];
    if(top&&CARDS[top].type==="spell"){P(pi).mainDeck.pop();P(pi).hand.push(top);
     log(`展示並抽取法術「${CARDS[top].zh}」。`)}}
   if(u.cardId==="unl143"&&bfUnits(bf,opp(pi)).length===1){
    await tempMight(pi,u,2);gainXP(pi,2);
    log("卡力斯・恐怖畸變：敵方獨自在此，戰力+2並獲得2經驗。")}
   if(u.cardId==="unl176"&&ctx==="atk"){
    const t=await chooseUnit(pi,x=>x.owner!==pi&&x.loc===bf,"菲艾・和平衛士：暈眩此處敵方單位");
    if(t)await stunUnit(t,pi)}
   if(u.cardId==="unl196"&&ctx==="atk"&&distinctAnimalTags(pi).size>=4){
    const t=await chooseUnit(pi,x=>x.owner!==pi&&x.loc===bf,"黛西！：暈眩此處敵方單位");
    if(t)await stunUnit(t,pi)}
   if(u.cardId==="unl170"&&ctx==="atk"){
    const t=await chooseUnit(opp(pi),x=>x.owner===opp(pi)&&x.loc===bf,"亞塔坎：防守方消滅自己此處一名單位");
    if(t)await killUnit(t,"亞塔坎")}
   if(u.cardId==="unl137"&&ctx==="atk"&&canPay(P(pi),1,0,"any")&&
    await askYes(pi,"陰險普羅","付1能量將此處敵方單位移動回基地？",true)){
    await pay(P(pi),1,0,"any");
    const t=await chooseUnit(pi,x=>x.owner!==pi&&x.loc===bf,"陰險普羅：選擇敵方單位回基地");
    if(t)await moveUnitTo(pi,t,"base",{noShowdown:true})}
   if(u.cardId==="unl119"&&ctx==="atk"&&P(pi).xp>=3&&
    await askYes(pi,"卡力斯・進化獵手","付3經驗對此處敵方單位造成等同戰力傷害？",true)){
    P(pi).xp-=3;
    const t=await chooseUnit(pi,x=>x.owner!==pi&&x.loc===bf,"卡力斯：選擇敵方單位");
    if(t)await dealDamage(t,might(u,"atk"),pi,true)}
   switch(u.cardId){
    case "ogn041":if(ctx==="atk"){let pool=5;
      while(pool>0&&bfUnits(bf,opp(pi)).length){
       const t=await chooseUnit(pi,x=>x.owner!==pi&&x.loc===bf,`弗力貝爾・狂怒：分配5傷（剩${pool}，取消停）`);
       if(!t)break;const amt=P(pi).isAI?Math.min(pool,might(t)):Number(await askP(pi,`<h3>分配傷害</h3><div class="acts">${Array.from({length:pool},(_,i)=>`<button onclick="answer(${i+1})">${i+1}</button>`).join("")}</div>`));
       pool-=amt;await dealDamage(t,amt,pi,true)}}break;
    case "ogn107":if(ctx==="atk"&&canPay(P(pi),0,1,"Mind")){
      const hid=P(pi).hand.filter(id=>CARDS[id].timing.includes("hidden"));
      if(hid.length&&await askYes(pi,"艾娃・成就者","付心智符能免費打出暗藏牌到此處？")){
       await pay(P(pi),0,1,"Mind");const id=await chooseCardId(pi,hid,"選擇暗藏牌打出");
       if(id){P(pi).hand.splice(P(pi).hand.indexOf(id),1);
        await playFromZone(pi,id,{freeEnergy:true,freePower:true,loc:bf,fromZone:"hand"})}}}break;
    case "ogn119":{const t=await chooseUnit(pi,x=>x.owner!==pi&&x.loc===bf,"阿璃・好奇：令此處敵方單位戰力-2");
      if(t)await tempMight(pi,t,-Math.min(2,Math.max(0,might(t)-1)));break}
    case "ogn121":if(ctx==="def")await teemoStrategist(pi,u);break;
    case "ogn148":if(ctx==="atk")for(const t of[...bfUnits(bf,opp(pi))])await dealDamage(t,3,pi,true);break;
    case "ogn159":if(ctx==="atk")for(const t of[...bfUnits(bf,opp(pi)).filter(x=>x.damage>0)])await killUnit(t,"沃維克");break;
    case "ogn200":if(ctx==="atk"){const p=P(pi);
      if(p.runeDeck.length){const dom=p.runeDeck[p.runeDeck.length-1];
       log(`逆命展示符文：${DOM[dom]}。`);p.runeDeck.pop();p.runeDeck.unshift(dom);
       if(dom==="Fury"){const t=await chooseUnit(pi,x=>x.owner!==pi&&x.loc===bf,"逆命（狂怒）：對敵方單位造成2傷");
         if(t){await dealDamage(t,2,pi,true);
          for(const o of[...bfUnits(bf,opp(pi)).filter(x=>x.uid!==t.uid)])await dealDamage(o,1,pi,true)}}
       else if(dom==="Mind")drawCard(p);
       else if(dom==="Order"){const t=await chooseUnit(pi,x=>x.owner!==pi,"逆命（秩序）：暈眩敵方單位");if(t)await stunUnit(t,pi)}}}
      break;
    case "sfd020":if(canPay(P(pi),0,1,"Fury")&&await askYes(pi,"達瑞文・征服者","付狂怒符能，戰力+2？")){
      await pay(P(pi),0,1,"Fury");await tempMight(pi,u,2)}break;
    case "sfd024":if(ctx==="atk"){const ids=P(pi).hand.filter(id=>isEquipment(CARDS[id])&&CARDS[id].energy<=2);
      if(ids.length&&await askYes(pi,"芮兒・磁力","免費打出2費內裝備並裝備到芮兒？")){
       const id=await chooseCardId(pi,ids,"選擇裝備打出");
       if(id){P(pi).hand.splice(P(pi).hand.indexOf(id),1);
        const g={cardId:id,attached:null,might:CARDS[id].equip||0,ready:true};
        P(pi).gear.push(g);P(pi).playedThisTurn++;P(pi).playedEquipmentThisTurn=true;
        await afterPlayCard(pi,CARDS[id]);
        await execOps(pi,fxOps(CARDS[id],"play"),null);
        if(FULL_PLAY[id])await FULL_PLAY[id](pi,null,{gear:g});
        await attachGear(pi,g,u,true)}}}break;
    case "sfd028":if(ctx==="atk"){const t=await chooseUnit(pi,x=>x.owner!==pi&&x.loc===bf,"路西恩・槍手：對敵方單位造成強攻傷害");
      if(t)await dealDamage(t,1,pi,true)}break;
    case "sfd082":{const t=await chooseUnit(pi,x=>x.owner!==pi&&x.loc===bf,"伊澤瑞爾・瀟灑：對敵方單位造成等同戰力傷害");
      if(t)await dealDamage(t,might(u,ctx),pi,true);break}
    case "sfd170":if(ctx==="atk"&&await askYes(pi,"雷珂煞・蟲群女王","展示牌堆頂2張並可打出1張？")){
      await revealPlayTop(pi,2,{title:"雷珂煞・蟲群女王",loc:bf})}break;
    case "sfd177":if(ctx==="atk"){for(const t of[...P(pi).units.filter(x=>x.token&&x.loc!==bf)]){
       if(P(pi).isAI||await askYes(pi,"阿祈爾・君主",`移動衍生物「${unitName(t)}」到此戰場？`))t.loc=bf}
      updateControl()}break;
   }
  }
 }
}
async function attachGear(pi,g,u,free){const p=P(pi),card=CARDS[g.cardId];
 if(!free){const cost=EQUIP_COST[g.cardId]||[0,card.domains[0]];
  let pw=1,ecost=cost[0];
  if(g.cardId==="unl158"){if(p.xp<1){log("傳家寶裝備費用：需要1經驗。");return false}
   pw=0}
  if(g.cardId==="unl188"){ecost=Math.max(0,3-might(u));pw=1;
   log(`海克斯科技護手裝備費用：${ecost}能量+任意符能（減單位戰力）。`)}
  if(g.cardId==="sfd150"){if(p.trash.length<2)return false}
  if(g.cardId==="sfd178"&&!p.units.some(x=>x.uid!==u.uid))return false;
  if(!canPay(p,ecost,pw,cost[1]))return false;
  if(g.cardId==="sfd178"){const t=await chooseUnit(pi,x=>x.owner===pi&&x.uid!==u.uid,"破敗王者之刃：消滅友方單位作裝備費用");
   if(!t)return false;
   if(!await killUnit(t,"破敗王者之刃費用")){
    log(`破敗王者之刃：「${unitName(t)}」未被消滅（死亡被防止或被替代），裝備費用未付，不裝備。`);return false}}
  await pay(p,ecost,pw,cost[1]);
  if(g.cardId==="unl158"){p.xp-=1;log("傳家寶裝備費用：付1經驗。")}
  if(g.cardId==="sfd150"){p.trash.splice(0,2);log("最後儀式裝備費用：回收棄牌區2張。");await onRecycle(pi,2)}}
 detachGear(g);
 const before=isMighty(u);
 g.attached=u.uid;g.attachedTurn=G.turnNo;g.attachedBy=G.turn;
 u.equip=(u.equip||0)+g.might;
 log(`「${card.zh}」裝備到「${unitName(u)}」${g.might?"，戰力+"+g.might:""}。`);
 await mightyCheck(u,before);
 if(u.cardId==="sfd049"){u.apheliosModes=u.apheliosModes||[];
  const modes=[["ready2","活躍2符文"],["channel","休眠導引1符文"],["buff","增益友方單位"]].filter(([k])=>!u.apheliosModes.includes(k));
  if(modes.length){let pick=P(pi).isAI?modes[0][0]:await askP(pi,`<h3>亞菲利歐・卓越</h3><p>選擇未選擇過的模式</p><div class="acts">${modes.map(([k,label])=>`<button onclick="answer('${k}')">${label}</button>`).join("")}</div>`);
   u.apheliosModes.push(pick);
   if(pick==="ready2"){let c=0;p.runes.forEach(r=>{if(!r.ready&&c<2){r.ready=true;c++}})}
   else if(pick==="channel")channel(p,1,true);
   else{const t=await chooseUnit(pi,x=>x.owner===pi,"亞菲利歐：增益友方單位");if(t)await buffUnit(t)}}}
 if(u.cardId==="sfd119"&&canPay(p,1,0,"any")&&await askYes(pi,"賈克斯・不屈","付1能量抽1張？")){
  await pay(p,1,0,"any");drawCard(p)}
 render();return true}
const FULL_ACT={
 ogs014:{label:"休眠：反應—產生2法術能量",unit:true,can:(pi,u)=>u.ready,
  run:async(pi,u)=>{u.ready=false;P(pi).energyPoolSpell=(P(pi).energyPoolSpell||0)+2;
   log("拉克絲・皇冠守衛休眠，產生2能量（僅可用於打出法術）。")}},
 ogn021:{label:"休眠：軍團—下一單位活躍進場",can:(pi,g)=>g.ready&&legionReady(P(pi)),
  run:async pi=>{P(pi).nextUnitReady=true;log("太陽圓盤：下一單位活躍進場。")}},
 ogn023:{label:"棄1+休眠：保護友方單位",can:(pi,g)=>g.ready&&P(pi).hand.length>0,
  run:async pi=>{if(await discardCards(pi,1,"無牌照軍械庫")<1){
    log("無牌照軍械庫：未棄牌，不保護任何單位。");return}
   const t=await chooseUnit(pi,u=>u.owner===pi,"無牌照軍械庫：選擇友方單位");
   if(t){t.armoryGuard=true;log(`「${unitName(t)}」本回合死亡時可付狂怒符能召回代替。`)}}},
 ogn032:{label:"休眠：下一法術+1傷害",can:(pi,g)=>g.ready,
  run:async pi=>{P(pi).nextSpellBonus=(P(pi).nextSpellBonus||0)+1;log("鴉生典籍：下一法術額外1傷。")}},
 ogn068:{label:"休眠：造成等同戰力傷害",unit:true,can:(pi,u)=>u.ready&&typeof u.loc==="number",
  run:async(pi,u)=>{u.ready=false;const t=await chooseUnit(pi,x=>typeof x.loc==="number","凱特琳：對戰場單位造成等同戰力傷害");
   if(t)await dealDamage(t,might(u),pi,true)}},
 ogn098:{label:"休眠：產生1能量",can:(pi,g)=>g.ready,
  run:async pi=>{P(pi).energyPool++;log("能量導管產生1能量。")}},
 ogn099:{label:"回收棄牌3+1能量+休眠：抽1",can:(pi,g)=>g.ready&&P(pi).trash.length>=3&&canPay(P(pi),1,0,"any"),
  run:async pi=>{const p=P(pi);await pay(p,1,0,"any");p.trash.splice(0,3).forEach(id=>p.mainDeck.unshift(id));
   await onRecycle(pi);drawCard(p)}},
 ogn113:{label:"消滅友方單位/裝備+休眠：產生2符能",unit:true,can:(pi,u)=>u.ready&&(P(pi).units.length>1||P(pi).gear.length>0),
  run:async(pi,u)=>{const useGear=P(pi).gear.length&&await askYes(pi,"馬爾札哈","消滅一件裝備？（否＝友方單位）",false);
   if(useGear){const x=await chooseGear(pi,(g,q)=>q===pi,"馬爾札哈：消滅友方裝備");if(!x)return;
    if(!await killGear(pi,x.g,"馬爾札哈")){log("馬爾札哈：裝備未被消滅，不產生符能。");return}}
   else{const t=await chooseUnit(pi,x=>x.owner===pi&&x.uid!==u.uid,"馬爾札哈：消滅友方單位");if(!t)return;
    if(!await killUnit(t,"馬爾札哈")){log(`馬爾札哈：「${unitName(t)}」未被消滅（死亡被防止或被替代），不產生符能。`);return}}
   u.ready=false;P(pi).powerPool.any=(P(pi).powerPool.any||0)+2;log("馬爾札哈產生2任意符能。")}},
 ogn124:{label:"休眠：增益休眠友方單位",can:(pi,g)=>g.ready&&P(pi).units.some(u=>!u.ready),
  run:async pi=>{const t=await chooseUnit(pi,u=>u.owner===pi&&!u.ready,"競技場酒吧：增益休眠友方單位");if(t)await buffUnit(t)}},
 ogn181:{label:"休眠：友方單位/裝備/暗藏回手",can:(pi,g)=>g.ready,
  run:async(pi,g)=>{const mode=P(pi).isAI?"unit":await askP(pi,`<h3>奇蹟包裹</h3><div class="acts"><button onclick="answer('unit')">單位回手</button><button onclick="answer('gear')">裝備回手</button><button onclick="answer('hidden')">暗藏回手</button></div>`);
   if(mode==="gear"){const x=await chooseGear(pi,(gg,q)=>q===pi&&gg!==g,"奇蹟包裹：選擇裝備");if(x)await bounceGear(pi,x.g)}
   else if(mode==="hidden"){const hs=allHidden(P(pi));
    if(hs.length){const h=hs[0];removeHidden(P(pi),h.bf,h.id);
     P(pi).hand.push(h.id);log("暗藏牌返回手牌。")}}
   else{const t=await chooseUnit(pi,u=>u.owner===pi,"奇蹟包裹：選擇單位");if(t)await bounceUnit(t)}}},
 ogn184:{label:"1能量+休眠：戰場單位回基地",can:(pi,g)=>g.ready&&canPay(P(pi),1,0,"any"),
  run:async pi=>{await pay(P(pi),1,0,"any");
   const t=await chooseUnit(pi,u=>u.owner===pi&&typeof u.loc==="number","海妖號：移動戰場友方單位回基地");
   if(t)await moveUnitTo(pi,t,"base")}},
 ogn186:{label:"渾沌符能+休眠：消滅自己",can:(pi,g)=>g.ready&&canPay(P(pi),0,1,"Chaos"),
  run:async(pi,g)=>{await pay(P(pi),0,1,"Chaos");await killGear(pi,g,"寶藏庫")}},
 ogn212:{label:"消滅自己：回收棄牌最多4張",can:()=>true,gearNoExhaust:true,
  run:async(pi,g)=>{await killGear(pi,g,"未來鍛造廠");let recycled=0;
   for(let i=0;i<4;i++){const all=[...P(0).trash.map(id=>({q:0,id})),...P(1).trash.map(id=>({q:1,id}))];
    if(!all.length)break;
    const id=await chooseCardId(pi,[...new Set(all.map(x=>x.id))],`回收棄牌（${i+1}/4，取消停）`,true);
    if(!id)break;const src=all.find(x=>x.id===id);
    P(src.q).trash.splice(P(src.q).trash.indexOf(id),1);P(src.q).mainDeck.unshift(id);recycled++}
   await onRecycle(pi,recycled)}},
 ogn242:{label:"1能量秩序符能+休眠：獻祭換單位",can:(pi,g)=>g.ready&&canPay(P(pi),1,1,"Order")&&P(pi).units.length>0,
  run:async pi=>{await pay(P(pi),1,1,"Order");
   const t=await chooseUnit(pi,u=>u.owner===pi,"誘餌鉤：消滅友方單位");if(!t)return;
   const cap=might(t)+1;const killed=await killUnit(t,"誘餌鉤");
   if(!killed){log(`誘餌鉤：「${unitName(t)}」未被消滅（死亡被防止或被替代），不展示牌堆頂、不打出出單位。`);return}
   const p=P(pi);const ids=await lookTop(pi,5);
   const units=ids.filter(id=>CARDS[id].type==="unit"&&CARDS[id].might<=cap);
   let pick=null;
   if(units.length)pick=await chooseCardId(pi,units,"可放逐並打出單位（免費用）",true);
   ids.forEach(id=>{const i=p.mainDeck.lastIndexOf(id);if(i>=0)p.mainDeck.splice(i,1)});
   recycleToBottom(pi,restAfterPick(ids,pick));await onRecycle(pi,restAfterPick(ids,pick).length);
   if(pick){p.banished.push(pick);await playFromZone(pi,pick,{freeEnergy:true,freePower:true,fromZone:"banish"})}}},
 sfd019:{label:"1能量狂怒符能+回收單位+休眠：機甲衍生物",can:(pi,g)=>g.ready&&canPay(P(pi),1,1,"Fury")&&P(pi).trash.some(id=>CARDS[id]&&CARDS[id].type==="unit"),
  run:async pi=>{await pay(P(pi),1,1,"Fury");const p=P(pi);
   const id=p.trash.find(id=>CARDS[id].type==="unit");
   p.trash.splice(p.trash.indexOf(id),1);p.mainDeck.unshift(id);await onRecycle(pi);
   spawnToken(pi,"mech","base")}},
 sfd046:{label:"1能量止靜符能+休眠+消滅自己：抽1",can:(pi,g)=>g.ready&&canPay(P(pi),1,1,"Calm"),
  run:async(pi,g)=>{await pay(P(pi),1,1,"Calm");await killGear(pi,g,"普羅點心");drawCard(P(pi))}},
 sfd050:{label:"止靜符能：與友方單位交換位置",unit:true,can:(pi,u)=>canPay(P(pi),0,1,"Calm")&&!u.azirUsedTurn,
  run:async(pi,u)=>{await pay(P(pi),0,1,"Calm");u.azirUsedTurn=true;
   const t=await chooseUnit(pi,x=>x.owner===pi&&x.uid!==u.uid,"阿祈爾・飛昇者：選擇友方單位交換位置");if(!t)return;
   const a=u.loc;u.loc=t.loc;t.loc=a;log(`阿祈爾與「${unitName(t)}」交換位置。`);updateControl();
   const g=P(pi).gear.find(g=>g.attached===t.uid);
   if(g&&await askYes(pi,"阿祈爾","將該單位一件裝備轉到阿祈爾？"))await attachGear(pi,g,u,true);
   if(typeof u.loc==="number"&&bfUnits(u.loc,opp(pi)).length)await showdown(pi,u.loc);
   else await flushPendingConquers()}},
 sfd078:{label:"任意符能+休眠：下一法術獲得重複",can:(pi,g)=>g.ready&&canPay(P(pi),0,1,"any"),
  run:async pi=>{await pay(P(pi),0,1,"any");P(pi).tempRepeatNext=true;log("時間傳送門：下一法術獲得重複（等及費用）。")}},
 sfd082:{label:"心智符能：移動回基地",unit:true,can:pi=>canPay(P(pi),0,1,"Mind"),
  run:async(pi,u)=>{await pay(P(pi),0,1,"Mind");await moveUnitTo(pi,u,"base")}},
 sfd083:{label:"休眠：付符能產生能量",can:(pi,g)=>g.ready,
  run:async pi=>{const max=powerSources(P(pi),"any");
   let n=P(pi).isAI?0:Number(await askP(pi,`<h3>海克斯異常</h3><p>付多少任意符能換能量？</p><div class="acts">${Array.from({length:max+1},(_,i)=>`<button onclick="answer(${i})">${i}</button>`).join("")}</div>`));
   if(n>0){await pay(P(pi),0,n,"any");P(pi).energyPool+=n}}},
 sfd088:{label:"異能：抽牌／得分",unit:true,can:(pi,u)=>typeof u.loc==="number",
  run:async(pi,u)=>{const scoreMode=canPay(P(pi),4,4,"Mind")&&u.ready&&
    await askYes(pi,"睿娜妲・幕後主腦","用4能量4心智符能+休眠得分？（否＝1能量心智符能抽1）",P(pi).score>=6);
   if(scoreMode){await pay(P(pi),4,4,"Mind");u.ready=false;gainPoint(pi,"睿娜妲得分")}
   else if(canPay(P(pi),1,1,"Mind")){await pay(P(pi),1,1,"Mind");drawCard(P(pi))}}},
 sfd090:{label:"3能量心智符能+放逐：打出被放逐單位",can:(pi,g)=>!g.attached&&canPay(P(pi),3,1,"Mind"),
  run:async(pi,g)=>{await pay(P(pi),3,1,"Mind");
   P(pi).gear.splice(P(pi).gear.indexOf(g),1);P(pi).banished.push(g.cardId);
   const units=P(pi).banished.filter(id=>CARDS[id]&&CARDS[id].type==="unit");
   for(const id of units){P(pi).banished.splice(P(pi).banished.indexOf(id),1);
    await playFromZone(pi,id,{freeEnergy:true,freePower:true,fromZone:"banish"})}}},
 sfd111:{label:"",can:()=>false,run:async()=>{}},
 sfd117:{label:"休眠：付能量產生符能",can:(pi,g)=>g.ready,
  run:async pi=>{const max=readyRunes(P(pi))+(P(pi).energyPool||0);
   let n=P(pi).isAI?0:Number(await askP(pi,`<h3>遠古巨石陣</h3><p>付多少能量換任意符能？</p><div class="acts">${Array.from({length:max+1},(_,i)=>`<button onclick="answer(${i})">${i}</button>`).join("")}</div>`));
   if(n>0){await pay(P(pi),n,0,"any");P(pi).powerPool.any=(P(pi).powerPool.any||0)+n}}},
 sfd168:{label:"休眠：三名侍從衍生物",can:(pi,g)=>g.ready,
  run:async pi=>{for(let i=0;i<3;i++){let loc="base";
    if(!P(pi).isAI){const v=await askP(pi,`<h3>先鋒軍械庫（${i+1}/3）</h3><div class="acts"><button onclick="answer('base')">基地</button><button onclick="answer(0)">${BFS[G.bfs[0].id].zh}</button><button onclick="answer(1)">${BFS[G.bfs[1].id].zh}</button></div>`);
     loc=v==="base"?"base":Number(v)}
    spawnToken(pi,"recruit",loc)}
   updateControl()}},
};
/* ===== 潛能怒放 UNL：逐張效果（跟英文原文，繁中卡文對照） ===== */
/* 伊澤瑞爾・不世之才 sfd149：你支付的可選額外費用減少1能量或任意符能。
   重施（820.1）同加速（805.1）都係可選額外費用，官方 FAQ 明確包埋；
   偏折係強制額外費用唔減，裝備係啟動費用唔減。 */
function ezHas(pi){return P(pi).units.some(u=>u.cardId==="sfd149")}
function ezOptionalCost(pi,e,pw){e=Math.max(0,e||0);pw=Math.max(0,pw||0);
 if(ezHas(pi)&&(e>0||pw>0)){if(e>0)e--;else pw--}
 return[e,pw]}
async function repeatAsk(pi,e,pw,dom,label,countAsSpellSpend=true){const p=P(pi);
 [e,pw]=ezOptionalCost(pi,e,pw);
 if(!canPay(p,e,pw,dom))return false;
 if(!await askYes(pi,label||"重複",`付 ${e} 能量${pw?"＋"+pw+"符能":""}重複此法術效果？`,true))return false;
 await pay(p,e,pw,dom);
 if(countAsSpellSpend&&G._repeatSpent!==undefined)G._repeatSpent+=e;
 return true}
async function ivernLook(pi,self){const p=P(pi);const ids=await lookTop(pi,3);
 const units=ids.filter(id=>CARDS[id].type==="unit");
 let pick=null;
 if(units.length)pick=await chooseCardId(pi,units,"埃爾文：可展示並抽取其中一名單位",true);
 ids.forEach(id=>{const i=p.mainDeck.lastIndexOf(id);if(i>=0)p.mainDeck.splice(i,1)});
 if(pick){p.hand.push(pick);log(`展示並抽取「${CARDS[pick].zh}」。`);
  if(isAnimalCard(CARDS[pick])){const t=await chooseUnit(pi,x=>x.owner===pi,"埃爾文：給予一名友方單位增益");
   if(t)await buffUnit(t)}}
 recycleToBottom(pi,restAfterPick(ids,pick));await onRecycle(pi,restAfterPick(ids,pick).length)}
async function chooseBFIdx(pi,title,filter){const idxs=[0,1,2].filter(i=>G.bfs[i]&&(!filter||filter(i)));
 if(!idxs.length)return null;
 if(P(pi).isAI)return idxs.sort((a,b)=>bfUnits(b,opp(pi)).length-bfUnits(a,opp(pi)).length)[0];
 const v=await askP(pi,`<h3>${title}</h3><div class="acts">${idxs.map(i=>`<button onclick="answer(${i})">${BFS[G.bfs[i].id].zh}</button>`).join("")}</div>`);
 return v===undefined||v===null?null:Number(v)}
Object.assign(FULL_PLAY,{
 unl003:async(pi,u)=>{if(typeof u.loc!=="number")return;
  const t=await chooseUnit(pi,x=>x.owner!==pi&&sameLocation(x,u),"鮫人滋事者：對此處敵方單位造成2傷");
  if(t)await dealDamage(t,2,pi,true)},
 unl012:async(pi,u)=>{for(const t of P(pi).units.filter(x=>x.loc===u.loc&&x.uid!==u.uid))t.assaultBonus=(t.assaultBonus||0)+1;
  log("布羅梅因領主：你在此處的其他單位本回合獲得強攻。")},
 unl021:async(pi,u)=>{const t=await chooseUnit(pi,x=>x.owner===pi&&typeof x.loc==="number","陰森藥劑師：可將戰場上一名友方單位返回手牌（取消則不使用）");
  if(t)await bounceUnit(t)},
 unl023:async(pi,u,opts)=>{if(opts&&opts.fromHidden){const t=await chooseUnit(pi,x=>x.owner!==pi,"卡特蓮娜：對敵方單位造成2傷");
   if(t)await dealDamage(t,2,pi,true)}},
 unl051:async(pi,u)=>{await ivernLook(pi,u)},
 unl052:async(pi,u)=>{/* 娜米打出效果在 onPlayUnit paidExtra 處理 */},
 unl064:async pi=>{const p=P(pi);const ids=await lookTop(pi,4);
  const spells=ids.filter(id=>CARDS[id].type==="spell"&&CARDS[id].energy>=4);
  let pick=null;
  if(spells.length)pick=await chooseCardId(pi,spells,"命運編織者：可展示並抽取費用≥4法術",true);
  ids.forEach(id=>{const i=p.mainDeck.lastIndexOf(id);if(i>=0)p.mainDeck.splice(i,1)});
  if(pick)p.hand.push(pick);
  recycleToBottom(pi,restAfterPick(ids,pick));await onRecycle(pi,restAfterPick(ids,pick).length)},
 unl071:async(pi,u)=>{for(const t of P(pi).units.filter(x=>x.loc===u.loc&&x.uid!==u.uid))t.shieldBonus=(t.shieldBonus||0)+1;
  log("環刃舞者：你在此處的其他單位本回合獲得堅守。")},
 unl078:async pi=>{spawnToken(pi,"sprite","base",true)},
 unl081:async(pi,u)=>{const loc=typeof u.loc==="number"?u.loc:"base";
  spawnCopy(pi,u,loc,false);spawnCopy(pi,u,loc,false);
  log("面具守護者打出兩名映像複製體。")},
 unl084:async pi=>{spawnToken(pi,"sprite","base",true)},
 unl097:async()=>{},
 unl104:async()=>{},
 unl111:async()=>{},
 unl118:async pi=>{for(const loc of locationKeys()){
   const foes=unitsAtLocation(loc).filter(x=>x.owner!==pi);
   if(!foes.length)continue;
   const t=await chooseUnit(pi,x=>x.owner!==pi&&locationKey(x)===loc,"遠古巨龍：對"+locationLabel(pi,loc)+"一名敵方單位造成1傷");
   if(t)await dealDamage(t,1,pi,true)}},
 unl121:async pi=>{const who=P(pi).isAI?opp(pi):Number(await askP(pi,`<h3>迷人靈體</h3><p>選擇一名玩家棄1張牌</p><div class="acts"><button onclick="answer(${opp(pi)})">對手</button><button onclick="answer(${pi})">自己</button></div>`));
  await discardCards(who,1,"迷人靈體")},
 unl130:async()=>{},
 unl132:async()=>{for(const t of[...allUnits().filter(x=>might(x)<=2)])await bounceUnit(t);
  log("垂釣巨獸：所有戰力≤2單位回手。")},
 unl135:async pi=>{const o=P(opp(pi));
  await revealOpponentHand(pi,"不眠調查員 — 對手展示手牌",false);
  if(P(pi).xp>=2&&o.hand.length&&await askYes(pi,"不眠調查員","付2經驗，棄置對手一張手牌，該單位抽1張？",true)){
   P(pi).xp-=2;const id=await chooseCardId(pi,[...new Set(o.hand)],"選擇對手要棄置的牌");
   if(id){o.hand.splice(o.hand.indexOf(id),1);o.trash.push(id);drawCard(o);
    log(`棄置對手「${CARDS[id].zh}」，對手抽1。`)}}},
 unl137:async()=>{},
 unl141:async(pi,u,opts)=>{if(!(opts&&opts.fromHidden)||G.turn!==pi||typeof u.loc!=="number")return;
  const t=await chooseUnit(pi,x=>x.owner!==pi&&!sameLocation(x,u),"伊芙琳：將其他位置敵方單位移動到此戰場");
  if(t)await moveUnitTo(pi,t,u.loc,{noShowdown:true})},
 unl147:async(pi,u)=>{let pit=G.bfs.findIndex(b=>b.id==="baronpit");
  if(pit<0){G.bfs.push({id:"baronpit",controller:null,token:true});pit=G.bfs.length-1;
   log("<b>男爵巢穴成為第三個戰場！</b>單位可從任意位置移動到此處。");
   u.loc=pit;updateControl();log("巴龍於男爵巢穴進場。其他友方單位戰力+2。")}},
 unl160:async()=>{},
 unl166:async()=>{},
 unl167:async pi=>{const p=P(pi);
  const ids=[...new Set(p.trash.filter(id=>CARDS[id]&&CARDS[id].type==="unit"&&isAnimalCard(CARDS[id])))];
  if(!ids.length)return;
  const id=await chooseCardId(pi,ids,"星獒：將棄牌區一名動物屬性單位返回手牌");
  if(id){p.trash.splice(p.trash.indexOf(id),1);p.hand.push(id);log(`「${CARDS[id].zh}」返回手牌。`)}},
 unl169:async pi=>{const o=P(opp(pi));if(!o.hand.length)return;
  const id=await chooseCardId(pi,[...new Set(o.hand)],"艾希：放逐對手一張手牌（該單位據守時歸還）");
  if(id){o.hand.splice(o.hand.indexOf(id),1);o.banished.push(id);o.asheBanished=id;
   log(`艾希放逐對手「${CARDS[id].zh}」。`)}},
 unl170:async()=>{},
 unl177:async(pi,u)=>{const tags=["鳥類","貓科","犬形","普羅"];
  const tag=P(pi).isAI?tags.find(t=>!distinctAnimalTags(pi).has(t))||tags[0]:
   await askP(pi,`<h3>埃爾文・萬物之友</h3><p>選擇一個屬性標籤獲得</p><div class="acts">${tags.map(t=>`<button onclick="answer('${t}')">${t}</button>`).join("")}</div>`);
  u.extraTags=[...(u.extraTags||[]),tag];log(`埃爾文・萬物之友獲得「${tag}」標籤。`)},
 unl179:async()=>{},
 unl194:async()=>{},
 unl196:async()=>{},
 unl133:async pi=>{const t=await chooseUnit(pi,x=>x.owner!==pi,"噴射球果：可移動一名敵方單位（取消則不移動）");
  if(!t)return;const dests=["base",...bfIdxs()].filter(d=>d!==t.loc);
  let dest=P(pi).isAI?"base":await askP(pi,`<h3>噴射球果</h3><p>將「${unitName(t)}」移動到邊？</p><div class="acts">${dests.map(d=>`<button onclick="answer('${d}')">${d==="base"?"其基地":BFS[G.bfs[d].id].zh}</button>`).join("")}</div>`);
  if(dest===undefined||dest===null)return;
  await moveUnitTo(pi,t,dest==="base"?"base":Number(dest))},
 unl164:async(pi,u,opts)=>{for(const q of[pi,opp(pi)]){
   if(q===pi&&opts&&opts.spendXP){log("安全檢查員：你已消耗3經驗，無需摧毀自己單位。");continue}
   const t=await chooseUnit(q,x=>x.owner===q,"安全檢查員：每名玩家摧毀自己一名單位");
   if(t)await killUnit(t,"安全檢查員")}},
});
Object.assign(FULL_SPELL,{
 unl007:async pi=>{const t=await chooseUnit(pi,x=>typeof x.loc==="number","重擊：對戰場上一名單位造成3點傷害",{spell:true});
  if(t){t.banishInstead=true;await dealDamage(t,3,pi,true,{fromSpell:true});
   if(unitByUid(t.uid))log("重擊：該單位若在本回合被摧毀，改為放逐。")}},
 unl013:async pi=>{const t=await chooseUnit(pi,x=>true,"蓮花陷阱：選擇一名單位，本回合其受到的所有傷害翻倍",{spell:true});
  if(t){t.doubleDamageTaken=true;log(`蓮花陷阱：「${unitName(t)}」本回合受到的所有傷害翻倍。`)}},
 unl014:async pi=>{const amt=allHidden(P(pi)).length?4:2;
  const t=await chooseUnit(pi,x=>typeof x.loc==="number",`淵海狩咒：對戰場上一名單位造成${amt}點傷害`,{spell:true});
  if(t)await dealDamage(t,amt,pi,true,{fromSpell:true})},
 unl015:async pi=>{const n=1+G.bfs.filter(b=>b.controller===pi).length;
  for(let i=0;i<n;i++)drawCard(P(pi));log(`正義征服抽 ${n} 張。`)},
 unl020:async pi=>{let caster=pi,dealt=0;
  while(true){const t=await chooseUnit(caster,x=>true,`曼舞手雷：對一名單位造成${2+dealt}點傷害`,{spell:true});
   if(!t)break;const owner=t.owner;
   if(await dealDamage(t,2+dealt,caster,true,{fromSpell:true}))dealt++;
   if(!canPay(P(owner),0,1,"any"))break;
   if(!await askYes(owner,"曼舞手雷","支付任意符能，再次打出曼舞手雷？（傷害按本回合已造成次數增加）",owner!==caster))break;
   await pay(P(owner),0,1,"any");caster=owner;log("曼舞手雷被再次打出。")}},
 unl031:async pi=>{const t=await chooseUnit(pi,x=>P(pi).isAI?x.owner===pi:true,"實戰經驗：讓一名單位本回合戰力增加",{spell:true});
  if(t)await tempMight(pi,t,P(pi).xp>=6?3:1)},
 unl032:async pi=>{let again=true;
  while(again){const p=P(pi);const ids=await lookTop(pi,3);
   const units=ids.filter(id=>CARDS[id].type==="unit");let pick=null;
   if(units.length)pick=await chooseCardId(pi,units,"雙重麻煩：可展示並抽取其中一名單位",true);
   ids.forEach(id=>{const i=p.mainDeck.lastIndexOf(id);if(i>=0)p.mainDeck.splice(i,1)});
   if(pick)p.hand.push(pick);
   recycleToBottom(pi,restAfterPick(ids,pick));await onRecycle(pi,restAfterPick(ids,pick).length);
   again=await repeatAsk(pi,2,0,"any","雙重麻煩・重複")}},
 unl038:async pi=>{const t=await chooseUnit(pi,x=>x.owner!==pi,"升龍踢：移動一名敵方單位",{spell:true});
  if(t){const dests=["base",...bfIdxs()].filter(d=>d!==t.loc);
   let dest=P(pi).isAI?"base":await askP(pi,`<h3>升龍踢</h3><p>將「${unitName(t)}」移動到邊？</p><div class="acts">${dests.map(d=>`<button onclick="answer('${d}')">${d==="base"?"其基地":BFS[G.bfs[d].id].zh}</button>`).join("")}</div>`);
   if(dest!==undefined&&dest!==null)await moveUnitTo(pi,t,dest==="base"?"base":Number(dest))}
  if(P(pi).xp>=6){const t2=await chooseUnit(pi,x=>x.owner!==pi,"等級6：暈眩一名敵方單位",{spell:true});
   if(t2)await stunUnit(t2,pi)}},
 unl042:async(pi,opts)=>{const t=await chooseUnit(pi,x=>true,"退後！：暈眩一名單位",{spell:true});
  if(t)await stunUnit(t,pi);
  if(!(opts&&opts.fromHidden))drawCard(P(pi))},
 unl044:async pi=>{const loc=await tokenLocAsk(pi,"羽刃風暴・戰鷹");
  for(let i=0;i<4;i++)spawnToken(pi,"bird",loc);
  log("羽刃風暴打出四名戰鷹衍生物。")},
 unl046:async pi=>{const n=distinctAnimalTags(pi).size;
  const t=await chooseUnit(pi,x=>P(pi).isAI?x.owner===pi:true,`動物之友：選擇一名單位，本回合戰力+${n}`,{spell:true});
  if(t)await tempMight(pi,t,n)},
 unl054:async pi=>{const foes=allUnits().filter(x=>x.owner!==pi);
  if(!foes.length)return;
  const first=await chooseUnit(pi,x=>x.owner!==pi&&might(x)<=8,"頑皮觸手：選擇敵方單位移動（總戰力不超過8）",{spell:true});
  if(!first)return;
  let total=might(first);const moved=[first];
  while(total<8){const rest=foes.filter(x=>!moved.includes(x)&&might(x)<=8-total);
   if(!rest.length)break;
   const t=await chooseUnit(pi,x=>rest.includes(x),`再選擇敵方單位（總戰力 ${total}/8，取消完成）`,{spell:true});
   if(!t)break;moved.push(t);total+=might(t)}
  const dests=["base",0,1,2].filter(d=>d==="base"||G.bfs[d]);
  let dest=P(pi).isAI?"base":await askP(pi,`<h3>觸手鞭笞</h3><p>將已選擇的單位移動到邊？</p><div class="acts"><button onclick="answer('base')">對方基地</button>${[0,1,2].filter(i=>G.bfs[i]).map(i=>`<button onclick="answer(${i})">${BFS[G.bfs[i].id].zh}</button>`).join("")}</div>`);
  if(dest===undefined||dest===null)dest="base";
  const dloc=dest==="base"?"base":Number(dest);
  for(const u of moved){const from=u.loc;if(from===dloc)continue;u.loc=dloc;await moveTriggers(u.owner,[u],dloc,from)}
  updateControl();log(`頑皮觸手將 ${moved.length} 名敵方單位移動到同一位置。`);
  if(typeof dloc==="number"&&bfUnits(dloc,pi).length)await showdown(opp(pi),dloc);
  else await flushPendingConquers()},
 unl063:async pi=>{const t=await chooseUnit(pi,x=>true,"月蝕：讓一名單位本回合戰力-4",{spell:true});
  if(t)await tempMight(pi,t,-4);
  await predict(pi,1)},
 unl066:async pi=>{const t=await chooseUnit(pi,x=>true,"月光之殤：讓一名單位本回合戰力-10",{spell:true});
  if(t)await tempMight(pi,t,-10)},
 unl070:async pi=>{const x=await chooseGear(pi,(g,q)=>true,"化為塵土：令一件裝備獲得瞬息");
  if(x){x.g.temporary=true;log(`「${CARDS[x.g.cardId].zh}」獲得瞬息。`)}},
 unl072:async pi=>{const bf=await chooseBFIdx(pi,"月牙打擊：選擇戰場",i=>bfUnits(i,opp(pi)).length>0);
  if(bf===null)return;
  const t=await chooseUnit(pi,x=>x.owner!==pi&&x.loc===bf,"月牙打擊：對該戰場敵方單位造成4傷",{spell:true});
  if(!t)return;
  await dealDamage(t,4,pi,true,{fromSpell:true});
  for(const o of[...bfUnits(bf,opp(pi))])if(o.uid!==t.uid)await dealDamage(o,1,pi,true,{fromSpell:true})},
 unl073:async pi=>{const t=await chooseUnit(pi,x=>x.owner!==pi,"致命華彩：對敵方單位造成3傷",{spell:true});
  if(t){t.goldOnDeath=true;await dealDamage(t,3,pi,true,{fromSpell:true});
   if(unitByUid(t.uid))log("致命華彩：該單位本回合死亡，你打出金幣。")}},
 unl083:async pi=>{const a=await chooseUnit(pi,x=>x.owner===pi,"鏡中幻影：選擇一名受你控制的單位",{spell:true});
  if(a){const b=await chooseUnit(pi,x=>x.owner===pi&&x.uid!==a.uid&&x.loc!==a.loc,"鏡中幻影：選擇另一位置受你控制的單位",{spell:true});
   if(b&&(a.temporary||b.temporary)){const tmp=a.loc;a.loc=b.loc;b.loc=tmp;updateControl();
    log(`「${unitName(a)}」與「${unitName(b)}」交換位置。`);await flushPendingConquers()}}
  drawCard(P(pi))},
 unl091:async pi=>{drawCard(P(pi));drawCard(P(pi))},
 unl095:async pi=>{const t=await chooseUnit(pi,x=>x.owner===pi,"堅毅決心：令友方單位本回合戰力+3",{spell:true});
  if(t){await tempMight(pi,t,3);t.grimResolve=true;
   log("堅毅決心：該單位本回合贏得戰鬥，你獲得2經驗。")}},
 unl101:async pi=>{const ctr=[0,1,2].filter(i=>G.bfs[i]&&G.bfs[i].controller===pi);
  if(!ctr.length){log("戰鬥號令：你未控制任何戰場。");return}
  const t=await chooseUnit(pi,x=>x.owner===pi,"戰鬥號令：選擇你控制的一名單位",{spell:true});
  if(!t)return;
  const bf=ctr.length===1?ctr[0]:await chooseBFIdx(pi,"戰鬥號令：移動至你控制的哪處戰場",i=>ctr.includes(i));
  if(bf===null)return;
  await moveUnitTo(pi,t,bf,{noShowdown:true});
  const f=await chooseUnit(opp(pi),x=>x.owner===opp(pi),"戰鬥號令：對手將自己控制的一名單位移動至該戰場",{spell:true});
  if(f)await moveUnitTo(pi,f,bf,{noShowdown:true});
  if(bfUnits(bf,opp(pi)).length)await showdown(pi,bf);else await flushPendingConquers()},
 unl103:async pi=>{const mode=P(pi).isAI?"draw":await askP(pi,`<h3>處置命令</h3><div class="acts"><button onclick="answer('recycle')">從對手棄牌區選擇最多三張回收</button><button class="primary" onclick="answer('draw')">抽一張牌</button></div>`);
  if(mode==="recycle"){const o=P(opp(pi));let recycled=0;
   for(let n=0;n<3&&o.trash.length;n++){
    const id=await chooseCardId(pi,[...new Set(o.trash)],`處置命令：選擇對手棄牌區卡牌回收（${n+1}/3，取消完成）`,true);
    if(!id)break;o.trash.splice(o.trash.indexOf(id),1);o.mainDeck.unshift(id);recycled++;
    log(`「${CARDS[id].zh}」被回收到其擁有者主牌堆底。`)}
   await onRecycle(opp(pi),recycled)}
  else drawCard(P(pi))},
 unl106:async()=>{log("擊退是反制法術，須在對手法術打出時使用。")},
 unl107:async pi=>{const t=await chooseUnit(pi,x=>x.owner===pi,"對峙：選擇友方單位",{spell:true});
  if(!t)return;
  const bf=await chooseBFIdx(pi,"對峙：選擇戰場");
  if(bf===null)return;
  for(const e of[...bfUnits(bf,opp(pi))])if(might(e)<might(t))
   await moveUnitTo(pi,e,"base",{noShowdown:true});
  gainXP(pi,1)},
 unl110:async pi=>{const a=await chooseUnit(pi,x=>true,"巨獸衝突：選擇第一名單位",{spell:true});
  if(!a)return;
  const b=await chooseUnit(pi,x=>x.uid!==a.uid,"巨獸衝突：選擇第二名單位互相傷害",{spell:true});
  if(!b)return;
  const ma=might(a),mb=might(b);
  await dealDamage(b,ma,a.owner,true);
  await dealDamage(a,mb,b.owner,true)},
 unl124:async pi=>{const t=await chooseUnit(pi,x=>x.owner!==pi&&typeof x.loc==="number","孤立：將戰場敵方單位移動回基地",{spell:true});
  if(!t)return;const bf=t.loc;const moved=await moveUnitTo(pi,t,"base",{noShowdown:true});
  if(moved&&bfUnits(bf,opp(pi)).length===1)drawCard(P(pi));
  else if(!moved)log("隔絕：單位無移動回基地，不抽牌。")},
 unl128:async pi=>{const a=await chooseUnit(pi,x=>x.owner===pi,"星際戀人：友方單位回手",{spell:true});
  if(a)await bounceUnit(a);
  const b=await chooseUnit(pi,x=>x.owner!==pi,"星際戀人：敵方單位回手",{spell:true});
  if(b)await bounceUnit(b)},
 unl131:async()=>{log("棄置是反制法術，須在對手法術打出時使用。")},
 unl134:async pi=>{let again=true;
  while(again){const t=await chooseUnit(pi,x=>G.combat&&x.owner===G.combat.attacker&&x.owner!==pi&&x.loc===G.combat.bf,"存在焦慮：暈眩一名正在進攻的敵方單位（已暈眩則返回手牌）",{spell:true});
   if(t){if(t.stunned)await bounceUnit(t);else await stunUnit(t,pi)}
   again=await repeatAsk(pi,2,0,"any","存在性恐懼・重複")}},
 unl142:async(pi,opts)=>{const capE=opts&&opts.heedlessCapE!==undefined?opts.heedlessCapE:99;
  const capP=opts&&opts.heedlessCapP!==undefined?opts.heedlessCapP:99;
  const ids=[...new Set(P(pi).trash.filter(id=>CARDS[id]&&CARDS[id].type==="unit"&&CARDS[id].energy<=capE&&CARDS[id].power<=capP))];
  if(!ids.length)return;
  const id=await chooseCardId(pi,ids,`殘酷復活：從棄牌區打出一名單位（能量≤${capE}且符能≤${capP}，無視費用）`,true);
  if(id){P(pi).trash.splice(P(pi).trash.indexOf(id),1);
   await playFromZone(pi,id,{freeEnergy:true,freePower:true,fromZone:"trash"})}},
 unl159:async pi=>{const t=await chooseUnit(pi,x=>typeof x.loc==="number"&&might(x)<=3,"狩魂：摧毀戰場上一名不高於3戰力的單位",{spell:true});
  if(t)await killUnit(t,"靈魂收割",{killerPi:pi,bySpell:true})},
 unl165:async pi=>{const t=await chooseUnit(pi,x=>x.owner===pi&&!x.temporary,"暗影召喚：令友方非瞬息單位獲得瞬息",{spell:true});
  if(t){t.temporary=true;log(`「${unitName(t)}」獲得瞬息。`)}
  drawCard(P(pi));drawCard(P(pi))},
 unl173:async pi=>{drawCard(P(pi));drawCard(P(pi));channel(P(pi),1,true);
  log("犧牲：抽兩張牌，導引一枚休眠的符文。")},
 unl175:async pi=>{const t=await chooseUnit(pi,x=>x.owner===pi,"戰術撤退：選擇友方單位",{spell:true});
  if(t){t.tactical=true;log(`「${unitName(t)}」本回合死亡會治療休眠召回代替。`)}},
 unl180:async pi=>{for(const t of[...allUnits()])await killUnit(t,"破敗王劍");
  log("破敗王劍消滅所有單位。")},
 unl182:async pi=>{const p=P(pi);const modes=[
   {k:"draw",label:"抽1張",e:1,pw:0,dom:"any",run:async()=>drawCard(p)},
   {k:"bf",label:"對戰場單位2傷",e:0,pw:1,dom:"any",run:async()=>{
     const t=await chooseUnit(pi,x=>typeof x.loc==="number","華麗謝幕：對戰場單位造成2傷",{spell:true});
     if(t)await dealDamage(t,2,pi,true,{fromSpell:true})}},
   {k:"base",label:"對基地單位3傷",e:1,pw:0,dom:"any",run:async()=>{
     const t=await chooseUnit(pi,x=>x.loc==="base","華麗謝幕：對基地單位造成3傷",{spell:true});
     if(t)await dealDamage(t,3,pi,true,{fromSpell:true})}},
   {k:"debuff",label:"戰場單位-4",e:1,pw:1,dom:"any",run:async()=>{
     const t=await chooseUnit(pi,x=>typeof x.loc==="number","華麗謝幕：令戰場單位本回合戰力-4",{spell:true});
     if(t)await tempMight(pi,t,-4)}}];
  const used=new Set();let first=true;
  while(true){const avail=modes.filter(m=>{const[ee,pp]=first?[m.e,m.pw]:ezOptionalCost(pi,m.e,m.pw);
    return!used.has(m.k)&&(first||canPay(p,ee,pp,m.dom))});
   if(!avail.length)break;
   let m;
   if(p.isAI)m=avail.find(x=>x.k==="bf")||avail[0];
   else{const k=await askP(pi,`<h3>華麗謝幕</h3><p class="mut">${first?"選擇一個模式":"可付重複費用再選擇未用模式"}</p><div class="acts">${avail.map(x=>`<button onclick="answer('${x.k}')">${x.label}${first?"":`（重複 ${x.e}能量${x.pw?"+"+x.pw+"符能":""}）`}</button>`).join("")}${first?"":'<button onclick="answer(null)">不再重複</button>'}</div>`);
    if(!k)break;m=modes.find(x=>x.k===k)}
   if(!first){const[ee,pp]=ezOptionalCost(pi,m.e,m.pw);await pay(p,ee,pp,m.dom)}
   used.add(m.k);first=false;await m.run()}},
 unl184:async pi=>{const t=await chooseUnit(pi,x=>x.owner===pi,"血性獵殺：放逐友方單位",{spell:true});
  if(!t)return;const id=t.cardId,owner=t.owner;
  if(t.token){P(owner).units.splice(P(owner).units.indexOf(t),1);
   P(owner).gear.forEach(g=>{if(g.attached===t.uid)detachGear(g)});
   log(`血性獵殺放逐「${unitName(t)}」：衍生物被放逐即消失，無法再打出。`);updateControl();return}
  P(owner).units.splice(P(owner).units.indexOf(t),1);
  P(owner).gear.forEach(g=>{if(g.attached===t.uid)detachGear(g)});
  updateControl();
  const bf=await chooseBFIdx(owner,"血性獵殺：擁有者免費打出到哪個戰場");
  P(owner).playedThisTurn++;
  await playUnit(owner,id,bf===null?"base":bf,{});
  await afterPlayCard(owner,CARDS[id]);
  if(!G.combat&&bf!==null&&bfUnits(bf,opp(owner)).length)await showdown(owner,bf);
  else await flushPendingConquers()},
 unl186:async(pi,opts)=>{const t=await chooseUnit(pi,x=>typeof x.loc==="number","汪洋死域：摧毀戰場上的一名單位",{spell:true});
  if(t){const m=might(t);const killed=await killUnit(t,"汪洋死域",{killerPi:pi,bySpell:true});
   if(killed&&m<=3)P(pi)._deathBelowReplay=true;
   else if(!killed)log(`汪洋死域：「${unitName(t)}」未被消滅（死亡被防止或被替代），不可付費再打出。`)}},
 unl190:async()=>{log("柔沉夢謠是反制法術，須在對手法術打出時使用。")},
 unl192:async pi=>{const t=await chooseUnit(pi,x=>x.owner===pi,"先聲奪人：選擇友方單位",{spell:true});
  if(!t)return;let left=might(t);const amounts=[];
  while(left>0){
   const filter=x=>x.owner!==pi&&typeof x.loc==="number"&&!amounts.some(a=>a.uid===x.uid)&&!protectedFromChoice(pi,x);
   if(!allUnits().some(filter))break;
   const f=await chooseUnit(pi,filter,`先聲奪人：分配傷害（剩 ${left}）`,{spell:true,finishLabel:"完成分配"});
   if(!f)break;
   const another=allUnits().some(x=>x.uid!==f.uid&&filter(x));
   const dmg=!another?left:P(pi).isAI?Math.min(left,might(f)):Number(await askP(pi,`<h3>先聲奪人</h3><p>對「${unitName(f)}」造成多少傷害？（剩 ${left}）</p><div class="acts">${Array.from({length:left},(_,i)=>i+1).map(n=>`<button onclick="answer(${n})">${n}</button>`).join("")}</div>`));
   const d=Math.max(1,Math.min(left,dmg||1));left-=d;amounts.push({uid:f.uid,dmg:d})
  }
  if(left>0&&amounts.length)amounts[amounts.length-1].dmg+=left;
  for(const a of amounts){const f=unitByUid(a.uid);if(!f||typeof f.loc!=="number"||f.owner===pi)continue;
   await dealDamage(f,a.dmg,pi,true,{fromSpell:true});if(!unitByUid(f.uid))gainXP(pi,1)}},
 unl198:async pi=>{const bf=await chooseBFIdx(pi,"月隕：選擇有你單位的戰場",i=>bfUnits(i,pi).length>0);
  if(bf===null)return;
  const t=await chooseUnit(pi,x=>x.owner!==pi&&x.loc!==bf,"月隕：可將一名敵方單位移動到此戰場（取消則不移動）",{spell:true});
  if(t)await moveUnitTo(pi,t,bf,{noShowdown:true});
  for(const e of[...bfUnits(bf,opp(pi))])await tempMight(pi,e,-2)},
 unl200:async pi=>{const t=await chooseUnit(pi,x=>true,"鏡像：選擇單位複製",{spell:true});
  if(t)spawnCopy(pi,t,"base",true)},
 unl202:async pi=>{const a=await chooseUnit(pi,x=>x.owner===pi,"虛空突襲：移動一名友方單位",{spell:true});
  if(!a)return;
  let da=P(pi).isAI?0:await askP(pi,`<h3>虛空突襲</h3><p>友方單位移動到邊？</p><div class="acts"><button onclick="answer('base')">基地</button>${bfIdxs().map(i=>`<button onclick="answer(${i})">${BFS[G.bfs[i].id].zh}</button>`).join("")}</div>`);
  await moveUnitTo(pi,a,da==="base"?"base":Number(da),{noShowdown:true});
  const b=await chooseUnit(pi,x=>x.owner!==pi,"虛空突襲：移動一名敵方單位",{spell:true});
  if(b){let db=P(pi).isAI?a.loc:await askP(pi,`<h3>虛空突襲</h3><p>敵方單位移動到邊？</p><div class="acts"><button onclick="answer('base')">其基地</button>${bfIdxs().map(i=>`<button onclick="answer(${i})">${BFS[G.bfs[i].id].zh}</button>`).join("")}</div>`);
   await moveUnitTo(pi,b,db==="base"?"base":Number(db),{noShowdown:true})}
  if(typeof a.loc==="number"&&b&&b.loc===a.loc&&G.bfs[a.loc].controller!==pi)
   await showdown(pi,a.loc);
  else await flushPendingConquers()},
 unl204:async pi=>{const t=await chooseUnit(pi,x=>x.owner!==pi&&typeof x.loc==="number","守護者裁決：選擇戰場敵方單位",{spell:true});
  if(!t||t.token)return;const owner=t.owner,id=t.cardId;
  P(owner).units.splice(P(owner).units.indexOf(t),1);
  P(owner).gear.forEach(g=>{if(g.attached===t.uid)detachGear(g)});
  const top=P(owner).isAI?true:await askP(owner,`<h3>守護者裁決</h3><p>擁有者選擇：「${CARDS[id].zh}」放主牌堆頂定底？</p><div class="acts"><button class="primary" onclick="answer(true)">頂</button><button onclick="answer(false)">底</button></div>`);
  if(top)P(owner).mainDeck.push(id);else P(owner).mainDeck.unshift(id);
  log(`「${CARDS[id].zh}」放回擁有者主牌堆${top?"頂":"底"}。`);updateControl()},
 unl069:async pi=>{const loc=await tokenLocAsk(pi,"精靈迸發");
  spawnToken(pi,"sprite",loc,true);spawnToken(pi,"sprite",loc,true)},
 unl139:async pi=>{const o=P(opp(pi));const bf=await chooseBFIdx(pi,"透骨尖釘：選擇一處戰場");
  await revealOpponentHand(pi,"透骨尖釘 — 對手展示手牌",false);
  if(bf===null)return;
  const units=[...new Set(o.hand.filter(id=>CARDS[id].type==="unit"))];
  if(!units.length)return;
  const id=await chooseCardId(pi,units,"可選擇對手一名單位，讓其無視費用打出到該戰場（取消則不使用）",true);
  if(id){o.hand.splice(o.hand.indexOf(id),1);o.playedThisTurn++;
   const u=await playUnit(opp(pi),id,bf,{});await stunUnit(u,pi);
   await afterPlayCard(opp(pi),CARDS[id])}},
 unl140:async(pi,opts)=>{const maxM=opts&&opts.spendXP?99:3;
  const t=await chooseUnit(pi,x=>x.owner!==pi&&typeof x.loc==="number"&&might(x)<=maxM,"強制徵召：選擇戰場上一名敵方單位獲得控制權",{spell:true});
  if(t){await takeControl(pi,t,"base",{});t.ready=false;
   log(`強制徵召：獲得「${unitName(t)}」控制權，休眠並召回。`)}},
 unl155:async pi=>{const t=await chooseUnit(pi,x=>heroicTargetOk(pi,x),"英勇衝鋒：讓一名友方單位本回合戰力+1",{spell:true});
  if(!t)return;await tempMight(pi,t,1);
  const e=await chooseUnit(pi,x=>x.owner!==pi&&sameLocation(x,t),"英勇衝鋒：暈眩其所在位置的一名敵方單位",{spell:true});
  if(e)await stunUnit(e,pi)},
 unl168:async(pi,opts)=>{const p=P(pi);
  let id=opts&&opts.loyaltyPick;
  if(!id||!p.trash.includes(id)){
   const ids=[...new Set(p.trash.filter(x=>CARDS[x]&&CARDS[x].type==="unit"&&CARDS[x].energy<=2&&CARDS[x].power<=1))];
   if(!ids.length)return;
   id=await chooseCardId(pi,ids,"忠誠不渝：從棄牌區打出一名單位（費用不高於2能量1符能，無視費用）",true)}
  if(id){p.trash.splice(p.trash.indexOf(id),1);
   await playFromZone(pi,id,{freeEnergy:true,freePower:true,fromZone:"trash"})}},
});
Object.assign(FULL_ACT,{
 unl001:{label:"休眠：單位本回合戰力+3",unit:true,can:(pi,u)=>u.ready,
  run:async(pi,u)=>{u.ready=false;const t=await chooseUnit(pi,x=>true,"競技場理事：令單位本回合戰力+3");
   if(t)await tempMight(pi,t,3)}},
 unl011:{label:"（被動）對決打出單位可休眠抽1",can:()=>false,run:async()=>{}},
 unl026:{label:"狂怒符能+休眠：對單位3傷",unit:true,can:(pi,u)=>u.ready&&typeof u.loc==="number"&&canPay(P(pi),0,1,"Fury"),
  run:async(pi,u)=>{await pay(P(pi),0,1,"Fury");u.ready=false;
   const t=await chooseUnit(pi,x=>true,"齊勒斯：對一名單位造成3傷");
   if(t)await dealDamage(t,3,pi,true)}},
 unl030:{label:"2能量+狂怒符能：本回合戰力翻倍",unit:true,can:(pi,u)=>canPay(P(pi),2,1,"Fury"),
  run:async(pi,u)=>{await pay(P(pi),2,1,"Fury");u.temp=(u.temp||0)+might(u);
   log(`菲艾・火爆鐵拳戰力翻倍（現 ${might(u)}）。`)}},
 unl045:{label:"休眠友方單位+此裝備：移動另一單位",gearNoExhaust:true,can:(pi,g)=>g.ready&&P(pi).units.some(x=>x.ready)&&P(pi).units.length>=2,
  run:async(pi,g)=>{const a=await chooseUnit(pi,x=>x.owner===pi&&x.ready,"路標：休眠友方單位");
   if(!a)return;a.ready=false;g.ready=false;
   const b=await chooseUnit(pi,x=>x.owner===pi&&x.uid!==a.uid,"被遺忘的路標：將另一名單位移動到休眠單位所在位置");
   if(b)await moveUnitTo(pi,b,a.loc)}},
 unl049:{label:"休眠：產生任意符能（等級6：+1能量）",can:(pi,g)=>g.ready,
  run:async(pi,g)=>{g.ready=false;P(pi).powerPool.any=(P(pi).powerPool.any||0)+1;
   if(P(pi).xp>=6)P(pi).energyPool++;
   log("蜜糖果實產生任意符能"+(P(pi).xp>=6?"同1能量":"")+"。")}},
 unl074:{label:"（被動）每回合抽第二張牌時單位+2",can:()=>false,run:async()=>{}},
 unl088:{label:"棄1+休眠：打出戰鷹衍生物",can:(pi,g)=>g.ready&&P(pi).hand.length>0,
  run:async(pi,g)=>{if(await discardCards(pi,1,"溝渠宮殿")<1){
    log("溝渠宮殿：未棄牌，不打出出戰鷹。");return}
   g.ready=false;spawnToken(pi,"bird","base")}},
 unl093:{label:"休眠：產生1能量",unit:true,can:(pi,u)=>u.ready,
  run:async(pi,u)=>{u.ready=false;P(pi).energyPool++;log("龍魂學徒產生1能量。")}},
 unl102:{label:"消耗2經驗：給予自己增益",unit:true,can:(pi,u)=>P(pi).xp>=2&&u.buffs===0,
  run:async(pi,u)=>{P(pi).xp-=2;await buffUnit(u)}},
 unl109:{label:"消耗3經驗，休眠：讓一名單位活躍",can:(pi,g)=>g.ready&&P(pi).xp>=3,
  run:async(pi,g)=>{P(pi).xp-=3;g.ready=false;
   const t=await chooseUnit(pi,x=>true,"猩紅玫瑰：讓一名單位變為活躍狀態");
   if(t)await readyUnit(pi,t,true)}},
 unl126:{label:"消耗3經驗：你在此處的單位本回合獲得遊走",unit:true,can:(pi,u)=>P(pi).xp>=3,
  run:async(pi,u)=>{P(pi).xp-=3;
   for(const t of P(pi).units.filter(x=>x.loc===u.loc))t.tempGanking=true;
   log("巨牙海獸：你在此處的單位本回合獲得遊走。")}},
 unl136:{label:"消滅自己+1能量+休眠：預知2抽1+1經驗",can:(pi,g)=>g.ready&&canPay(P(pi),1,0,"any"),
  run:async(pi,g)=>{await pay(P(pi),1,0,"any");await killGear(pi,g,"占卜之花");
   await predict(pi,2);drawCard(P(pi));gainXP(pi,1)}},
 unl138:{label:"休眠：標籤單位戰力-2",can:(pi,g)=>g.ready&&!!g.namedTag,
  run:async(pi,g)=>{g.ready=false;
   const t=await chooseUnit(pi,x=>unitTags(x).includes(g.namedTag),`名單：令${g.namedTag}單位本回合戰力-2`);
   if(t)await tempMight(pi,t,-2)}},
 unl144:{label:"渾沌符能：移動到敵方控制戰場",unit:true,can:(pi,u)=>canPay(P(pi),0,1,"Chaos")&&
   [0,1,2].some(i=>G.bfs[i]&&G.bfs[i].controller===opp(pi)&&might(u)>bfUnits(i,opp(pi)).reduce((s,x)=>s+might(x),0)),
  run:async(pi,u)=>{const opts=[0,1,2].filter(i=>G.bfs[i]&&G.bfs[i].controller===opp(pi)&&
    might(u)>bfUnits(i,opp(pi)).reduce((s,x)=>s+might(x),0));
   if(!opts.length)return;await pay(P(pi),0,1,"Chaos");
   const bf=opts.length===1?opts[0]:await chooseBFIdx(pi,"馬杜利：移動到哪個戰場",i=>opts.includes(i));
   if(bf!==null)await moveUnitTo(pi,u,bf)}},
 unl148:{label:"休眠：打出以此方式放逐的單位（支付費用）",can:(pi,g)=>g.ready&&(g.banishedUnits||[]).length>0,
  run:async(pi,g)=>{const ids=[...new Set(g.banishedUnits)];
   const id=await chooseCardId(pi,ids,"受詛咒的石棺：選擇被放逐單位打出（須支付費用）",true);
   if(!id){g.ready=true;return}
   const c=CARDS[id];
   if(!canPay(P(pi),cardCost(P(pi),c),cardPowerCost(P(pi),c),powerDomain(c))){
    g.ready=true;log("受詛咒的石棺：費用不足，單位留在放逐區。");return}
   g.banishedUnits.splice(g.banishedUnits.indexOf(id),1);
   const bi=P(pi).banished.indexOf(id);if(bi>=0)P(pi).banished.splice(bi,1);
   await playFromZone(pi,id,{fromZone:"banish"})}},
 unl161:{label:"消滅自己+休眠：單位戰力+2",can:(pi,g)=>g.ready,
  run:async(pi,g)=>{await killGear(pi,g,"占卜貝殼");
   const t=await chooseUnit(pi,x=>true,"占卜貝殼：讓一名單位本回合戰力+2");
   if(t)await tempMight(pi,t,2)}},
 unl162:{label:"消耗2經驗：給予自己增益",unit:true,can:(pi,u)=>P(pi).xp>=2&&u.buffs===0,
  run:async(pi,u)=>{P(pi).xp-=2;await buffUnit(u)}},
 unl194:{label:"行動—1能量+任意符能，休眠：暈眩進攻此處的敵方單位",unit:true,can:(pi,u)=>u.ready&&typeof u.loc==="number"&&canPay(P(pi),1,1,"any"),
  run:async(pi,u)=>{await pay(P(pi),1,1,"any");u.ready=false;
   const t=await chooseUnit(pi,x=>x.owner!==pi&&sameLocation(x,u),"黑影：暈眩一名進攻此處的敵方單位");
   if(t)await stunUnit(t,pi)}},
 unl160:{label:"休眠：打出兩名戰鷹（須位於戰場）",unit:true,can:(pi,u)=>u.ready&&typeof u.loc==="number",
  run:async(pi,u)=>{u.ready=false;spawnToken(pi,"bird",u.loc);spawnToken(pi,"bird",u.loc);
   log("綿綿魄羅打出兩名戰鷹衍生物。")}},
});
async function battlefieldConquer(pi,bf){const p=P(pi),id=G.bfs[bf].id;
 switch(id){
  case "ognbf287":{if(p.runes.length){const r=p.runes.pop();p.runeDeck.unshift(r.domain);log("風暴符印：回收1符文。")}break}
  case "ognbf291":{const ids=await lookTop(pi,2);let recycled=0;
    for(const cid of[...ids]){if(await askYes(pi,"燭光聖所",`回收「${CARDS[cid].zh}」？`,CARDS[cid].energy>=6)){
      const i=p.mainDeck.lastIndexOf(cid);p.mainDeck.splice(i,1);p.mainDeck.unshift(cid);recycled++}}
    await onRecycle(pi,recycled);break}
  case "sfdbf207":if(canPay(p,1,0,"any")&&bfUnits(bf,pi).length&&
    await askYes(pi,"神皇座台","付1能量將此處單位回手，打出沙兵？",false)){
    await pay(p,1,0,"any");const t=await chooseUnit(pi,u=>u.owner===pi&&u.loc===bf,"神皇座台：選擇單位回手");
    if(t&&await bounceUnit(t))spawnToken(pi,"sand",bf)}break;
  case "sfdbf210":if(canPay(p,1,0,"any")&&!p.legendReady&&await askYes(pi,"傳奇殿堂","付1能量活躍傳奇？")){
    await pay(p,1,0,"any");p.legendReady=true}break;
  case "sfdbf217":{const n=[0,1].filter(i=>i!==bf&&G.bfs[i].controller===pi).length;
    for(let i=0;i<n;i++)drawCard(p);if(n)log(`力量寶座：抽${n}張。`);break}
  case "sfdbf218":if(bfUnits(bf,pi).some(isMighty)&&canPay(p,1,0,"any")&&
    await askYes(pi,"沉沒神殿","付1能量抽1張？")){await pay(p,1,0,"any");drawCard(p)}break;
  case "unlbf217":if(excessAt(pi,bf)>=3){spawnToken(pi,"bird",bf);
    log("哨兵崗哨過量征服，打出戰鷹衍生物。")}break;
  case "sfdbf221":{const g=p.gear.find(g=>!g.ready);
    if(g&&await askYes(pi,"月蔽神殿","活躍一件友方裝備？")){g.ready=true;
     if(g.attached&&await askYes(pi,"月蔽神殿","卸下該裝備？",false))detachGear(g)}break}
 }
}
async function battlefieldHold(pi,bf){const p=P(pi),id=G.bfs[bf].id;
 switch(id){
  case "ognbf275":spawnToken(pi,"recruit","base");log("團結祭壇據守：在基地打出1戰力新兵。");break;
  case "ognbf281":if(!p.championZone){const champ=p.def.champion;
    if(p.trash.includes(champ)){p.trash.splice(p.trash.indexOf(champ),1);p.championZone=champ;
     log("聖塚：指定英雄返回英雄區。")}}break;
  case "ognbf283":{const t=await chooseUnit(pi,u=>u.loc===bf,"那歐格鬥場：增益此處單位");if(t)await buffUnit(t);break}
  case "sfdbf214":if(canPay(p,0,4,"any")&&await askYes(pi,"能量核心","付4任意符能得分？",p.score>=6)){
    await pay(p,0,4,"any");gainPoint(pi,"能量核心",bf)}break;
  case "sfdbf219":channel(P(0),1,true);channel(P(1),1,true);log("摺紙魔樹：雙方休眠導引1符文。");break;
  case "unlbf207":{const t=await chooseUnit(pi,u=>u.loc===bf,"業餘排練廳：可將戰場上一名單位移動到其基地（取消則不使用）");
    if(t)await moveUnitTo(pi,t,"base",{noShowdown:true});break}
  case "unlbf216":p.tempRepeatNext=true;
    log("皮城學院據守：你本回合下一個法術獲得重複（等同其基礎費用）。");break;
  case "unlbf219":p.vaultsTax=(p.vaultsTax||0)+1;
    log("海力亞秘庫：你本回合非衍生物單位打出費用增加1能量。");break;
 }
}

/* ===== 法術 ===== */
/* Scoped target spells. A target is a unit ID, not every unit at the chosen
   location. Split groups after a reaction obey the collective restriction. */
function scopedHiddenOk(pi,id,bf){
 const legal=unitsAtLocation(bf).filter(u=>!protectedFromChoice(pi,u));
 if(id==="ogn256")return legal.some(u=>might(u)<=4);
 if(id==="sfd043"||id==="ogn053")return legal.some(u=>u.owner===pi);
 if(id==="facebreaker")return legal.some(u=>u.owner===pi)&&legal.some(u=>u.owner!==pi);
 if(id==="sfd145")return legal.length>=2;
 if(id==="sfd202")return legal.some(u=>u.owner!==pi);
 if(["block","fightFlight","hiddenBlade","sfd017","wages","unl013","unl042"].includes(id))return legal.length>0;
 return true
}
async function selectScopedTargets(pi,kind,opts={}){
 const fox=kind==="foxfire",recall=kind==="recall",name=fox?"魅火":recall?"空砂防壁":"風箱吐息",ai=P(pi).isAI;
 const allowed=u=>!protectedFromChoice(pi,u)&&(recall?u.owner===pi&&typeof u.loc==="number":(!fox||typeof u.loc==="number"&&might(u)<=4)&&(!ai||u.owner!==pi));
 const keys=locationKeys().filter(k=>(!opts.fromHidden||k===opts.bf)&&unitsAtLocation(k).some(allowed));
 if(!keys.length)return [];
 let key;
 if(ai)key=keys.sort((a,b)=>Math.min(3,unitsAtLocation(b).filter(allowed).length)-Math.min(3,unitsAtLocation(a).filter(allowed).length))[0];
 else key=await askP(pi,`<h3>${name}：選擇位置</h3><p>${fox?"選擇同一戰場，目標總戰力最多4。":recall?"選擇同一戰場，再選要召回的友方單位。":"選擇獨立基地或戰場，再選最多3名單位。"}</p><div class="acts">${keys.map(k=>`<button onclick="answer(${typeof k==="number"?k:"'"+k+"'"})">${esc(locationLabel(pi,k))}</button>`).join("")}<button onclick="answer(null)">不選目標</button></div>`);
 if(!keys.includes(key))return [];
 const ids=[];let total=0;
 while(fox||recall||ids.length<3){
  const filter=u=>allowed(u)&&locationKey(u)===key&&!ids.includes(u.uid)&&(!fox||total+might(u)<=4);
  if(!allUnits().some(filter))break;
  const t=await chooseUnit(pi,filter,`${name}・${locationLabel(pi,key)}（${fox?"已選戰力 "+total+"/4":"已選 "+ids.length+(recall?"":"/3")}）`,{spell:true,finishLabel:"完成選擇"});
  if(!t||!filter(t))break;
  ids.push(t.uid);total+=might(t);
 }
 log(`${name}：選擇${locationLabel(pi,key)}的 ${ids.length} 名單位。`);
 return ids
}
async function resolveScopedTargets(pi,kind,ids){
 const fox=kind==="foxfire",recall=kind==="recall",name=fox?"魅火":recall?"空砂防壁":"風箱吐息";
 const live=[...new Set(ids)].map(unitByUid).filter(u=>u&&!protectedFromChoice(pi,u)&&(!fox&&!recall||typeof u.loc==="number")&&(!recall||u.owner===pi));
 const groups=new Map();
 for(const u of live){const k=locationKey(u);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(u)}
 let subsets=[];
 for(const arr of groups.values()){
  if(!fox){subsets.push(recall?arr:arr.slice(0,3));continue}
  // All initially selected targets are legal unless a reaction changes Might.
  // Keep maximal legal subsets; never add a new unit.
  const valid=[];
  for(let mask=1;mask<2**arr.length;mask++){const chosen=arr.filter((_,i)=>mask&(1<<i));if(chosen.reduce((n,u)=>n+might(u),0)<=4)valid.push(chosen)}
  subsets.push(...valid.filter(a=>!valid.some(b=>b.length>a.length&&a.every(u=>b.includes(u)))));
 }
 if(!subsets.length)return;
 let targets=subsets[0];
 if(subsets.length>1){
  if(P(pi).isAI)targets=[...subsets].sort((a,b)=>b.length-a.length)[0];
  else{const idx=await askP(pi,`<h3>${name}：目標位置／戰力已改變</h3><p>只可結算其中一組仍然合法的原有目標。</p><div class="acts">${subsets.map((a,i)=>`<button onclick="answer(${i})">${esc(locationLabel(pi,locationKey(a[0])))} · ${a.map(u=>esc(unitName(u))).join("、")}</button>`).join("")}</div>`);targets=subsets[idx]||subsets[0]}
 }
 for(const u of targets){if(!unitByUid(u.uid))continue;if(fox)await killUnit(u,"魅火",{killerPi:pi,bySpell:true});else if(recall)await moveUnitTo(pi,u,"base",{noShowdown:true});else await dealDamage(u,1,pi,true,{fromSpell:true})}
}
async function prepareScopedSpell(pi,card,opts){
 const p=P(pi),bellows=card.id==="bellows",kind=bellows?"bellows":card.id==="sfd043"?"recall":"foxfire";
 const batches=[await selectScopedTargets(pi,kind,opts)];
 let extra=0;
 if(bellows&&!opts.repeat){
  let[energy,bellowsPw]=ezOptionalCost(pi,G.bfs.some(b=>b.id==="sfdbf211"&&b.controller===pi)?0:1,1);
  const prior=p._payPurpose;p._payPurpose="spell";
  try{if(canPay(p,energy,bellowsPw,"Mind")&&(p.isAI?(difficulty==="hard"&&Math.random()<.5):await askYes(pi,"風箱吐息・重複",`額外支付 ${energy} 能量${bellowsPw?"＋"+bellowsPw+" 心智符能":""}，再選一組最多3個同位置目標？`,false))){
    await pay(p,energy,bellowsPw,"Mind");extra=energy;batches.push(await selectScopedTargets(pi,kind))
  }}finally{p._payPurpose=prior}
 }
 return {scopedTargets:batches,extra}
}
function spellNeedsTarget(card){if(fxOps(card,"sp").some(o=>/^(dmg|kill|bounce|stun|debuff|temp|buff|ready|move|give)/.test(o)))return true;return["dmgBF3","dmgBF4draw","dmgBF3killDraw","dmgAny5","bounceSmall","bounceBF","debuff1draw","debuff4","debuff2","buff2draw","buff5","enGarde","giveAssault3","giveAssault2","killBFdraw2","killAny","block","getExcited","challenge","dragonRage","siphon","bellows","dmgBF3gold","moveToBase"].some(f=>card.fx.includes(f))}
async function castSpell(pi,cardId,opts){return withChain(()=>castSpellInner(pi,cardId,opts))}
async function castSpellInner(pi,cardId,opts){opts=opts||{};const p=P(pi),card=CARDS[cardId];
 log(`${whoOf(p)}打出法術「${card.zh}」。`);
 p.playedSpellThisTurn=true;
 let spentE=opts.spentEnergy!==undefined?opts.spentEnergy:card.energy;
 if(cardId==="bellows"||cardId==="ogn256"||cardId==="sfd043"){
  const prepared=await prepareScopedSpell(pi,card,opts);opts=Object.assign({},opts,prepared);spentE+=prepared.extra
 }
 if(spentE>=4)p.spentSpell4ThisTurn=true;
 /* 反制窗口 */
 const countered=await reactionWindow(pi,card,opts.target);
 if(countered){log(`「${card.zh}」被反制。`);
  p.nextSpellDiscount=0;p.nextSpellBonus=0;p.tempRepeatNext=false;
  if(countered.returnToHand){p.hand.push(cardId);log(`「${card.zh}」返回手牌。`)}
  else p.trash.push(cardId);
  await afterPlayCard(pi,card,spentE);
  await flushPendingConquers();return false}
 if(card.fx.includes("signature"))await playCutscene({kind:"skill",kindLabel:"專屬技能",title:card.zh,
  subtitle:p.legend.zh+"・"+(whoOf(p))+"打出",left:[csHeroFig(pi)],right:[],duration:2050,result:card.zh+"！"});
 else if(!opts.flew)showPlayFx(card,"法術");
 /* 重施係額外費用，計入「消耗能量打出法術」總額（燼傳奇/匠心索命/雷芙納等睇消耗，唔係印刷費用） */
 const prevRepeatSpent=G._repeatSpent;G._repeatSpent=0;
 await resolveSpell(pi,card,opts);
 if(p.nextSpellDiscount)p.nextSpellDiscount=0;
 if(p.nextSpellBonus)p.nextSpellBonus=0;
 if(p.tempRepeatNext){p.tempRepeatNext=false;
  await maybeRepeat(pi,card,cardCost(p,card),cardPowerCost(p,card),powerDomain(card))}
 spentE+=G._repeatSpent;G._repeatSpent=prevRepeatSpent;
 if(spentE>=4)p.spentSpell4ThisTurn=true;
 if(p.legend.id==="jhin"&&spentE>=4&&await askYes(pi,"燼・炫技大師",`放逐「${card.zh}」？集齊四張法術時導引四枚符文並抽一張牌。`,true)){
  p.banishedSpells=p.banishedSpells||[];
  p.banishedSpells.push(cardId);p.banished.push(cardId);
  log(`燼傳奇放逐「${card.zh}」（已放逐 ${p.banishedSpells.length}/4）。`);
  if(p.banishedSpells.length>=4){p.banishedSpells.forEach(id=>{
    const i=p.banished.indexOf(id);if(i>=0)p.banished.splice(i,1);p.trash.push(id)});
   p.banishedSpells=[];channel(p,4,false);drawCard(p);
   log("燼傳奇集齊4張：放逐法術入各自棄牌區，導引四枚符文，抽一張牌。")}}
 else if(cardId==="ogn122"||cardId==="sfd200"){/* 已放逐，唔入棄牌區 */}
 else p.trash.push(cardId);
 if(p._deathBelowReplay){p._deathBelowReplay=false;
  if(canPay(p,0,1,"any")&&await askYes(pi,"汪洋死域","付任意符能由棄牌區再打出汪洋死域？",true)){
   await pay(p,0,1,"any");const i=p.trash.lastIndexOf(cardId);
   if(i>=0){p.trash.splice(i,1);p.playedThisTurn++;
    await castSpell(pi,cardId,{spentEnergy:0})}}}
 if(G.combat&&p.units.some(u=>hasFx(u,"syndra")&&u.loc===G.combat.bf)&&
  await repeatAsk(pi,2,1,"Chaos","星朵拉・卓爾不凡：重複此法術",false)){
  await resolveSpell(pi,card,Object.assign({},opts,{repeat:true}))}
 await afterPlayCard(pi,card,spentE);updateControl();await flushPendingConquers();render();return true}
/* ===== 反應窗口（法術反應卡可以選擇打出或唔打）=====
   對手打出法術、結算之前開窗口：玩家手上有付得起、有合法目標嘅
   【反應】法術（包括暗藏嘅反應法術）或者反制牌，就彈窗俾玩家揀
   打邊張（之後照常揀目標）或者「唔打／跳過」。
   唔打＝窗口即刻關閉、法術照常結算，同一窗口唔會再彈出嚟；
   打咗一張反應牌結算完，會再問一次仲打唔打（連鎖反應），
   對方亦可以喺你張反應牌結算前開佢自己嘅窗口。
   永遠唔會自動幫玩家打出反應牌。AI 自己決定（照舊只會反制，
   唔會亂打戰鬥戲法）。教學模式維持舊行為（只彈反制），唔打亂劇本。 */
function isCounterSpell(id,card,oi){const c=CARDS[id],o=P(oi);
 if(id==="unl106")return o.units.some(u=>typeof u.loc==="number")&&
  (spellNeedsTarget(card)||!!FULL_SPELL[card.id]);
 if(c.fx.includes("riposte"))return o.units.length>0;
 return c.fx.includes("counterAny")||id==="ogn080"||id==="sfd045"||id==="sfd136"||
  (c.fx.includes("counterSmall")&&card.energy<=4&&card.power<=1)}
function reactionTargetOk(pi,id){const c=CARDS[id],fx=c.fx;
 const units=allUnits(),mine=units.filter(u=>u.owner===pi),
  theirs=units.filter(u=>u.owner!==pi),
  atBF=units.filter(u=>typeof u.loc==="number");
 if(fx.includes("enGarde")||id==="ogn104"||id==="ogn108"||id==="sfd163")
  return mine.length>0;
 if(id==="ogs011"||id==="sfd001")return mine.some(u=>typeof u.loc==="number");
 if(fx.includes("bounceSmall"))return atBF.some(u=>might(u)<=3);
 if(fx.includes("bounceBF")||fx.includes("moveToBase")||fx.includes("flurry"))
  return atBF.length>0;
 if(id==="ogn033")return theirs.length>0;
 if(id==="ogn127")return theirs.some(u=>typeof u.loc==="number");
 if(id==="sfd011")return P(pi).gear.length>0||P(opp(pi)).gear.length>0;
 if(id==="dangerZone")return P(pi).units.some(isMech);
 if(["unl031","unl046","unl063","unl066","sfd194","sfd196","unl013"].includes(id))
  return units.length>0;
 if(spellNeedsTarget(c))return units.length>0;
 return true}
function playableReactionSpells(pi,card,exclude){const p=P(pi);
 return p.hand.filter(id=>{const c=CARDS[id];
  if(exclude&&exclude.has(id))return false;
  if(c.type!=="spell"||!c.timing.includes("reaction"))return false;
  /* 純反制牌喺反制嗰欄出現，唔好當一般反應牌重複列出；
     反制唔到呢張法術嗰陣（例如抗爭對大費法術）亦唔列，免得白打 */
  if(c.fx.includes("counterAny")||c.fx.includes("counterSmall")||
   c.fx.includes("riposte")||["ogn080","sfd045","sfd136","unl106","unl131","unl190"].includes(id))
   return false;
  if(!canAffordCard(p,c))return false;
  return reactionTargetOk(pi,id)})}
function hiddenReactionSpells(pi){return flippableHidden(pi).filter(h=>{
 const c=CARDS[h.id];
 /* 暗藏牌下回合起獲得【反應】（811.6）：單位/裝備/行動法術一樣
    可以喺反應窗口翻開，唔限本身有反應時機嘅法術。
    純反制牌喺反制嗰欄出現，唔重複列。 */
 return !(c.fx.includes("counterAny")||c.fx.includes("counterSmall")||
   c.fx.includes("riposte")||["ogn080","sfd045","sfd136","unl106","unl131","unl190"].includes(h.id))&&
  (c.type!=="spell"||reactionTargetOk(pi,h.id))})}
async function reactionWindow(pi,card,target){
const prevFocus=G.focus;
G.focus={kind:"reaction",bf:G.combat?G.combat.bf:null,holder:opp(pi),passes:0,passedBy:null,stack:card.zh};
render();
try{return await reactionWindowInner(pi,card,target)}
finally{G.focus=prevFocus;render()}}
async function reactionWindowInner(pi,card,target){const oi=opp(pi),o=P(oi);
 if(o.cantPlay||o.cantPlaySpells||G.over)return false;
 const afford=id=>canAffordCard(o,CARDS[id]);
 if(o.isAI){
  const counters=o.hand.filter(id=>isCounterSpell(id,card,oi));
  const hiddenCounters=flippableHidden(oi).filter(h=>isCounterSpell(h.id,card,oi));
  let choice=null,fromHidden=null;
  if(difficulty!=="easy"&&card.energy>=2){
   choice=counters.find(afford);
   if(!choice){const h=hiddenCounters[0];if(h){choice=h.id;fromHidden=h}}}
   if(!choice){log(`${whoOf(o)}傳遞焦點（不使用反應牌），「${card.zh}」照常結算。`);return false}
log(`${whoOf(o)}持有焦點，打出反制牌。`);
await animSleep(420);
return await resolveCounter(pi,card,choice,fromHidden)}
 const inTutorial=typeof tutorial!=="undefined"&&!!tutorial&&tutorial.aiMode!=="full";
 const tried=new Set();
 while(true){
  const counters=o.hand.filter(id=>isCounterSpell(id,card,oi)&&afford(id));
  const countersCant=o.hand.filter(id=>isCounterSpell(id,card,oi)&&!afford(id));
  const hiddenCounters=flippableHidden(oi).filter(h=>isCounterSpell(h.id,card,oi));
  const reactions=inTutorial?[]:playableReactionSpells(oi,card,tried);
  const hiddenReactions=inTutorial?[]:hiddenReactionSpells(oi)
   .filter(h=>!isCounterSpell(h.id,card,oi));
  if(!counters.length&&!countersCant.length&&!hiddenCounters.length&&!reactions.length&&!hiddenReactions.length)
   return false;
  const pickBtn=(val,id,label)=>`<button class="pickcard" onclick="answer('${val}')">
   <img src="${cardImg(CARDS[id])}" alt="${esc(CARDS[id].zh)}">
   <span class="plabel">${label}<br>${esc(CARDS[id].zh)}・${cardCost(o,CARDS[id])}費${cardPowerCost(o,CARDS[id])?"+"+cardPowerCost(o,CARDS[id])+"符能":""}</span></button>`;
   const choice=await askP(oi,`<div class="focusprompt">
<div class="fp-head"><span class="fp-who">你持有焦點</span><h3>反應窗口 — 是否回應？</h3></div>
<p>${whoOf(P(pi))}打出「${card.zh}」${target&&unitByUid(target.uid)?`，目標：「${esc(unitName(target))}」（${target.owner===oi?"你的單位":"對方單位"}・${target.loc==="base"?"基地":BFS[G.bfs[target.loc].id].zh}・戰力${currentMight(target)}）`:""}：${esc(card.text)}</p>
<p class="mut" style="line-height:1.6">${tutorial&&tutLevel().id==="counter"?"請選擇「抗爭」反制「袖劍」，保護堅毅普羅。":"你可以在結算前打出反應法術。若傳遞焦點，該法術將照常結算。"}</p>
  <div class="pickgrid">
  ${counters.map(id=>pickBtn("counter:"+id,id,"反制")).join("")}
  ${countersCant.map(id=>{const c=CARDS[id],dom=powerDomain(c);
   const why=readyRunes(o)+(o.energyPool||0)<cardCost(o,c)?"能量不足（要活躍符文）":
    `缺${dom==="any"?"任意":(DOM[dom]||dom)}符能`;
   return `<button class="pickcard" disabled style="opacity:.45"><img src="${cardImg(c)}" alt="${esc(c.zh)}"><span class="plabel">反制（${why}，無法打出）<br>${esc(c.zh)}・${cardCost(o,c)}費${cardPowerCost(o,c)?"+"+cardPowerCost(o,c)+"符能":""}</span></button>`}).join("")}
  ${hiddenCounters.map(h=>pickBtn("counterHidden:"+h.bf+":"+h.id,h.id,"翻開暗藏反制")).join("")}
  ${reactions.map(id=>pickBtn("react:"+id,id,"打出反應")).join("")}
  ${hiddenReactions.map(h=>pickBtn("reactHidden:"+h.bf+":"+h.id,h.id,"翻開暗藏反應")).join("")}
  </div>
   <div class="acts"><button class="gold passfocus" onclick="answer(null)">傳遞焦點（不使用反應牌）</button></div></div>`);
if(!choice){log(`${whoOf(o)}傳遞焦點（不使用反應牌），「${card.zh}」照常結算。`);return false}
const parts=String(choice).split(":");
  if(parts[0]==="counter"&&CARDS[parts[1]])
   return await resolveCounter(pi,card,parts[1],null);
  if(parts[0]==="counterHidden"&&CARDS[parts[2]])
   return await resolveCounter(pi,card,parts[2],{bf:Number(parts[1]),id:parts[2]});
  if(parts[0]==="react"&&CARDS[parts[1]]){
   await playCardFromHand(oi,parts[1],{reactionWindow:true});
   /* 取消＝無出過牌，唔好封死張牌；玩家可以再揀同一張或傳遞焦點 */
   if(G.over)return false;
   continue}
  if(parts[0]==="reactHidden"&&CARDS[parts[2]]){
   await playHidden(oi,Number(parts[1]),parts[2]);
   if(G.over)return false;
   continue}
  return false}}
async function resolveCounter(pi,card,choice,fromHidden){const oi=opp(pi),o=P(oi);
 const cc=CARDS[choice];
 const counterFromRect=playFromRect(oi,choice,
  fromHidden?{fromHidden:true,bf:fromHidden.bf}:{});
 let unl106Target=null,riposteTarget=null;
 if(cc.fx.includes("riposte")){
  riposteTarget=await chooseUnit(oi,x=>x.owner===oi,
   `反擊：選擇友方單位，本回合戰力+${card.energy}（被反制法術的能量費用）`,{spell:true});
  if(!riposteTarget){log("反擊：無選擇友方單位，不反制，法術照常結算。未收任何費用。");return false}}
 if(choice==="unl106"){
  unl106Target=await chooseUnit(oi,x=>x.owner===oi&&typeof x.loc==="number","擊退：選擇戰場上一名友方單位");
  if(!unl106Target){log("擊退：無選擇友方單位，不反制，法術照常結算。未收任何費用。");return false}}
 if(fromHidden){removeHidden(o,fromHidden.bf,choice);
  log(`${whoOf(o)}翻開暗藏「${cc.zh}」反制（免費）。`);await faceDownPlayTriggers(oi)}
 else{o.hand.splice(o.hand.indexOf(choice),1);await pay(o,cardCost(o,cc),cardPowerCost(o,cc),powerDomain(cc));
  log(`${whoOf(o)}以「${cc.zh}」反制。`)}
 if(choice==="unl106")log(`擊退：無效化以「${unitName(unl106Target)}」為目標的敵方法術。`);
 broadcastPlayFx(oi,cc,"spell",null);
 await fxPlayFlight(oi,cc,{kind:"spell",label:"反制",fromRect:counterFromRect});
 o.playedThisTurn++;o.trash.push(choice);
 if(cc.fx.includes("riposte")&&riposteTarget)await tempMight(oi,riposteTarget,card.energy)
 if(choice==="sfd136"){
  if(canPay(P(pi),2,0,"any")&&await askYes(pi,"強硬交易","付2能量令法術不被反制？")){
   await pay(P(pi),2,0,"any");await afterPlayCard(oi,cc);
   await maybeRepeat(oi,cc,2,0,"any");return false}
  await maybeRepeat(oi,cc,2,0,"any")}
 if(choice==="ogn080"){log("神秘逆轉：奪取法術控制權，以自己名義結算。");
  await afterPlayCard(oi,cc);
  await resolveSpell(oi,card,{});
  return true}
 if(choice==="unl044"&&!fromHidden){
  const mode=o.isAI?"counter":await askP(oi,`<h3>羽刃風暴</h3><div class="acts"><button class="primary" onclick="answer('counter')">反制「${card.zh}」</button><button onclick="answer('birds')">打出四名戰鷹</button></div>`);
  if(mode==="birds"){await FULL_SPELL.unl044(oi);await afterPlayCard(oi,cc);return false}}
 if(choice==="unl131"){await predict(oi,1);await afterPlayCard(oi,cc);
  return{returnToHand:true}}
 if(choice==="unl190"){P(pi).cantPlaySpells=true;
  log("柔沉夢謠：法術控制者本回合不能再打出法術。")}
 await afterPlayCard(oi,cc);return true}
/* ===== 瞬息（Temporary，核心規則816）=====
   觸發式異能：控制者起始階段開始、計分之前消滅自己；多個瞬息
   只觸發一次（boolean 旗標）；係真正消滅，亡語照觸發，替代效應
   （守護天使/中婭沙漏/索拉卡等）照適用；觸發上連鎖，雙方可以
   打反應法術回應（唔打就讓過，雙方都讓過先結算），所以瞬息單位
   唔可以靠自己據守得分。裝備住嘅裝備文字不生效，佢嘅瞬息唔觸發
   （甩咗裝備先觸發）。勒布朗・永珍歸宗抑制佢所在戰場自己嘅瞬息，
   結算嗰刻再檢查一次（反應牌可能移走/消滅勒布朗）。 */
function temporarySuppressed(u){
 return typeof u.loc==="number"&&
  P(u.owner).units.some(x=>x.loc===u.loc&&hasFx(x,"leblancEverywhere"))}
async function temporaryChainWindow(pi,tempUnits,tempGear,opts={}){
 if(typeof tutorial!=="undefined"&&tutorial&&tutorial.aiMode!=="full")return;
 const names=[...tempUnits.map(u=>"「"+unitName(u)+"」"),
  ...tempGear.map(g=>"裝備「"+CARDS[g.cardId].zh+"」")].join("、");
  const tried={0:new Set(),1:new Set()},priorFocus=G.focus;
 const label=opts.label||"瞬息觸發";
let passes=0,cur=opp(pi),passedBy=null;
try{while(passes<2&&!G.over){
G.focus={kind:"chain",bf:G.combat?.bf??null,holder:cur,passes,passedBy,stack:label};
render();
const p=P(cur);
  const reactions=p.isAI?[]:playableReactionSpells(cur,null,tried[cur]);
  const hiddenReactions=p.isAI?[]:hiddenReactionSpells(cur);
  if(!reactions.length&&!hiddenReactions.length){log(`${whoOf(p)}無反應牌，傳遞焦點。`);passes++;passedBy=cur;cur=opp(cur);continue}
  const pickBtn=(val,id,label)=>`<button class="pickcard" onclick="answer('${val}')">
   <img src="${cardImg(CARDS[id])}" alt="${esc(CARDS[id].zh)}">
   <span class="plabel">${label}<br>${esc(CARDS[id].zh)}・${cardCost(p,CARDS[id])}費${cardPowerCost(p,CARDS[id])?"+"+cardPowerCost(p,CARDS[id])+"符能":""}</span></button>`;
   const choice=await askP(cur,`<div class="focusprompt">
<div class="fp-head"><span class="fp-who">你持有焦點</span><h3>${label} — 是否打出反應牌？</h3></div>
<p class="mut" style="line-height:1.7">${opts.description||`${whoOf(P(pi))}起始階段，${names}的【瞬息】觸發，計分之前將被消滅。`} 你持有焦點：你可以打出反應法術，或傳遞焦點；雙方都傳遞後才結算。</p>
  <div class="pickgrid">
  ${reactions.map(id=>pickBtn("react:"+id,id,"打出反應")).join("")}
  ${hiddenReactions.map(h=>pickBtn("reactHidden:"+h.bf+":"+h.id,h.id,"翻開暗藏反應")).join("")}
  </div>
   <div class="acts"><button class="gold passfocus" onclick="answer(null)">傳遞焦點（不使用反應牌）</button></div></div>`);
if(!choice){log(`${whoOf(p)}傳遞焦點（不使用反應牌）。`);passes++;passedBy=cur;fxFocusPass(cur,opp(cur));await animSleep(300);cur=opp(cur);continue}
  const parts=String(choice).split(":");
  if(parts[0]==="react"&&CARDS[parts[1]]){
   const beforeT=P(cur).playedThisTurn;
   const ok=await playCardFromHand(cur,parts[1],{reactionWindow:true});
   if(!ok&&P(cur).playedThisTurn===beforeT)continue; /* 取消：焦點留喺原玩家重新揀 */
passes=0;passedBy=null;cur=opp(cur);continue}
  if(parts[0]==="reactHidden"&&CARDS[parts[2]]){
    const beforeH=P(cur).playedThisTurn;
    const okH=await playHidden(cur,Number(parts[1]),parts[2]);
    if(okH===false||P(cur).playedThisTurn===beforeH)continue;
passes=0;passedBy=null;cur=opp(cur);continue}
passes++;passedBy=cur;cur=opp(cur)}}finally{G.focus=priorFocus;render()}}
async function afterPlayCard(pi,card,spentE){const p=P(pi);
 p.units.filter(u=>hasFx(u,"ravenStudent")&&card.type==="spell").forEach(u=>u.temp+=1);
 if(p.playedThisTurn===2)p.units.filter(u=>hasFx(u,"darius")).forEach(u=>{u.temp+=2;u.ready=true;log("達瑞斯因第二張牌戰力+2並活躍。")});
 if(G.turn!==pi)p.units.filter(u=>hasFx(u,"viktorInnov")).forEach(()=>spawnToken(pi,"recruit","base"));
 if(card.type==="spell"&&card.energy>=5){
  if(p.legend.id==="lux"){drawCard(p);log("拉克絲傳奇：打出5費以上法術，抽1張。")}
  for(const u of p.units.filter(x=>hasFx(x,"luxIlluminated")))await tempMight(pi,u,3)}
 if(card.type==="gear"){for(const u of p.units.filter(u=>hasFx(u,"pitCrew")))await readyUnit(pi,u,true);
  if(isEquipment(card))p.playedEquipmentThisTurn=true}
 if(card.power>=2&&p.units.some(u=>u.cardId==="sfd100")){drawCard(p);log("約德爾探險家：打出2符能以上卡，抽1。")}
 if(card.type==="spell"&&G.turn!==pi){const cask=p.gear.find(g=>g.cardId==="sfd063"&&g.ready);
  if(cask&&await askYes(pi,"生化科技木桶","對手回合打法術，休眠木桶打出金幣？")){
   cask.ready=false;addGold(pi,1)}}
 if(p.units.some(u=>u.cardId==="sfd075")&&card.type==="gear"){}
 if(card.type==="spell"&&(spentE!==undefined?spentE:card.energy)>=4){
  for(const u of p.units.filter(x=>x.cardId==="unl005"&&!x.ready)){
   await readyUnit(pi,u,true);log("傳承者雷芙納因打出消耗不少於4能量的法術而活躍。")}}
 if(card.type==="spell")for(const u of p.units.filter(x=>hasFx(x,"dianaNoLonger")))
  await tempMight(pi,u,2);
 if(card.type==="unit"&&G.combat){
  const beans=p.gear.find(g=>g.cardId==="unl011"&&g.ready);
  if(beans&&await askYes(pi,"新鮮豆子","對決中打出單位：休眠新鮮豆子抽1張？",true)){
   beans.ready=false;drawCard(p)}}
 if(card.type==="unit"){
  const rose=p.gear.find(g=>g.cardId==="unl109");
  if(rose&&canPay(p,1,0,"any")&&await askYes(pi,"血玫瑰","打出單位：付1能量獲得1經驗？",true)){
   await pay(p,1,0,"any");gainXP(pi,1)}}
 await flushPendingTriggers();
 if(card.type==="spell"){
  for(let i=0;i<G.bfs.length;i++)if(G.bfs[i].id==="unlbf205"&&bfUnits(i,pi).length){
   const t=await chooseUnit(pi,x=>x.owner===pi&&x.loc===i,"蒼藍大廳：令此處友方單位戰力+1（取消則不使用）");
   if(t)await tempMight(pi,t,1)}
  if((spentE!==undefined?spentE:card.energy)>=4)for(let i=0;i<G.bfs.length;i++)
   if(G.bfs[i].id==="unlbf211"&&G.bfs[i].controller===pi)await predict(pi,1)}
}
async function resolveSpell(pi,card,opts){
 opts=opts||{};const previous=G._hiddenSpellScope;
 const scoped=["ogn053","block","fightFlight","hiddenBlade","facebreaker","sfd017","wages","sfd145","sfd202","unl013","unl042"];
 G._hiddenSpellScope=opts.fromHidden&&scoped.includes(card.id)&&typeof opts.bf==="number"?{pi,bf:opts.bf}:null;
 try{return await resolveSpellCore(pi,card,opts)}finally{G._hiddenSpellScope=previous}
}
let spellPreferredUid=null;
async function resolveSpellCore(pi,card,opts){opts=opts||{};const p=P(pi),fx=card.fx;
 if(FULL_SPELL[card.id]&&!opts.noFull){const prevPref=spellPreferredUid;spellPreferredUid=opts.target?.uid??null;
  try{await FULL_SPELL[card.id](pi,opts)}finally{spellPreferredUid=prevPref}return}
 const genOps=fxOps(card,"sp");
 if(genOps.length){await execOps(pi,genOps,null,{spell:true});
  const repFx=fx.find(f=>f.startsWith("repeat:"));
  if(repFx){const[,e,pw,dom]=repFx.split(":");await maybeRepeat(pi,card,+e,+pw,dom)}
  if(fx.some(f=>f.startsWith("repeatDiscard"))&&p.hand.length&&
   await askYes(pi,"重複","棄1張牌重複此法術效果？",true)){
   if(await discardCards(pi,1,"重複費用")>=1)
    await resolveSpell(pi,Object.assign({},card,{fx:card.fx.filter(f=>!f.startsWith("repeatDiscard"))}),{repeat:true});
   else log("重複費用：未棄牌，不重複法術效果。")}
  return}
 const T=async(filter,title)=>chooseUnit(pi,filter,title,{spell:true,preferred:opts.target?.uid});
 if(fx.includes("dmgBF3")||fx.includes("dmgBF3gold")){const t=await T(u=>typeof u.loc==="number","對戰場單位造成3點傷害");
  if(t){await dealDamage(t,3,pi,true,{fromSpell:true});if(fx.includes("dmgBF3gold"))addGold(pi,1)}
  else if(fx.includes("dmgBF3gold"))log("痛苦代價：無合法目標，不打出出金幣。")}
 else if(fx.includes("dmgBF4draw")){const t=await T(u=>typeof u.loc==="number","對戰場單位造成4點傷害");
  if(t){await dealDamage(t,4,pi,true,{fromSpell:true});drawCard(p)}
  else log("虛空探索者：無合法目標，不抽牌。")}
 else if(fx.includes("dmgBF3killDraw")){const t=await T(u=>typeof u.loc==="number","對戰場單位造成3點傷害");if(t){const before=!!unitByUid(t.uid);await dealDamage(t,3,pi,true,{fromSpell:true});if(before&&!unitByUid(t.uid))drawCard(p)}}
 else if(fx.includes("dmgAny5")){const t=await T(u=>true,"對一名單位造成5點傷害");if(t)await dealDamage(t,5,pi,true,{fromSpell:true})}
 else if(fx.includes("getExcited")){const trashBefore=p.trash.length;
  const done=await discardCards(pi,1,"嗨起來！");
  const discarded=done>=1?p.trash[p.trash.length-1]:null;
  const t=await T(u=>typeof u.loc==="number","造成等同棄牌費用的傷害");
  if(t&&discarded&&p.trash.length>trashBefore)await dealDamage(t,CARDS[discarded].energy,pi,true,{fromSpell:true});
  else if(!discarded)log("嗨起來！：未棄牌，不造成傷害。")}
 else if(fx.includes("fallingStar"))await resolveMultiHit(pi,2,3,"降世星辰");
 else if(fx.includes("singularity")){const chosen=new Set(),targets=[];
  for(let i=0;i<2;i++){const t=await chooseUnit(pi,u=>!chosen.has(u.uid),`宇宙奇點（${i+1}/2）：對最多兩名不同單位各造成6點傷害（可取消）`,{spell:true});
   if(!t)break;chosen.add(t.uid);targets.push(t)}
  for(const t of targets)if(unitByUid(t.uid))await dealDamage(t,6,pi,true,{fromSpell:true})}
 else if(fx.includes("bounceSmall")){const t=await T(u=>typeof u.loc==="number"&&might(u)<=3,"將戰力3或以下單位返回手牌");if(t)await bounceUnit(t)}
 else if(fx.includes("bounceBF")){const t=await T(u=>typeof u.loc==="number","將戰場單位返回手牌");if(t)await bounceUnit(t)}
 else if(fx.includes("moveToBase")){const t=await T(u=>typeof u.loc==="number","將單位移動到其基地");if(t)await moveUnitTo(pi,t,"base",{noShowdown:true})}
 else if(fx.includes("debuff1draw")||fx.includes("debuff4")||fx.includes("debuff2")){const amt=fx.includes("debuff4")?4:fx.includes("debuff2")?2:1;
  const t=await T(u=>true,`令一名單位本回合戰力-${amt}（最低1）`);if(t)await tempMight(pi,t,-Math.min(amt,Math.max(0,might(t)-1)))
  if(fx.includes("debuff1draw")&&t)drawCard(p);
  if(fx.includes("repeat2"))await maybeRepeat(pi,card,2,0,"any")}
 else if(fx.includes("buff2draw")||fx.includes("buff5")){const amt=fx.includes("buff5")?5:2;const t=await T(u=>p.isAI?u.owner===pi:true,`令一名單位本回合戰力+${amt}`);
  if(t){const b=isMighty(t);t.temp+=amt;await mightyCheck(t,b)}if(fx.includes("buff2draw")&&t)drawCard(p)}
 else if(fx.includes("enGarde")){const t=await T(u=>u.owner===pi,"友方單位戰力+1（單獨再+1）");if(t){const b=isMighty(t);t.temp+=1;if(typeof t.loc==="number"&&bfUnits(t.loc,pi).length===1)t.temp+=1;await mightyCheck(t,b)}}
 else if(fx.includes("giveAssault3")||fx.includes("giveAssault2")){const amt=fx.includes("giveAssault3")?3:2;const t=await T(u=>p.isAI?u.owner===pi:true,`令一名單位具有強攻${amt}`);
  if(t)t.assaultBonus=(t.assaultBonus||0)+amt;if(fx.includes("repeat1"))await maybeRepeat(pi,card,1,0,"any")}
 else if(fx.includes("block")){const t=await T(u=>p.isAI?u.owner===pi:true,"令一名單位具有堅守3與坦克");if(t){t.shieldBonus=(t.shieldBonus||0)+3;t.tempTank=true}}
 else if(fx.includes("killBFdraw2")){const t=await T(u=>typeof u.loc==="number","消滅戰場一名單位");
  if(t){const owner=t.owner;const killed=await killUnit(t,"袖劍",{killerPi:pi,bySpell:true});
   if(killed){drawCard(P(owner));drawCard(P(owner))}
   else log(`袖劍：「${unitName(t)}」未被消滅（死亡被防止或被替代），其控制者不抽牌。`)}
  else log("袖劍：無合法目標，無單位被消滅，不抽牌。")}
 else if(fx.includes("killAny")){const t=await T(u=>true,"消滅一名單位");if(t)await killUnit(t,"復仇",{killerPi:pi,bySpell:true})}
 else if(fx.includes("cull")){for(const q of[pi,opp(pi)]){const t=await chooseUnit(q,u=>u.owner===q,q===pi?"剷除弱者：消滅你一名單位":"AI 消滅自己一名單位");
   /* 每位玩家消滅自己單位：只有法術控制者嗰下算「你用法術消滅單位」，
      對手嗰下唔會觸發任何一方嘅不死鳳凰（Judge FAQ） */
   if(t)await killUnit(t,"剷除弱者",q===pi?{killerPi:pi,bySpell:true}:{})}}
 else if(fx.includes("challenge")){const a=await chooseUnit(pi,u=>u.owner===pi,"挑戰：選擇友方單位");const b=await chooseUnit(pi,u=>u.owner!==pi,"挑戰：選擇敵方單位");
  if(a&&b){const ma=might(a),mb=might(b);await dealDamage(b,ma,pi,true);await dealDamage(a,mb,opp(pi),true)}}
 else if(fx.includes("dragonRage")){const t=await T(u=>u.owner!==pi&&typeof u.loc==="number","神龍擺尾：移動敵方單位");
  if(t&&await moveUnitTo(pi,t,"base",{noShowdown:true})){
   const o=await chooseUnit(pi,u=>u.owner!==pi&&u.loc==="base"&&u.uid!==t.uid,"選擇目的地另一名敵方單位");
   if(o){const ma=might(t),mb=might(o);await dealDamage(o,ma,pi,true);
    if(unitByUid(t.uid))await dealDamage(t,mb,opp(pi),true)}}}
 else if(fx.includes("siphon")){let bi=opts.bf;if(bi===undefined){bi=p.isAI?(bfUnits(0,pi).length>=bfUnits(1,pi).length?0:1):await askP(pi,`<h3>能量守恆</h3><p>選擇戰場</p><div class="acts"><button onclick="answer(0)">${BFS[G.bfs[0].id].zh}</button><button onclick="answer(1)">${BFS[G.bfs[1].id].zh}</button></div>`)}
  bfUnits(bi,pi).forEach(u=>u.temp+=1);bfUnits(bi,opp(pi)).forEach(u=>u.temp-=1);log(`能量守恆影響${BFS[G.bfs[bi].id].zh}。`)}
 else if(fx.includes("bellows")){
  const batches=opts.repeat?[await selectScopedTargets(pi,"bellows")]:opts.scopedTargets??[await selectScopedTargets(pi,"bellows")];
  for(const picked of batches)await resolveScopedTargets(pi,"bellows",picked)}
 else if(fx.includes("dangerZone")){p.units.filter(isMech).forEach(u=>u.temp+=1);log("危險地帶：機甲本回合戰力+1。");await maybeRepeat(pi,card,1,1,"any")}
 else if(fx.includes("stacked")){const top=p.mainDeck.slice(-3);if(top.length){let pick=p.isAI?top.sort((a,b)=>CARDS[a].energy-CARDS[b].energy)[0]:
   await askP(pi,`<h3>卡牌騙術</h3><p>選擇1張入手，其餘回收</p><div class="acts">${top.map(id=>`<button onclick="answer('${id}')">${CARDS[id].zh}</button>`).join("")}</div>`);
  top.forEach(id=>p.mainDeck.splice(p.mainDeck.lastIndexOf(id),1));
  if(pick){p.hand.push(pick);log(`卡牌騙術：入手「${CARDS[pick].zh}」。`)}
  const rec=restAfterPick(top,pick);rec.forEach(id=>p.mainDeck.unshift(id));await onRecycle(pi,rec.length)}}
 else if(fx.includes("draw2")){drawCard(p);drawCard(p)}
 else if(fx.includes("spriteTokenSpell")){
  const locs=["base",...bfIdxs().filter(i=>G.bfs[i].controller===pi)];
  let loc=p.isAI?(locs[1]!==undefined?locs[1]:"base")
   :locs.length>1?await askP(pi,`<h3>精靈召喚</h3><p>精靈衍生物打到何處？</p><div class="acts">${locs.map(l=>`<button onclick="answer('${l}')">${l==="base"?"基地":BFS[G.bfs[l].id].zh}</button>`).join("")}</div>`):"base";
  spawnToken(pi,"sprite",loc==="base"?"base":Number(loc),true)}
 else if(fx.includes("production")){spawnToken(pi,"mech","base");drawCard(p)}
 else if(fx.includes("imperial")){p.imperial=(Number(p.imperial)||0)+1;log("帝王聖旨生效：本回合任何單位實際受到傷害時，觸發消滅該單位。")}
 else if(fx.includes("facebreaker")){
  const a=await chooseUnit(pi,x=>x.owner===pi&&typeof x.loc==="number"&&bfUnits(x.loc,opp(pi)).length,"碎顱猛擊：暈眩同一戰場一名友方單位",{spell:true});
  if(a){const b=await chooseUnit(pi,x=>x.owner!==pi&&x.loc===a.loc,"碎顱猛擊：暈眩同一戰場一名敵方單位",{spell:true});
   if(b){await stunUnit(a,pi);await stunUnit(b,pi)}}}
 else if(fx.includes("salvage")){const x=await chooseGear(pi,()=>true,"打撈：可消滅一件裝備（取消則不消滅）");
  if(x)await killGear(x.q,x.g,"打撈");drawCard(p)}
 else if(fx.includes("eachKillGear")){for(const q of[0,1]){const x=await chooseGear(q,(g,qq)=>qq===q,"每位玩家消滅一件裝備");
   if(x)await killGear(q,x.g,"卡牌效果")}}
 else if(fx.includes("killAllGear")){for(const q of[0,1])for(const g of[...P(q).gear])await killGear(q,g,"卡牌效果")}
 else if(fx.includes("meditation")){const ready=p.units.find(u=>u.ready);if(ready&&(p.isAI||await askP(pi,`<h3>冥想</h3><p>休眠「${unitName(ready)}」抽2張？否則抽1張。</p><div class="acts"><button class="primary" onclick="answer(true)">休眠抽2</button><button onclick="answer(false)">抽1</button></div>`))){ready.ready=false;drawCard(p);drawCard(p)}else drawCard(p)}
 else if(fx.includes("findCenter")){drawCard(p);channel(p,1,true)}
 else if(fx.includes("confront")){p.confront=true;drawCard(p);log("本回合打出的單位活躍進場。")}
 else if(fx.includes("flurry")){for(const u of[...allUnits().filter(u=>typeof u.loc==="number")])await dealDamage(u,1,pi,true,{fromSpell:true})}
 else if(fx.includes("mobilize")){if(channel(p,1,true)===0)drawCard(p);else log("組織動員：休眠導引1張符文。")}
 else if(fx.includes("wallop")){const t=await chooseUnit(pi,u=>u.owner===pi&&!u.ready,"讓友方單位活躍");if(t)await readyUnit(pi,t,true)}
 else if(fx.includes("unyielding")){p.unyielding=true;log("不滅之靈：本回合防止法術/異能傷害。")}
}
async function maybeRepeat(pi,card,energy,power,domain){const p=P(pi);
 if([0,1].some(i=>G.bfs[i].id==="sfdbf211"&&G.bfs[i].controller===pi))energy=Math.max(0,energy-1);
 [energy,power]=ezOptionalCost(pi,energy,power);
 if(!canPay(p,energy,power,domain))return;
 let yes=p.isAI?(difficulty==="hard"&&Math.random()<0.5):await askP(pi,`<h3>重複</h3><p>付 ${energy} 能量${power?" + "+power+" 符能":""} 重複「${card.zh}」效果？</p><div class="acts"><button class="primary" onclick="answer(true)">重複</button><button onclick="answer(false)">不重複</button></div>`);
 if(yes){await pay(p,energy,power,domain);
  if(G._repeatSpent!==undefined)G._repeatSpent+=energy;
  const c2=Object.assign({},card,{fx:card.fx.filter(f=>!f.startsWith("repeat"))});await resolveSpell(pi,c2,{repeat:true})}}
/* ===== 移動 / 對決 / 戰鬥 / 得分 ===== */
async function moveUnits(pi,units,dest){const p=P(pi);
 if(!units.length||new Set(units.map(u=>u.uid)).size!==units.length||units.some(u=>u.owner!==pi||!u.ready||!unitByUid(u.uid))||!moveDestsFor(units).includes(dest))return false;
 if(dest==="base"&&units.some(u=>hasFx(u,"cantMoveBase"))){log("該單位不能移動回基地。");return false}
 if(units.some(u=>u.cantMove)){log("該單位本回合不能移動。");return false}
 if(dest!=="base"&&P(opp(pi)).units.some(u=>hasFx(u,"mageseeker")&&u.loc===dest)){
  const extra=Math.max(0,units.length-1);
  if(extra>0){if(!canPay(p,0,extra,"any")){log(`禁魔者：額外移動單位須付${extra}任意符能，符能不足。`);return false}
   await pay(p,0,extra,"any");log(`禁魔者稅：付${extra}任意符能。`)}}
 if(dest==="base"&&allUnits().some(u=>u.cardId==="sfd014")){log("牛頭人清算者：單位不能移動回基地。");return false}
 if(dest==="base"&&units.some(u=>typeof u.loc==="number"&&G.bfs[u.loc].id==="ognbf295")){
  log("威洛魔巢穴：單位不能由此移動回基地。");return false}
  const froms=new Map(units.map(u=>[u.uid,u.loc]));
 if(pi===0&&tutorial&&dest===0&&units.length===2&&["combat","bothpass"].includes(tutLevel().id))tutorial.flags.pair=true;
 const entryStage=stageEntryShowdown(pi,dest);
 try{
const fromRects=new Map(units.map(u=>[u.uid,fxRect(unitEl(u.uid))]));
const fromImgs=units.map(u=>u.token&&TOKEN_INFO[u.token]?tokenImg(u.token):cardImg(CARDS[u.cardId]));
units.forEach(u=>{u.ready=false;u.loc=dest});
[...new Set(froms.values())].forEach(f=>{if(typeof f==="number")cleanupBattlefieldControl(f)});
log(`${whoOf(p)}將 ${units.map(u=>"「"+unitName(u)+"」").join("、")} 移動到${dest==="base"?"基地":BFS[G.bfs[dest].id].zh}。`);
render();
units.forEach((u,i)=>fxFly(fromImgs[i],fromRects.get(u.uid),fxRect(unitEl(u.uid)),{dur:560}));
await animSleep(320); /* 等飛行落地先結算移動觸發／開對決，逐個行動睇得明 */
 for(const u of units){if(hasFx(u,"merchant")){await discardCards(pi,1,"旅行商人");drawCard(p)}}
 await moveTriggers(pi,units,dest,froms);
 const pursuers=p.units.filter(u=>hasFx(u,"stealthy")&&!units.includes(u)&&dest!=="base"&&u.ready);
 for(const u of pursuers){if(await askYes(pi,"潛行追擊者",`移動「${unitName(u)}」跟隨到戰場？`,true)){
  const pFrom=u.loc;u.ready=false;u.loc=dest;await moveTriggers(pi,[u],dest,pFrom)}}
 render();
 await finishEntryShowdown(entryStage);
 render();return true }finally{
  if(tutorial&&dest===0&&["bothpass","showdown","hiddenflip"].includes(tutLevel().id))tutorial.flags.battleResolved=true;
  releaseEntryShowdown(entryStage)}}
async function showdown(attacker,bf){
 if(G.combat)return; /* Do not nest another showdown inside a reaction or combat. */
 if(!bfUnits(bf,attacker).length||G.over){updateControl();await flushPendingConquers();return}
 if(G.bfs[bf].controller===attacker&&!bfUnits(bf,opp(attacker)).length&&
    !(G.pendingConquer||[]).some(x=>x.pi===attacker&&x.bf===bf))return;
 G.combat={bf,attacker,defender:opp(attacker)};
const bfName=BFS[G.bfs[bf].id].zh;
log(`<b>法術對決開始</b>於${bfName}：${whoOf(P(attacker))}先持有<b>焦點</b>。持有焦點一方可以打出行動／反應／暗藏牌，或<b>傳遞焦點</b>給對方；雙方連續傳遞後便結束對決、結算戰場。`);
fxPhaseBanner("法術對決");
{const sdA=bfUnits(bf,attacker),sdD=bfUnits(bf,opp(attacker));
if(sdA.length&&sdD.length)await playCutscene({kind:"showdown",kindLabel:"法術對決",title:bfName,
subtitle:(whoOf(P(attacker)))+"進攻・總戰力 "+sdA.reduce((t,u)=>t+might(u,"atk"),0)+" vs "+sdD.reduce((t,u)=>t+might(u,"def"),0),
left:sdA.map(u=>csFig(u,"atk")),right:sdD.map(u=>csFig(u,"def")),duration:1250})}
/* 未控制戰場即使無防守單位，亦必須開啟法術對決，雙方連續傳遞才結算。 */
let passes=0,cur=attacker,passedBy=null;
while(passes<2&&!G.over){
G.focus={kind:"showdown",bf,holder:cur,passes,passedBy,stack:null};
render();
if(P(cur).isAI)await animSleep(650); /* 等玩家睇清焦點喺 AI 手先行動 */
const acted=await showdownAction(cur,bf,passes);
if(typeof tutorial!=="undefined"&&tutorial&&cur===0){if(acted)tutorial.flags.playedInShowdown=true;else tutorial.flags.passedFocus=true}
if(G.over)break;
if(acted){passes=0;passedBy=null;
log(`${whoOf(P(cur))}打出牌，焦點轉移至${whoOf(P(opp(cur)))}。`)}
else{passes++;passedBy=cur;
log(passes>=2?`${whoOf(P(cur))}傳遞焦點——雙方都傳遞，法術對決結束，結算戰場。`
:`${whoOf(P(cur))}傳遞焦點給${whoOf(P(opp(cur)))}（${whoOf(P(opp(cur)))}再傳遞就結束對決）。`)}
const next=opp(cur);
if(passes<2&&!G.over){G.focus={kind:"showdown",bf,holder:next,passes,passedBy,stack:null};render();fxFocusPass(cur,next);await animSleep(520)}
cur=next;render()}
G.focus=null;
log("法術對決結束。");
const a=bfUnits(bf,attacker),d=bfUnits(bf,opp(attacker));
if(a.length&&d.length)await combat(attacker,bf);
else if(a.length)await conquer(attacker,bf);
else if(d.length&&G.bfs[bf].controller!==opp(attacker))await conquer(opp(attacker),bf);
G.combat=null;updateControl();await flushPendingConquers({force:true});await flushPendingTriggers();render()}
function playableInShowdown(pi){const p=P(pi);return p.hand.filter(id=>{const c=CARDS[id];
if(c.type==="unit"&&c.fx.includes("ambush")){
if(!G.combat)return false;
if(id==="unl120")return bfUnits(G.combat.bf,opp(pi)).length>0&&canAffordCard(p,c);
if(!bfUnits(G.combat.bf,pi).length)return false;
return canAffordCard(p,c)}
if(c.type==="unit"&&!c.fx.includes("reactionUnit"))return false;
if(c.type==="gear"&&!c.fx.includes("quickdraw"))return false;
if(!(c.timing.includes("action")||c.timing.includes("reaction")))return false;
if(c.fx.some(f=>f.startsWith("counter"))||c.fx.includes("riposte"))return false;
if(c.type==="spell"&&!reactionTargetOk(pi,id))return false;
return canAffordCard(p,c)})}
/* 指定英雄由英雄區打出如同由手牌打出（Core Rules 108.3.d／822.1.b）：
   有伏擊／反應嘅英雄喺法術對決持有焦點時一樣可以打出，
   唔可以因為佢唔喺手牌就冇呢個選項（R-MS8EW47K：菲艾・和平衛士）。 */
function championInShowdown(pi){const p=P(pi),id=p.championZone;
if(!id||!G.combat)return null;const c=CARDS[id];
if(!c||c.type!=="unit"||!canAffordCard(p,c))return null;
if(c.fx.includes("ambush")){
 if(id==="unl120")return bfUnits(G.combat.bf,opp(pi)).length?id:null;
 return bfUnits(G.combat.bf,pi).length?id:null}
if(c.fx.includes("reactionUnit"))return id;
return null}
async function playChampionInShowdown(pi,bf){const p=P(pi),id=championInShowdown(pi);
if(!id)return false;
p.hand.push(id);p.championZone=null;
const ok=await playCardFromHand(pi,id,{loc:bf,showdownBF:bf,fromZone:"champion"});
if(!ok&&P(pi).hand.includes(id)){P(pi).hand.splice(P(pi).hand.indexOf(id),1);P(pi).championZone=id}
return ok}
function tutFocusHint(){
 const id=tutLevel().id;
 if(id==="showdown"&&!P(0).trash.includes("enGarde"))return "請先打出「準備應戰」，選擇御水者作為目標。";
 if(id==="hiddenflip"&&!P(0).trash.includes("block"))return "請翻開暗藏的「格擋」，選擇堅毅普羅作為目標。";
 if(id==="bothpass"){
  if(!tutorial.flags.passedFocus)return "請先傳遞焦點，等待蓋倫出牌。";
  if(!P(0).trash.includes("discipline"))return "請打出「紀律」，選擇嬉鬧幽靈作為目標。";
 }
 return id==="fullgame"?null:"請選擇「傳遞焦點」。雙方連續傳遞後便會結算戰場。";
}
async function showdownAction(pi,bf,passes){let p=P(pi);
if(p.isAI)return aiShowdown(pi,bf);
/* 取消揀目標＝無出過牌（Core Rules 347：出牌或傳遞焦點二揀一）：
   返去焦點提示重新揀，唔可以當已出牌／傳遞焦點。注意取消會還原成個 G，
   之後要用 P(pi) 拎新物件，唔好用還原前嘅 p（playedThisTurn 已被舊物件加過）。 */
while(true){
p=P(pi);
const cards=playableInShowdown(pi);const hidden=flippableHidden(pi);const champ=championInShowdown(pi);
const myT=bfMight(bf,pi),foeT=bfMight(bf,opp(pi));
const endLabel=bfUnits(bf,0).length&&bfUnits(bf,1).length?"結算戰鬥":"結算戰場";
const coach=tutorial&&pi===0?tutFocusHint():null;
const choice=await askP(pi,`<div class="focusprompt">
<div class="fp-head"><span class="fp-who">你持有焦點</span><h3>法術對決 — ${BFS[G.bfs[bf].id].zh}</h3></div>
<div class="sdtotals"><span class="sdchip me${myT>foeT?" win":""}">你總戰力<b>${myT}</b></span><span class="sdvs">VS</span><span class="sdchip foe${foeT>myT?" win":""}">${whoOf(P(opp(pi)))}總戰力<b>${foeT}</b></span></div>
<p class="mut" style="line-height:1.65">${coach||((cards.length||hidden.length||champ?"選擇一張牌打出，或傳遞焦點。":"目前沒有可打出的牌，請傳遞焦點。")+(passes?"對方已傳遞焦點。再次傳遞便會結束對決並"+endLabel+"。":"雙方連續傳遞焦點後，對決結束。"))}</p>
${cards.length||hidden.length||champ?`<div class="pickgrid">${champ?`<button class="pickcard targetcard" onclick="answer('champion:${champ}')"><img src="${cardImg(CARDS[champ])}" alt="${esc(CARDS[champ].zh)}"><span class="plabel">英雄區${CARDS[champ].fx.includes("ambush")?"伏擊":"反應"}打出「${esc(CARDS[champ].zh)}」・${cardCost(p,CARDS[champ])}費</span></button>`:""}${cards.map(id=>`<button class="pickcard targetcard" onclick="answer('${id}')"><img src="${cardImg(CARDS[id])}" alt="${esc(CARDS[id].zh)}"><span class="plabel">${esc(CARDS[id].zh)}・${cardCost(p,CARDS[id])}費</span></button>`).join("")}
${hidden.map(h=>`<button class="pickcard targetcard" onclick="answer('hidden:${h.bf}:${h.id}')"><img src="${cardImg(CARDS[h.id])}" alt="暗藏牌"><span class="plabel">翻開暗藏「${esc(CARDS[h.id].zh)}」<br>${BFS[G.bfs[h.bf].id].zh}・免費</span></button>`).join("")}</div>`:""}
<div class="acts"><button class="gold passfocus" onclick="answer('pass')">傳遞焦點${passes?"（結束對決・"+endLabel+"）":"給"+whoOf(P(opp(pi)))}</button></div></div>`);
if(!choice||choice==="pass")return false;
if(String(choice).startsWith("hidden:")){const[,b,id]=String(choice).split(":");
 const beforeH=P(pi).playedThisTurn;const okH=await playHidden(pi,Number(b),id);
 if(okH!==false&&P(pi).playedThisTurn>beforeH)return true;
 continue}
if(String(choice).startsWith("champion:")){
 const beforeC=P(pi).playedThisTurn;
 const okC=await playChampionInShowdown(pi,bf);
 if(okC||P(pi).playedThisTurn>beforeC)return true;
 continue}
if(!cards.includes(choice))continue;
const before=P(pi).playedThisTurn;
const reply=pi===0&&tutorial&&tutLevel().id==="bothpass"&&choice==="discipline"&&tutorial.flags.passedFocus&&P(1).trash.includes("enGarde");
const ok=await playCardFromHand(pi,choice,{showdownBF:bf});
if(reply&&tutorial&&bfUnits(bf,0).some(u=>u.cardId==="playful"&&u.temp>=2))tutorial.flags.reply=true;
if(!!ok||P(pi).playedThisTurn>before)return true;
}}
async function playHidden(pi,bf,cardId){
 const card0=CARDS[cardId||hiddenIds(P(pi),bf)[0]];
 if(card0&&card0.type==="spell"&&!P(pi).isAI&&!cancelableCtx(pi))
  return runCancelable(pi,card0.zh,()=>playHiddenInner(pi,bf,cardId));
 return playHiddenInner(pi,bf,cardId)}
async function playHiddenInner(pi,bf,cardId){const p=P(pi);
 const ids=hiddenIds(p,bf);const id=cardId||ids[0];if(!id||!ids.includes(id)||!hiddenReady(p,bf,ids.indexOf(id))||!scopedHiddenOk(pi,id,bf))return false;
 if(bfUnits(bf,opp(pi)).some(u=>u.cardId==="ogn018")){log("諾克薩斯破壞者：對手暗藏牌不能在此翻開。");return false}
 removeHidden(p,bf,id);
 const card=CARDS[id];
 log(`${whoOf(p)}翻開暗藏牌「${card.zh}」（免費）。`);p.playedThisTurn++;
 broadcastPlayFx(pi,card,card.type,card.type==="unit"?bf:null);
 await fxPlayFlight(pi,card,{kind:card.type,loc:bf,
  fromRect:playFromRect(pi,id,{fromHidden:true,bf}),
  label:card.type==="gear"?"裝備":card.type==="spell"?"法術":"召喚"});
 await faceDownPlayTriggers(pi);
 if(card.type==="unit"){await playUnit(pi,id,bf,{fromHidden:true});await afterPlayCard(pi,card);
  if(bfUnits(bf,opp(pi)).length)await showdown(pi,bf);else await flushPendingConquers()}
 else if(card.type==="gear"){const g={cardId:id,attached:null,might:card.equip||0,ready:true,temporary:card.fx.includes("temporary")};
  p.gear.push(g);await afterPlayCard(pi,card);
  if(FULL_PLAY[id])await FULL_PLAY[id](pi,null,{fromHidden:true,gear:g,bf});
  render()}
 else await castSpell(pi,id,{bf,fromHidden:true});
 return true}
async function combat(attacker,bf){const defender=opp(attacker);
 G.combat={bf,attacker,defender};
 if(P(defender).legend.id==="ahri")for(const u of bfUnits(bf,attacker))
  await tempMight(defender,u,-Math.min(1,Math.max(0,might(u)-1)));
 for(const u of bfUnits(bf,attacker)){if(!unitByUid(u.uid)||u.loc!==bf)continue;
  if(!u.token||u.token==="reflection")await execOps(attacker,fxOps(CARDS[u.cardId],"atk"),u);
  if(hasFx(u,"crackshot")&&bfUnits(bf,defender).length){const t=await chooseUnit(attacker,x=>x.owner===defender&&x.loc===bf,"神射海盜：對此處一名敵方單位造成1點傷害");if(t)await dealDamage(t,1,attacker,true)}
  if(hasFx(u,"yasuoAtk")&&bfUnits(bf,defender).length){const t=await chooseUnit(attacker,x=>x.owner===defender&&x.loc===bf,"犽宿・悔恨：對此處一名敵方單位造成等同戰力傷害");if(t)await dealDamage(t,might(u,"atk"),attacker,true)}
  if(hasFx(u,"leona")&&bfUnits(bf,defender).length){const t=await chooseUnit(attacker,x=>x.owner===defender&&x.loc===bf,"雷歐娜・決心：暈眩此處一名敵方單位");if(t)await stunUnit(t,attacker)}}
 await attackDefendTriggers(attacker,bf);
 if(G.bfs[bf].id==="ravenbloom"){const p=P(defender);
  const ids=await lookTop(defender,1);
  if(ids.length){const top=ids[0];
   if(CARDS[top].type==="spell"){p.mainDeck.pop();p.hand.push(top);log("雷文布魯學院：防守方展示法術入手。")}
   else{p.mainDeck.pop();p.mainDeck.unshift(top);log("雷文布魯學院：展示非法術，回收。");await onRecycle(defender)}}}
 const atkUnits=bfUnits(bf,attacker),defUnits=bfUnits(bf,defender);
 if(!atkUnits.length||!defUnits.length){if(atkUnits.length)await conquer(attacker,bf);
  updateControl();await flushPendingConquers({force:true});return}
 const combatMight=(u,ctx)=>{if(u.stunned||u.cardId==="sfd082"||hasFx(u,"galio"))return 0;
  if(bfUnits(bf,opp(u.owner)).some(x=>hasFx(x,"vilemaw")&&might(u)<might(x)))return 0;
  return might(u,ctx)};
 const atkTotal=atkUnits.reduce((s,u)=>s+combatMight(u,"atk"),0);
 const defTotal=defUnits.reduce((s,u)=>s+combatMight(u,"def"),0);
 log(`<b>戰鬥：</b>進攻方總戰力 ${atkTotal}，防守方總戰力 ${defTotal}。雙方同時分配傷害（坦克先、致命先、凱特琳/索拉卡最後）。`);
 const assignA=await assignDamage(attacker,defUnits,atkTotal,"atk");
 const assignD=await assignDamage(defender,atkUnits,defTotal,"def");
 const decree=imperialSources(),decreeHits=[];
 const excessA=Object.entries(assignA).reduce((s,[uid,amt])=>{const u=unitByUid(Number(uid));
  return s+(u?Math.max(0,amt-Math.max(0,might(u,"def")-u.damage)):0)},0);
 const excessD=Object.entries(assignD).reduce((s,[uid,amt])=>{const u=unitByUid(Number(uid));
  return s+(u?Math.max(0,amt-Math.max(0,might(u,"atk")-u.damage)):0)},0);
 G.lastExcess[attacker]={amt:excessA,bf,stamp:G.turnNo*2+G.turn};G.lastExcess[defender]={amt:excessD,bf,stamp:G.turnNo*2+G.turn};
 {const csPrev=u=>u.preventDamage||(u.cardId==="ogn189"&&(u.movesThisTurn||0)>=2);
  const csDies=(u,d,ctx)=>!csPrev(u)&&d>0&&u.damage+d>=might(u,ctx);
  const csAtkLeft=atkUnits.some(u=>!csDies(u,assignD[u.uid]||0,"atk"));
  const csDefLeft=defUnits.some(u=>!csDies(u,assignA[u.uid]||0,"def"));
  const bfName=BFS[G.bfs[bf].id].zh,atkWho=whoOf(P(attacker)),defWho=whoOf(P(defender));
  await playCutscene({kind:"combat",kindLabel:"戰鬥",title:bfName,
   subtitle:"進攻總戰力 "+atkTotal+" vs 防守總戰力 "+defTotal,
   left:atkUnits.map(u=>csFig(u,"atk",csPrev(u)?0:(assignD[u.uid]||0),csDies(u,assignD[u.uid]||0,"atk"))),
   right:defUnits.map(u=>csFig(u,"def",csPrev(u)?0:(assignA[u.uid]||0),csDies(u,assignA[u.uid]||0,"def"))),
   duration:2500,
   result:decree.length?"帝王聖旨仍然生效；戰鬥傷害後結算觸發。":csAtkLeft&&!csDefLeft?atkWho+"攻陷"+bfName+"！":csDefLeft&&!csAtkLeft?defWho+"守住"+bfName+"！"
    :!csAtkLeft&&!csDefLeft?"雙方同歸於盡！":"防守方存活，進攻方撤退"})}
 const prevented=new Set();
 for(const[uid,amt]of[...Object.entries(assignA),...Object.entries(assignD)]){
  const u=unitByUid(Number(uid));if(!u||amt<=0)continue;
  if(u.preventDamage){u.preventDamage=false;prevented.add(u.uid);log(`「${unitName(u)}」防止戰鬥傷害。`);continue}
  if(u.cardId==="ogn189"&&(u.movesThisTurn||0)>=2){prevented.add(u.uid);log("凱隱不受戰鬥傷害。");continue}
  const dealt=amt*(u.doubleDamageTaken?2:1);
  u.damage+=dealt;
  log(`「${unitName(u)}」受到 ${dealt} 點戰鬥傷害（累計 ${u.damage}/${might(u,u.owner===attacker?"atk":"def")}）。`);
  if(decree.length&&dealt>0)decreeHits.push(u.uid);
 }
 [...Object.entries(assignA),...Object.entries(assignD)].forEach(([uid,amt])=>{
 if(amt>0&&!prevented.has(Number(uid)))fxDamageNum(Number(uid),amt)});
 const tie=atkTotal===defTotal;
 /* 戰鬥傷害同時造成，死亡亦同時判定：先以傷害結算當刻戰力影低致命名單，
    唔可以逐隻殺令後死單位因同伴先死而即時獲得獨自防守等加成生還。 */
 const combatUnits=[...bfUnits(bf,attacker),...bfUnits(bf,defender)];
 combatUnits.forEach(u=>{u.wasMighty=isMighty(u)});
 const combatDeaths=combatUnits.filter(u=>{
  const elder=P(opp(u.owner)).units.some(x=>hasFx(x,"elderDragon"));
  return !prevented.has(u.uid)&&u.damage>0&&(elder||u.damage>=might(u,u.owner===attacker?"atk":"def"))});
 for(const u of combatDeaths){
  if(unitByUid(u.uid))await killUnit(u,"戰鬥",{inCombat:true,killerPi:opp(u.owner)})}
 await healAll();
 // Combat Cleanup recalls surviving attackers if defenders remain. The damage
 // trigger survives healing/recall and resolves BEFORE final combat result/control.
 let recalledForDecree=false;
 if(decreeHits.length){
  const remainingA=bfUnits(bf,attacker),remainingD=bfUnits(bf,defender);
  if(remainingA.length&&remainingD.length){
   recalledForDecree=true;
   for(const u of remainingA)await recallUnit(u,false);
   log("防守方仍有單位，存活進攻方在戰鬥清理時召回基地。");
  }
  for(const uid of decreeHits)await resolveImperialDamage(uid,decree,true);
 }
 const aLeft=bfUnits(bf,attacker),dLeft=bfUnits(bf,defender);
 const symbol=P(attacker).gear.some(g=>g.cardId==="ogn227");
 if(tie&&symbol&&aLeft.length&&dLeft.length){
  [...aLeft,...dLeft].forEach(u=>u.loc="base");
  log("索拉里符號：戰鬥平手，所有單位召回基地。");updateControl();
  await flushPendingConquers({force:true});return}
 if(aLeft.length&&!dLeft.length)await conquer(attacker,bf);
 else if(aLeft.length&&dLeft.length){aLeft.forEach(u=>u.loc="base");log("防守方存活，進攻方存活單位返回基地。")}
 const winCheck=async(pi,units)=>{if(!units.length)return;
  if(P(pi).legend.id==="draven"){drawCard(P(pi));log("達瑞文傳奇：贏得戰鬥，抽1張。")}
  if(P(pi).legend.id==="khazix")gainXP(pi,1);
  for(const u of units){if(u.grimResolve){u.grimResolve=false;gainXP(pi,2);
    log("堅毅決心：贏得戰鬥，獲得2經驗。")}
   if(u.cardId==="unl114")drawCard(P(pi))}
  for(const u of units){
   if(u.cardId==="sfd020")addGold(pi,1);
   if(u.cardId==="sfd123")drawCard(P(pi));
   if(u.cardId==="sfd148"&&!u.wonCombatTurn){u.wonCombatTurn=G.turnNo*2+G.turn;gainPoint(pi,"達瑞文・大膽贏得戰鬥",bf)}}};
 if(aLeft.length&&!dLeft.length)await winCheck(attacker,aLeft);
 if(dLeft.length)await winCheck(defender,dLeft);
 if(!aLeft.length&&dLeft.length)log(recalledForDecree?"防守方守住戰場。":"進攻方全滅，防守方守住戰場。");
 else if(!aLeft.length&&!dLeft.length)log(recalledForDecree?"戰場在結算後無單位留守，回復中立，雙方均未獲得征服分數。":"雙方同歸於盡，戰場在結算後回復中立，雙方均未獲得征服分數。");
 updateControl();await flushPendingConquers({force:true})}
async function assignDamage(pi,targets,total,ctx){const result={};if(total<=0)return result;
 const lethal=u=>Math.max(1,might(u,ctx==="atk"?"def":"atk")-u.damage);
 const order=list=>[...list].sort((a,b)=>
  ((hasTank(b)?1:0)-(hasTank(a)?1:0))||
  ((assignedLast(a)?1:0)-(assignedLast(b)?1:0))||
  (might(b)-might(a)));
 if(P(pi).isAI){let pool=total;
  /* AI 分配：坦克先、後排最後（規則）；同一層入面先灌滿殺得死嘅單位，
     唔好將傷害浪費喺殺唔死嘅大單位身上。揀法：喺傷害池內
     最大化殺死單位嘅總戰力（其次殺多隻），剩餘先至打落最大嗰隻。 */
  const tiers=[targets.filter(u=>hasTank(u)&&!assignedLast(u)),
   targets.filter(u=>!hasTank(u)&&!assignedLast(u)),
   targets.filter(u=>assignedLast(u))];
  for(const tier of tiers){
   if(pool<=0||!tier.length)continue;
   let best=[];
   if(tier.length<=14){
    for(let mask=0;mask<(1<<tier.length);mask++){
     const sub=tier.filter((_,i)=>mask&(1<<i));
     const cost=sub.reduce((a,u)=>a+lethal(u),0);
     if(cost>pool)continue;
     const val=sub.reduce((a,u)=>a+might(u)+(u.buffs||0),0);
     const bVal=best.reduce((a,u)=>a+might(u)+(u.buffs||0),0);
     if(val>bVal||(val===bVal&&sub.length>best.length))best=sub}}
   else{ /* 人多就貪心：先殺戰力高而又殺得死嘅 */
    let left=pool;
    for(const u of [...tier].sort((a,b)=>might(b)-might(a)))
     if(lethal(u)<=left){best.push(u);left-=lethal(u)}}
   for(const u of best){result[u.uid]=lethal(u);pool-=lethal(u)}
   const rest=tier.filter(u=>!best.includes(u));
   if(pool>0&&rest.length){
    /* 剩餘傷害唔夠再殺任何一隻（或者成層都殺唔死）：
       規則上唔可以跳過呢層，全部打落呢層最大嗰隻 */
    const big=[...rest].sort((a,b)=>might(b)-might(a))[0];
    result[big.uid]=(result[big.uid]||0)+pool;pool=0}}
  if(pool>0&&targets.length)result[targets[0].uid]=(result[targets[0].uid]||0)+pool;
  return result}
 let pool=total;const remaining=[...targets];
 while(pool>0&&remaining.length){
  const tanks=remaining.filter(hasTank);
  let choices=tanks.length?tanks:remaining;
  const nonLast=choices.filter(u=>!assignedLast(u));
  if(nonLast.length)choices=nonLast;
  const uid=await askP(pi,`<h3>分配戰鬥傷害</h3><p>剩餘 ${pool} 點傷害。必須先分配致命傷害${tanks.length?"，坦克優先":""}。</p>
  <div class="acts">${choices.map(u=>`<button onclick="answer(${u.uid})">「${unitName(u)}」戰力${might(u)}（致命需${lethal(u)}）</button>`).join("")}</div>`);
  const u=remaining.find(x=>x.uid===uid)||choices[0];
  const amt=Math.min(pool,lethal(u));result[u.uid]=(result[u.uid]||0)+amt;pool-=amt;
  remaining.splice(remaining.indexOf(u),1);
  if(pool>0&&!remaining.length){result[u.uid]+=pool;pool=0}}
 return result}
async function conquer(pi,bf){const p=P(pi),who=whoOf(p),bfName=BFS[G.bfs[bf].id].zh;
 /* updateControl() 喺擊殺/移動嗰刻已轉控制權並登記待結算征服；
    有登記就係真征服，唔可以因為 controller 已係自己而當「繼續控制」唔派分。 */
 const pend=(G.pendingConquer||[]).findIndex(x=>x.pi===pi&&x.bf===bf);
 const hadPending=pend>=0;
 if(hadPending&&G.pendingConquer[pend].needsFocus&&G.combat?.bf!==bf){
  if(G.combat)return false;await showdown(pi,bf);return G.bfs[bf].controller===pi}
 if(hadPending)G.pendingConquer.splice(pend,1);
 const wasController=G.bfs[bf].controller===pi;
 if(!bfUnits(bf,pi).length)return false; /* 無單位喺戰場唔構成征服 */
 G.bfs[bf].controller=pi;
 if(wasController&&!hadPending){log(`${who}繼續控制${bfName}（本身已控制，不是新征服，沒有征服分）。`);return false}
 if(p.scoredBF.has(bf)){
  log(`${who}重新控制${bfName}，但本回合已在此戰場得分：不再觸發征服或計分。`);
  return false
 }
 p.conqueredThisTurn.add(bf);
 G._conquering=(G._conquering||0)+1;
 try{
  log(`<b>${who}征服${bfName}！</b>`);
  let csScored=false,csNote="";
  if(p.scoredBF.has(bf)){csNote="本回合已在此戰場得分";
   log(`${who}征服${bfName}，但本回合已經在${bfName}得分——同一戰場每回合最多1分，所以本次沒有征服分。`)}
  else{p.scoredBF.add(bf);
   if(p.score===G.victory-1&&p.scoredBF.size<2){csNote="單一戰場不能取得最後一分・抽1張";
    log(`${who}征服${bfName}，但現有 ${p.score} 分，單一戰場征服不能取得最後一分（須同回合兩個戰場都得分，或靠據守得分），所以本次沒有征服分，改為抽1張牌。`);
    drawCard(p)}
   else if(gainPoint(pi,"征服"+bfName,bf))csScored=true;
   else{csNote="征服成功・本次沒有得分";
    log(`${who}征服${bfName}，但沒有得到征服分（原因見上一行）。`)}}
  await playCutscene({kind:"conquer",kindLabel:"征服成功",title:bfName,
   subtitle:who+"征服戰場",owner:pi,left:bfUnits(bf,pi).map(u=>csFig(u)),right:[],
   duration:2250,scoreDelta:csScored?1:0,
   result:csScored?who+"征服"+bfName+"・+1分（現 "+p.score+" 分）":who+"征服"+bfName+"・"+csNote});
  await conquerTriggers(pi,bf,true);checkWin();
 }finally{G._conquering--}
 if(!G._conquering)await flushPendingConquers();
 return true}
async function brushSwapBack(pi,bf){const b=G.bfs[bf];
 if(b.brush&&await askYes(pi,"草叢","將草叢換回原戰場？",false)){
  b.id=b.origId;delete b.origId;b.brush=false;log(`草叢換回${BFS[b.id].zh}。`)}}
async function conquerTriggers(pi,bf,realConquer){const p=P(pi);
 if(realConquer&&p.legend.id==="garen"&&bfUnits(bf,pi).length>=4){
  drawCard(p);drawCard(p);log("蓋倫傳奇：以4名或以上單位征服，抽2張。")}
 for(const u of[...bfUnits(bf,pi)]){if(!unitByUid(u.uid)||u.loc!==bf)continue;
  if(!u.token||u.token==="reflection")await execOps(pi,fxOps(CARDS[u.cardId],"conq"),u);
  if(hasFx(u,"conquerGold"))addGold(pi,1);
  if(hasFx(u,"sett"))await buffUnit(u);
  if(hasFx(u,"adaptatron")&&p.gear.length&&await askYes(pi,"適應器","消滅一件裝備，增益適應器？",false)){
   const x=await chooseGear(pi,(g,q)=>q===pi,"適應器：消滅哪件裝備？（取消則不消滅）");
   if(x&&await killGear(pi,x.g,"適應器"))await buffUnit(u)}}
 await conquerUnitTriggers(pi,bf);
 const bfId=G.bfs[bf].id;
 await execOps(pi,BFS[bfId].conq||[],null);
 if(bfId==="zaun"){await discardCards(pi,1,"佐恩地道");drawCard(p)}
 if(bfId==="targon")p.targonReady=2;
 if(bfId==="minefield"){for(let i=0;i<2&&p.mainDeck.length;i++){const id=p.mainDeck.pop();p.trash.push(id);
   if(id==="ogn182")drawCard(p)}log("雷區：主牌堆頂2張入棄牌區。")}
 if(bfId==="monastery"&&p.units.some(x=>x.buffs>0)&&
  await askYes(pi,"希安那修道院","消耗增益抽1張？")){
  const u=await chooseUnit(pi,x=>x.owner===pi&&x.buffs>0,"希安那修道院：消耗哪個單位的增益？");
  if(u){await spendBuff(u);drawCard(p)}}
 if(bfId==="treasure"&&canPay(p,1,0,"any")&&await askYes(pi,"寶藏庫","付1能量打出金幣？")){
  await pay(p,1,0,"any");addGold(pi,1)}
 await battlefieldConquer(pi,bf);
 await brushSwapBack(pi,bf);
 if(!G._unl029&&bfUnits(bf,pi).some(u=>u.cardId==="unl029")){
  G._unl029=true;log("菲艾・火爆鐵拳（UNL-029）：征服效果額外觸發一次。");
  await conquerTriggers(pi,bf,realConquer);G._unl029=false}
 if(p.trash.includes("superMega")&&p.hand.length&&await askYes(pi,"超威能死亡火箭！","棄1張將火箭從棄牌區返回手牌？")){
  if(await discardCards(pi,1,"回收火箭")>=1){
   p.trash.splice(p.trash.indexOf("superMega"),1);p.hand.push("superMega");log("火箭返回手牌。")}
  else log("超威能死亡火箭：未棄牌，火箭留在棄牌區。")}}
async function holdTriggers(pi,bf){const p=P(pi);
 for(const u of[...bfUnits(bf,pi)]){if(!unitByUid(u.uid)||u.loc!==bf)continue;
  if(!u.token||u.token==="reflection")await execOps(pi,fxOps(CARDS[u.cardId],"hold"),u);
  if(hasFx(u,"rumbleScrap"))spawnToken(pi,"mech","base");
  if(hasFx(u,"ahriHold"))gainPoint(pi,"阿璃據守",bf)}
 await holdUnitTriggers(pi,bf);
 const bfId=G.bfs[bf].id;
 await execOps(pi,BFS[bfId].hold||[],null);
 if(bfId==="grove"){drawCard(p);log("神聖柳林據守：抽1張牌。")}
 if(bfId==="startipped"&&await askYes(pi,"星芒峰","據守：休眠導引1符文？",true)){channel(p,1,true);log("星芒峰據守：休眠導引1符文。")}
 if(bfId==="plaza"&&bfUnits(bf,pi).length>=7){p.score=G.victory;log("大廣場：7名單位據守，直接獲勝！");checkWin()}
 await battlefieldHold(pi,bf);
 await brushSwapBack(pi,bf);
 if(p.asheBanished){p.banished.splice(p.banished.indexOf(p.asheBanished),1);
  p.hand.push(p.asheBanished);log(`艾希放逐的「${CARDS[p.asheBanished].zh}」據守後歸還手牌。`);
  p.asheBanished=null}
 if(!G._sentinel&&bfUnits(bf,pi).some(u=>hasFx(u,"blueSentinel"))){
  G._sentinel=true;log("藍色哨兵：據守效果額外觸發一次。");
  await holdTriggers(pi,bf);G._sentinel=false;
  P(pi).powerPool.any=(P(pi).powerPool.any||0)+1;
  log("藍色哨兵：下個主階段產生任意符能（即時入池）。")}
 if(bfId==="reckoner")await conquerTriggers(pi,bf)}
/* ===== 打牌 ===== */
/* 單位合法打出位置：基地或自己控制嘅戰場（個別卡/效果例外）。
   回傳每個位置打唔打得同原因，俾出牌介面直接顯示，唔好靜靜雞打去基地。 */
function bfIdxs(){return G.bfs.map((b,i)=>i)}
function playLocOptions(pi,card){const p=P(pi);
 let locs=["base",...bfIdxs().filter(i=>G.bfs[i].controller===pi)];
 if(card.fx.includes("openBF")||p.units.some(u=>u.cardId==="ogn193"))
  bfIdxs().forEach(i=>{if(!bfUnits(i).length&&!locs.includes(i))locs.push(i)});
 if(card.id==="ogn161"||card.id==="sfd093")
  bfIdxs().forEach(i=>{if(bfUnits(i,opp(pi)).length&&!locs.includes(i))locs.push(i)});
 if(card.id==="sfd025"&&G.combat&&G.combat.attacker===pi&&!locs.includes(G.combat.bf))locs.push(G.combat.bf);
 if(card.fx.includes("ambush"))bfIdxs().forEach(i=>{
  if(bfUnits(i,pi).length&&!locs.includes(i))locs.push(i)});
 if(card.id==="unl120")bfIdxs().forEach(i=>{
  if(bfUnits(i,opp(pi)).length&&!locs.includes(i))locs.push(i)});
 if(card.id==="unl117"||p.units.some(u=>u.cardId==="unl117"))bfIdxs().forEach(i=>{
  const foes=bfUnits(i,opp(pi));
  if(foes.length===1&&!locs.includes(i))locs.push(i)});
 if(card.id==="unl166"&&p._stalkingBF!==undefined&&!locs.includes(p._stalkingBF))locs.push(p._stalkingBF);
 if(card.id==="unl147"&&!G.bfs.some(b=>b.id==="baronpit"))locs=["base",...bfIdxs()];
 const warden=P(opp(pi)).units.some(u=>u.cardId==="ogn070"&&typeof u.loc==="number");
 if(warden)locs=["base"];
 locs=locs.filter(l=>l==="base"||G.bfs[l].id!=="sfdbf216");
 if(card.id==="sfd015")locs=bfIdxs().filter(i=>p.conqueredThisTurn.has(i));
 const reason=l=>{
  if(l==="base")return card.id==="sfd015"?"棲息暗翼龍只能打到本回合征服過的戰場":"";
  if(G.bfs[l].id==="sfdbf216")return"落石小徑：單位不能打到此戰場";
  if(warden)return"敵方蒼穹守衛在戰場，你的單位只能打到基地";
  if(card.id==="sfd015")return"本回合未征服此戰場";
  if(G.bfs[l].controller===opp(pi))return"AI 控制——先移動單位去此處征服，之後才可直接打出";
  return"未控制此戰場——單位只能打到基地或你控制的戰場，先移動單位去征服"};
 return["base",...bfIdxs()].map(l=>({loc:l,ok:locs.includes(l),
  label:l==="base"?"基地":BFS[G.bfs[l].id].zh,
  sub:l==="base"?"休眠進場，之後移動去戰場征服":
   G.bfs[l].controller===pi?"你控制的戰場，直接打出":
   bfUnits(l,opp(pi)).length?"敵方單位在此，打出會立即對決":"空戰場，打出即征服得分",
  reason:locs.includes(l)?"":reason(l)}))}
function legalPlayLocs(pi,card){return playLocOptions(pi,card).filter(o=>o.ok).map(o=>o.loc)}
async function playCardFromHand(pi,cardId,opts){
 const p=P(pi),card=CARDS[cardId];if(!card||G.over||!p.hand.includes(cardId))return false;
 const purpose=p._payPurpose;p._payPurpose=card.type;
 try{
  /* 法術：影低未付費狀態，揀目標取消可完整退還（AI 唔取消，唔使影） */
  if(card.type==="spell"&&!p.isAI)
   return await runCancelable(pi,card.zh,()=>playCardFromHandCore(pi,cardId,opts));
  return await playCardFromHandCore(pi,cardId,opts)}
 finally{p._payPurpose=purpose}
}
async function playCardFromHandCore(pi,cardId,opts){return withChain(()=>playCardFromHandCoreInner(pi,cardId,opts))}
async function playCardFromHandCoreInner(pi,cardId,opts){opts=opts||{};const p=P(pi),card=CARDS[cardId];
 if(cardId==="unl155"&&!allUnits().some(u=>heroicTargetOk(pi,u))){log("英勇衝鋒：需要同一位置有合法友方及敵方單位。");return false}
 /* 出牌飛行起點喺收費／揀目標彈窗之前捕捉（手牌原位／對手手牌區） */
 if(!opts._fromRect)opts._fromRect=playFromRect(pi,cardId,opts);
 if(p.cantPlay&&!opts.fromHidden){log("布琳希爾效果：本回合不能打牌。");return false}
 if(card.type==="spell"&&p.cantPlaySpells&&!opts.fromHidden){
  log("柔沉夢謠效果：本回合不能打出法術。");return false}
 if(["unl106","unl131","unl190"].includes(cardId)&&!opts.counterCast){
  log(`「${card.zh}」是反制法術，只能在對手法術打出時使用。`);return false}
 if(cardId==="unl166"&&!p.units.some(u=>isAnimalUnit(u))){
  log("追獵雪狼：必須摧毀一名自己控制的動物屬性單位作額外費用，目前無動物單位，無法打出。");return false}
 if(cardId==="unl142"&&!p.units.length){
  log("殘酷復活：必須摧毀一名友方單位作額外費用，目前無友方單位，無法打出。");return false}
 if(cardId==="sfd162"&&!bloodMoneyTargets(pi).length){
  log("血錢無法打出：戰場上無2戰力或以下、可以選擇的單位作為目標。未收任何費用。");
  if(!p.isAI)await askP(pi,`<h3>無法打出「血錢」</h3><p>戰場上無2戰力或以下、可以選擇的單位作為目標。未收任何費用。</p><div class="acts"><button class="primary" onclick="answer(null)">知道</button></div>`);
  return false}
 if(card.type==="spell"&&!opts.counterCast&&!reactionTargetOk(pi,cardId)){
  log(`「${card.zh}」無法打出：目前無合法目標。未收任何費用。`);
  if(!p.isAI)await askP(pi,`<h3>無法打出「${card.zh}」</h3><p>目前無合法目標。未收任何費用。</p><div class="acts"><button class="primary" onclick="answer(null)">知道</button></div>`);
  return false}
 if(cardId==="unl173"&&!p.units.some(isMighty)){
  log("犧牲：必須摧毀一名友方威猛單位作額外費用，目前無威猛單位，無法打出。");return false}
 /* 無合法打出位置就唔好收費（例如棲息暗翼龍本回合未征服任何戰場） */
 if(card.type==="unit"&&!legalPlayLocs(pi,card).length){
  const why=playLocOptions(pi,card).map(o=>o.reason).filter(Boolean)[0]||"無合法打出位置";
  log(`「${card.zh}」無法打出：${why}。`);
  if(!p.isAI)await askP(pi,`<h3>無法打出「${card.zh}」</h3><p>${why}。未收任何費用。</p><div class="acts"><button class="primary" onclick="answer(null)">知道</button></div>`);
  return false}
 if(card.type==="unit"&&opts.loc!==undefined&&cardId!=="unl166"&&!legalPlayLocs(pi,card).includes(opts.loc)){
  /* 效果指定位置唔合法（例如放逐唯一單位後戰場失控、艾娃進攻戰場）：
     改為揀合法位置，唔好令張牌消失。 */
  log(`「${card.zh}」指定位置不合法，改選擇合法打出位置。`);opts=Object.assign({},opts);delete opts.loc}
 let energy=opts.energyOverride!==undefined?opts.energyOverride:cardCost(p,card,opts);
 let power=opts.powerOverride!==undefined?opts.powerOverride:cardPowerCost(p,card,opts);
 let domain=opts.powerDomainOverride||powerDomain(card),accel=false,paidExtra=false;
 if(cardId==="unl089"&&p.spentSpell4ThisTurn&&opts.energyOverride===undefined){
  const altOk=canPay(p,0,1,"Mind"),normOk=canPay(p,card.energy,card.power,"Mind");
  if(altOk&&normOk&&!await askYes(pi,"燼・匠心索命","支付心智符能代替4能量打出？（選擇「不」就付正常4能量）",true)){
   energy=card.energy;power=card.power}
  else if(!altOk&&normOk){energy=card.energy;power=card.power}}
 const ezDiscount=p.units.some(u=>u.cardId==="sfd149")?1:0;
 if(card.fx.includes("brazen")&&p.hand.length>1){
  if(await askYes(pi,"無懼海盜","棄1張令費用減少2？",energy>readyRunes(p))){
   p.hand.splice(p.hand.indexOf(cardId),1);
   const done=await discardCards(pi,1,"無懼海盜");p.hand.push(cardId);
   if(done>=1)energy=Math.max(0,energy-2);
   else log("無懼海盜：未棄牌，費用不減少。")}}
 /* 可選額外費用 */
 const optCost={sfd013:[1,"Fury"],sfd067:[0,"Mind"],sfd098:[1,null],sfd109:[0,"Body"],sfd160:[0,null],
  unl052:[0,"Calm"],unl028:[0,"Fury"],unl122:[0,"Chaos"]};
 if(optCost[cardId]&&!opts.noOptCost){
  const[e2,dom2]=optCost[cardId];let pw2=cardId==="sfd109"?2:dom2?1:0;
  const[ee,pw2d]=ezOptionalCost(pi,e2,pw2);pw2=pw2d;
  const canExtra=cardId==="sfd160"?p.gear.length>0:
   cardId==="unl052"?canPay(p,energy,power+1,"Calm")&&P(opp(pi)).units.length>0:
   cardId==="unl122"?p.playedSpellThisTurn&&canPay(p,energy,power+1,"Chaos"):
   canPay(p,energy+ee,power+pw2,dom2||domain);
  if(canExtra&&await askYes(pi,card.zh,`付額外費用（${ee}能量${pw2?"+"+pw2+"符能":""}${cardId==="sfd160"?"消滅友方裝備":""}）獲得額外效果？`,true)){
   paidExtra=true;energy+=ee;
   if(cardId==="sfd160"){const x=await chooseGear(pi,(g,q)=>q===pi,"佐恩龐克：消滅友方裝備作額外費用");
    if(x)await killGear(pi,x.g,"佐恩龐克費用");else paidExtra=false}
   else if(pw2){/* 符能同主費用一併付，流派不同就分開付 */
    if(dom2&&dom2!==domain&&power>0){await pay(p,0,pw2,dom2)}else power+=pw2}}}
 let bardExtra=false;
 if(cardId==="sfd079"&&p.legendReady&&await askYes(pi,"巴德・反覆無常","休眠傳奇作額外費用，移動單位到空戰場？",true)){
  bardExtra=true;paidExtra=true}
 /* Ledros 減符能 */
 if(cardId==="ogn231"){for(const u of[...p.units]){
   if(power<=0)break;
   if(await askYes(pi,"指揮官雷卓斯",`消滅「${unitName(u)}」作額外費用，減1秩序符能？`,false)){
    if(await killUnit(u,"雷卓斯費用"))power--;
    else log(`雷卓斯：「${unitName(u)}」未被消滅（死亡被防止或被替代），不減符能。`)}}}
 if(cardId==="ogn207"&&p.units.some(u=>u.buffs>0)&&
  await askYes(pi,"榮耀召喚","消耗增益作額外費用，免除此法術費用？")){
  const src=await chooseUnit(pi,u=>u.owner===pi&&u.buffs>0,"榮耀召喚：消耗哪個單位的增益？");
  if(src){await spendBuff(src);energy=0;power=0}}
 let spendXP=false,xpNeed=0;
 if((cardId==="unl140"&&p.xp>=5)||(cardId==="unl164"&&p.xp>=3)||(cardId==="unl178"&&p.xp>=3)){
  const need=cardId==="unl140"?5:3;
  if(await askYes(pi,card.zh,`付${need}經驗獲得額外效果${cardId==="unl178"?"（費用減3）":""}？`,true)){
   spendXP=true;xpNeed=need;if(cardId==="unl178")energy=Math.max(0,energy-3)}}
 if(cardId==="unl170"){
  const t=await chooseUnit(pi,u=>u.owner===pi,"亞塔坎：可消滅友方單位減費用（取消則不減少）");
  if(t){const tc=CARDS[t.cardId];const killed=await killUnit(t,"亞塔坎費用");
   if(killed&&tc){energy=Math.max(0,energy-tc.energy);power=Math.max(0,power-tc.power)}
   else if(!killed)log(`亞塔坎：「${unitName(t)}」未被消滅（死亡被防止或被替代），費用不減少。`)}}
 if(cardId==="unl196"){const n=distinctAnimalTags(pi).size;
  energy=Math.max(0,energy-n);
  if(n)log(`黛西！費用因 ${n} 種動物標籤減少 ${n}。`)}
 if(cardId==="unl166"){
  if(!canPay(p,energy,power,domain))return false;
  const t=await chooseUnit(pi,u=>u.owner===pi&&isAnimalUnit(u),"追獵雪狼：摧毀一名動物屬性單位作額外費用");
  if(!t)return false;
  p._stalkingBF=typeof t.loc==="number"?t.loc:undefined;
  if(!await killUnit(t,"追獵雪狼額外費用")){
   log(`追獵雪狼：「${unitName(t)}」未被消滅（死亡被防止或被替代），額外費用未付，無法打出。未收其他費用。`);
   p._stalkingBF=undefined;return false}}
 if(card.fx.includes("accel")||(card.type==="unit"&&opts.fromZone&&opts.fromZone!=="hand"&&p.units.some(u=>u.cardId==="sfd029"))){
  const extraEnergy=Math.max(0,1-ezDiscount),totalEnergy=energy+extraEnergy;
  const accelMinPower=card.fx.includes("krakenBuffPowerCost")?Math.max(0,power+1-Math.min(power+1,krakenBuffsAvailable(p))):power+1;
  const available=canPay(p,totalEnergy,accelMinPower,domain),dom=DOM[domain]||"任意";
  const yes=p.isAI?(available&&await askYes(pi,"加速",`額外付${extraEnergy}能量+1${dom}符能，令「${card.zh}」活躍進場？`,true)):
   await askP(pi,`<h3>加速 · ${esc(card.zh)}</h3><p class="mut">普通打出：${energy} 能量${power?" + "+power+" 符能":""}。<br>加速（活化進場）：額外支付 ${extraEnergy} 能量 + 1 ${dom}符能，合共 ${totalEnergy} 能量 + ${accelMinPower} 符能。</p>${available?"":'<p class="err">目前能量或指定流派符能不足，未能選擇加速。</p>'}<div class="acts"><button onclick="answer(false)">普通打出（休眠）</button><button class="primary" ${available?'onclick="answer(true)"':'disabled'}>加速打出（活化）</button></div>`);
  if(available&&yes===true){accel=true;energy=totalEnergy;power+=1}}
 /* OGN-150 海怪獵人：消耗任意數量增益作額外費用，每個減總費用1身軀符能（最低0） */
 let krakenSpent=[],krakenGoldBefore=p.gold,krakenGoldExhBefore=p.goldExh;
 if(card.fx.includes("krakenBuffPowerCost")&&power>0){
  const minPw=Math.max(0,power-Math.min(power,krakenBuffsAvailable(p)));
  if(canPay(p,energy,minPw,domain)){
   for(const u of[...p.units]){while(u.buffs>0&&power>0&&
     await askYes(pi,"海怪獵人（OGN-150）",`消耗「${unitName(u)}」的增益作額外費用，總費用減1身軀符能？（現需 ${power} 身軀符能）`,!canPay(p,energy,power,domain))){
    await spendBuff(u);krakenSpent.push(u);power--}}
   if(krakenSpent.length)log(`海怪獵人消耗${krakenSpent.length}個增益作額外費用，總費用減${krakenSpent.length}身軀符能（現需 ${power} 身軀符能）。`)}}
 if(card.fx.includes("wallop")&&p.units.some(u=>u.buffs>0)&&
  await askYes(pi,"原始衝撞","消耗增益忽略此法術費用？",!canPay(p,energy,power,domain))){
  const src=await chooseUnit(pi,u=>u.owner===pi&&u.buffs>0,"原始衝撞：消耗哪個單位的增益？");
  if(src){await spendBuff(src);energy=0;power=0}}
 if(card.type==="spell"&&p.units.some(u=>u.cardId==="sfd141")){
  const use=opts.target&&opts.target.cardId==="sfd141"?true:
   await askYes(pi,"伊瑞莉雅・優雅","此法術會選擇伊瑞莉雅，費用減1能量或1符能？",false);
  if(use){if(power>0&&await askYes(pi,"伊瑞莉雅・優雅","減1符能？（否＝減1能量）",false))power--;
   else energy=Math.max(0,energy-1)}}
 let heedlessCapE,heedlessCapP,loyaltyPick,loyaltyAnimal=false;
 if(cardId==="unl142"){
  if(!canPay(p,energy,power,domain))return false;
  const t=await chooseUnit(pi,u=>u.owner===pi,"殘酷復活：摧毀一名友方單位作額外費用");
  if(!t)return false;
  const tc=CARDS[t.cardId];heedlessCapE=tc?tc.energy:0;heedlessCapP=tc?tc.power:0;
  if(!await killUnit(t,"殘酷復活額外費用",{killerPi:pi,bySpell:true})){
   log(`殘酷復活：「${unitName(t)}」未被消滅（死亡被防止或被替代），額外費用未付，無法打出。未收其他費用。`);return false}}
 if(cardId==="unl173"){
  if(!canPay(p,energy,power,domain))return false;
  const t=await chooseUnit(pi,u=>u.owner===pi&&isMighty(u),"犧牲：摧毀一名友方威猛單位作額外費用");
  if(!t)return false;
  if(!await killUnit(t,"犧牲額外費用",{killerPi:pi,bySpell:true})){
   log(`犧牲：「${unitName(t)}」未被消滅（死亡被防止或被替代），額外費用未付，無法打出。未收其他費用。`);return false}}
 if(cardId==="unl168"){
  const ids=[...new Set(p.trash.filter(id=>CARDS[id]&&CARDS[id].type==="unit"&&CARDS[id].energy<=2&&CARDS[id].power<=1))];
  if(ids.length){loyaltyPick=await chooseCardId(pi,ids,"忠誠不渝：選擇從棄牌區打出的單位（動物屬性費用減2能量）",true);
   if(loyaltyPick&&isAnimalCard(CARDS[loyaltyPick])){loyaltyAnimal=true;energy=Math.max(0,energy-2)}}}
 p._payPurpose=card.type;
 if(power>poolPower(p,domain)&&legendPowerFor(p,card)){
  const use=p.isAI?true:await askYes(pi,p.legend.zh,`休眠傳奇產生任意符能，支付「${card.zh}」其中1符能，無須回收符文？`,true);
  if(use)await legendAbility(pi)}
 if(power>poolPower(p,domain)){const seal=sealFor(p,domain);
  if(seal){const use=p.isAI?true:await askYes(pi,CARDS[seal.cardId].zh,`休眠「${CARDS[seal.cardId].zh}」以【反應】產生${DOM[SEAL_DOMAINS[seal.cardId]]}符能，支付「${card.zh}」其中1符能，無須回收符文？`,true);
   if(use)await useGearAbility(pi,seal)}}
 if(!canPay(p,energy,power,domain)){
  /* 海怪獵人打唔出：退還已消耗增益（連妖精龍金幣一併還原），唔可以白白蝕增益 */
  if(krakenSpent.length){krakenSpent.forEach(u=>{if(unitByUid(u.uid))u.buffs++});
   p.gold=krakenGoldBefore;p.goldExh=krakenGoldExhBefore;
   log(`「${card.zh}」費用不足無法打出，退還${krakenSpent.length}個增益。`)}
  if(!p.isAI)await askP(pi,`<h3>費用不足</h3><p>「${card.zh}」需要 ${energy} 能量${power?" + "+power+" 符能":""}。活躍符文 ${readyRunes(p)} 張。</p><div class="acts"><button class="primary" onclick="answer(null)">知道</button></div>`);
  return false}
 if(spendXP)p.xp-=xpNeed;
 if(bardExtra)p.legendReady=false;
 if(card.fx.includes("cruel")){if(!p.units.length)return false;
  const t=await chooseUnit(pi,u=>u.owner===pi,"殘酷贊助者：消滅一名友方單位作費用");
  if(!t)return false;
  if(!await killUnit(t,"殘酷贊助者費用")){
   log(`殘酷贊助者：「${unitName(t)}」未被消滅（死亡被防止或被替代），額外費用未付，無法打出。未收其他費用。`);return false}}
 if(cardId==="sfd044"){if(!p.gear.length){log("軍團軍需官需要友方裝備回手作費用。");return false}
  const x=await chooseGear(pi,(g,q)=>q===pi,"軍團軍需官：友方裝備返回手牌作費用");
  if(!x)return false;await bounceGear(pi,x.g)}
 await pay(p,energy,power,domain);p._payPurpose=null;
 const hi=p.hand.indexOf(cardId);if(hi>=0)p.hand.splice(hi,1);
 p.playedThisTurn++;
 if(card.type==="unit"){let loc=opts.loc;
  const locOpts=playLocOptions(pi,card),locs=locOpts.filter(o=>o.ok).map(o=>o.loc);
  if(!locs.length){log(`「${card.zh}」目前無合法打出位置。`);
   p.hand.push(cardId);p.playedThisTurn--;return false}
  if(loc!==undefined&&!locs.includes(loc))loc=locs[0];
  if(loc===undefined){
   const controlled=bfIdxs().filter(i=>G.bfs[i].controller===pi);
   if(p.isAI)loc=opts.aiLoc!==undefined&&locs.includes(opts.aiLoc)?opts.aiLoc:
     (controlled.length&&locs.includes(controlled[0])&&Math.random()<0.4?controlled[0]:locs[0]);
   else if(locs.length===1)loc=locs[0];
   else loc=await askP(pi,`<h3>打出「${card.zh}」去邊？</h3><p>單位${accel?"活躍（急速）":"休眠"}進場。單位只能打到基地或你控制的戰場（個別卡例外）。</p>
    <div class="locacts">${locOpts.map(o=>`<button class="${o.ok?"primary":""}" ${o.ok?`onclick="answer('${o.loc}')"`:"disabled"}>打出到${o.label}<span class="locsub">${o.ok?o.sub:o.reason}</span></button>`).join("")}</div>`);
   if(loc===null||loc===undefined||!locs.includes(loc==="base"?"base":Number(loc)))loc=locs[0];
   if(loc!=="base")loc=Number(loc)}
  broadcastPlayFx(pi,card,"unit",loc);
  await fxPlayFlight(pi,card,{kind:"unit",loc,fromRect:opts._fromRect,label:"召喚"});
  const entryStage=stageEntryShowdown(pi,loc);
  try{const u=await playUnit(pi,cardId,loc,{ready:accel||(cardId==="unl194"&&typeof loc==="number"),
   paidExtra,spendXP,fromHidden:opts.fromHidden,fromZone:opts.fromZone,accelDecided:true,flew:true});
  p._stalkingBF=undefined;
  await afterPlayCard(pi,card);
  if(typeof loc==="number")await finishEntryShowdown(entryStage);
  return true}finally{releaseEntryShowdown(entryStage)}}
 if(card.type==="gear"){
  const g={cardId,attached:null,might:card.equip||0,
   ready:cardId!=="ogn017"&&!card.fx.includes("enterExhaustedGear"),
   temporary:card.fx.includes("temporary")};
  if(cardId==="unl138"){const tags=[...new Set(Object.values(CARDS).flatMap(c=>c.tags).filter(t=>t&&t!=="Equipment"))].sort();
   g.namedTag=p.isAI?tags[0]:await askP(pi,`<h3>名單</h3><p>命名一個標籤</p><div class="acts">${tags.map(t=>`<button onclick="answer('${t}')">${t}</button>`).join("")}</div>`);
   log(`名單命名標籤：${g.namedTag}。`)}
  if(cardId==="unl148"){g.banishedUnits=[];
   const units=[...new Set(p.trash.filter(id=>CARDS[id]&&CARDS[id].type==="unit"))];
   for(const id of units){const n=p.trash.filter(x=>x===id).length;
    for(let i=0;i<n;i++){p.trash.splice(p.trash.indexOf(id),1);g.banishedUnits.push(id);p.banished.push(id)}}
   if(g.banishedUnits.length)log(`石棺放逐棄牌區 ${g.banishedUnits.length} 名單位。`)}
  broadcastPlayFx(pi,card,"gear","base");
  await fxPlayFlight(pi,card,{kind:"gear",loc:"base",fromRect:opts._fromRect,label:"裝備"});
  p.gear.push(g);
  log(`${whoOf(p)}打出裝備「${card.zh}」${g.might?"（裝備戰力+"+g.might+"）":""}${g.ready?"":"（休眠進場）"}。`);
  if(card.fx.includes("signature"))await playCutscene({kind:"skill",kindLabel:"專屬裝備",title:card.zh,
   subtitle:p.legend.zh+"・"+(whoOf(p))+"打出",left:[csHeroFig(pi)],right:[],duration:1900,result:card.zh+"！"});
  await afterPlayCard(pi,card);
  if(card.fx.includes("vision"))await vision(pi);
  await execOps(pi,fxOps(card,"play"),null);
  if(FULL_PLAY[cardId])await FULL_PLAY[cardId](pi,null,{gear:g,fromHidden:opts.fromHidden,bf:opts.bf});
  const quick=card.fx.includes("quickdraw")||p.units.some(u=>u.cardId==="sfd054");
  if(quick&&isEquipment(card)&&p.units.length){
   const t=await chooseUnit(pi,u=>u.owner===pi,`快抽：將「${card.zh}」裝備到友方單位`);
   if(t)await attachGear(pi,g,t,true)}
  await flushPendingConquers();render();return true}
 /* 法術：由手牌飛去畫面中央展示（堆疊），結算完再飛去棄牌區 */
 broadcastPlayFx(pi,card,"spell",null);
 const spellFlight=await fxPlayFlight(pi,card,{kind:"spell",label:"法術",
  hold:true,fromRect:opts._fromRect});
 const castOk=await castSpell(pi,cardId,Object.assign({},opts,
  {spentEnergy:energy,spendXP,heedlessCapE,heedlessCapP,loyaltyPick,loyaltyAnimal,flew:true}));
 fxSpellToTrash(pi,card,spellFlight);
 return castOk}
async function equipGear(pi,g,free){const p=P(pi),card=CARDS[g.cardId];
 if(!isEquipment(card))return false;
 const t=await chooseUnit(pi,u=>u.owner===pi,`裝備「${card.zh}」到友方單位`);
 if(!t)return false;
 return await attachGear(pi,g,t,free)}
async function hideCard(pi,cardId,opts){opts=opts||{};const p=P(pi);if(G.over||!p.hand.includes(cardId)||!CARDS[cardId]?.fx.includes("hidden"))return false;if(p.cantPlay){log('本回合不能打牌。');return false}
 const hideFromRect=opts.fromRect||playFromRect(pi,cardId,opts);
 const maxHidden=bf=>G.bfs[bf].id==="ognbf278"?2:1;
 const controlled=bfIdxs().filter(i=>G.bfs[i].controller===pi&&hiddenIds(p,i).length<maxHidden(i));
 if(!controlled.length||opts.bf!==undefined&&!controlled.includes(opts.bf))return false;
 const free=p.hideFree;
 const teemoCost=p.legend.id==="teemo"&&canPay(p,1,0,"any");
 const normalAffordable=canPay(p,0,1,"any");
 if(!free&&!teemoCost&&!normalAffordable)return false;
 /* 拖拽放手已經揀咗戰場（opts.bf）就唔再彈窗問 */
 let bf=(typeof opts.bf==="number"&&controlled.includes(opts.bf))?opts.bf
  :p.isAI?controlled[0]:await askP(pi,`<h3>暗藏「${CARDS[cardId].zh}」</h3><p>${free?"本回合暗藏免費":teemoCost?"提摩傳奇：付1能量暗藏":"付任意符能"}，暗藏到你控制的戰場（之後免費以反應打出）。</p><div class="acts">${controlled.map(i=>`<button class="primary" onclick="answer(${i})">${BFS[G.bfs[i].id].zh}</button>`).join("")}<button onclick="answer(null)">取消</button></div>`);
 if(bf===null||bf===undefined)return false;
 bf=Number(bf);if(!controlled.includes(bf))return false;
 if(!free){if(teemoCost&&await askYes(pi,"提摩傳奇","付1能量代替任意符能暗藏？"))await pay(p,1,0,"any");
  else if(normalAffordable)await pay(p,0,1,"any");else return false}
 p.hand.splice(p.hand.indexOf(cardId),1);
 broadcastPlayFx(pi,CARDS[cardId],"hide",bf);
 await fxPlayFlight(pi,CARDS[cardId],{kind:"hide",loc:bf,back:true,fromRect:hideFromRect});
 const arr=hiddenIds(p,bf);arr.push(cardId);p.hidden[bf]=arr;
 p.hiddenSince=p.hiddenSince||{};(p.hiddenSince[bf]=p.hiddenSince[bf]||[]).push(turnStamp());
 /* 暗藏唔係打出卡牌，唔計入 playedThisTurn（唔觸發軍團/第二張牌等效果）；翻開嗰陣先計 */
 log(`${whoOf(p)}在${BFS[G.bfs[bf].id].zh}暗藏一張牌（暗藏不視為打出）。`);
 for(const kat of p.units.filter(u=>u.cardId==="unl023"&&!u.ready)){
  kat.ready=true;log("卡特蓮娜・暗裡藏刀因你正面朝下放置卡牌而活躍。")}
 render();return true}
const LEGEND_ACTIVE=["viktor","lee","yasuo","missfortune","kaisa","ornn","jax","azir","teemo","darius","ezreal","pyke","lillia","diana","khazix","poppy"];
async function legendAbility(pi){const p=P(pi),lid=p.legend.id;
 if(!p.legendReady)return false;
 const done=async()=>{await flushPendingTriggers();render();await playCutscene({kind:"legend",kindLabel:"傳奇異能",title:p.legend.zh,
  subtitle:(whoOf(p))+"發動傳奇異能",left:[csLegendFig(pi)],right:[],duration:1800,result:p.legend.style});return true};
 /* 毛絨熔爐 Forge of the Fluff (SFD-208)：控制時友方傳奇有「休眠：附加裝備」。
    必須同傳奇本身異能並存俾玩家揀，唔可以俾本身異能擋住；取消選擇唔休眠。 */
 const forgeReady=()=>bfIdxs().some(i=>G.bfs[i].id==="sfdbf208"&&G.bfs[i].controller===pi)
  &&p.gear.some(g=>isEquipment(CARDS[g.cardId]))&&p.units.length>0;
 const forgeAttach=async()=>{if(!forgeReady())return false;
  const x=await chooseGear(pi,(g,q)=>q===pi&&isEquipment(CARDS[g.cardId]),"毛絨熔爐：選擇要附加的裝備（取消則不休眠傳奇）");
  if(!x)return false;
  const t=await chooseUnit(pi,u=>u.owner===pi,"毛絨熔爐：附加到友方單位（取消則不休眠傳奇）");
  if(!t)return false;
  p.legendReady=false;await attachGear(pi,x.g,t,true);
  log("「毛絨熔爐」：休眠傳奇，將裝備附加到友方單位。");return done()};
 if(forgeReady()&&LEGEND_ACTIVE.includes(lid)&&!p.isAI){
  const pick=await askP(pi,`<h3>傳奇異能</h3><p>你控制「毛絨熔爐」，傳奇同時有本身異能同「休眠：附加1件裝備到友方單位」。用邊個？</p><div class="acts"><button class="primary" onclick="answer('own')">傳奇本身異能</button><button onclick="answer('forge')">毛絨熔爐：附加裝備</button><button onclick="answer(null)">取消</button></div>`);
  if(pick===null||pick===undefined)return false;
  if(pick==="forge")return forgeAttach()}
 if(lid==="viktor"&&canPay(p,1,0,"any")){await pay(p,1,0,"any");p.legendReady=false;spawnToken(pi,"recruit","base");return done()}
 if(lid==="lee"&&canPay(p,1,0,"any")&&p.units.length){
  const t=await chooseUnit(pi,u=>u.owner===pi,"李星傳奇：增益友方單位");if(!t)return false;
  await pay(p,1,0,"any");p.legendReady=false;await buffUnit(t);return done()}
 if(lid==="yasuo"&&canPay(p,2,0,"any")&&p.units.length){
  const t=await chooseUnit(pi,u=>u.owner===pi,"犽宿傳奇：移動友方單位（基地↔戰場）");if(!t)return false;
  await pay(p,2,0,"any");p.legendReady=false;
  let dest=t.loc==="base"?0:"base";
  if(t.loc==="base"&&!p.isAI)dest=Number(await askP(pi,`<h3>犽宿傳奇</h3><div class="acts"><button onclick="answer(0)">${BFS[G.bfs[0].id].zh}</button><button onclick="answer(1)">${BFS[G.bfs[1].id].zh}</button></div>`));
  await playCutscene({kind:"legend",kindLabel:"傳奇異能",title:p.legend.zh,
   subtitle:(whoOf(p))+"發動傳奇異能",left:[csLegendFig(pi)],right:[],duration:1800,result:p.legend.style});
  await moveUnitTo(pi,t,dest);render();return true}
 if(lid==="missfortune"&&p.units.length){
  const t=await chooseUnit(pi,u=>u.owner===pi,"好運姐傳奇：令單位本回合遊走");if(!t)return false;
  p.legendReady=false;t.tempGanking=true;log(`「${unitName(t)}」本回合遊走。`);return done()}
 if(lid==="kaisa"){p.legendReady=false;p.powerPoolSpell=(p.powerPoolSpell||0)+1;
  log("凱莎傳奇：產生任意符能（只可用於法術）。");return done()}
 if(lid==="ornn"){p.legendReady=false;p.powerPoolGear=(p.powerPoolGear||0)+1;
  log("鄂爾傳奇：產生任意符能（只可用於裝備/裝備異能）。");return done()}
 if(lid==="darius"){if(!legionReady(p)){log("達瑞斯傳奇需要軍團（本回合已打另一張牌）。");return false}
  p.legendReady=false;p.energyPool++;log("達瑞斯傳奇（軍團）：產生1能量。");return done()}
 if(lid==="ezreal"){if(p.chosenEnemyThisTurn<2){log("伊澤瑞爾傳奇需要本回合以法術/單位異能選擇敵方兩次。");return false}
  p.legendReady=false;drawCard(p);log("伊澤瑞爾傳奇：抽1張。");return done()}
 if(lid==="jax"){const gs=p.gear.filter(g=>isEquipment(CARDS[g.cardId]));
  if(!gs.length||!p.units.length)return false;
  const x=await chooseGear(pi,(g,q)=>q===pi&&isEquipment(CARDS[g.cardId]),"賈克斯傳奇：選擇裝備裝備到單位");
  if(!x)return false;
  if(!x.g.attached&&!canPay(p,1,0,"any"))return false;
  const t=await chooseUnit(pi,u=>u.owner===pi,"賈克斯傳奇：裝備到友方單位（取消則不休眠傳奇）");
  if(!t)return false;
  if(!x.g.attached)await pay(p,1,0,"any");
  p.legendReady=false;
  await attachGear(pi,x.g,t,true);return done()}
 if(lid==="azir"){if(!p.playedEquipmentThisTurn){log("阿祈爾傳奇需要本回合已打裝備。");return false}
  if(!canPay(p,1,0,"any"))return false;
  await pay(p,1,0,"any");p.legendReady=false;spawnToken(pi,"sand","base");return done()}
 if(lid==="teemo"&&canPay(p,1,0,"any")){
  const boardTeemo=p.units.find(u=>CARDS[u.cardId]&&CARDS[u.cardId].tags.includes("Teemo"));
  if(p.championZone&&CARDS[p.championZone].tags.includes("Teemo")){
   await pay(p,1,0,"any");p.legendReady=false;p.hand.push(p.championZone);p.championZone=null;
   log("提摩傳奇：英雄區提摩返回手牌。");return done()}
  if(boardTeemo){await pay(p,1,0,"any");p.legendReady=false;await bounceUnit(boardTeemo);
   log("提摩傳奇：場上提摩返回手牌。");return done()}
  return false}
 if(lid==="pyke"&&canPay(p,1,0,"any")){
  const t=await chooseUnit(pi,u=>u.owner===pi&&typeof u.loc==="number","派克傳奇：戰場友方單位回手");
  if(!t)return false;await pay(p,1,0,"any");p.legendReady=false;
  if(await bounceUnit(t))addGold(pi,1);return done()}
 if(lid==="lillia"){const temps=p.units.filter(u=>u.temporary).length;
  const cost=Math.max(0,4-temps);
  if(!canPay(p,cost,0,"any")){log(`莉莉亞傳奇需要${cost}能量。`);return false}
  await pay(p,cost,0,"any");p.legendReady=false;
  spawnToken(pi,"sprite","base",true);return done()}
 if(lid==="diana"){if(!G.combat){log("黛安娜傳奇只能在對決中使用。");return false}
  p.legendReady=false;p.poolShowdown=(p.poolShowdown||0)+1;
  log("黛安娜傳奇：產生1能量（只可用於對決）。");return done()}
 if(lid==="khazix"){
  const mode=p.isAI?(p.xp>=1?"buff":null):await askP(pi,`<h3>卡力斯傳奇</h3><p>現有經驗 ${p.xp}</p><div class="acts"><button onclick="answer('buff')" ${p.xp>=1?"":"disabled"}>付1經驗：增益友方單位</button><button onclick="answer('move')" ${p.xp>=2?"":"disabled"}>付2經驗：休眠友方戰場單位回基地</button><button onclick="answer(null)">取消</button></div>`);
  if(!mode)return false;
  if(mode==="buff"){const t=await chooseUnit(pi,u=>true,"卡力斯傳奇：給予一名單位增益");
   if(!t)return false;p.xp-=1;p.legendReady=false;await buffUnit(t);return done()}
  const t=await chooseUnit(pi,u=>u.owner===pi&&typeof u.loc==="number"&&!u.ready,"卡力斯傳奇：休眠戰場單位回基地");
  if(!t)return false;p.xp-=2;p.legendReady=false;await moveUnitTo(pi,t,"base",{noShowdown:true});return done()}
 if(lid==="poppy"){if(p.xp<3){log("波比傳奇需要3經驗。");return false}
  p.xp-=3;p.legendReady=false;drawCard(p);return done()}
 if(forgeReady())return forgeAttach();
 return false}
/* ===== 回合流程 ===== */
window._mull=new Set();
window.mullToggle=function(el,i){const set=window._mull;
 if(set.has(i)){set.delete(i);el.classList.remove("sel");el.setAttribute("aria-pressed","false")}
 else if(set.size<2){set.add(i);el.classList.add("sel");el.setAttribute("aria-pressed","true")}
 else{showToast("最多放到一旁 2 張");return}
 const c=document.querySelector(".mullcount");if(c)c.textContent=set.size+" / 2";
 const go=document.querySelector(".mullgo");
 if(go)go.textContent=set.size?"確認換牌（換 "+set.size+" 張）":"保留手牌"};
window.mullConfirm=function(){answer([...window._mull])};
/* 起手換牌畫面：抽完 4 張定格大扇形全彩展示，撳牌放到一旁
   （縮細變灰，最多 2 張），再撳還原；先手/後手同邊個先手寫明。
   線上客人經消毒器轉發：只用 class（id/style 會被剝走）、
   固定動作 mullToggle/mullConfirm。 */
function mullHtml(pi){const p=P(pi);
 const meFirst=G&&G.first===pi;
 const foeName=pi===0?(P(1).displayName?whoOf(P(1)):oppLabel()):whoOf(P(0));
 return `<div class="mullscreen">
 <div class="mullhead"><h3>起手換牌</h3><span class="mullcount">0 / 2</span></div>
 <p class="mullsub">最多選出 2 張牌放到一旁。你抽同樣數量的牌，然後將放到一旁的牌置於主牌堆底部。輕觸牌放到一旁，再輕觸一次還原。</p>
 <div class="mullorder"><span class="mo-big">${meFirst?"先手":"後手"}</span>
 <span class="mo-who">${meFirst?"你先手":esc(foeName)+" 先手"}</span>
 <span class="mo-deck">${cardBackHtml("main","主牌堆卡背")}主牌堆 ${p.mainDeck.length} 張</span></div>
 <div class="mullfan">${p.hand.map((id,i)=>{const c=CARDS[id];
  return `<button type="button" class="mullcard f${i%4}" onclick="mullToggle(this,${i})" aria-pressed="false" aria-label="${esc(c.zh)}，${c.energy}費${c.type==="unit"?"，戰力"+c.might:""}，輕觸放到一旁換走"><span class="mulltag">放到一旁</span><img src="${cardImg(c)}" alt="${esc(c.zh)} 真卡圖"></button>`}).join("")}</div>
 <button type="button" class="primary mullgo" onclick="mullConfirm()">保留手牌</button>
 </div>`}
function applyMulligan(pi,mull){const p=P(pi);
 if(mull&&mull.length){const removed=[...new Set(mull)].filter(i=>i>=0&&i<p.hand.length).slice(0,2)
   .sort((a,b)=>b-a).map(i=>p.hand.splice(i,1)[0]);
  removed.forEach(()=>drawCard(p,true));removed.forEach(id=>p.mainDeck.unshift(id));
  log(`${whoOf(p)}調度時更換了 ${removed.length} 張牌。`)}}
/* ===== 副牌換牌（Side Deck）=====
   對戰前先問玩唔玩；玩就喺開局（抽牌/調度）之前換牌：
   主牌堆同副牌一換一，主牌堆張數保持不變（標準40張），
   可以換指定英雄（主牌堆入面嘅另一張，或者由副牌換入嚟嗰張），
   但換完主牌堆必須仍然有指定英雄。確認／重置／唔換牌直接開始。
   本機、AI 對手同連線客人共用同一套狀態機：客人嗰邊由房主逐格
   傳彈窗 HTML（answer('out:卡id') 之類），客人撳邊張就回邊個值，
   換牌狀態留喺房主部機，客人副牌內容唔會外洩俾房主畫面以外嘅人
   （房主本身要跑引擎所以知雙方牌組，同本身連線模式一樣）。 */
function sbDec(map,id){map[id]--;if(map[id]<=0)delete map[id]}
function sbInc(map,id){map[id]=(map[id]||0)+1}
function sbSwap(st,outId,inId){
 const d=st.deck,legend=LEGENDS[d.legend];
 if(!d.cards[outId])return "主牌堆無「"+CARDS[outId].zh+"」，無法更換";
 if(!(d.side||{})[inId])return "副牌無「"+CARDS[inId].zh+"」，無法更換";
 if(outId===inId)return "同一張牌無須換";
 const champAfter=(d.cards[d.champion]||0)-(outId===d.champion?1:0)+(inId===d.champion?1:0);
 const inIsChamp=CARDS[inId].type==="unit"&&CARDS[inId].tags.includes(legend.champ);
 if(champAfter<1&&!inIsChamp)
  return "不可換走最後一張指定英雄「"+CARDS[d.champion].zh+"」，除非換入另一張"+legend.champ+"英雄";
 sbDec(d.cards,outId);sbInc(d.side,outId);
 sbDec(d.side,inId);sbInc(d.cards,inId);
 st.swaps++;
 if(champAfter<1&&inIsChamp){d.champion=inId;st.championChanged=true;
  return "已換入「"+CARDS[inId].zh+"」，指定英雄改為該單位"}
 return "已換：主牌堆換出「"+CARDS[outId].zh+"」，換入「"+CARDS[inId].zh+"」"}
function sbRowHtml(id,n,zone,pending){
 const c=CARDS[id];
 return `<button class="sbrow ${pending?"sel":""}" onclick="answer('${zone}:${id}')">
 <img src="${cardImg(c)}" alt="${esc(c.zh)}">
 <span class="sbmain">${esc(c.zh)}<br><span class="mut small">${c.energy}費${c.power?"+"+c.power+"符能":""}${c.type==="unit"?"・戰力"+c.might:c.type==="spell"?"・法術":"・裝備"}・${zone==="out"?"輕觸以換出":"輕觸以換入"}</span></span>
 ${pending?`<span class="seltag">${zone==="out"?"換出":"換入"}</span>`:""}
 <span class="sbqty">×${n}</span></button>`}
function sideboardHtml(st,oppInfo){
 const d=st.deck,legend=LEGENDS[d.legend],ol=LEGENDS[oppInfo.legend];
 const champIds=[...new Set([...Object.keys(d.cards),...Object.keys(d.side||{})])]
  .filter(id=>CARDS[id].type==="unit"&&CARDS[id].tags.includes(legend.champ));
 const sortIds=map=>Object.entries(map||{}).sort((a,b)=>CARDS[a[0]].energy-CARDS[b[0]].energy||CARDS[a[0]].zh.localeCompare(CARDS[b[0]].zh));
 return `<h3>副牌換牌（Side Deck）</h3>
 <div class="sbopp"><img src="${legendImg(ol)}" alt="${esc(ol.zh)}">
 <span class="sbmain">對手：${esc(oppInfo.who)}・${ol.zh}<br>
 <span class="mut small">牌組「${esc(oppInfo.deckName)}」</span> ${domChips(ol.domains)}</span></div>
 <p class="mut" style="line-height:1.7">你用「${esc(d.name)}」（${legend.zh}）。主牌堆與副牌<b>一換一</b>：先輕觸一張主牌（換出），再輕觸一張副牌（換入），也可以先選擇副牌。主牌堆保持 <b>${deckCount(d)} 張</b>，已換 <b>${st.swaps} 對</b>。指定英雄目前是「${CARDS[d.champion].zh}」。</p>
 ${st.msg?`<div class="sbstatus">${esc(st.msg)}</div>`:""}
 ${st.pendingOut||st.pendingIn?`<div class="sbstatus">已選擇${st.pendingOut?"換出「"+CARDS[st.pendingOut].zh+"」":""}${st.pendingOut&&st.pendingIn?"＋":""}${st.pendingIn?"換入「"+CARDS[st.pendingIn].zh+"」":""}，再輕觸${st.pendingOut?"一張副牌換入":"一張主牌換出"}就完成一換一；再次輕觸同一張可以取消選取。</div>`:""}
 <div class="acts"><button onclick="answer('reset')">重置</button>
 <button onclick="answer('skip')">不換牌，直接開始</button>
 <button class="primary" onclick="answer('done')">確認換牌，開始</button></div>
 <h3>指定英雄</h3>
 <div class="sbchamp">${champIds.map(id=>{
   const inMain=(d.cards[id]||0)>0;
   return `<button class="${d.champion===id?"primary":""}" onclick="answer('champ:${id}')">${d.champion===id?"✓ ":""}${esc(CARDS[id].zh)}（${CARDS[id].energy}費・${inMain?"主牌堆×"+d.cards[id]:"副牌×"+d.side[id]}）</button>`}).join("")}</div>
 <p class="mut small" style="line-height:1.6">輕觸主牌堆中的英雄即可將其設為指定英雄。如要指定副牌中的英雄，請先選擇一張主牌與其交換。</p>
 <h3>主牌堆（${deckCount(d)} 張）</h3>
 ${sortIds(d.cards).map(([id,n])=>sbRowHtml(id,n,"out",st.pendingOut===id)).join("")}
 <h3>副牌（${sideCount(d)} 張）</h3>
 ${sideCount(d)?sortIds(d.side).map(([id,n])=>sbRowHtml(id,n,"in",st.pendingIn===id)).join("")
  :'<p class="mut" style="line-height:1.6">你這副牌未設定副牌，無法更換牌。可以照原牌組開始，或之後去組牌器加副牌。</p>'}
 <div class="acts"><button onclick="answer('reset')">重置</button>
 <button onclick="answer('skip')">不換牌，直接開始</button>
 <button class="primary" onclick="answer('done')">確認換牌，開始</button></div>`}
async function runSideboard(pi,deckDef,oppInfo){
 const orig=cloneDeck(deckDef);orig.side=orig.side||{};
 const st={deck:cloneDeck(orig),pendingOut:null,pendingIn:null,swaps:0,
  championChanged:false,msg:""};
 while(true){
  const promise=askP(pi,sideboardHtml(st,oppInfo));
  if(!isRemotePi(pi)){try{const m=document.querySelector(".modal");
   if(m&&window._modalScroll)m.scrollTop=window._modalScroll}catch(e){}}
  const act=await promise;
  if(act==="done"){
   if(!(st.deck.cards[st.deck.champion]>=1)){
    st.msg="主牌堆中必須有指定英雄，請先換入一張英雄牌。";continue}
   return{deck:st.deck,swaps:st.swaps,championChanged:st.championChanged}}
  if(act==="skip")return{deck:cloneDeck(orig),swaps:0,championChanged:false};
  if(act==="reset"){st.deck=cloneDeck(orig);st.pendingOut=null;st.pendingIn=null;
   st.swaps=0;st.championChanged=false;st.msg="已重置，返回原本牌組";continue}
  if(!act||typeof act!=="string"){st.msg="";continue}
  const[kind,id]=act.split(":");
  if(kind==="champ"&&CARDS[id]){
   if((st.deck.cards[id]||0)>0){
    if(st.deck.champion!==id)st.championChanged=true;
    st.deck.champion=id;st.msg="指定英雄改為「"+CARDS[id].zh+"」"}
   else if((st.deck.side||{})[id]>0){
    if(!st.pendingOut){st.pendingIn=id;
     st.msg="已選擇副牌英雄「"+CARDS[id].zh+"」，請選擇一張主牌與其交換，換入的英雄將成為指定英雄"}
    else{st.msg=sbSwap(st,st.pendingOut,id);
     if(st.deck.champion!==id&&(st.deck.cards[id]||0)>0){
      st.deck.champion=id;st.championChanged=true}
     st.pendingOut=null;st.pendingIn=null}}
   continue}
  if(kind==="out"&&CARDS[id]){
   if(st.pendingOut===id){st.pendingOut=null;st.msg="取消選取"}
   else if(st.pendingIn){st.msg=sbSwap(st,id,st.pendingIn);
    st.pendingOut=null;st.pendingIn=null}
   else{st.pendingOut=id;st.msg=""}
   continue}
  if(kind==="in"&&CARDS[id]){
   if(st.pendingIn===id){st.pendingIn=null;st.msg="取消選取"}
   else if(st.pendingOut){st.msg=sbSwap(st,st.pendingOut,id);
    st.pendingOut=null;st.pendingIn=null}
   else{st.pendingIn=id;st.msg=""}
   continue}
  st.msg=""}}
/* AI 自己決定換唔換：將副牌入面嘅反制/解場/彈回換入嚟（最多3對，
   簡單難度最多1對），換走主牌堆最貴嘅非指定英雄、非專屬卡 */
function aiSideboard(deckDef){
 const d=cloneDeck(deckDef);d.side=d.side||{};
 const score=id=>{const c=CARDS[id];let s=0;
  if(c.fx.some(f=>f.includes("counter"))||c.fx.includes("riposte"))s+=5;
  if(c.fx.some(f=>/kill|dmg|bounce|stun|debuff/.test(f)))s+=4;
  if(c.fx.includes("unyielding")||c.fx.includes("flash"))s+=3;
  return s};
 const cap=difficulty==="easy"?1:3;
 const ins=Object.keys(d.side).filter(id=>score(id)>=4)
  .sort((a,b)=>score(b)-score(a)||CARDS[a].energy-CARDS[b].energy);
 let swaps=0;
 for(const inId of ins){
  if(swaps>=cap)break;
  if(!(d.side[inId]>0))continue;
  const outs=Object.keys(d.cards)
   .filter(id=>id!==d.champion&&id!==inId&&!CARDS[id].fx.includes("signature"))
   .sort((a,b)=>CARDS[b].energy-CARDS[a].energy);
  const outId=outs.find(id=>CARDS[id].energy>=5)||outs[0];
  if(!outId)break;
  sbDec(d.cards,outId);sbInc(d.side,outId);
  sbDec(d.side,inId);sbInc(d.cards,inId);swaps++}
 return{deck:d,swaps}}

/* ===== 對打前 VS 介面（riftduels 式清晰列明）=====
   邊個打邊個（名／傳奇／指定英雄／牌組）、邊個先手、環境、
   副牌張數全部列明；撳任何位或者等幾秒自動入下一步
   （副牌換牌 → 調度 → 對戰）。先手喺呢度之前已定好並傳入
   newGame，VS 講邊個先手，開局就邊個先手。 */
function vsSideInfo(name,deck){return{name:String(name||defaultPlayerName()),
 legend:deck.legend,champion:deck.champion,deckName:deck.name,side:sideCount(deck)}}
let vsDismiss=null;
function dismissVsScreen(){if(vsDismiss)vsDismiss()}
async function showVsScreen(info){
 if(typeof document==="undefined"||!document.body||!document.createElement)return;
 dismissVsScreen();
 const me=info.me,foe=info.foe,firstIsMe=!!info.firstIsMe;
 /* 先裁好四張卡圖先出介面，唔好出住透明圖等圖集 */
 if(typeof cropCardArt==="function"){
  const codes=[me,foe].flatMap(x=>{const l=LEGENDS[x.legend],c=CARDS[x.champion];
   return[l?l.code.toLowerCase():null,c?c.code.toLowerCase():null]}).filter(Boolean);
  try{await Promise.race([Promise.all(codes.map(c=>cropCardArt(c))),sleep(650)])}catch(e){}}
 const panel=(x,isMe,isFirst)=>{
  const l=LEGENDS[x.legend],c=CARDS[x.champion];
  return `<div class="vs-panel ${isMe?"me":"foe"}${isFirst?" first":""}" style="${l?legVars(l.id):""}">
  <div class="vs-phead"><div class="vs-who"><small>${isMe?"你":"對手"}</small>${esc(x.name)}</div>
  <span class="vs-order${isFirst?" first":""}">${isFirst?"先手":"後手"}</span></div>
  <div class="vs-cards">
  ${l?`<figure><img src="${legendImg(l)}" alt="傳奇 ${esc(l.zh)}">
   <figcaption><span>傳奇</span>・${esc(l.zh)}</figcaption></figure>`:""}
  ${c?`<figure><img src="${cardImg(c)}" alt="指定英雄 ${esc(c.zh)}">
   <figcaption><span>指定英雄</span>・${esc(c.zh)}</figcaption></figure>`:""}
  </div>
  <div class="vs-deck">牌組「${esc(x.deckName||"")}」${l?" "+domChips(l.domains):""}</div></div>`};
 const sideTxt=(me.side+foe.side>0)
  ?`副牌換牌：下一步決定是否進行（你 <b>${me.side}</b> 張・對手 <b>${foe.side}</b> 張）`
  :"副牌：雙方未設定，照原牌組開始";
 const dur=animSpeed==="instant"?2600:Math.min(6200,Math.max(3400,animMs(4300)));
 const el=document.createElement("div");el.id="vsscreen";
 el.setAttribute("role","dialog");
 el.setAttribute("aria-label",`對戰介紹：${foe.name} 對 ${me.name}，${firstIsMe?"你":foe.name}先手，輕觸任何位繼續`);
 el.innerHTML=`<div class="vs-wrap">
 <div class="vs-kicker">對戰開始</div>
 ${panel(foe,false,!firstIsMe)}
 <div class="vs-mid"><div class="vs-badge">VS</div>
 <div class="vs-first">${firstIsMe?"你先手":esc(foe.name)+" 先手"}
 <small>後手首回合導引 3 張符文（平時 2 張）</small></div></div>
 ${panel(me,true,firstIsMe)}
 <div class="vs-foot"><span>${esc(envName(info.env&&ENV_DEFS[info.env]?info.env:undefined))}</span>
 <span>${sideTxt}</span><span>先到 <b>8</b> 分獲勝</span></div>
 <button class="primary vs-go" type="button">開始對戰</button>
 <div class="vs-auto"><i style="animation-duration:${dur}ms"></i></div>
 <div class="vs-skip">輕觸任何位立即繼續・不輕觸會自動入下一步</div>
 </div>`;
 document.body.appendChild(el);
 try{if(typeof sfx==="function")sfx("turn")}catch(e){}
 await new Promise(res=>{
  let done=false;
  const finish=()=>{if(done)return;done=true;clearTimeout(timer);
   if(vsDismiss===finish)vsDismiss=null;el.remove();res()};
  const timer=setTimeout(finish,dur);
  vsDismiss=finish;
  el.addEventListener("click",finish)})}

async function askSideDeckChoice(myDeck,oppDeck,oppWho){
 const v=await ask(`<h3>是否進行 Side Deck（副牌換牌）？</h3>
 <p class="mut" style="line-height:1.7">對手是 ${esc(oppWho)}・${LEGENDS[oppDeck.legend].zh}「${esc(oppDeck.name)}」。<br>
 玩的話，開局抽牌之前雙方可以將副牌與主牌堆<b>一換一</b>（主牌堆保持 ${deckCount(myDeck)} 張），亦可以換指定英雄；不玩就照原牌組直接開始。<br>
 你副牌 ${sideCount(myDeck)} 張・對手副牌 ${sideCount(oppDeck)} 張${sideCount(myDeck)?"":"（你未設定副牌，玩的話你無法更換牌，但對手可以換）"}。</p>
 <div class="acts"><button class="primary" onclick="answer(true)">玩，換牌</button>
 <button onclick="answer(false)">不玩，直接開始</button></div>`);
 return !!v}
async function startGame(){if(typeof online!=="undefined"&&online){showToast("請先離開目前的連線房間，再開始對戰 AI");view="online";render();return}
 if(typeof tutorial!=="undefined"&&tutorial){tutAbortGame();tutorial=null}
 auInit();auIntensity=0.72;
 const pd=deckPool[playerDeckIdx],ad=deckPool[aiDeckIdx];
 if(!pd||!ad||!deckInEnv(pd)||!deckInEnv(ad)){
  await ask(`<h3>牌組不符合${envName()}</h3><p>你選擇的牌組有此環境不允許使用的卡牌。請切換環境或選擇另一副牌組。</p><div class="acts"><button class="primary" onclick="answer(null)">知道</button></div>`);
  return}
 let pDef=pd,aDef=ad,sideNote="";
 const first=Math.random()<0.5?0:1;
 await showVsScreen({me:vsSideInfo(myName(),pd),foe:vsSideInfo("AI 對手",ad),
  firstIsMe:first===0,env:formatEnv});
 if(await askSideDeckChoice(pd,ad,"AI 對手")){
  const mine=await runSideboard(0,pd,{who:"AI 對手",legend:ad.legend,deckName:ad.name});
  pDef=mine.deck;
  const aiSb=aiSideboard(ad);aDef=aiSb.deck;
  sideNote=`Side Deck 換牌：你更換了 ${mine.swaps} 對${mine.championChanged?"，指定英雄改為「"+CARDS[pDef.champion].zh+"」":""}；AI 更換了 ${aiSb.swaps} 對。`}
 newGame(pDef,aDef,{first});view="game";render();
 if(sideNote)log(sideNote);
 window._mull=new Set();
 const mull=await ask(mullHtml(0));
 window._mull=new Set();applyMulligan(0,mull);
 const ai=P(1);const bad=ai.hand.filter(id=>CARDS[id].energy>=5).slice(0,2);
 bad.forEach(id=>{ai.hand.splice(ai.hand.indexOf(id),1);drawCard(ai,true);ai.mainDeck.unshift(id)});
 if(bad.length)log(`AI 調度時更換了 ${bad.length} 張牌。`);
 render();await runTurns()}
async function runTurns(){const game=G;while(G===game&&!G.over){const cur=G.turn;await takeTurn(cur);if(G!==game||G.over)break;
  if(P(cur).extraTurns>0){P(cur).extraTurns--;log(`${whoOf(P(cur))}因時間扭曲再行一回合。`);continue}
  G.turn=opp(G.turn);if(G.turn===G.first)G.turnNo++;render()}}
async function takeTurn(pi){const game=G;const p=P(pi);G.phase="start";p.turnsTaken++;sfx(pi===0?"turn":"turnFoe");auIntensity=0.72;
 fxPhaseBanner(pi===0?"你的回合":oppLabel()+"回合");
 /* 「本回合」計數器跟當前回合走（邊個回合都計，軍團/棄牌/已打裝備等）：
    每個回合開始、起始階段觸發之前，雙方一齊歸零。唔可以等到主階段先清，
    否則起始階段打嘅牌會被抹走，對手回合打嘅反應牌又會帶入下個回合。 */
 [0,1].forEach(q=>{const pp=P(q);pp.playedThisTurn=0;pp.discardedThisTurn=false;
  pp.playedEquipmentThisTurn=false;pp.chosenEnemyThisTurn=0;pp.spentPowerThisTurn=0;
  pp.enemyDiedThisTurn=false;pp.friendlyDiedThisTurn=false;
  pp.xpGainedThisTurn=false;pp.spentSpell4ThisTurn=false;pp.playedSpellThisTurn=false;
  pp.drawnThisTurn=0;pp.jewelDone=false;pp.cantPlaySpells=false;pp.vaultsTax=0;
  pp.firstFriendlyDeathDone=false;pp.dreamTreeTurn=false;pp.shardDone=false;
  pp.confront=false;pp.imperial=false;pp.unyielding=false});
 G.unitDiedThisTurn=false;G.phase="beginning";
 G.bfs.forEach(b=>{b.starUsedTurn=false});
 /* 喚醒：單位、傳奇、裝備同所有符文一齊活躍（玩家同AI同一流程） */
 p.units.forEach(u=>{if(!hasFx(u,"maduli"))u.ready=true;u.stunned=false});
 p.legendReady=true;p.gear.forEach(g=>g.ready=true);
 p.runes.forEach(r=>r.ready=true);
 p.gold+=p.goldExh;p.goldExh=0;
 [0,1].forEach(q=>{const pp=P(q);pp.scoredBF=new Set();pp.scoredHoldThisTurn=0;pp.conqueredThisTurn=new Set()});
 p.firstFriendlyDeathDone=false;p.dreamTreeTurn=false;
 p.friendlyDiedInBeginning=false;p.shardDone=false;
 allUnits().forEach(u=>{u.zileanUsed=false;u.pykeGoldTurn=false});
 /* 起始階段：喚醒之後、計分之前結算瞬息（Temporary）。
    先上連鎖俾雙方打反應牌，之後先真正消滅；亡語/替代效應照常。
    裝備住嘅裝備文字不生效，瞬息唔觸發；勒布朗抑制結算時再檢查。 */
 {const tempUnits=p.units.filter(u=>u.temporary&&!temporarySuppressed(u));
  const suppressed=p.units.filter(u=>u.temporary&&temporarySuppressed(u));
  if(suppressed.length)
   log("勒布朗・永珍歸宗："+suppressed.map(u=>"「"+unitName(u)+"」").join("、")+"在此戰場的瞬息不會觸發。");
  const tempGear=p.gear.filter(g=>g.temporary&&!g.attached);
  const attachedTemp=p.gear.filter(g=>g.temporary&&g.attached);
  if(attachedTemp.length)
   log(attachedTemp.map(g=>"裝備「"+CARDS[g.cardId].zh+"」").join("、")+"裝備住，文字不生效，瞬息不會觸發。");
  if(tempUnits.length||tempGear.length){
   log("瞬息觸發："+[...tempUnits.map(u=>"「"+unitName(u)+"」"),
    ...tempGear.map(g=>"裝備「"+CARDS[g.cardId].zh+"」")].join("、")+"將在計分前被消滅。");
   await temporaryChainWindow(pi,tempUnits,tempGear);
   for(const u of tempUnits)
    if(p.units.includes(u)&&u.temporary&&!temporarySuppressed(u))
     await killUnit(u,"瞬息");
   for(const g of tempGear)
    if(p.gear.includes(g)&&g.temporary&&!g.attached)
     await killGear(pi,g,"瞬息")}}
 if(!p.firstBeginningDone){p.firstBeginningDone=true;
  if(G.bfs.some(b=>b.id==="ognbf284")){channel(p,1,false);log("力量方尖碑：首個起始階段導引1符文。")}
  if(G.bfs.some(b=>b.id==="ognbf290"))gainPoint(pi,"競技場之巔")}
 if(p.legend.id==="jinx"&&p.hand.length<=1){drawCard(p,true);log("吉茵珂絲傳奇：手牌不足，抽1張。")}
 if(p.gear.some(g=>g.cardId==="ogn101")&&allHidden(p).length){drawCard(p);log("蘑菇袋：控制暗藏牌，抽1。")}
 for(const u of p.units.filter(u=>u.cardId==="ogn109")){
  const n=Math.min(3,p.trash.length);
  p.trash.splice(0,n).forEach(id=>p.mainDeck.unshift(id));
  if(n){log(`蒙多醫生起始階段回收棄牌${n}張。`);await onRecycle(pi)}}
 /* 起始階段戰場效果（計分前） */
 for(let bf=0;bf<G.bfs.length;bf++){
  if(G.bfs[bf].id==="unlbf212"&&bfUnits(bf).length){
   log("冰霜要塞：開始階段對此處所有單位造成1點傷害。");
   for(const u of[...bfUnits(bf)])await dealDamage(u,1,pi,true)}
  if(G.bfs[bf].id==="unlbf209"&&G.bfs[bf].controller===pi&&bfUnits(bf,pi).length&&
   await askYes(pi,"屠宰碼頭","消滅你在此處一名單位，抽1張？",false)){
   const t=await chooseUnit(pi,x=>x.owner===pi&&x.loc===bf,"屠宰碼頭：選擇單位消滅");
   if(t){if(await killUnit(t,"屠宰碼頭"))drawCard(p);
    else log(`屠宰碼頭：「${unitName(t)}」未被消滅（死亡被防止或被替代），不抽牌。`)}}
  if(G.bfs[bf].id==="unlbf205"){}
 }
 for(const u of[...p.units])if(u.cardId==="unl084")spawnToken(pi,"sprite","base",true);
 if(p.gear.some(g=>g.cardId==="unl088")&&p.hand.length===4&&
  p.units.filter(u=>typeof u.loc==="number").length===4){
  p.score=G.victory;log("傾頹宮殿：手牌恰好四張、你在各處戰場恰好四名單位，立即贏得對局！");checkWin();return}
 /* 據守計分 */
 for(let bf=0;bf<G.bfs.length;bf++)if(G.bfs[bf].controller===pi&&bfUnits(bf,pi).length){
  p.scoredBF.add(bf);const before=p.score;
  gainPoint(pi,"據守"+BFS[G.bfs[bf].id].zh,bf);
  if(p.score>before){p.scoredHoldThisTurn++;
   await playCutscene({kind:"hold",kindLabel:"據守成功",title:BFS[G.bfs[bf].id].zh,
    subtitle:(whoOf(p))+"回合開始・據守戰場",owner:pi,
    left:bfUnits(bf,pi).map(u=>csFig(u)),right:[],duration:1850,scoreDelta:1,
    result:(whoOf(p))+"據守"+BFS[G.bfs[bf].id].zh+"・+1分（現 "+p.score+" 分）"})}
  await holdTriggers(pi,bf);if(G.over)return}
 /* 導引 + 抽牌 */
 const firstTurn=G.turnNo===1&&pi!==G.first;const n=channel(p,firstTurn?3:2,false);
 log(`${whoOf(p)}的第 ${G.turnNo} 回合：喚醒、據守計分、導引 ${n} 張符文，並抽 1 張牌。`);
 drawCard(p,true);
 if(G.over)return;
 G.phase="main";
 if(p.iascyllaPending!==undefined&&p.iascyllaPending!==null){
  const bf=p.iascyllaPending;p.iascyllaPending=null;
  const t=await chooseUnit(pi,x=>x.owner!==pi&&x.loc!==bf,"婭希拉：可將一名敵方單位移動到此戰場（取消則不使用）");
  if(t)await moveUnitTo(pi,t,bf)}
 render();
 await flushPendingTriggers();
 if(p.isAI)await aiTurn(pi);else await playerMain(pi);
 if(G!==game||G.over)return;
 /* 結束階段觸發 */
 for(const u of p.units.filter(u=>u.cardId==="ogn073"&&typeof u.loc==="number")){
  let c=0;p.runes.forEach(r=>{if(!r.ready&&c<4){r.ready=true;c++}});
  if(c)log(`索娜：回合結束活躍${c}符文。`)}
 for(const g of[...p.gear.filter(g=>g.cardId==="ogn160")]){
  const revealed=[];
  while(p.mainDeck.length){const id=p.mainDeck[p.mainDeck.length-1];
   revealed.push(id);p.mainDeck.pop();
   if(CARDS[id].type==="unit")break}
  const unitId=revealed.find(id=>CARDS[id].type==="unit");
  const rest=restAfterPick(revealed,unitId);
  recycleToBottom(pi,rest);if(rest.length)await onRecycle(pi);
  if(unitId){log(`炫目極光展示並打出「${CARDS[unitId].zh}」。`);
   await playFromZone(pi,unitId,{freeEnergy:true,freePower:true,fromZone:"deck"})}}
 /* 惡意收購歸還 */
 for(const u of[...allUnits().filter(u=>u.controlUntilEOT)]){
  const from=u.owner,to=u.originalOwner;
  P(from).units.splice(P(from).units.indexOf(u),1);
  u.owner=to;u.controlUntilEOT=false;u.loc="base";u.ready=false;
  P(to).units.push(u);log(`「${unitName(u)}」控制權歸還並召回基地。`)}
 updateControl();await flushPendingConquers();
 await healAll();
 allUnits().forEach(u=>{u.temp=0;u.assaultBonus=0;u.shieldBonus=0;u.tempTank=false;
  u.tempGanking=false;u.tempDeflect=0;u.stunned=false;u.guillotine=false;
  u.armoryGuard=false;u.highlander=false;u.preventDamage=false;u.movesThisTurn=0;u.azirUsedTurn=false;
  u.tactical=false;u.banishInstead=false;u.goldOnDeath=false;u.cantMove=false;u.grimResolve=false;u.doubleDamageTaken=false;
  u.apheliosModes=[];u.wasMighty=isMighty(u)});
 [0,1].forEach(q=>{const pp=P(q);pp.cantPlay=false;pp.hideFree=false;pp.buffExtra=false;
  pp.rallyBuff=false;pp.unitsEnterReady=false;pp.nextUnitReady=false;
  pp.nextSpellDiscount=0;pp.nextSpellBonus=0;pp.tempRepeatNext=false;pp.gearFreeEnergy=false;
  pp.spentPowerThisTurn=0;pp.enemyDiedThisTurn=false;pp.friendlyDiedThisTurn=false;
  pp.energyPool=0;pp.energyPoolSpell=0;pp.powerPool={};pp.powerPoolSpell=0;pp.powerPoolGear=0;pp.imperial=false;pp.unyielding=false;pp.confront=false;
  pp.doubleDamage=false;pp.poolShowdown=0;pp.cantPlaySpells=false;pp.vaultsTax=0;pp.namiNextReady=false});
 if(p.legend.id==="annie"){
  for(let i=0;i<2;i++){const exh=p.runes.filter(r=>!r.ready);if(!exh.length)break;
   let dom=null;
   if(p.isAI)dom=exh[0].domain;
   else{const doms=[...new Set(exh.map(r=>r.domain))];
    dom=await askP(pi,`<h3>安妮傳奇（回合結束）</h3><p>讓最多兩枚符文活躍（${i+1}/2），留作打反應牌。</p><div class="acts">${doms.map(d=>`<button class="primary" onclick="answer('${d}')">${DOM[d]}符文活躍</button>`).join("")}<button onclick="answer(null)">不使用</button></div>`)}
   if(!dom)break;const r=p.runes.find(r=>!r.ready&&r.domain===dom);if(r)r.ready=true}
  log("安妮傳奇：回合結束活躍符文。")}
 if(p.targonReady){let c=0;p.runes.forEach(r=>{if(!r.ready&&c<p.targonReady){r.ready=true;c++}});
  p.targonReady=0;log("巨石峰：回合結束讓符文活躍。")}
 log(`${whoOf(p)}結束回合。`);render()}
let endTurnResolve=null;
function playerMain(pi){return new Promise(res=>{endTurnResolve=res;G.banner="";render()})}
window.endTurn=async function(pi){if(pi===undefined||pi===0)clearHandSel();
 if(onlineGuest()){onlineSend({t:"intent",act:"endTurn"});return}
 pi=pi||0;if(!endTurnResolve||busy||G.turn!==pi||G.phase!=="main")return;
 const p=P(pi),playable=p.hand.filter(id=>canAffordCard(p,CARDS[id])).length;
 const ready=p.units.filter(u=>u.ready).length;
 if(playable||ready){const v=await askP(pi,`<h3>結束回合？</h3><p>你仍有${playable?` <b>${playable} 張可打出的手牌</b>`:""}${playable&&ready?"及":""}${ready?` <b>${ready} 名活躍單位</b>未移動`:""}。確定要結束回合嗎？</p><div class="acts"><button class="gold" onclick="answer(true)">結束回合</button><button class="primary" onclick="answer(false)">繼續行動</button></div>`);
  if(!v)return}
 if(tutorial&&pi===0)tutorial.flags.ended=true;
 const r=endTurnResolve;endTurnResolve=null;G.banner="";selectedUnits.clear();r()};
window.playHand=async function(idx,pi,choice){
 /* 本機視角（包括線上客人）：撳手牌先揀牌升起，確認先出牌／傳 intent */
 if(pi===undefined||pi===0){selectHandCard(idx);return}
 const p=P(pi),id=p.hand[idx];if(!id)return;const card=CARDS[id];
 if(busy){showToastP(pi,"正在處理，請稍候");return}
 if(G.over){showToastP(pi,"對局已結束");return}
 if(G.turn!==pi||G.phase!=="main"){showToastP(pi,"對手正在行動，請稍候");return}
 if(choice!==undefined&&choice!==null){
  /* 線上客人已喺本機揀好目的地，房主直接驗證執行 */
  busy=true;try{
   if(choice==="hide")await hideCard(pi,id);
   else if(String(choice).startsWith("hide:"))
    await hideCard(pi,id,{bf:Number(String(choice).slice(5))});
   else if(String(choice).startsWith("loc:")){const l=String(choice).slice(4);
    await playCardFromHand(pi,id,{loc:l==="base"?"base":Number(l)})}
   else if(choice==="play")await playCardFromHand(pi,id,{});
  }finally{busy=false;render()}
  return}
 const cost=cardCost(p,card),pw=cardPowerCost(p,card),afford=canAffordCard(p,card);
 const canHide=card.timing.includes("hidden")&&[0,1,2].some(i=>G.bfs[i]&&G.bfs[i].controller===pi&&hiddenIds(p,i).length<(G.bfs[i].id==="ognbf278"?2:1));
 const locOpts=card.type==="unit"?playLocOptions(pi,card):null;
 const anyLoc=!locOpts||locOpts.some(o=>o.ok);
 let actsHtml;
 if(afford&&locOpts&&anyLoc){
  /* 單位：直接揀打出目的地；唔打得嘅戰場照顯示並寫明原因 */
  actsHtml=`<div class="locacts">${locOpts.map(o=>`<button class="${o.ok?"primary":""}" ${o.ok?`onclick="answer('loc:${o.loc}')"`:"disabled"}>打出到${o.label}（${cost}能量${pw?"+"+pw+"符能":""}）<span class="locsub">${o.ok?o.sub:o.reason}</span></button>`).join("")}
  ${canHide?`<button onclick="answer('hide')">暗藏到你控制的戰場<span class="locsub">付任意符能，之後免費以反應打出</span></button>`:""}
  <button onclick="answer(null)">取消</button></div>`}
 else{
  const acts=[];
  if(afford&&anyLoc)acts.push(`<button class="primary" onclick="answer('play')">打出（${cost}能量${pw?"+"+pw+"符能":""}）</button>`);
  if(canHide)acts.push(`<button onclick="answer('hide')">暗藏到戰場（付任意符能）</button>`);
  acts.push(`<button onclick="answer(null)">${(afford&&anyLoc)||canHide?"取消":"知道"}</button>`);
  actsHtml=`<div class="acts">${acts.join("")}</div>`}
 const v=await askP(pi,`<div class="confirmcard"><img src="${cardImg(card)}" alt="${esc(card.zh)} 真卡圖">
 <div><h3 style="margin:0">${esc(card.zh)}</h3><p class="mut" style="margin:4px 0">${esc(card.en)}・${domChips(card.domains)} ${card.type==="unit"?"單位・戰力"+card.might:card.type==="spell"?"法術":"裝備"}</p>
 <p style="margin:4px 0">${cardBadges(card)}</p><p style="line-height:1.65;margin:6px 0">${esc(card.text)}</p>
 ${legionHintHtml(p,card)}
 ${afford?`<p class="ok"><b>費用足夠</b>：${cost}能量${pw?" + "+pw+"符能":""}（活躍符文 ${readyRunes(p)} 張）</p>`
  :`<p class="err"><b>費用不足</b>：需要 ${cost}能量${pw?" + "+pw+"符能":""}，你目前有活躍符文 ${readyRunes(p)} 張${canHide?"；可以改為暗藏":""}。</p>`}
 ${afford&&locOpts&&!anyLoc?`<p class="err"><b>目前無合法打出位置</b>：${locOpts.map(o=>o.reason).filter(Boolean)[0]||""}</p>`:""}
 </div></div>${actsHtml}`);
 if(!v)return;busy=true;try{
  if(v==="hide")await hideCard(pi,id);
  else if(String(v).startsWith("loc:")){const l=String(v).slice(4);
   await playCardFromHand(pi,id,{loc:l==="base"?"base":Number(l)})}
  else await playCardFromHand(pi,id,{})}finally{busy=false;render()}};
window.playUndying=async function(pi){if(onlineGuest()){onlineSend({t:"intent",act:"playUndying"});return}
 pi=pi||0;if(busy||G.turn!==pi||G.phase!=="main")return;
 const p=P(pi);
 if(!p.trash.includes("unl025")||!legionReady(p)||!canPay(p,3,1,"Fury")){
  showToastP(pi,"不死軍團：需要軍團（本回合已打另一張牌）並支付3能量和狂怒符能");return}
 busy=true;try{p.trash.splice(p.trash.indexOf("unl025"),1);await pay(p,3,1,"Fury");
  p.playedThisTurn++;
  const locOpts=playLocOptions(pi,CARDS.unl025).filter(o=>o.ok);
  const loc=locOpts.length>1?await askP(pi,`<h3>不死軍團打出到邊？</h3><div class="locacts">${locOpts.map(o=>`<button class="primary" onclick="answer('${o.loc}')">打出到${o.label}</button>`).join("")}</div>`):"base";
  const undLoc=loc==="base"||loc===null||loc===undefined?"base":Number(loc);
  broadcastPlayFx(pi,CARDS.unl025,"unit",undLoc);
  await fxPlayFlight(pi,CARDS.unl025,{kind:"unit",loc:undLoc,label:"召喚",
   fromRect:playFromRect(pi,"unl025",{fromZone:"trash"})});
  await playUnit(pi,"unl025",undLoc,{fromZone:"trash",flew:true});
  await afterPlayCard(pi,CARDS.unl025);
  const l=loc==="base"||loc===null||loc===undefined?"base":Number(loc);
  if(typeof l==="number"&&bfUnits(l,opp(pi)).length)await showdown(pi,l);else await flushPendingConquers();
 }finally{busy=false;render()}};
window.playChampion=async function(pi){if(onlineGuest()){onlineSend({t:"intent",act:"playChampion"});return}
 pi=pi||0;if(busy||G.turn!==pi||G.phase!=="main")return;const p=P(pi);if(!p.championZone)return;
 const card=CARDS[p.championZone];
 if(!canAffordCard(p,card)){showToastP(pi,`費用不足：「${card.zh}」需要 ${cardCost(p,card)} 能量${cardPowerCost(p,card)?" + "+cardPowerCost(p,card)+" 符能":""}，活躍符文 ${readyRunes(p)} 張`);return}
 const locOpts=playLocOptions(pi,card);
 const v=await askP(pi,`<div class="confirmcard"><img src="${cardImg(card)}" alt="${esc(card.zh)} 真卡圖">
 <div><h3 style="margin:0">打出英雄「${esc(card.zh)}」去邊？</h3>
 <p style="line-height:1.65;margin:6px 0">${esc(card.text)}</p>
 ${legionHintHtml(p,card)}
 <p class="ok"><b>費用</b>：${cardCost(p,card)}能量${cardPowerCost(p,card)?" + "+cardPowerCost(p,card)+"符能":""}・戰力${card.might}</p></div></div>
 <div class="locacts">${locOpts.map(o=>`<button class="${o.ok?"primary":""}" ${o.ok?`onclick="answer('${o.loc}')"`:"disabled"}>打出到${o.label}<span class="locsub">${o.ok?o.sub:o.reason}</span></button>`).join("")}
 <button onclick="answer(null)">取消</button></div>`);
 if(v===null||v===undefined)return;
 busy=true;try{
  p.hand.push(p.championZone);const id=p.championZone;p.championZone=null;
  const ok=await playCardFromHand(pi,id,{loc:v==="base"?"base":Number(v),fromZone:"champion"});
  if(!ok){p.hand.splice(p.hand.indexOf(id),1);p.championZone=id}
 }finally{busy=false;render()}};
function moveDestsFor(units){if(!units.length)return[];
 /* Core Rules 144.3：多名單位可同時標準移動，目的地必須相同（144.3.a），
    起點不必相同（144.3.b）；基地→戰場 144.4.a、戰場→基地 144.4.b、
    有【遊走】才可戰場→戰場 144.4.c/810.1.b。逐名單位判定能否前往。 */
 const d=[];
 if(units.every(u=>typeof u.loc==="number"))d.push("base");
 bfIdxs().forEach(i=>{
  if(units.every(u=>u.loc==="base"||(typeof u.loc==="number"&&u.loc!==i&&(hasGanking(u)||G.bfs[i].id==="baronpit"))))d.push(i)});
 return d}
function moveDests(){return moveDestsFor([...selectedUnits].map(unitByUid).filter(Boolean))}
window.clearSelection=function(){selectedUnits.clear();render()};
window.moveSelected=async function(dest,pi,uids){
 if(onlineGuest()){onlineSend({t:"intent",act:"move",dest,uids:[...selectedUnits]});selectedUnits.clear();render();return}
 pi=pi||0;
 const units=(uids?uids.map(unitByUid):[...selectedUnits].map(unitByUid)).filter(u=>u&&u.owner===pi&&u.ready);
 if(busy||!units.length)return;
 dest=dest==="base"?"base":Number(dest);
 if(G.turn!==pi||G.phase!=="main"||!moveDestsFor(units).includes(dest)){showToastP(pi,"此位置無法移動");return}
 busy=true;if(!uids)selectedUnits.clear();render();
 try{await moveUnits(pi,units,dest)}finally{busy=false;render()}};
window.bfTap=function(e,i){if(e.target.closest(".ucard,button"))return;
 if(moveDests().includes(i)){moveSelected(i);return}
 if(selectedUnits.size){
  showToast("這組單位不可一起移動到此處：戰場單位須有【遊走】才可直接前往另一戰場，全部單位目的地須相同");return}
 showZoom("bf",G.bfs[i].id)};
window.baseTap=function(e){if(e.target.closest(".ucard,button"))return;
 if(moveDests().includes("base"))moveSelected("base")};
window.unitTap=function(uid){const u=unitByUid(uid);if(!u)return;
 if(u.owner!==0){showToast(`敵方「${unitName(u)}」戰力${might(u)}${u.damage?"・已傷"+u.damage:""}（長按查看卡）`);return}
 toggleUnit(uid)};
window.toggleUnit=function(uid){const u=unitByUid(uid);if(!u||u.owner!==0)return;
 if(busy){showToast("正在處理，請稍候");return}
 if(G.turn!==0||G.phase!=="main"){showToast("對手正在行動，請稍候");return}
 if(selectedUnits.has(uid))selectedUnits.delete(uid);
 else if(!u.ready){showToast(`「${unitName(u)}」休眠中，無法移動`);return}
 else{selectedUnits.add(uid);
  const cur=[...selectedUnits].map(unitByUid).filter(Boolean);
  if(cur.length>1&&!moveDestsFor(cur).length)
   showToast("這組單位無共同合法目的地：戰場單位須有【遊走】，才可連同基地單位一起前往另一戰場")}
 render()};
window.unitAbility=async function(uid,pi){if(onlineGuest()){onlineSend({t:"intent",act:"unitAbility",uid});return}
 pi=pi||0;if(busy||G.turn!==pi)return;const u=unitByUid(uid),p=P(pi);if(!u||u.owner!==pi)return;
 busy=true;try{await runCancelable(pi,unitName(u)+"異能",async()=>{
  if(u.cardId==="ogn111"&&u.ready){await heimerAbility(pi,u)}
  else if(FULL_ACT[u.cardId]&&FULL_ACT[u.cardId].unit){
   const act=FULL_ACT[u.cardId];
   if(act.can(pi,u))await act.run(pi,u);else log("異能條件未滿足："+act.label)}
  else if(hasFx(u,"viPump")&&p.trash.length){const id=p.trash.pop();p.mainDeck.unshift(id);
   u.temp=(u.temp||0)+1;log("菲艾回收棄牌區1張，戰力+1。");await onRecycle(pi)}
  else if(hasFx(u,"leeAscetic")&&u.ready){u.ready=false;await buffUnit(u)}
  else if(hasFx(u,"sett")&&u.buffs>0){await spendBuff(u);await tempMight(pi,u,4);log("賽特消耗增益，戰力+4。")}
  else if(typeof u.loc==="number"&&G.bfs[u.loc].id==="unlbf213"&&u.ready){
   u.ready=false;gainXP(pi,1);log("訓練場地：休眠單位獲得1經驗。")}
  else if(u.cardId==="unl160"&&typeof u.loc==="number"&&u.ready){
   u.ready=false;spawnToken(pi,"bird",u.loc);spawnToken(pi,"bird",u.loc);
   log("超柔軟魄羅在戰場打出兩名戰鷹。")}
  else if(hasFx(u,"udyr")&&u.buffs>0){await spendBuff(u);
   const t=await chooseUnit(pi,x=>x.owner!==pi&&typeof x.loc==="number","烏迪爾：對戰場敵方造成2傷");
   if(t)await dealDamage(t,2,pi,true)}
 })}finally{busy=false;render()}};
async function heimerAbility(pi,u){const p=P(pi);
 const options=[];
 p.gear.forEach(g=>{if(FULL_ACT[g.cardId]&&!FULL_ACT[g.cardId].unit)
  options.push({label:CARDS[g.cardId].zh+"："+FULL_ACT[g.cardId].label,run:async()=>{await withChain(()=>FULL_ACT[g.cardId].run(pi,g))}});
  else if(fxOps(CARDS[g.cardId],"gear").length)
  options.push({label:CARDS[g.cardId].zh+"異能",run:async()=>{await execOps(pi,fxOps(CARDS[g.cardId],"gear"),null)}})});
 p.units.forEach(x=>{if(x.uid!==u.uid&&FULL_ACT[x.cardId]&&FULL_ACT[x.cardId].unit)
  options.push({label:unitName(x)+"："+FULL_ACT[x.cardId].label,run:async()=>{await withChain(()=>FULL_ACT[x.cardId].run(pi,u))}})});
 if(p.legendReady)options.push({label:"傳奇異能（"+p.legend.zh+"）",run:async()=>{await legendAbility(pi)}});
 if(!options.length){log("黑默丁格無可複製的休眠異能。");return}
 let idx=p.isAI?0:await askP(pi,`<h3>黑默丁格・發明家</h3><p>休眠黑默丁格，使用一項友方休眠異能：</p><div class="acts">${options.map((o,i)=>`<button onclick="answer(${i})">${esc(o.label)}</button>`).join("")}<button onclick="answer(null)">取消</button></div>`);
 if(idx===null||idx===undefined)return;
 u.ready=false;await options[Number(idx)].run()}
window.useLegend=async function(pi){if(onlineGuest()){onlineSend({t:"intent",act:"useLegend"});return}
 pi=pi||0;const reactionLegend=["kaisa","ornn","darius","ezreal"].includes(P(pi).legend.id);if(busy||(!reactionLegend&&(G.turn!==pi||G.phase!=="main")))return;busy=true;try{await runCancelable(pi,"傳奇異能",()=>legendAbility(pi))}finally{busy=false;render()}};
window.equip=async function(gi,pi){if(onlineGuest()){onlineSend({t:"intent",act:"equip",gi});return}
 pi=pi||0;if(busy||G.turn!==pi||G.phase!=="main")return;busy=true;try{await equipGear(pi,P(pi).gear[gi],false)}finally{busy=false;render()}};
window.gearAbility=async function(gi,pi){if(onlineGuest()){onlineSend({t:"intent",act:"gearAbility",gi});return}
 pi=pi||0;const p=P(pi),g=p.gear[gi];
 const reactionSeal=g&&SEAL_DOMAINS[g.cardId];
 if(busy||(!reactionSeal&&(G.turn!==pi||G.phase!=="main")))return;
 if(!g)return;busy=true;try{await runCancelable(pi,CARDS[g.cardId].zh+"異能",()=>useGearAbility(pi,g))}finally{busy=false;render()}};
async function useGearAbility(pi,g){return withChain(()=>useGearAbilityInner(pi,g))}
async function useGearAbilityInner(pi,g){const p=P(pi),card=CARDS[g.cardId];
 const seals={ogn040:"Fury",ogn081:"Calm",ogn120:"Mind",ogn163:"Body",ogn204:"Chaos",ogn245:"Order"};
 if(seals[g.cardId]){if(!g.ready)return false;g.ready=false;
  p.powerPool[seals[g.cardId]]=(p.powerPool[seals[g.cardId]]||0)+1;
  log(`「${card.zh}」產生${DOM[seals[g.cardId]]}符能。`);return true}
 if(FULL_ACT[g.cardId]&&!FULL_ACT[g.cardId].unit){
  const act=FULL_ACT[g.cardId];
  if(!act.can(pi,g)){log("異能條件未滿足："+act.label);return false}
  if(!act.gearNoExhaust)g.ready=false;
  await act.run(pi,g);
  p.units.filter(u=>u.cardId==="sfd075").forEach(u=>{u.temp=(u.temp||0)+1});
  return true}
 if(g.ready&&fxOps(card,"gear").length){g.ready=false;
  await execOps(pi,fxOps(card,"gear"),null);
  p.units.filter(u=>u.cardId==="sfd075").forEach(u=>{u.temp=(u.temp||0)+1});
  return true}
 return false}
/* ===== AI ===== */
/* AI 增益法術分類：呢類牌只可以俾友方單位，唔可以當解場牌
   喺主階段/法術對決打俾敵方（實戰經驗 R-X48C5X2Y 同類）。 */
function isAiBuffSpell(id){const c=CARDS[id];if(!c)return false;
 return ["buff5","buff2draw","enGarde","giveAssault3","giveAssault2","block","dangerZone","siphon","combatExp","friendship","grimResolve","heroicCharge"].some(f=>c.fx.includes(f))
  ||["sfd001","sfd194","sfd196","ogs024","ogs008","ogn207","unl031","unl046","unl095","unl155"].includes(id)
  ||fxOps(c,"sp").some(o=>/^(tempAny|tempFriendly|buffFriendly|giveAssault|giveGanking|giveShieldTank)/.test(o))}
function aiCharmPlan(pi){
 /* AI 傾城進攻用法：將敵方基地單位拉入自己有單位駐守、且總戰力
    高過佢嘅戰場，開法術對決打贏佢（順便征服／守住戰場）。
    冇必勝把握就唔拉，唔好送對方入場得分。 */
 for(const bf of bfIdxs()){
  const mine=bfUnits(bf,pi),foes=bfUnits(bf,opp(pi));
  if(!mine.length||foes.length)continue;
  const total=mine.reduce((x,u)=>x+might(u,"def"),0);
  const cand=P(opp(pi)).units.filter(u=>u.loc==="base"&&might(u,"atk")<total)
   .sort((a,b)=>might(b,"atk")-might(a,"atk"))[0];
  if(cand)return{target:cand,dest:bf};
 }
 return null;
}
async function aiTurn(pi){if(typeof tutorial!=="undefined"&&tutorial&&tutorial.aiMode!=="full")
  return tutAiTurn(pi);
 const p=P(pi);await animSleep(260);
 const afford=id=>canAffordCard(p,CARDS[id]);
 let guard=0;
 while(guard++<14&&!G.over){
  const units=p.hand.filter(id=>CARDS[id].type==="unit"&&afford(id))
   .sort((a,b)=>((!legionReady(p)&&isLegionCard(CARDS[a]))-(!legionReady(p)&&isLegionCard(CARDS[b])))||CARDS[a].energy-CARDS[b].energy);
  const champ=p.championZone&&afford(p.championZone)?p.championZone:null;
  let pick=units[0];
  if(champ&&(!pick||CARDS[champ].energy<=readyRunes(p)))pick=champ;
  if(!pick)break;
  if(difficulty==="easy"&&Math.random()<0.25)break;
  const controlled=[0,1].filter(i=>G.bfs[i].controller===pi);
  const locs=legalPlayLocs(pi,CARDS[pick]);if(!locs.length)break;
  const preferred=controlled.length&&bfUnits(controlled[0],pi).length<2?controlled[0]:"base";const loc=locs.includes(preferred)?preferred:locs[0];
  let ok;
  if(pick===champ){p.hand.push(champ);p.championZone=null;
   ok=await playCardFromHand(pi,champ,{loc});
   if(!ok){p.hand.splice(p.hand.indexOf(champ),1);p.championZone=champ;break}}
  else ok=await playCardFromHand(pi,pick,{loc});
  if(!ok)break;
  render();await animSleep(260)}
 /* 打裝備 */
 guard=0;
 while(guard++<4){const g=p.hand.find(id=>CARDS[id].type==="gear"&&afford(id));
  if(!g)break;const ok=await playCardFromHand(pi,g,{});if(!ok)break;render();await animSleep(230)}
 for(const g of[...p.gear])if(!g.attached&&p.units.length&&isEquipment(CARDS[g.cardId]))
  await equipGear(pi,g,false);
 for(const g of[...p.gear])await useGearAbility(pi,g);
 for(const u of[...p.units]){
  if(FULL_ACT[u.cardId]&&FULL_ACT[u.cardId].unit&&FULL_ACT[u.cardId].can(pi,u))
   await withChain(()=>FULL_ACT[u.cardId].run(pi,u));
  if(u.cardId==="ogn111"&&u.ready)await heimerAbility(pi,u)}
 await legendAbility(pi);
 if(p.trash.includes("unl025")&&legionReady(p)&&canPay(p,3,1,"Fury")){
  p.trash.splice(p.trash.indexOf("unl025"),1);await pay(p,3,1,"Fury");
  p.playedThisTurn++;await playUnit(pi,"unl025","base",{});
  await afterPlayCard(pi,CARDS.unl025);log("AI 軍團：由棄牌區打出不滅軍團。")}
 /* 法術：解場優先，其次其他打得起嘅法術。增益法術（先發制人等）
    留返法術對決先用，主階段唔好亂打（更加唔可以俾敵方單位）；
    傾城只喺戰場有敵方單位時先打，拉佢返基地，唔好將基地敵方
    單位送入戰場俾對方得分。 */
 guard=0;
 while(guard++<5&&!G.over){
  const spells=p.hand.filter(id=>CARDS[id].type==="spell"&&afford(id)&&
   !["ogn080","sfd045","sfd136","ogn082"].includes(id)&&
   !CARDS[id].fx.some(f=>f.startsWith("counter"))&&!CARDS[id].fx.includes("riposte")&&
   !isAiBuffSpell(id)&&
   !(fxOps(CARDS[id],"sp").includes("moveEnemyBase")&&
     !allUnits().some(u=>u.owner!==pi&&typeof u.loc==="number")&&!aiCharmPlan(pi)));
  if(!spells.length)break;
  const enemies=allUnits().filter(u=>u.owner!==pi&&typeof u.loc==="number");
  const removal=spells.find(id=>!isAiBuffSpell(id)&&((FULL_SPELL[id]&&!["ogs011","ogs020","ogs015","ogs024","sfd163"].includes(id))||CARDS[id].fx.some(f=>
   ["dmgBF3","dmgAny5","killBFdraw2","cull","bounceBF"].includes(f))||
   fxOps(CARDS[id],"sp").some(o=>/^(dmgBF|dmgAny|kill|bounce|stun)/.test(o))));
  const pick=removal&&(enemies.length||difficulty==="hard")?removal:
   spells.find(id=>!CARDS[id].timing.includes("reaction"));
  if(!pick)break;
  const charmPlan=fxOps(CARDS[pick],"sp").includes("moveEnemyBase")?aiCharmPlan(pi):null;
  const target=charmPlan?charmPlan.target:enemies.sort((a,b)=>might(b)-might(a))[0];
  const before=p.hand.length;
  await playCardFromHand(pi,pick,{target});
  if(p.hand.length>=before&&p.hand.includes(pick))break;
  render();await animSleep(260)}
 const hid=p.hand.find(id=>CARDS[id].timing.includes("hidden"));
 if(hid&&bfIdxs().some(i=>G.bfs[i].controller===pi&&hiddenIds(p,i).length<1)&&canPay(p,0,1,"any"))
  await hideCard(pi,hid);
 await aiMove(pi);
 guard=0;
 while(guard++<6){const units=p.hand.filter(id=>CARDS[id].type==="unit"&&afford(id))
   .sort((a,b)=>((!legionReady(p)&&isLegionCard(CARDS[a]))-(!legionReady(p)&&isLegionCard(CARDS[b])))||CARDS[a].energy-CARDS[b].energy);
  if(!units.length)break;
  const ok=await playCardFromHand(pi,units[0],{loc:"base"});
  if(!ok)break;render();await animSleep(230)}
 log("AI 結束主階段。");render();await animSleep(260)}
async function aiMove(pi){const p=P(pi);
 for(let bf=0;bf<G.bfs.length;bf++){if(G.over)return;
  const readyBase=p.units.filter(u=>u.ready&&u.loc==="base");
  const gankers=p.units.filter(u=>u.ready&&typeof u.loc==="number"&&u.loc!==bf&&hasGanking(u));
  /* 144.3.b 起點不必相同：基地單位＋有遊走的戰場單位可同一移動一起進攻 */
  const groups=[readyBase,...[...new Set(gankers.map(u=>u.loc))].map(loc=>gankers.filter(u=>u.loc===loc)),[...readyBase,...gankers]].filter(a=>a.length);
  if(!groups.length)continue;
  const defenders=bfUnits(bf,opp(pi));const mine=bfUnits(bf,pi);
  if(mine.length&&!defenders.length)continue;
  const defTotal=defenders.reduce((s,u)=>s+might(u,"def"),0);
  const candidates=groups.map(source=>{
   const sorted=[...source].sort((a,b)=>might(a,"atk")-might(b,"atk"));
   let group=[],sum=mine.reduce((s,u)=>s+might(u,"atk"),0);
   for(const u of sorted){group.push(u);sum+=might(u,"atk");if(!defenders.length||sum>defTotal)break}
   const abandons=group.some(u=>typeof u.loc==="number"&&G.bfs[u.loc].controller===pi&&bfUnits(u.loc,pi).length===1);
   return {group,sum,abandons}
  }).sort((a,b)=>(b.sum>defTotal)-(a.sum>defTotal)||a.abandons-b.abandons||a.group.length-b.group.length||b.sum-a.sum);
  const {group,sum}=candidates[0];
  const scoreRace=p.score>=6||P(opp(pi)).score>=6;
  const should=!defenders.length||sum>defTotal||(scoreRace&&sum>=defTotal)||difficulty==="easy"&&Math.random()<0.4;
  if(should&&group.length){await moveUnits(pi,group,bf);render();await animSleep(300)}}}
async function aiShowdown(pi,bf){const p=P(pi);
 const tutSD=typeof tutorial!=="undefined"&&tutorial&&tutorial.aiMode!=="full";
 if(tutSD&&!(typeof tutLevel==="function"&&tutLevel()&&tutLevel().aiShowdown))return false;
 if(!tutSD&&difficulty==="easy"&&Math.random()<0.6)return false;
 const mine=bfUnits(bf,pi),theirs=bfUnits(bf,opp(pi));
 const myTotal=mine.reduce((s,u)=>s+might(u,"atk"),0);
 const theirTotal=theirs.reduce((s,u)=>s+might(u,"def"),0);
 const cards=playableInShowdown(pi);
 const buff=cards.find(id=>isAiBuffSpell(id));
 if(buff&&mine.length&&theirs.length&&myTotal<=theirTotal&&myTotal+3>theirTotal){
  const before=p.playedThisTurn;return !!(await playCardFromHand(pi,buff,{target:mine[0],bf}))||p.playedThisTurn>before}
 if(cards.includes("ogs020")&&mine.length&&myTotal<=theirTotal){
  const before=p.playedThisTurn;return !!(await playCardFromHand(pi,"ogs020",{bf}))||p.playedThisTurn>before}
 const removal=cards.find(id=>!isAiBuffSpell(id)&&((FULL_SPELL[id]&&!["ogs011","ogs020","ogs015","sfd163"].includes(id))||["dmgBF3","dmgBF4draw","killBFdraw2","bounceBF","bounceSmall","debuff4","debuff2","stupefy"].some(f=>CARDS[id].fx.includes(f))));
 if(removal&&theirs.length){const t=theirs.sort((a,b)=>might(b)-might(a))[0];
  const before=p.playedThisTurn;return !!(await playCardFromHand(pi,removal,{target:t,bf}))||p.playedThisTurn>before}
 const hidden=flippableHidden(pi);
 if(hidden.length&&theirs.length){await playHidden(pi,hidden[0].bf,hidden[0].id);return true}
 const ambush=cards.find(id=>CARDS[id].fx.includes("ambush"));
 if(ambush&&theirs.length&&myTotal<=theirTotal){
  const before=p.playedThisTurn;return !!(await playCardFromHand(pi,ambush,{loc:bf,showdownBF:bf}))||p.playedThisTurn>before}
 const champAmb=championInShowdown(pi);
 if(champAmb&&CARDS[champAmb].fx.includes("ambush")&&theirs.length&&myTotal<=theirTotal){
  const before=p.playedThisTurn;return !!(await playChampionInShowdown(pi,bf))||p.playedThisTurn>before}
 return false}
/* ===== 牌組驗證 / 匯出入 ===== */
function validateDeck(d){const errs=[];const legend=LEGENDS[d.legend];if(!legend)errs.push("未選擇傳奇");
 const total=deckCount(d);if(total<40)errs.push(`主牌堆 ${total}/40（至少40張，含指定英雄）`);
 const champ=CARDS[d.champion];
 if(!champ)errs.push("未選擇指定英雄");
 else if(legend&&!champ.tags.includes(legend.champ))errs.push(`指定英雄必須是 ${legend.champ}`);
 if(champ&&!(d.cards[d.champion]>=1))errs.push("指定英雄須計入主牌堆40張之內");
 let sig=0;
 Object.entries(d.cards).forEach(([id,n])=>{const c=CARDS[id];if(!c){errs.push("未知卡 "+id);return}
  if(n>3)errs.push(`「${c.zh}」${n}張，超過上限3張`);
  if(c.fx.includes("unique1")&&n>1)errs.push(`「${c.zh}」獨特，牌組限1張`);
  if(c.fx.includes("signature")&&legend&&!c.tags.includes(legend.champ))errs.push(`專屬卡「${c.zh}」不屬於 ${legend.champ}`);
  if(legend&&!c.domains.every(x=>legend.domains.includes(x)))errs.push(`「${c.zh}」流派不符合傳奇`);
  if(isBannedCard(c))errs.push(`「${c.zh}」是禁卡（繁中第二賽季禁卡表），構築賽不可用`);
  if(!inEnvCard(c))errs.push(cardEnvHint(c));
  if(c.fx.includes("signature"))sig+=n});
 if(legend&&!inEnvLegend(legend))errs.push(`傳奇「${legend.zh}」是${legend.set}傳奇，${envName()}不可用`);
 d.bfs.forEach(id=>{if(isBannedBF(BFS[id]))errs.push(`戰場「${BFS[id].zh}」是禁卡（繁中第二賽季禁卡表），構築賽不可用`);
  if(!inEnvBF(BFS[id]))errs.push(`戰場「${BFS[id].zh}」是${BFS[id].set}戰場，${envName()}不可用`)});
 /* 副牌（Side Deck）：最多10張，僅可放入主牌類型（單位/法術/裝備，
    唔可以放符文/傳奇/戰場）；主+副同名合共最多3張（獨特1張），
    流派、專屬、禁卡、環境規則同主牌堆一樣 */
 const side=d.side||{};
 const sideTotal=Object.values(side).reduce((a,b)=>a+b,0);
 if(sideTotal>10)errs.push(`副牌 ${sideTotal}/10（最多10張）`);
 Object.entries(side).forEach(([id,n])=>{const c=CARDS[id];
  if(!c){errs.push("副牌有未知卡 "+id+"（副牌僅可放入單位/法術/裝備）");return}
  if((d.cards[id]||0)+n>3)errs.push(`「${c.zh}」主牌+副牌合共 ${(d.cards[id]||0)+n}張，超過上限3張`);
  if(c.fx.includes("unique1")&&(d.cards[id]||0)+n>1)errs.push(`「${c.zh}」獨特，主牌+副牌合共限1張`);
  if(c.fx.includes("signature")&&legend&&!c.tags.includes(legend.champ))errs.push(`副牌專屬卡「${c.zh}」不屬於 ${legend.champ}`);
  if(legend&&!c.domains.every(x=>legend.domains.includes(x)))errs.push(`副牌「${c.zh}」流派不符合傳奇`);
  if(isBannedCard(c))errs.push(`副牌「${c.zh}」是禁卡（繁中第二賽季禁卡表），構築賽不可用`);
  if(!inEnvCard(c))errs.push("副牌"+cardEnvHint(c));
  if(c.fx.includes("signature"))sig+=n});
 if(sig>3)errs.push("專屬卡總數（主牌+副牌）超過3張");
 const runeTotal=Object.values(d.runes).reduce((a,b)=>a+b,0);
 if(runeTotal!==12)errs.push(`符文 ${runeTotal}/12（剛好12張）`);
 Object.keys(d.runes).forEach(r=>{if(legend&&!legend.domains.includes(r))errs.push("符文流派不符合傳奇")});
 if(d.bfs.length!==3||new Set(d.bfs).size!==3)errs.push("戰場須剛好3張且名稱不同");
 return errs}
function deckCode(d){return btoa(unescape(encodeURIComponent(JSON.stringify(d))))}
function parseDeckCode(s){try{return JSON.parse(decodeURIComponent(escape(atob(s.trim()))))}catch(e){return null}}
/* ===== 教學模式（同正常模式分開：只有 10 關，易大師做教練） =====
每一關都係用真戰鬥畫面＋真規則引擎跑嘅劇本情境：手牌、符文、單位位置同
陪練對手嘅行動都預先排好，玩家照正常操作（打牌、移動、對決、反應），
教練 overlay 只係提示目標同下一步，唔改戰鬥畫面版面。
進度存本機（同牌組儲存分開嘅 key），順序解鎖、完成咗可以重玩；
教學唔影響正常模式嘅環境、牌組庫同連線。 */
const TUT_KEY="fu-wen-zhan-chang-lian-xi:tutorial:v3"; /* v3: 教學進度重置，舊 v1/v2 進度唔再讀 */
let tutorial=null,tutTimer=null,tutCoachMin=false;
let tutProgress={done:[]};
function tutLoadProgress(){try{const raw=lsGet(TUT_KEY);
if(raw){const d=JSON.parse(raw);
if(d&&Array.isArray(d.done)){tutProgress.done=[...new Set(d.done.filter(n=>Number.isInteger(n)&&n>=0&&n<TUT_LEVELS.length))];return}}
}catch(e){}}
function tutSaveProgress(){lsSet(TUT_KEY,JSON.stringify({done:tutProgress.done,savedAt:Date.now()}))}
tutLoadProgress();
function tutUnlocked(i){return i===0||tutProgress.done.includes(i-1)||tutProgress.done.includes(i)}
function tutDoneCount(){return tutProgress.done.length}
function tutYiDeck(){return PRESETS.find(d=>d.legend==="masteryi")}
function tutOppDeck(){return PRESETS.find(d=>d.legend==="garen")}
function tutDeck(topDraws){const filler=Array(24).fill("stalwart");
return[...filler,...[...(topDraws||[])].reverse()]}
function tutRuneDeck(top){const filler=["Calm","Body","Calm","Body","Calm","Body","Calm","Body","Calm","Body"];
return[...filler,...[...(top||[])].reverse()]}
function tutUnit(pi,cardId,loc,ready,opts){opts=opts||{};
const u={uid:uidSeq++,cardId,owner:pi,loc,ready:ready!==false,damage:0,buffs:opts.buffs||0,
temp:0,equip:0,stunned:false,movesThisTurn:0,temporary:false};
P(pi).units.push(u);return u}
function tutResetPlayer(pi,cfg){const p=P(pi);cfg=cfg||{};
p.score=cfg.score||0;p.hand=[...(cfg.hand||[])];p.mainDeck=tutDeck(cfg.draws);
p.trash=[...(cfg.trash||[])];p.units=[];p.gear=[];p.hidden={};p.banished=[];
p.championZone=cfg.champion===undefined?(pi===0?"ogs004":"ogs013"):cfg.champion;
p.runes=(cfg.runes||[]).map(r=>({domain:r[0],ready:r[1]!==false}));
p.runeDeck=tutRuneDeck(cfg.runeTop);p.legendReady=true;p.gold=0;p.goldExh=0;
p.energyPool=0;p.energyPoolSpell=0;p.powerPool={};p.powerPoolSpell=0;p.powerPoolGear=0;
p.scoredBF=new Set();p.conqueredThisTurn=new Set();p.playedThisTurn=0;
p.discardedThisTurn=false;p.xp=0;p.turnsTaken=0;p.firstBeginningDone=true;
p.cantPlay=false;p.cantPlaySpells=false;p.nextSpellDiscount=0;p.nextSpellBonus=0;
p.nextUnitReady=false;p.unitsEnterReady=false;p.extraTurns=0;p.displayName=cfg.name||p.displayName}
function tutSetup(cfg){cfg=cfg||{};
newGame(tutYiDeck(),tutOppDeck(),{names:["你","陪練蓋倫"]});
G.bfs=[{id:"ognbf277",controller:cfg.bf0===undefined?null:cfg.bf0},
{id:"ognbf278",controller:cfg.bf1===undefined?null:cfg.bf1}];
G.victory=8;G.turn=0;G.first=0;G.turnNo=1;G.phase="setup";G.combat=null;
G.pendingConquer=[];G.log=[];
tutResetPlayer(0,cfg.me);tutResetPlayer(1,cfg.opp);
if(cfg.units)cfg.units();
log("<b>教學關卡開始</b>：請按照易大師的提示完成任務。");
render()}
/* 章節式教學：易大師收徒 storyline，7 章 21 課，由淺入深；
第四章成章專講法術對決（焦點傳遞／行動反應／雙方傳遞／暗藏翻開）。
每課都係真戰鬥畫面＋真規則引擎嘅劇本情境，陪練蓋倫行動預先排好；
進度存本機（v2 key，自動繼承舊十關進度），順序解鎖、完成可重玩，
唔影響正常模式嘅環境、牌組庫同連線。完成一章升一級弟子稱號。 */
const TUT_RANKS=["入門弟子","練劍弟子","守陣弟子","悟劍弟子","破招弟子","鑄劍弟子","親傳弟子","無極傳人"];
const TUT_CHAPTERS=[
{id:"ch1",title:"第一章・踏入道場",sub:"認識戰場、回合流程、符文",
story:"易大師在無極道場迎接你。蓋倫將擔任陪練，與你一起熟悉戰場。",
lessons:[
{id:"setup",title:"開局與調度",sub:"傳奇、指定英雄與起手調度",mulligan:true,
yi:"「選擇起手牌時，先想想第一回合能打出甚麼。」",
intro:["雙方各有一張傳奇及一名指定英雄，並各自提供一個戰場。一般對局的獲勝目標為 8 分。", "起手抽 4 張牌，最多可將 2 張放到一旁。補抽相同數量後，再將換出的牌放到主牌堆底。", "建議換出「嬉鬧幽靈」及「西風聖鳥」，保留可以立即打出的低費用單位。"],
objective:"完成調度 → 在基地打出單位 → 結束回合",
setup(){tutSetup({me:{hand:["stalwart","clockwork","playful","ogs005"],draws:["enGarde","meditation","stalwart"],runeTop:["Calm","Body"]},
opp:{hand:[],draws:["daringPoro"],runeTop:["Body","Order"]}})},
steps:[
{text:"選擇最多兩張牌進行調度，也可以保留全部手牌。",
done:()=>!!(tutorial&&tutorial.flags.mulligan)},
{text:"選取「堅毅普羅」或「發條管理員」，在基地打出。",
hl:".hcard2.playable",done:()=>P(0).units.some(u=>["stalwart","clockwork"].includes(u.cardId)&&u.loc==="base")},
{text:"單位以休眠狀態進場。請選擇「結束回合」，等待下一回合開始。",
hl:".endturn",done:()=>!!(tutorial&&tutorial.flags.ended&&G.turn===0&&G.phase==="main")}]},
{id:"turnflow",title:"回合流程",sub:"起始階段、主階段與回合結束",
yi:"「觀察回合開始時的變化，便能掌握行動的節奏。」",
intro:["回合開始時，喚醒己方單位和符文，結算據守得分，再導引符文及抽牌。", "本回合，你的普羅和兩枚符文已恢復活躍，另外導引了兩枚符文，並抽了一張牌。", "主階段可以自行安排出牌及移動順序。「發條管理員」進場時，可額外支付止靜符能抽一張牌。"],
objective:"觀察回合開始時的變化 → 在基地打出發條管理員 → 結束回合",
setup(){tutSetup({me:{hand:["clockwork"],draws:["stalwart","meditation"],runes:[["Calm",false],["Body",false]],runeTop:["Calm","Body"]},
opp:{hand:[],draws:["daringPoro"],runeTop:["Body","Order"]},
units(){tutUnit(0,"stalwart","base",false)}})},
steps:[
{text:"觀察普羅和符文恢復活躍，並等待導引及抽牌完成。",
done:()=>G.phase==="main"&&P(0).units.some(u=>u.cardId==="stalwart"&&u.ready)&&P(0).hand.length>=2},
{text:"在基地打出「發條管理員」。你可以選擇是否額外支付止靜符能抽牌。",
hl:".hcard2.playable",done:()=>P(0).units.some(u=>u.cardId==="clockwork"&&u.loc==="base")},
{text:"選擇「結束回合」。蓋倫的回合結束後，你將再次進入起始階段。",
hl:".endturn",done:()=>!!(tutorial&&tutorial.flags.ended&&G.turn===0&&G.phase==="main"&&G.turnNo>=2)}]},
{id:"runes",title:"符文：能量與符能",sub:"導引、休眠與回收符文",
yi:"「能量與符能是兩種不同的資源。」",
intro:["通常每回合導引兩枚符文，後手玩家在第一回合導引三枚。", "休眠一枚符文可產生一點能量。休眠的符文會留在場上，下回合可再次喚醒。", "回收符文可產生對應流派的符能。回收後，該符文會回到符文牌堆底。"],
objective:"支付 5 能量及 1 止靜符能 → 在基地打出易大師・沉靜冥思",
setup(){tutSetup({me:{hand:["ogs004","stalwart"],draws:["confront","meditation"],
runes:[["Calm",false],["Calm",false],["Body",false],["Body",false]],runeTop:["Calm","Body"]},
opp:{hand:[],draws:["daringPoro"],runeTop:["Body","Order"]}})},
steps:[
{text:"等待四枚符文恢復活躍，並再導引兩枚。",
done:()=>G.phase==="main"&&(P(0).runes.length>=6||P(0).units.some(u=>u.cardId==="ogs004"))},
{text:"選取手牌「易大師・沉靜冥思」，在基地打出。留意支付能量及回收符文後的變化。",
hl:".hcard2.playable",done:()=>P(0).units.some(u=>u.cardId==="ogs004")}]}]},
{id:"ch2",title:"第二章・出牌、移動與得分",sub:"休眠進場、征服、據守",
story:"易大師帶你來到戰場，示範如何部署、征服與據守。",
lessons:[
{id:"enter",title:"打出單位與休眠進場",sub:"休眠進場與下一回合的移動",
yi:"「新加入的單位通常需要時間準備。」",
intro:["你可以將單位打出至基地或己方控制的戰場。一般情況下，不能直接打入中立戰場。", "單位通常以休眠狀態進場。灰色橫置的單位無法進行一般移動。", "下一回合開始時，普羅會恢復活躍。屆時便可派牠前往「暗巷酒館」。"],
objective:"在基地打出堅毅普羅 → 結束回合 → 下一回合征服暗巷酒館",
setup(){tutSetup({me:{hand:["stalwart"],draws:["clockwork","meditation"],runes:[["Calm",false],["Body",false]],runeTop:["Calm","Body"]},
opp:{hand:[],draws:["daringPoro"],runeTop:["Body","Order"]}})},
steps:[
{text:"選取「堅毅普羅」，在基地打出。",
hl:".hcard2.playable",done:()=>P(0).units.some(u=>u.cardId==="stalwart"&&u.loc==="base"&&!u.ready)},
{text:"普羅正在休眠。請結束回合，等待牠恢復活躍。",
hl:".endturn",done:()=>!!(tutorial&&tutorial.flags.ended&&G.turn===0&&G.phase==="main"&&(P(0).units.some(u=>u.ready)||bfUnits(0,0).length>0))},
{text:"選取普羅，移動至左方的「暗巷酒館」。本課會自動傳遞焦點。",
hl:".ucard.canact",done:()=>G.bfs[0].controller===0&&P(0).score>=1}]},
{id:"playunit",title:"活躍進場：迎敵之息",sub:"先施放法術，再打出單位",
yi:"「出牌的先後次序，往往決定了進攻的時機。」",
intro:["「迎敵之息」是行動法術。施放後抽一張牌，本回合隨後打出的單位會以活躍狀態進場。", "這個效果不會喚醒已在場上休眠的單位，因此必須先施放法術。"],
objective:"先施放迎敵之息 → 在基地打出堅毅普羅 → 征服暗巷酒館",
setup(){tutSetup({me:{hand:["confront","stalwart"],draws:["clockwork","meditation","enGarde"],
runes:[["Calm",false],["Body",false]],runeTop:["Calm","Body"]},
opp:{hand:[],draws:["daringPoro"],runeTop:["Body","Order"]}})},
steps:[
{text:"施放「迎敵之息」，抽一張牌。",
hl:".hcard2.playable",done:()=>P(0).trash.includes("confront")},
{text:"在基地打出「堅毅普羅」，確認牠以活躍狀態進場。",
hl:".hcard2.playable",done:()=>P(0).units.some(u=>u.cardId==="stalwart"&&u.loc==="base"&&u.ready)},
{text:"將普羅移至左方的「暗巷酒館」，完成征服。",
hl:".ucard.canact",done:()=>G.bfs[0].controller===0&&P(0).score>=1}]},
{id:"conquer",title:"移動與征服",sub:"移動、對決與取得控制權",
yi:"「選擇目的地之前，先確認戰場的控制權。」",
intro:["活躍單位可從基地移至戰場，或從戰場返回基地。一般移動會使單位休眠。", "進入中立戰場也會引發法術對決。雙方連續傳遞焦點後，若只有你的單位留在場上，便可征服戰場。", "本課會自動傳遞焦點。第四章將由你親自決定是否出牌。"],
objective:"選取基地的堅毅普羅 → 征服暗巷酒館並獲得 1 分",
setup(){tutSetup({me:{hand:["meditation"],draws:["enGarde","clockwork"],
runes:[["Calm",false],["Body",false]],runeTop:["Calm","Body"]},
opp:{hand:[],draws:["daringPoro"],runeTop:["Body","Order"]},
units(){tutUnit(0,"stalwart","base",false)}})},
steps:[
{text:"選取基地中已恢復活躍的「堅毅普羅」。",
hl:".ucard.canact",done:()=>selectedUnits.size>0||bfUnits(0,0).length>0},
{text:"移動至左方的「暗巷酒館」，等待對決結算後取得 1 分。",
done:()=>G.bfs[0].controller===0&&P(0).score>=1}]},
{id:"hold",title:"據守得分",sub:"據守與增援",
yi:"「征服戰場只是第一步，接下來要守住它。」",
intro:["在你的回合開始時，若仍控制該戰場，便會因據守而獲得 1 分。", "同一回合內，你在同一戰場最多只能獲得一次戰場分數。", "你可以直接將單位打出至己方控制的戰場，無須先在基地部署。"],
objective:"據守暗巷酒館獲得 1 分 → 將御水者打出至暗巷酒館",
setup(){tutSetup({bf0:0,me:{hand:["wielder"],draws:["clockwork","meditation"],
runes:[["Calm",false],["Body",false]],runeTop:["Body","Calm"]},
opp:{hand:[],draws:["daringPoro"],runeTop:["Body","Order"]},
units(){tutUnit(0,"stalwart",0,false)}})},
steps:[
{text:"等待據守結算。普羅守住了「暗巷酒館」，你獲得 1 分。",
done:()=>P(0).score>=1&&G.phase==="main"},
{text:"選取「御水者」，直接打出至左方的「暗巷酒館」。",
hl:".hcard2.playable",done:()=>bfUnits(0,0).some(u=>u.cardId==="wielder")&&P(0).score===1}]}]},
{id:"ch3",title:"第三章・戰鬥與傷害",sub:"總戰力、同時傷害、防守撤退",
story:"蓋倫準備進攻。請先計算雙方的戰力，再決定如何分配傷害。",
lessons:[
{id:"combat",title:"總戰力與同時傷害",sub:"總戰力、坦克與致命傷害",
yi:"「戰鬥時，雙方會同時造成傷害。」",
intro:["雙方分別將己方總戰力轉為戰鬥傷害，再分配給敵方單位。傷害達到戰力的單位會被消滅。", "優先分配傷害給具有「坦克」的單位。分配足以致命的傷害後，才能選擇下一個目標。", "易大師的戰力為 7，嬉鬧幽靈為 5，合共 12。對方兩名單位的防守戰力合共 6。"],
objective:"選取易大師及嬉鬧幽靈 → 一同進攻暗巷酒館 → 優先分配傷害給日輝守衛",
setup(){tutSetup({bf0:1,me:{hand:["enGarde"],draws:["meditation","clockwork"],
runes:[["Calm",false],["Body",false]],runeTop:["Calm","Body"]},
opp:{hand:[],draws:["honest"],runes:[["Body",true],["Order",true]],runeTop:["Body","Order"]},
units(){tutUnit(0,"ogs009","base",false,{buffs:1});tutUnit(0,"playful","base",false);
tutUnit(1,"sunlit",0,true);tutUnit(1,"daringPoro",0,true)}})},
steps:[
{text:"依次選取「易大師・精湛」及「嬉鬧幽靈」，兩者必須一同移動。",
hl:".ucard.canact",done:()=>selectedUnits.size===2||tutorial.flags.pair},
{text:"進攻左方的「暗巷酒館」。本課自動傳遞焦點，請先向「日輝守衛」分配傷害，再選擇「大膽普羅」。",
done:()=>G.bfs[0].controller===0&&bfUnits(0,1).length===0&&P(0).score>=1}]},
{id:"defend",title:"防守、撤退與控制權",sub:"防守戰力與控制權",
yi:"「防守時，留意只有一名友方單位的戰場。」",
intro:["堅毅普羅的基礎戰力為 2。「堅守」提供 1 點防守戰力，易大師的傳奇能力再為獨自防守的單位提供 2 點。", "本次防守戰力為 5，對方的進攻戰力為 3。防守方仍有單位存活時，倖存的進攻單位必須撤回基地。"],
objective:"結束回合 → 分配傷害並守住暗巷酒館 → 等待下一回合據守得分",
setup(){tutSetup({bf0:0,me:{hand:["meditation"],draws:["enGarde","clockwork"],
runes:[["Calm",false],["Body",false]],runeTop:["Calm","Body"]},
opp:{hand:[],draws:["honest"],runes:[["Body",true],["Order",true]],runeTop:["Body","Order"]},
units(){tutUnit(0,"stalwart",0,false);tutUnit(1,"daringPoro","base",true)}})},
ai:async function(){const p=P(1);
if(!tutorial.flags.atk){tutorial.flags.atk=true;
const poro=p.units.find(u=>u.cardId==="daringPoro");
if(poro){log("蓋倫派大膽普羅進攻暗巷酒館，進攻方先取得焦點。");
await moveUnits(1,[poro],0);render();return}}
log("蓋倫不再行動，結束本回合。")},
fail:()=>P(0).trash.includes("stalwart"),
failText:"堅毅普羅未能守住戰場。請保留防守單位，等待對方進攻。",
steps:[
{text:"選擇「結束回合」，讓蓋倫派出大膽普羅進攻。",
hl:".endturn",done:()=>!!(tutorial&&tutorial.flags.ended)},
{text:"本課會自動傳遞焦點。將 5 點防守傷害分配給「大膽普羅」。",
done:()=>P(1).trash.includes("daringPoro")&&G.bfs[0].controller===0&&P(0).units.some(u=>u.cardId==="stalwart")},
{text:"普羅成功防守。請等待下一回合開始，結算據守分數。",
done:()=>G.turn===0&&G.phase==="main"&&G.turnNo>=2&&P(0).score>=2}]},
{id:"buff",title:"增益與戰力計算",sub:"增益指示物與臨時戰力",
yi:"「卡面上的數值只是基礎戰力。」",
intro:["每個增益指示物提供 1 點戰力。法術的臨時加成則依卡牌指定的期限結束。", "「紀律」使一名單位本回合獲得 2 點戰力，並讓你抽一張牌。", "御水者的基礎戰力為 2，受「紀律」強化後為 4，單獨進攻時再增加 2 點。"],
objective:"對御水者施放紀律 → 征服暗巷酒館",
setup(){tutSetup({me:{hand:["discipline"],draws:["meditation","clockwork"],
runes:[["Calm",false],["Body",false]],runeTop:["Calm","Body"]},
opp:{hand:[],draws:["honest"],runeTop:["Body","Order"]},
units(){tutUnit(0,"wielder","base",false)}})},
steps:[
{text:"施放「紀律」，選擇「御水者」作為目標，並抽一張牌。",
hl:".hcard2.playable",done:()=>P(0).trash.includes("discipline")},
{text:"將御水者移至左方的「暗巷酒館」。單獨進攻時，戰力將達到 6。",
hl:".ucard.canact",done:()=>G.bfs[0].controller===0&&P(0).score>=1}]}]},
{id:"ch4",title:"第四章・法術對決",sub:"焦點傳遞、行動反應、雙方傳遞先結算",
story:"本章由你決定何時出牌、何時傳遞焦點。",
lessons:[
{id:"focus",title:"法術對決（一）：焦點傳遞",sub:"焦點歸屬與連續傳遞",
yi:"「從本課開始，傳遞焦點的時機由你決定。」",
intro:["進攻方先持有焦點。你可以打出符合時機的牌，也可以選擇「傳遞焦點」。", "雙方連續傳遞焦點後，法術對決才會結束。若雙方仍有單位，接著便結算戰鬥。", "御水者單獨進攻時戰力為 4，足以擊敗防守戰力為 2 的大膽普羅。"],
objective:"派御水者進攻暗巷酒館 → 傳遞焦點 → 分配傷害並完成征服",
setup(){tutSetup({bf0:1,me:{hand:[],draws:["meditation","clockwork"],
runes:[["Calm",false],["Body",false]],runeTop:["Calm","Body"]},
opp:{hand:[],draws:["honest"],runes:[["Body",true],["Order",true]],runeTop:["Body","Order"]},
units(){tutUnit(0,"wielder","base",false);tutUnit(1,"daringPoro",0,true)}})},
fail:()=>P(0).trash.includes("wielder"),
failText:"請在取得焦點時選擇「傳遞焦點」，再分配傷害。",
steps:[
{text:"將御水者移至左方的「暗巷酒館」，開始法術對決。",
hl:".ucard.canact",done:()=>bfUnits(0,0).length>0||!!G.combat||!!(tutorial&&tutorial.flags.passedFocus)},
{text:"選擇「傳遞焦點」，讓蓋倫決定是否回應。",
done:()=>!!(tutorial&&tutorial.flags.passedFocus)},
{text:"雙方已連續傳遞焦點。請將戰鬥傷害分配給大膽普羅。",
done:()=>G.bfs[0].controller===0&&P(0).score>=1}]},
{id:"showdown",title:"法術對決（二）：行動與反應牌",sub:"行動牌與反應牌的使用時機",
yi:"「對決中，只需一張牌便能改變戰局。」",
intro:["主階段和法術對決中都能使用行動牌。反應牌還可在符合條件的反應窗口打出。", "「準備應戰」使一名友方單位本回合戰力增加 1。若該處只有這一名友方單位，則再增加 1。", "御水者的進攻戰力將由 4 提升至 6。記得在下一次取得焦點時傳遞焦點。"],
objective:"派御水者進攻暗巷酒館 → 對御水者施放準備應戰 → 傳遞焦點並分配傷害",
setup(){tutSetup({bf0:1,me:{hand:["enGarde","discipline"],draws:["meditation","clockwork"],
runes:[["Calm",false],["Body",false]],runeTop:["Calm","Body"]},
opp:{hand:[],draws:["honest"],runes:[["Body",true],["Order",true]],runeTop:["Body","Order"]},
units(){tutUnit(0,"wielder","base",false);
tutUnit(1,"daringPoro",0,true);tutUnit(1,"honest",0,true)}})},
fail:()=>P(0).trash.includes("wielder")&&G.bfs[0].controller!==0,
failText:"請在第一次取得焦點時，對御水者施放「準備應戰」，再傳遞焦點。",
steps:[
{text:"將御水者移至左方的「暗巷酒館」，開始法術對決。",
hl:".ucard.canact",done:()=>bfUnits(0,0).length>0||!!G.combat||P(0).trash.includes("enGarde")},
{text:"選擇「準備應戰」，指定御水者為目標。",
done:()=>P(0).trash.includes("enGarde")},
{text:"再次取得焦點時，請傳遞焦點，然後向兩名敵方單位分配傷害。",
done:()=>G.bfs[0].controller===0&&P(0).score>=1}]},
{id:"bothpass",title:"法術對決（三）：對手回應",sub:"對手出牌後的焦點轉移",
yi:"「傳遞焦點可以讓你先觀察對方的行動。」",
intro:["蓋倫會施放「準備應戰」，將防守總戰力由 6 提高至 7。此時焦點會回到你手上。", "對嬉鬧幽靈施放「紀律」，將進攻總戰力由 7 提高至 9。任何一方打出牌後，都要重新計算連續傳遞的次數。"],
objective:"派兩名單位一同進攻 → 傳遞焦點並等待對方出牌 → 對嬉鬧幽靈施放紀律並完成征服",
setup(){tutSetup({bf0:1,me:{hand:["discipline"],draws:["meditation","clockwork"],
runes:[["Calm",false],["Body",false]],runeTop:["Calm","Body"]},
opp:{hand:["enGarde"],draws:["honest"],runes:[["Order",true],["Body",true]],runeTop:["Body","Order"]},
units(){tutUnit(0,"playful","base",false);tutUnit(0,"clockwork","base",false);tutUnit(1,"sunlit",0,true);tutUnit(1,"honest",0,true)}})},
aiShowdown:true,
fail:()=>P(0).trash.includes("playful")&&G.bfs[0].controller!==0,
failText:"請先傳遞焦點，待蓋倫出牌後再對嬉鬧幽靈施放「紀律」。",
steps:[
{text:"選取「嬉鬧幽靈」和「發條管理員」，一同進攻左方的「暗巷酒館」。",
hl:".ucard.canact",done:()=>tutorial.flags.pair},
{text:"先選擇「傳遞焦點」，等待蓋倫打出「準備應戰」。",
done:()=>tutorial.flags.passedFocus&&P(1).trash.includes("enGarde")},
{text:"焦點已回到你手上。請對「嬉鬧幽靈」施放「紀律」。",
done:()=>tutorial.flags.reply&&P(0).trash.includes("discipline")},
{text:"傳遞焦點。結算戰鬥時，請先選擇日輝守衛，再選擇誠實掮客。",
done:()=>G.bfs[0].controller===0&&P(0).score>=1}]},
{id:"hiddenflip",title:"法術對決（四）：翻開暗藏牌",sub:"在對決中翻開暗藏牌",
yi:"「善用暗藏牌，在關鍵時刻改變防守戰力。」",
intro:["具備「暗藏」的牌可支付任意 1 點符能，面朝下放在己方控制的戰場。暗藏本身不算打出卡牌。", "本課已在先前回合暗藏「格擋」。翻開後，指定單位本回合獲得「堅守 3」和「坦克」。", "對方的進攻總戰力為 5。請在取得焦點時翻開「格擋」，將普羅的防守戰力提高至 8。"],
objective:"結束回合 → 翻開格擋並選擇堅毅普羅 → 傳遞焦點並守住戰場",
setup(){tutSetup({bf0:0,me:{hand:["meditation"],draws:["enGarde","clockwork"],
runes:[["Calm",false],["Body",false]],runeTop:["Calm","Body"]},
opp:{hand:[],draws:["honest"],runes:[["Body",true],["Order",true]],runeTop:["Body","Order"]},
units(){tutUnit(0,"stalwart",0,false);P(0).hidden[0]=["block"];
tutUnit(1,"daringPoro","base",true);tutUnit(1,"honest","base",true)}})},
ai:async function(){const p=P(1);
if(!tutorial.flags.atk){tutorial.flags.atk=true;
const atk=p.units.filter(u=>u.loc==="base");
if(atk.length){log("蓋倫派大膽普羅與誠實掮客進攻暗巷酒館，法術對決開始。");
await moveUnits(1,atk,0);render();return}}
log("蓋倫不再行動，結束本回合。")},
fail:()=>P(0).trash.includes("stalwart"),
failText:"請在對決中翻開「格擋」，將堅毅普羅的防守戰力提高至 8。",
steps:[
{text:"結束回合，等待蓋倫派出兩名單位進攻。",
hl:".endturn",done:()=>!!(tutorial&&tutorial.flags.ended)},
{text:"取得焦點時，免費翻開暗藏的「格擋」，並選擇堅毅普羅。",
done:()=>P(0).trash.includes("block")},
{text:"傳遞焦點並分配傷害。守住戰場後，等待下一回合開始。",
done:()=>G.bfs[0].controller===0&&bfUnits(0,1).length===0&&P(0).units.some(u=>u.cardId==="stalwart")&&G.turn===0&&G.phase==="main"}]}]},
{id:"ch5",title:"第五章・法術、暗藏與反制",sub:"反應窗口、反制、法術時機",
story:"易大師將示範如何把握時機，反制對方的法術。",
lessons:[
{id:"counter",title:"暗藏與反制",sub:"暗藏、反應窗口與反制",
yi:"「反制能阻止對方的法術結算。」",
intro:["「抗爭」可以反制能量費用不超過 4、符能費用不超過 1 的法術。", "先將「格擋」暗藏於己方戰場，保留「抗爭」。蓋倫施放「袖劍」時，請在反應窗口使用「抗爭」。"],
objective:"在暗巷酒館暗藏格擋 → 結束回合 → 以抗爭反制袖劍",
setup(){tutSetup({bf0:0,me:{hand:["block","defy"],draws:["meditation","clockwork"],
runes:[["Calm",false],["Calm",false],["Calm",false],["Body",false]],runeTop:["Calm","Body"]},
opp:{hand:["hiddenBlade"],draws:["honest"],runes:[["Order",false],["Body",false]],runeTop:["Order","Body"]},
units(){tutUnit(0,"stalwart",0,false)}})},
ai:async function(){const p=P(1);
if(!tutorial.flags.cast&&p.hand.includes("hiddenBlade")){
tutorial.flags.cast=true;log("蓋倫對堅毅普羅施放「袖劍」。請在反應窗口選擇「抗爭」。");
await playCardFromHand(1,"hiddenBlade",{});render();return}
log("蓋倫不再行動，結束本回合。")},
fail:()=>P(0).trash.includes("stalwart"),
failText:"請在蓋倫打出「袖劍」時選擇「抗爭」，確保普羅存活。",
steps:[
{text:"選取「格擋」，在左方的「暗巷酒館」暗藏此牌。",
hl:".hcard2.playable",done:()=>hiddenIds(P(0),0).includes("block")},
{text:"結束回合。蓋倫施放「袖劍」時，請選擇「抗爭」反制。",
hl:".endturn",done:()=>P(0).trash.includes("defy")&&P(1).trash.includes("hiddenBlade")},
{text:"確認堅毅普羅存活，等待下一回合開始。",
done:()=>G.turn===0&&G.phase==="main"&&P(0).units.some(u=>u.cardId==="stalwart")}]},
{id:"timing",title:"法術時機與抽牌",sub:"在主階段使用反應牌",
yi:"「反應牌也能在自己的主階段使用。」",
intro:["「冥想」通常讓你抽一張牌。若額外休眠一名友方單位，則改為抽兩張。", "本課開始時，你沒有可休眠的單位。因此，先施放「冥想」會抽一張牌，之後再部署普羅。"],
objective:"施放冥想抽一張牌 → 在基地打出堅毅普羅",
setup(){tutSetup({me:{hand:["meditation","stalwart"],draws:["clockwork","enGarde"],
runes:[["Calm",false],["Body",false]],runeTop:["Calm","Body"]},
opp:{hand:[],draws:["honest"],runeTop:["Body","Order"]}})},
steps:[
{text:"施放「冥想」，確認手牌中新增「準備應戰」。",
hl:".hcard2.playable",done:()=>P(0).trash.includes("meditation")},
{text:"選取「堅毅普羅」，在基地打出。",
hl:".hcard2.playable",done:()=>P(0).units.some(u=>u.cardId==="stalwart"&&u.loc==="base"&&!u.ready)}]}]},
{id:"ch6",title:"第六章・關鍵字與裝備",sub:"遊走、強攻、坦克、裝備費用",
story:"學習運用關鍵字和裝備，為單位創造進攻機會。",
lessons:[
{id:"keywords",title:"關鍵字總覽：遊走",sub:"遊走與戰場之間的移動",
yi:"「有些單位可以直接前往另一個戰場。」",
intro:["一般單位必須先返回基地。具有「遊走」的單位可以從一個戰場直接移至另一個戰場。", "「易大師・精湛」具有「遊走」。本回合已因據守左方戰場獲得 1 分，接著可以嘗試征服右方戰場。"],
objective:"選取易大師・精湛 → 直接移至班德爾樹 → 傳遞焦點並完成征服",
setup(){tutSetup({bf0:0,me:{hand:["meditation"],draws:["enGarde","clockwork"],
runes:[["Calm",false],["Body",false]],runeTop:["Calm","Body"]},
opp:{hand:[],draws:["honest"],runeTop:["Body","Order"]},
units(){tutUnit(0,"ogs009",0,false)}})},
steps:[
{text:"選取左方「暗巷酒館」中的「易大師・精湛」。",
hl:".ucard.canact",done:()=>selectedUnits.size>0||bfUnits(1,0).length>0},
{text:"直接移至右方的「班德爾樹」，再傳遞焦點。征服後，分數應為 2 分。",
done:()=>G.bfs[1].controller===0&&P(0).score===2&&bfUnits(1,0).some(u=>u.cardId==="ogs009")}]},
{id:"equip",title:"裝備",sub:"打出裝備與支付裝備費用",
yi:"「將武器置於基地，只是裝備的第一步。」",
intro:["先支付能量打出「兇殘之柄」，再支付止靜符能，將武器裝備於御水者。", "這件武器提供 1 點戰力，裝備當回合額外提供 2 點。御水者單獨進攻時，戰力將達到 7。"],
objective:"打出兇殘之柄 → 將武器裝備於御水者 → 征服暗巷酒館",
setup(){tutSetup({me:{hand:["sfd042","ogn150"],draws:["meditation","clockwork"],
runes:[["Body",false],["Body",false],["Calm",false]],runeTop:["Body","Calm"]},
opp:{hand:[],draws:["honest"],runeTop:["Body","Order"]},
units(){tutUnit(0,"wielder","base",false)}})},
steps:[
{text:"支付 2 點能量，在基地打出「兇殘之柄」。",
hl:".hcard2.playable",done:()=>P(0).gear.some(g=>g.cardId==="sfd042")},
{text:"選取「兇殘之柄」，按「裝備」，再選取御水者並支付止靜符能。",
done:()=>P(0).gear.some(g=>g.cardId==="sfd042"&&unitByUid(g.attached)?.cardId==="wielder")},
{text:"將御水者移至左方的「暗巷酒館」，傳遞焦點並完成征服。",
hl:".ucard.canact",done:()=>G.bfs[0].controller===0&&P(0).score>=1}]}]},
{id:"ch7",title:"第七章・最後一分與畢業",sub:"最後一分、燃盡、完整練習賽",
story:"掌握最後一分的條件後，與蓋倫進行完整對局。",
lessons:[
{id:"finalpoint",title:"最後一分",sub:"征服與據守的獲勝條件",final:true,
yi:"「距離勝利只差一分時，更要留意計分方式。」",
intro:["若要以征服取得最後一分，必須在同一回合於所有戰場得分。未符合條件時，這次征服改為抽一張牌。", "本課只征服左方戰場，分數仍為 7。守住該戰場，下一回合便可憑據守取得第 8 分。"],
objective:"派御水者征服暗巷酒館 → 確認改為抽一張牌 → 結束回合並據守獲勝",
setup(){tutSetup({bf1:1,me:{score:7,hand:["meditation"],draws:["enGarde","clockwork"],
runes:[["Calm",false],["Body",false]],runeTop:["Calm","Body"]},
opp:{score:5,hand:[],draws:["honest"],runes:[["Body",true],["Order",true]],runeTop:["Body","Order"]},
units(){tutUnit(0,"wielder","base",false);tutUnit(1,"daringPoro",1,true)}})},
steps:[
{text:"移動御水者至左方的「暗巷酒館」，傳遞焦點。留意手牌增加一張，分數維持 7 分。",
hl:".ucard.canact",done:()=>G.bfs[0].controller===0&&P(0).score===7&&P(0).hand.includes("clockwork")},
{text:"選擇「結束回合」。下一回合開始時，據守將帶來最後一分。",
hl:".endturn",done:()=>!!(tutorial&&tutorial.flags.scenarioWon)}]},
{id:"burn",title:"燃盡",sub:"主牌堆耗盡與重新抽牌",
yi:"「抽牌前，先確認主牌堆剩餘的張數。」",
intro:["抽走最後一張牌時並不會立即燃盡。當你需要抽牌而主牌堆已空，才會觸發燃盡。", "此時，將棄牌區的牌洗回主牌堆，對手獲得 1 分。若對局尚未結束，再繼續抽牌。", "回合開始時已抽走最後一張牌。現在施放「冥想」，便能觀察燃盡的結算過程。"],
objective:"施放冥想 → 觀察棄牌回收及對手得分",
setup(){tutSetup({me:{hand:["meditation"],draws:["stalwart"],
runes:[["Calm",false],["Body",false]],runeTop:["Calm","Body"]},
opp:{hand:[],draws:["honest"],runeTop:["Body","Order"]},
units(){P(0).mainDeck=["stalwart"];P(0).trash=["clockwork","wielder","enGarde"]}})},
steps:[
{text:"主牌堆已空。請施放「冥想」，嘗試再次抽牌。",
hl:".hcard2.playable",done:()=>P(0).trash.includes("meditation")},
{text:"確認棄牌已洗回主牌堆，蓋倫獲得 1 分。",
done:()=>P(1).score===1&&P(0).mainDeck.length===2}]},
{id:"fullgame",title:"完整練習賽・畢業戰",sub:"使用易大師預組牌組完成對局",fullOnly:true,final:true,
yi:"「最後一課，由你獨立作出每一個決定。」",
intro:["使用易大師的預組牌組，與簡單難度的蓋倫進行完整對局。你可以自行調度、部署、進攻和回應。", "留意據守得分，並為關鍵的法術對決保留資源。即使落敗，也可以直接重試本課。"],
objective:"完成起手調度 → 擊敗蓋倫並取得無極傳人稱號",
setup(){tutSetup({me:{hand:[]},opp:{hand:[]}})},
steps:[
{text:"選擇起手牌，最多可更換兩張。",
done:()=>!!(tutorial&&tutorial.phase==="full"&&G.phase!=="setup")},
{text:"運用征服與據守取得 8 分並贏得對局。注意保留反應牌所需的資源。",
done:()=>!!(tutorial&&tutorial.flags.fullWon)}]}]}];
const TUT_LEVELS=[];TUT_CHAPTERS.forEach((ch,ci)=>ch.lessons.forEach((lv,li)=>{
lv.chapter=ci;lv.lessonInChapter=li;lv.flatIdx=TUT_LEVELS.length;TUT_LEVELS.push(lv)}));
function tutChapterDone(ci){return TUT_CHAPTERS[ci].lessons.every(lv=>tutProgress.done.includes(lv.flatIdx))}
function tutChaptersDone(){return TUT_CHAPTERS.filter((ch,ci)=>tutChapterDone(ci)).length}
function tutRank(){return TUT_RANKS[Math.min(tutChaptersDone(),TUT_RANKS.length-1)]}
function tutNextIdx(){const i=TUT_LEVELS.findIndex((lv,idx)=>!tutProgress.done.includes(idx)&&tutUnlocked(idx));
return i<0?TUT_LEVELS.length-1:i}
tutLoadProgress();
function tutLevel(){return tutorial?TUT_LEVELS[tutorial.idx]:null}
function tutCoachHtml(){if(!tutorial)return"";
const lv=tutLevel(),ch=TUT_CHAPTERS[lv.chapter],step=lv.steps[Math.min(tutorial.step,lv.steps.length-1)];
const dots=lv.steps.map((s,i)=>`<i class="${i<tutorial.step?"done":i===tutorial.step?"on":""}"></i>`).join("");
return `<div class="tutcoach ${tutCoachMin?"min":""}" role="status" aria-label="易大師教學提示">
<img src="${legendImg(LEGENDS.masteryi)}" alt="易大師・無極劍聖">
<div class="tutmain"><div class="tuthead"><b>易大師教練</b><span>${ch.title}・${lv.title}</span>
<button class="tutmin" onclick="tutToggleCoach()" aria-label="${tutCoachMin?"展開":"收起"}教學提示">${tutCoachMin?"展開":"收起"}</button></div>
${tutCoachMin?"":`<div class="tutobj">目標：${lv.objective}</div>
<div class="tutstep">${step.text}</div>
<div class="tutfoot"><span class="tutdots">${dots}</span><span>步驟 ${Math.min(tutorial.step+1,lv.steps.length)}/${lv.steps.length}</span>
<button onclick="tutRetry()">重試本課</button><button onclick="tutExit()">離開教學</button></div>`}
</div></div>`}
function tutRenderCoach(){const el=document.querySelector("#tutcoach");
if(el)el.innerHTML=(tutorial&&view==="game")?tutCoachHtml():""}
window.tutToggleCoach=function(){tutCoachMin=!tutCoachMin;tutRenderCoach()};
function tutHighlight(){document.querySelectorAll(".tut-hl").forEach(e=>e.classList.remove("tut-hl"));
if(!tutorial||view!=="game")return;
const lv=tutLevel(),step=lv.steps[Math.min(tutorial.step,lv.steps.length-1)];
if(step&&step.hl)document.querySelectorAll(step.hl).forEach(e=>e.classList.add("tut-hl"))}
function tutStopTimer(){if(tutTimer){clearInterval(tutTimer);tutTimer=null}}
function tutAbortGame(){if(tutorial&&tutorial.savedDiff!==undefined){difficulty=tutorial.savedDiff;delete tutorial.savedDiff}tutStopTimer();
if(endTurnResolve){const r=endTurnResolve;endTurnResolve=null;r()}
if(modalResolve){const r=modalResolve;modalResolve=null;
const m=document.querySelector("#modal");if(m)m.innerHTML="";r(null)}
busy=false;selectedUnits.clear()}
window.tutExit=function(){tutAbortGame();tutorial=null;view="tutorial";render();window.scrollTo(0,0)};
window.tutRetry=function(){if(!tutorial)return;const i=tutorial.idx;
tutAbortGame();tutorial=null;startTutorial(i)};
const TUT_PRAISE=["「出劍沉穩，請記住這次的判斷。」","「你已掌握訣竅，蓋倫也開始提高警覺了。」","「穩住陣腳，才能把握進攻的時機。」","「先觀察，再行動。你做得很好。」","「準備迎接下一項挑戰吧。」","「這一招乾淨俐落。」"];
async function tutComplete(){const idx=tutorial.idx,lv=tutLevel(),ch=TUT_CHAPTERS[lv.chapter];
tutStopTimer();
const wasChapterDone=tutChapterDone(lv.chapter);
if(!tutProgress.done.includes(idx)){tutProgress.done.push(idx);tutProgress.done.sort((a,b)=>a-b);
tutSaveProgress()}
const chapterJustDone=!wasChapterDone&&tutChapterDone(lv.chapter);
const next=idx+1<TUT_LEVELS.length?idx+1:null;
const praise=chapterJustDone?(lv.chapter===TUT_CHAPTERS.length-1?
"「恭喜完成全部七章。從今天起，你就是無極傳人。」":
`「${ch.title}完成。你已晉升為${tutRank()}。」`):TUT_PRAISE[idx%TUT_PRAISE.length];
const v=await ask(`<div class="tutdone"><img src="${legendImg(LEGENDS.masteryi)}" alt="易大師・無極劍聖">
<div><h2>${lv.title}完成！</h2><p class="tutyi">${praise}</p>
<p class="mut">${ch.title}・教學進度 ${tutDoneCount()}/${TUT_LEVELS.length} 課・稱號：${tutRank()}${next!==null?"，下一課已解鎖。":"，已完成所有章節。"}</p></div></div>
<div class="acts">${next!==null?`<button class="primary" onclick="answer('next')">下一課：${TUT_CHAPTERS[TUT_LEVELS[next].chapter].title.split("・")[0]}・${TUT_LEVELS[next].title}</button>`:""}
<button onclick="answer('retry')">重玩本課</button><button onclick="answer('list')">返回章節列表</button></div>`);
tutAbortGame();tutorial=null;
if(v==="next"&&next!==null)startTutorial(next);
else if(v==="retry")startTutorial(idx);
else{view="tutorial";render();window.scrollTo(0,0)}}
async function tutFail(){const lv=tutLevel();tutStopTimer();
const v=await ask(`<div class="tutdone"><img src="${legendImg(LEGENDS.masteryi)}" alt="易大師・無極劍聖">
<div><h2>請再試一次</h2><p class="tutyi">「找出失誤的原因，再試一次。」</p>
<p>${typeof lv.failText==="function"?lv.failText():(lv.failText||"尚未達成本課目標，請再試一次。")}</p></div></div>
<div class="acts"><button class="primary" onclick="answer('retry')">重試本課</button>
<button onclick="answer('list')">返回章節列表</button></div>`);
tutAbortGame();tutorial=null;
if(v==="retry")startTutorial(TUT_LEVELS.indexOf(lv));
else{view="tutorial";render();window.scrollTo(0,0)}}
function tutCheck(){if(!tutorial||view!=="game"||!G)return;
tutRenderCoach();tutHighlight();
if(tutorial.done||tutorial.failing)return;
const lv=tutLevel();
try{
if(!busy&&!modalResolve&&!G.combat&&((lv.fail&&lv.fail())||
 (tutorial.flags.battleResolved&&(
  (lv.id==="bothpass"&&(!tutorial.flags.reply||G.bfs[0].controller!==0))||
  (lv.id==="showdown"&&(!P(0).trash.includes("enGarde")||G.bfs[0].controller!==0))||
  (lv.id==="hiddenflip"&&(!P(0).trash.includes("block")||G.bfs[0].controller!==0)))))){
tutorial.failing=true;tutFail();return}
while(tutorial.step<lv.steps.length&&lv.steps[tutorial.step].done()){
tutorial.step++;tutRenderCoach();tutHighlight();
if(tutorial.step<lv.steps.length&&!G.combat&&!busy&&!modalResolve)showToast("下一步："+lv.steps[tutorial.step].text)}
if(tutorial.step>=lv.steps.length&&!busy&&!modalResolve&&!G.combat&&
(G.over||(G.turn===0&&G.phase==="main"))){
tutorial.done=true;tutComplete()}
}catch(e){}}
async function tutAiTurn(pi){await sleep(420);
const lv=tutLevel();
if(lv&&lv.ai)await lv.ai();
else log("蓋倫不再行動，結束本回合。");
render()}
async function tutFullGame(){const token=tutorial.token;
tutorial.phase="full";tutorial.aiMode="full";
if(tutorial.savedDiff===undefined)tutorial.savedDiff=difficulty;difficulty="easy";
newGame(tutYiDeck(),tutOppDeck(),{names:["你","陪練蓋倫"]});
view="game";render();tutRenderCoach();
window._mull=new Set();
const mull=await ask(mullHtml(0));
if(!tutorial||tutorial.token!==token)return;
window._mull=new Set();applyMulligan(0,mull);
const ai=P(1);const bad=ai.hand.filter(id=>CARDS[id].energy>=5).slice(0,2);
bad.forEach(id=>{ai.hand.splice(ai.hand.indexOf(id),1);drawCard(ai,true);ai.mainDeck.unshift(id)});
if(bad.length)log(`陪練蓋倫調度時更換了 ${bad.length} 張牌。`);
render();await runTurns()}
async function tutScenarioWon(){tutorial.flags.scenarioWon=true;
showToast("✓ 你憑據守取得最後一分。")}
window.startTutorial=async function(i){
if(typeof online!=="undefined"&&online){showToast("請先離開連線房間，再進入教學。");view="online";render();return}
if(!tutUnlocked(i)){showToast("完成上一課後即可解鎖本課。");return}
auInit();auIntensity=0.72;
tutAbortGame();
const lv=TUT_LEVELS[i],ch=TUT_CHAPTERS[lv.chapter];
tutorial={idx:i,step:0,flags:{},done:false,failing:false,phase:"scenario",
aiMode:"scripted",token:Date.now()+Math.random()};
const token=tutorial.token;
lv.setup();view="game";render();tutRenderCoach();
const v=await ask(`<div class="tutdone"><img src="${legendImg(LEGENDS.masteryi)}" alt="易大師・無極劍聖">
<div><h2>${ch.title}</h2><p class="mut">${lv.title}・${lv.sub}</p>
<p class="tutstory">${ch.story}</p>
${lv.yi?`<p class="tutyi">${lv.yi}</p>`:""}
${lv.intro.map(t=>`<p>${t}</p>`).join("")}
<p><b>目標：</b>${lv.objective}</p></div></div>
<div class="acts"><button class="primary" onclick="answer('go')">開始本課</button>
<button onclick="answer('list')">返回章節列表</button></div>`);
if(!tutorial||tutorial.token!==token)return;
if(v!=="go"){tutExit();return}
tutStopTimer();tutTimer=setInterval(tutCheck,380);
if(lv.fullOnly){await tutFullGame();return}
if(lv.mulligan){
window._mull=new Set();
const mull=await ask(mullHtml(0));
if(!tutorial||tutorial.token!==token)return;
window._mull=new Set();applyMulligan(0,mull);
tutorial.flags.mulligan=true;
const ai=P(1);const bad=ai.hand.filter(id=>CARDS[id].energy>=5).slice(0,2);
bad.forEach(id=>{ai.hand.splice(ai.hand.indexOf(id),1);drawCard(ai,true);ai.mainDeck.unshift(id)});
render()}
tutCheck();
await runTurns()};
function renderTutorial(){
const done=tutDoneCount(),total=TUT_LEVELS.length,next=tutNextIdx();
const allDone=done>=total;
return `${appBarHtml("教學")}
${largeTitleHtml("教學",`易大師收你做弟子，${TUT_CHAPTERS.length} 章 ${total} 課由淺入深。完成一課解鎖下一課。`)}
<section class="tuthero"><img src="${legendImg(LEGENDS.masteryi)}" alt="易大師・無極劍聖真卡圖">
<div class="shade"></div><div class="inner"><span class="kicker">教學模式・同正常對戰分開</span>
<h2>易大師・無極劍聖</h2><div class="sub">「劍，要由握劍開始學。」跟住易大師同陪練蓋倫，一章一章學：開局、符文、征服據守、戰鬥、法術對決、反制、裝備、最後一分。</div>
<div class="tutrank">弟子稱號：<b>${tutRank()}</b><span>進度 ${done}/${total} 課・完成一章升一級</span></div>
<div class="tutprog"><i style="width:${Math.round(done/total*100)}%"></i></div>
<div class="acts"><button class="primary" onclick="startTutorial(${next})">${done===0?"開始第一章・第一課":allDone?"重玩畢業戰":"繼續："+TUT_LEVELS[next].title}</button></div>
</div></section>
${TUT_CHAPTERS.map((ch,ci)=>{
const chDone=ch.lessons.filter(lv=>tutProgress.done.includes(lv.flatIdx)).length;
return `<section class="tutchapter"><div class="tutchead"><div><h3>${ch.title}</h3><span>${ch.sub}</span></div>
<span class="tutccount">${chDone}/${ch.lessons.length} 課${tutChapterDone(ci)?"・✓ 完成":""}</span></div>
<p class="tutstory">${ch.story}</p>
<div class="tutlist">${ch.lessons.map(lv=>{
const i=lv.flatIdx,isDone=tutProgress.done.includes(i),unlocked=tutUnlocked(i);
return `<button class="tutrow ${isDone?"done":""} ${unlocked?"":"locked"}" ${unlocked?`onclick="startTutorial(${i})"`:"disabled"}
aria-label="${ch.title} ${lv.title}${isDone?"，已完成":unlocked?"":"，未解鎖"}">
<span class="tutno">${isDone?"✓":lv.lessonInChapter+1}</span>
<span class="tutrmain"><b>${lv.title}</b><span>${lv.sub}</span><span class="tutrobj">目標：${lv.objective}</span></span>
<span class="chev">${unlocked?"›":"🔒"}</span></button>`}).join("")}</div></section>`}).join("")}
<p class="small mut" style="line-height:1.7;text-align:center">進度存在此裝置，不影響正常對戰。</p>`}
/* ===== 介面 ===== */
const DOMCOL={Fury:"#e0524d",Calm:"#3fae6a",Mind:"#4d9de0",Body:"#e08a3c",Chaos:"#9b6dd6",Order:"#c9a52e"};
const LEGVIS={};Object.values(LEGENDS).forEach(l=>{LEGVIS[l.id]={g:l.zh[0],c1:DOMCOL[l.domains[0]],c2:DOMCOL[l.domains[1]]}});
function legVars(id){const v=LEGVIS[id];return `--c1:${v.c1};--c2:${v.c2}`}
function cardVars(c){if(!c)return"--c1:#35597f;--c2:#12233a";return `--c1:${DOMCOL[c.domains[0]]};--c2:${DOMCOL[c.domains[1]||c.domains[0]]}`}
function cardSym(c){if(!c)return"符";return c.type==="spell"?"術":c.type==="gear"?"裝":DOMSYM[c.domains[0]]}
function setName(s){return s==="OGN"?"起源":s==="OGS"?"試煉之地":s==="UNL"?"潛能怒放":"鑄魂淬鍊"}
/* cardImg/tokenImg/legendImg/bfImg 見上方卡圖圖集區塊 */
const TOKEN_INFO={
 recruit:{zh:"侍從",en:"Recruit",code:"OGN-271",text:"1戰力衍生物單位。"},
 sand:{zh:"沙兵",en:"Sand Soldier",code:"SFD-T02",text:"2戰力衍生物單位（恕瑞瑪）。"},
 sprite:{zh:"精靈",en:"Sprite",code:"OGN-274",text:"【瞬息】3戰力衍生物單位（妖精）。在你的開始階段計分前消滅我。"},
 bird:{zh:"戰鷹",en:"Bird",code:"UNL-T02",text:"【法盾】1戰力衍生物單位（鳥類）。對手必須支付1點任意符能才能選擇我作為法術或技能的目標。"},
 mech:{zh:"機甲",en:"Mech",code:"SFD-T01",text:"3戰力衍生物單位（機械）。"},
 reflection:{zh:"映像",en:"Reflection",code:"UNL-T06",text:"0戰力衍生物單位。當我被打出時，變為某張卡牌的複製體。我不會獲得該卡牌的打出效果。"},
 gold:{zh:"金幣",en:"Gold",code:"SFD-T03",text:"衍生物裝備。消滅此牌，休眠：【反應】獲得1點任意符能。（增加資源的異能無法被反應。）"}};
window.showZoom=function(kind,id){let img,zh,en,meta,text,apx=false;
 if(kind==="card"){const c=CARDS[id];if(!c)return;img=cardImg(c);zh=c.zh;en=c.en;apx=c.approx;
  meta=domChips(c.domains)+cardBadges(c)+`<div class="small mut" style="margin-top:6px">${c.energy}能量${c.power?" + "+c.power+"符能":""}${c.type==="unit"?"・戰力 "+c.might:c.type==="spell"?"・法術":"・裝備"}${c.timing.includes("action")?"・行動":""}${c.timing.includes("reaction")?"・反應":""}${c.timing.includes("hidden")?"・暗藏":""}</div>`;
  text=c.text}
 else if(kind==="legend"){const l=LEGENDS[id];if(!l)return;img=legendImg(l);zh=l.zh;en=l.en;apx=l.approx;
  meta=domChips(l.domains)+`<span class="badge set">${l.set} ${l.code}</span><span class="badge">傳奇</span>`+
   (id==="masteryi"?'<span class="badge banned">⛔ 國際賽區 2v2 禁用（1v1 可用）</span>':"");text=l.text}
 else if(kind==="token"){const t=TOKEN_INFO[id];if(!t)return;img=tokenImg(id);zh=t.zh;en=t.en;
  meta=`<span class="badge set">${t.code}</span><span class="badge">衍生物</span>`;text=t.text}
 else{const b=BFS[id];if(!b)return;img=bfImg(b);zh=b.zh;en=b.en;apx=b.approx;
  const st=(typeof G!=="undefined"&&G&&G.bfs)?G.bfs.find(x=>x.id===id):null;
  meta=`<span class="badge set">${b.set} ${b.code}</span><span class="badge">戰場</span>${isBannedBF(b)?banBadge():""}`+
   (st?`<span class="badge">${st.controller===0?"你控制":st.controller===1?"AI 控制":"無人控制"}</span>`:"");text=b.text}
 $("#zoom").innerHTML=`<div class="zoombg" onclick="if(event.target===this)closeZoom()"><div class="zoomcard">
 <img class="big" src="${img}" alt="${esc(zh)} 真卡圖">
 <div><h3>${esc(zh)}</h3><div class="mut small">${esc(en)}</div>
 <div style="margin-top:8px">${meta}</div>
 <div class="ztext"><b>技能描述</b><br>${esc(text)||"—"}${(kind==="card"&&isBannedCard(CARDS[id]))||(kind==="bf"&&isBannedBF(BFS[id]))?'<br><span class="badge banned" style="margin-top:8px">⛔ 禁卡：繁中第二賽季（2026-11-23 生效）構築賽禁用，不可放入牌組</span>':(kind==="card"&&isBannedCardAnyEnv(CARDS[id]))||(kind==="bf"&&isBannedBFAnyEnv(BFS[id]))?'<br><span class="badge" style="margin-top:8px">第一彈環境可用；第二／三彈環境跟繁中第二賽季禁卡表禁用</span>':""}${apx?'<br><span class="badge apx" style="margin-top:8px">完整效果：</span>':""}</div>
 <div class="acts" style="margin-top:14px"><button class="primary" onclick="closeZoom()">關閉</button></div>
 </div></div></div>`};
window.closeZoom=function(){$("#zoom").innerHTML=""};
/* 長按放大：hold 450ms 開大圖，唔觸發 tap */
let lpTimer=null,lpSuppressUntil=0,lpXY=null;
document.addEventListener("pointerdown",e=>{const el=e.target.closest&&e.target.closest("[data-zoom]");if(!el)return;
 lpXY=[e.clientX,e.clientY];clearTimeout(lpTimer);
 lpTimer=setTimeout(()=>{lpSuppressUntil=Date.now()+700;const[kind,id]=el.dataset.zoom.split(":");showZoom(kind,id)},450)});
document.addEventListener("pointermove",e=>{if(lpXY&&Math.hypot(e.clientX-lpXY[0],e.clientY-lpXY[1])>12)clearTimeout(lpTimer)});
["pointerup","pointercancel"].forEach(ev=>document.addEventListener(ev,()=>clearTimeout(lpTimer)));
document.addEventListener("click",e=>{if(Date.now()<lpSuppressUntil){e.stopPropagation();e.preventDefault()}},true);
document.addEventListener("contextmenu",e=>{if(e.target.closest&&e.target.closest("[data-zoom]"))e.preventDefault()});
function cardBadges(c){return `<span class="badge set">${setName(c.set)} ${c.code}</span><span class="badge">${c.rarity}</span>${isBannedCard(c)?'<span class="badge banned">⛔ 禁卡</span>':""}${c.approx?'<span class="badge apx">完整效果</span>':""}`}
function banBadge(){return '<span class="badge banned">⛔ 禁卡</span>'}
function navBrand(title){return `<div class="brand"><img class="brandmark" src="assets/icon-192.png" alt="符文戰場標誌"><h1>${title}</h1></div>`}
/* ===== App Shell：底部 Tab Bar + 頂欄（非戰鬥畫面） ===== */
function tabIcon(n){const p={
 home:'<path d="M4 11.5 12 4l8 7.5"/><path d="M6.5 9.5V20h11V9.5"/><path d="M10 20v-5h4v5"/>',
 battle:'<path d="M13.2 2.5 4.8 13.6h6.1L9.4 21.5l8.8-11.4h-6.3Z" fill="currentColor" stroke="none"/>',
 deck:'<rect x="7" y="4" width="12" height="16" rx="2"/><path d="M4 8v10a2 2 0 0 0 2 2h1"/><path d="M13 8.5l.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2L10.1 10.6l2-.3Z"/>',
 online:'<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19.5c.7-3 2.8-4.5 5.5-4.5s4.8 1.5 5.5 4.5"/><circle cx="17" cy="9.5" r="2.6"/><path d="M16.5 15.2c2.2.2 3.6 1.6 4.1 4"/>',
 more:'<circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/>',
 rules:'<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.4A2.6 2.6 0 1 1 12 12.6V14"/><circle cx="12" cy="17" r=".6" fill="currentColor"/>',
 ban:'<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>',
 build:'<path d="M14.5 5.5a4.2 4.2 0 0 1 5.6-4L17.6 4l1.4 2.6 2.9-.4a4.2 4.2 0 0 1-5.6 4.6L7 20.1a2 2 0 0 1-2.8-2.8l9.3-9.3a4.2 4.2 0 0 1 1-2.5Z"/>',
 sound:'<path d="M4 10v4h3.5L12 18V6L7.5 10H4Z"/><path d="M15.5 9.5a3.6 3.6 0 0 1 0 5M18 7a7 7 0 0 1 0 10"/>',
 cube:'<path d="M12 3.5 20 8v8l-8 4.5L4 16V8Z"/><path d="M4 8l8 4.5L20 8M12 12.5v8"/>',
 phone:'<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M10.5 18h3"/>',
 backup:'<path d="M12 4v10M8 10.5 12 14.5l4-4"/><path d="M4.5 17.5v1.7A1.8 1.8 0 0 0 6.3 21h11.4a1.8 1.8 0 0 0 1.8-1.8v-1.7"/>',
 school:'<path d="M3 9.5 12 4l9 5.5-9 5.5Z"/><path d="M7 12.2V17c0 1.7 2.2 3 5 3s5-1.3 5-3v-4.8"/><path d="M21 9.5V16"/>',
 gear:'<path d="M4 7h8M16.5 7H20M4 12h2.5M11 12h9M4 17h10M18.5 17H20"/><circle cx="14.2" cy="7" r="2.3"/><circle cx="8.7" cy="12" r="2.3"/><circle cx="16.2" cy="17" r="2.3"/>'};
 return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p[n]||p.more}</svg>`}
window.goTab=function(v){view=v;render();window.scrollTo(0,0)};
/* ===== 語言 i18n：繁中／English =====
英文模式即時翻譯介面、提示、教學同按鈕（字典＋數字 pattern，
MutationObserver 跟住每次 render／彈窗／toast 翻譯新節點）。
卡名同卡文保留卡牌語言：卡文區（.ztext、組牌器卡文）、手牌名、
傳奇名牌、牌組名同聊天訊息唔翻譯。預設繁中，選擇存本機。 */
const I18N_PAIRS=[
["第一彈環境（起源＋試煉之地）","Set 1 format (Origins + Proving Grounds)"],
["第二彈環境（鑄魂淬鍊）","Set 2 format (Spiritforged)"],
["第三彈環境（潛能怒放）","Set 3 format (Unleashed)"],
["第一彈環境","Set 1 format"],["第二彈環境","Set 2 format"],["第三彈環境","Set 3 format"],
["第一彈起可用","Legal from Set 1"],["第二彈起可用","Legal from Set 2"],["第三彈起可用","Legal from Set 3"],
["第一彈","Set 1"],["第二彈","Set 2"],["第三彈","Set 3"],
["起源＋試煉","Origins + Proving Grounds"],["＋鑄魂淬鍊","+ Spiritforged"],["＋潛能怒放","+ Unleashed"],
["起源","Origins"],["試煉之地","Proving Grounds"],["鑄魂淬鍊","Spiritforged"],["潛能怒放","Unleashed"],
["環境（格式）","Format"],["環境","format"],
["先到 8 分贏","First to 8 points wins"],["先到","First to"],["分獲勝","points wins"],
["牌組、組牌器同 AI 跟環境；","Decks, the deck builder and the AI follow the format. "],
["第一彈時期禁卡表未生效。","No ban list in the Set 1 era."],
["跟繁中第二賽季禁卡表。","Uses the TC Season 2 ban list."],
["會自動保存在此裝置。","saved automatically on this device."],
["我的牌組","My decks"],["使用中","In use"],
["AI 練習・選擇牌組及難度","AI practice · pick a deck and difficulty"],
["預組、流行構築、我的","Prebuilt, popular builds, mine: "],
["易大師收徒・","Master Yi takes you as a disciple · "],
["章由淺入深","chapters, step by step"],
["房號入房・好友・聊天","Room codes · friends · chat"],
["位好友","friends"],["易大師收徒","Master Yi's Disciple"],
["全部課程完成，可以重玩畢業戰","All lessons complete — replay the graduation match"],
["下一課：","Next lesson: "],["牌組精選","Featured Decks"],["全部牌組","All decks"],
["傳奇精選","Featured Legends"],["全部傳奇","All Legends"],
["簡單","Easy"],["困難","Hard"],["普通","Normal"],
["主頁","Home"],["對戰","Battle"],["牌組","Decks"],["教學","Tutorial"],["連線","Online"],
["設定","Settings"],["規則","Rules"],["玩家","Player"],["主導航","Main navigation"],
["AI 對戰","AI Battle"],
["請選擇雙方的牌組及難度，再輕觸「開始對戰」。率先取得 8 分者獲勝。","Pick both decks and a difficulty, then start. First to 8 points wins."],
["雙方牌組（輕觸以換）","Decks (tap to change)"],["AI 難度","AI difficulty"],
["AI 對手","AI opponent"],["練流程","learn the flow"],["會反制","plays counters"],
["第一彈時期禁卡表未生效，全部卡可用。","No ban list in the Set 1 era — every card is legal."],
["跟繁中第二賽季禁卡表（2026-11-23 生效）。","Uses the TC Season 2 ban list (effective 2026-11-23)."],
["開始對戰","Start Battle"],["AI 隨機牌組","Random AI deck"],["連線對戰","Online Battle"],
["點玩／規則","How to play / Rules"],["禁卡表","Ban list"],["換牌組","Change deck"],
["選擇 AI 牌組","Choose the AI deck"],["選擇你的牌組","Choose your deck"],
["輕觸一副立即換","tap a deck to switch"],["指定英雄","Chosen Champion"],
["自動組牌","auto-built"],["不合法","illegal"],
["輕觸一位立即用其牌組去對戰設定","tap a Legend to use their deck in Battle setup"],
["環境全部牌組，輕觸一副查看牌表，或自己組一副。","All decks in this format. Tap one to see its list, or build your own."],
["搜尋牌組名／傳奇…","Search deck / Legend…"],["＋ 新建","+ New"],
["組牌器","Deck Builder"],["匯入／備份","Import / Backup"],
["全卡池自動組牌","Auto-built from the full card pool"],
["其餘傳奇每位一副合法牌組，可以直接打或複製去組牌器改。","One legal deck for every other Legend — play it as-is or copy it into the builder."],
["找不到符合的牌組。","No matching decks."],
["戰場：","Battlefields: "],["✓ 合法牌組","✓ Legal deck"],["用這副打 AI","Play this vs AI"],
["給 AI 用","Give to AI"],["編輯這副","Edit this deck"],["複製一份","Make a copy"],
["複製到組牌器","Copy to builder"],["匯出牌組碼","Export deck code"],
["主牌表","Main deck list"],["副牌 Side Deck","Side Deck"],
["未設定副牌。複製到組牌器，切換「副牌 Side Deck」加最多10張針對牌；對戰前會問你是否進行換牌。","No side deck set. Copy this into the builder and switch to Side Deck to add up to 10 tech cards; before a match you'll be asked whether to sideboard."],
["主牌","Main deck"],["副牌","Side deck"],
["目前無法儲存，牌組僅供本次使用；請匯出並保存備份碼，日後可透過匯入功能還原。","Storage is blocked right now — decks only last this session. Export a backup code and import it next time to restore them."],
["自組牌組會自動保存在此裝置。備份碼給你搬去另一部裝置，或由 Muse 搬去主屏幕 app（兩邊儲存分開）；匯入會還原全部我的牌組。","Custom decks save automatically on this device. A backup code moves them to another device, or from Muse to the home-screen app (separate storage); importing restores all your decks."],
["貼上牌組碼或全部備份碼","Paste a deck code or full backup code"],
["匯入到牌組庫","Import into library"],["匯出全部我的牌組","Export all my decks"],
["牌組碼（已嘗試複製）","Deck code (copy attempted)"],
["全部我的牌組備份碼","Full backup code for my decks"],["副，已嘗試複製","decks, copy attempted"],
["保存好條碼；在另一部裝置／主屏幕 app 的牌組庫貼上匯入，就還原全部牌組。","Keep this code safe; paste it into the library on another device / the home-screen app to restore every deck."],
["尚無我的牌組可以匯出","No decks of yours to export"],["牌組碼不正確","That deck code isn't valid"],
["牌組碼不正確，內沒有可用牌組","That deck code isn't valid — no usable decks inside"],
["刪除後只能透過備份碼還原。","Once deleted it won't come back next time and can't be undone (a backup code can restore it)."],
["正在編輯我的牌組","Editing my deck"],["組一副新牌組","Building a new deck"],
["返回牌組庫","Back to deck library"],
["儲存被封鎖，保存的牌組關閉後會遺失；保存後去牌組庫匯出備份碼。","Storage is blocked — saved decks vanish when you close this. Export a backup code from the library after saving."],
["牌組名","Deck name"],["傳奇","Legend"],["符文（剛好12）","Runes (exactly 12)"],
["輕觸以選擇3張","Tap to choose 3"],["禁卡不選擇得","banned cards can't be chosen"],
["未選擇戰場","No battlefields chosen"],["未合法：","Not legal: "],
["✓ 合法牌組，可以開始對戰","✓ Legal deck — ready to play"],["未合法","Not legal"],["✓ 合法","✓ Legal"],
["費用曲線","Cost curve"],["儲存並對戰","Save & play"],["保存到牌組庫","Save to library"],
["卡牌庫","Card pool"],["加卡去主牌堆定副牌","Add cards to main deck or side deck"],
["主牌堆","Main Deck"],["正在加入","Adding to the "],
["：最多10張，主+副同名合共最多3張。",": up to 10 cards; main + side combined max 3 copies of a name."],
["，主+副同名合共最多3張。",", main + side combined max 3 copies of a name."],
["搜尋卡名／編號","Search name / code"],["搜尋卡牌","Search cards"],["篩選","Filter"],
["卡牌類型","Card type"],["全部","All"],["單位","Unit"],["法術","Spell"],["裝備","Gear"],
["未加卡","No cards added"],
["尚無副牌。切換去「副牌」加針對牌，對戰前可以選擇是否進行換牌。","No side deck yet. Switch to Side Deck to add tech cards; before a match you can choose whether to sideboard."],
["無符合的卡","No matching cards"],["顯示","Showing"],["環境全卡池","full card pool in this format"],
["篩選卡牌","Filter cards"],["全部系列","All sets"],["系列","Set"],
["全部稀有度","All rarities"],["稀有度","Rarity"],["全部流派","All domains"],["流派","Domain"],
["清除篩選","Clear filters"],["不凡","Uncommon"],["稀有","Rare"],["史詩","Epic"],
["選擇傳奇","Choose a Legend"],["換傳奇會清走不符流派的卡","changing Legend removes off-domain cards"],
["選擇戰場","Choose battlefields"],["第一彈環境無禁卡","no bans in Set 1 format"],
["未選擇傳奇","No Legend chosen"],
["建立房間並取得房號給朋友，或入朋友的房號一起打，無須帳號。","Create a room and share the code, or join a friend's room. No account needed."],
["好友碼","Friend code"],["暱稱（例如 John）","Nickname (e.g. John)"],["暱稱","Nickname"],
["複製好友碼","Copy friend code"],["開房定入房","Create or join"],
["開房","Create room"],["入房","Join room"],["我的牌組","My deck"],
["環境（雙方要一致）","Format (both players must match)"],
["房號","Room code"],["例如 K7X3P9","e.g. K7X3P9"],["入房對戰","Join match"],
["請選擇與房主相同的環境。","Your format must match the host's; you'll be prompted if it differs."],
["建立房間並取得房號","Create room & get code"],
["建立房間後，請將房號傳給好友。雙方準備就緒後，即可開始對戰。","Share the code with your friend; when both are ready, you can start."],
["好友","Friends"],["我的好友碼","My friend code"],["複製","Copy"],["邀請","Invite"],
["刪除好友","Remove friend"],
["尚無朋友。加了之後輕觸「邀請」立即開房，房號會自動複製給你傳給該單位。","No friends yet. Add one, then tap Invite to create a room — the code is copied for you to send."],
["加朋友","Add friend"],["朋友好友碼","Friend's code"],["暱稱（自己記認）","Nickname (for your reference)"],
["我建立的房間・房號","My room · code"],["正在加入的房間・房號","Joined room · code"],
["複製房號","Copy room code"],["✓ 已連線","✓ Connected"],["未連線／已斷線","Not connected / disconnected"],
["請先統一雙方的環境（你目前選擇","Formats differ — match them before starting (you are on "],
["雙方","Players"],["房主","Host"],["客人","Guest"],["等朋友加入…","Waiting for a friend…"],
["未入房","Not joined yet"],["✓ 已準備","✓ Ready"],["未準備","Not ready"],["未連線","Not connected"],
["取消準備","Unready"],["準備好","Ready"],
["重新加入（更新牌組／環境）","Rejoin (update deck / format)"],["重新連線","Reconnect"],
["離開房間","Leave room"],
["好友加入後，請雙方選擇「準備好」，再由房主選擇「開始對戰」。連線中斷時，可使用相同房號重新加入。","Once your friend joins, both tap Ready, then you tap Start Battle. If they disconnect, rejoining with the same code resumes the match."],
["選好牌組及環境後，請選擇「準備好」，等待房主開始對戰。連線中斷時，可使用相同房號重新加入。","Pick your deck and format, tap Ready, and wait for the host to start. If you disconnect, rejoin with the same code to resume."],
["大廳聊天","Lobby chat"],["輸入訊息…","Say something…"],["傳送","Send"],
["好友碼已複製","Friend code copied"],["房號已複製，傳給朋友入房","Room code copied — send it to your friend"],
["已複製","Copied"],["請輸入朋友的好友碼","Enter your friend's code"],
["此是你自己的好友碼","That's your own friend code"],["對方已在好友名單中","Already added"],
["已加朋友","Added friend"],["暱稱已保存：","Name saved: "],
["輕觸頭像換傳奇・輕觸名改名","Tap avatar to change Legend · tap name to rename"],
["聲音","Sound"],["音樂同音效","Music & sound effects"],
["背景音樂同對戰音效音量","Background music and battle sound volume"],
["靜音","Mute"],["音樂同音效音量","Music and sound volume"],
["畫面同節奏","Display & pacing"],["半3D牌桌／2.5D企牌","Semi-3D board / 2.5D standees"],
["對戰畫面企牌同牌桌效果","Battle standee and board effects"],
["動畫速度","Animation speed"],["抽牌、移動、過場同提示節奏","Draw, movement, transitions and hint pacing"],
["慢","Slow"],["快","Fast"],["即時","Instant"],
["牌組庫、組牌器、預組同 AI 牌組跟環境。第一彈環境禁卡表未生效；第二、三彈跟繁中第二賽季禁卡表。","The library, builder, prebuilt and AI decks follow the format. No ban list in Set 1 format; Set 2/3 use the TC Season 2 ban list."],
["更多","More"],["加入主畫面","Add to Home Screen"],["當 App 用，全屏開 game","Use as an app, fullscreen"],
["核心規則、連線、保存、環境","Core rules, online, saving, formats"],
["官方禁卡表","Official ban list"],["繁中第二賽季・2026-11-23 生效","TC Season 2 · effective 2026-11-23"],
["牌組備份","Deck backup"],["匯出／匯入備份碼，搬去另一部裝置","Export / import a backup code to move devices"],
["⚠ 此環境封鎖了本機儲存，自組牌組關閉後會遺失，請去牌組庫匯出備份碼保存。","⚠ Local storage is blocked here — custom decks vanish when you close this. Export a backup code from the library."],
["✓ 你自己組的牌組（","✓ Your custom decks ("],
["副）會自動保存在此裝置，下次開啟遊戲時仍可使用。"," decks) are saved automatically on this device."],
["⚠ 此環境不給長存牌組","⚠ This environment can't store decks long-term"],
["瀏覽器／app 封鎖了本機儲存，你組的牌組（","The browser/app blocked local storage, so your decks ("],
["副）僅供本次使用，關閉後將會遺失。請透過「匯入／備份」匯出並保存備份碼，以便日後還原。"," decks) only last this session. Tap Import / Backup above to export a backup code; import it next time to restore them."],
["✓ 我的牌組會自動保存（","✓ My decks save automatically ("],
["正在檢查本機儲存…","Checking local storage…"],
["選擇傳奇做頭像","Choose a Legend avatar"],
["輕觸一位傳奇立即換頭像，頂欄、設定同連線都會用該單位","Tap a Legend to use them as your avatar in the top bar, Settings and Online"],
["預設紅漩渦頭像","Default red vortex avatar"],["預設紅漩渦","Default vortex"],
["頭像，輕觸以選擇傳奇做頭像","Avatar — tap to choose a Legend"],
["頭像已換：","Avatar changed: "],["已恢復預設的紅色漩渦頭像","Avatar reset to the default vortex"],
["修改玩家名稱","Edit player name"],["玩家名稱（例如 John）","Player name (e.g. John)"],
["玩家名稱","Player name"],
["最多 16 個字，會顯示在 VS、連線對戰及聊天。留空時將使用「玩家」。","Up to 16 characters. Shown in VS, Online and chat. Leave blank to use “Player”."],
["保存名稱","Save name"],["輕觸以修改名稱","tap to edit name"],["修改名稱","Edit name"],
["符文戰場紅漩渦標誌","Riftbound red vortex logo"],["真卡圖","card art"],["符文戰場標誌","Riftbound logo"],
["入門弟子","Novice Disciple"],["練劍弟子","Sword Disciple"],["守陣弟子","Formation Disciple"],
["悟劍弟子","Insight Disciple"],["破招弟子","Counter Disciple"],["鑄劍弟子","Forge Disciple"],
["親傳弟子","Personal Disciple"],["無極傳人","Wuju Heir"],
["第一章・踏入道場","Chapter 1 · Entering the Dojo"],["認識戰場、回合流程、符文","Battlefields, turn flow, runes"],
["開局與調度","Setup & Mulligan"],["認識傳奇、英雄、戰場與起手牌","Where Legends, Champions, battlefields and your hand come from"],
["回合流程","Turn Flow"],["開始階段 → 行動 → 結束回合","Beginning Phase → actions → end turn"],
["符文：能量與符能","Runes: Energy & Power"],["導引、休眠符文、回收符文","Channel, exhaust runes, recycle runes"],
["第二章・出牌、移動與得分","Chapter 2 · Playing, Moving & Scoring"],["休眠進場、征服、據守","Entering exhausted, conquer, hold"],
["打出單位與休眠進場","Playing Units & Entering Exhausted"],["單位一般打去基地，休眠進場","Units usually enter at base, exhausted"],
["活躍進場：迎敵之息","Entering Ready: Confront"],["效果令單位企直進場，立即移動","Effects that let a unit enter ready and move at once"],
["移動與征服","Moving & Conquering"],["基地出發，獨佔戰場得分","Leave base, solely occupy a battlefield to score"],
["據守得分","Hold Scoring"],["守住戰場，每回合開始得分","Keep a battlefield and score at the start of your turn"],
["第三章・戰鬥與傷害","Chapter 3 · Combat & Damage"],["總戰力、同時傷害、防守撤退","Total Might, simultaneous damage, defender retreat"],
["總戰力與同時傷害","Total Might & Simultaneous Damage"],["進攻防守同時分配傷害","Attacker and defender assign damage at the same time"],
["防守、撤退與控制權","Defending, Retreat & Control"],["守得住，進攻方要撤退","Hold your ground and the attacker retreats"],
["增益與戰力計算","Buffs & Might Math"],["臨時戰力、增益指示物點計","Temporary Might and how buff counters count"],
["第四章・法術對決","Chapter 4 · Showdowns"],["焦點傳遞、行動反應、雙方傳遞先結算","Passing focus, Actions/Reactions, both pass to resolve"],
["法術對決（一）：焦點傳遞","Showdown I: Passing Focus"],["哪個持有焦點、點傳給對方","Who holds focus and how to pass it"],
["法術對決（二）：行動與反應牌","Showdown II: Action & Reaction Cards"],["對決內打牌扭轉戰局","Play cards in the showdown to turn the fight"],
["法術對決（三）：對手回應","Showdown III: The Opponent Answers"],["傳遞焦點後，對手仍可回應並交回焦點","Passing isn't the end — they can play and pass back"],
["法術對決（四）：翻開暗藏牌","Showdown IV: Revealing Hidden Cards"],["暗藏牌在對決免費翻開","Reveal Hidden cards for free in a showdown"],
["第五章・法術、暗藏與反制","Chapter 5 · Spells, Hidden & Counters"],["反應窗口、反制、法術時機","Reaction windows, counters, spell timing"],
["暗藏與反制","Hidden & Counters"],["反應窗口、暗藏牌免費翻開","Reaction windows and free Hidden reveals"],
["法術時機與抽牌","Spell Timing & Drawing"],["行動、反應、暗藏點分","Telling Action, Reaction and Hidden apart"],
["第六章・關鍵字與裝備","Chapter 6 · Keywords & Gear"],["遊走、強攻、坦克、裝備費用","Ganking, Assault, Tank, equip costs"],
["關鍵字總覽：遊走","Keyword Tour: Ganking"],["強攻、堅守、坦克、偏折、急速、遊走","Assault, Shield, Tank, Deflect, Accelerate, Ganking"],
["裝備","Gear"],["打出裝備、付裝備費用、加戰力","Play gear, pay equip costs, gain Might"],
["第七章・最後一分與畢業","Chapter 7 · The Final Point & Graduation"],["最後一分、燃盡、完整練習賽","Final point, burn out, full practice match"],
["最後一分","The Final Point"],["只征服一處戰場未必能取得最後一分","A single conquer can't take the final point"],
["燃盡","Burn Out"],["牌堆抽空，對手得分","Empty deck, opponent scores"],
["完整練習賽・畢業戰","Full Practice Match · Graduation"],["用易大師預組打一場完整對局","Play a full game with the Master Yi prebuilt"],
["完成調度 → 打出一名單位到基地 → 結束回合","Mulligan → play a unit to base → end turn"],
["查看開始階段自動做了乜 → 打出發條管理員 → 結束回合","See what the Beginning Phase did → play Clockwork Keeper → end turn"],
["打出易大師・沉靜冥思（5能量＋1止靜符能）","Play Master Yi, Meditative (5 Energy + 1 Calm Power)"],
["打出堅毅普羅 → 結束回合 → 下回合移動征服左邊戰場","Play Stalwart Poro → end turn → next turn move and conquer the left battlefield"],
["先打迎敵之息，再打單位活躍進場並移動征服戰場","Play Confront first, then a unit entering ready, and move to conquer"],
["移動堅毅普羅去左邊戰場征服，得 1 分","Move Stalwart Poro to the left battlefield to conquer for 1 point"],
["據守得分後，將御水者直接打入你控制的戰場","After hold scoring, play the Waterbender straight into your battlefield"],
["帶易大師・精湛同嬉鬧幽靈進攻，贏戰鬥征服戰場","Attack with Master Yi, Honed and Playful Phantom; win combat and conquer"],
["結束回合，等蓋倫進攻，在對決傳遞焦點，靠防守戰力守住戰場","End turn, let Garen attack, pass focus in the showdown, and hold with defensive Might"],
["打紀律給御水者，再移動征服左邊戰場","Play Discipline on the Waterbender, then move and conquer the left battlefield"],
["御水者進攻 → 在對決傳遞焦點 → 雙方傳遞後戰鬥結算征服","Waterbender attacks → pass focus → both pass, combat resolves, conquer"],
["御水者進攻，對決內打準備應戰贏戰鬥","Waterbender attacks; play En Garde in the showdown to win combat"],
["雙單位進攻 → 先傳遞 → 蓋倫打準備應戰 → 你打紀律回應 → 雙方傳遞結算","Two units attack → pass first → Garen plays En Garde → answer with Discipline → both pass and resolve"],
["結束回合 → 蓋倫進攻 → 對決翻開暗藏格擋 → 守住戰場","End turn → Garen attacks → reveal Hidden Block in the showdown → hold the battlefield"],
["暗藏格擋 → 用抗爭反制袖劍 → 普羅存活","Hide Block → counter Hidden Blade with Rebuke → Poro survives"],
["打冥想抽牌，再打出堅毅普羅到基地","Play Meditation to draw, then play Stalwart Poro to base"],
["用遊走將易大師・精湛由左邊戰場直接移動去右邊戰場征服","Use Ganking to move Master Yi, Honed straight from the left battlefield to the right and conquer"],
["打出兇殘之柄裝給御水者，再進攻征服","Play Brutalizer, equip the Waterbender, then attack and conquer"],
["7 分征服不得分 → 下回合據守取得最後一分","Conquering at 7 points doesn't score → hold next turn for the final point"],
["打冥想觸發燃盡，查看住對手得 1 分（記住此教訓）","Play Meditation, trigger burn out, and watch the opponent score 1 (remember this lesson)"],
["贏完整練習賽，先到 8 分畢業","Win the full practice match — first to 8 points graduates"],
["易大師收你做弟子，","Master Yi takes you as a disciple: "],
["課由淺入深。完成一課解鎖下一課。","lessons from basics to advanced. Finish one to unlock the next."],
["教學模式・同正常對戰分開","Tutorial mode · separate from normal matches"],
["「劍，要由握劍開始學。」跟住易大師同陪練蓋倫，一章一章學：開局、符文、征服據守、戰鬥、法術對決、反制、裝備、最後一分。","“The sword begins with how you hold it.” Learn chapter by chapter with Master Yi and sparring partner Garen: setup, runes, conquer & hold, combat, showdowns, counters, gear, and the final point."],
["弟子稱號：","Disciple title: "],["進度","Progress"],["完成一章升一級","finish a chapter to rank up"],
["開始第一章・第一課","Start Chapter 1 · Lesson 1"],["重玩畢業戰","Replay the graduation match"],
["繼續：","Continue: "],["目標：","Objective: "],["已完成","completed"],["未解鎖","locked"],
["✓ 完成","✓ Done"],["教學模式進度","Tutorial progress"],
["進度存在此裝置，不影響正常對戰。","Progress is saved on this device and doesn't affect normal matches."],
["易大師教學提示","Master Yi tutorial hint"],["易大師教練","Coach Master Yi"],
["展開","Expand"],["收起","Collapse"],["教學提示","tutorial hint"],["步驟","Step"],
["重試本課","Retry lesson"],["離開教學","Leave tutorial"],["完成！","complete!"],
["教學進度","Tutorial progress"],["稱號：","Title: "],["下一課已解鎖。","next lesson unlocked."],
["已完成所有章節。","all chapters complete — you know Riftbound!"],
["重玩本課","Replay lesson"],["返回章節列表","Back to chapters"],["請再試一次","So close!"],
["「找出失誤的原因，再試一次。」","“Falling doesn't matter. Not knowing why does.”"],
["尚未達成本課目標，請再試一次。","Objective not met yet — try again."],
["開始本課","Start this lesson"],
["完成上一課後即可解鎖本課。","Finish the previous lesson to unlock this one"],
["請先離開連線房間，再進入教學。","An online room is open — leave it before entering the tutorial"],
["✓ 步驟完成：","✓ Step complete: "],
["「好劍。這一步，記入骨內。」","“Good sword work. Remember this step in your bones.”"],
["「你已掌握訣竅，蓋倫也開始提高警覺了。」","“Not bad. Garen is starting to fear you.”"],
["「穩住陣腳，才能把握進攻的時機。」","“Steady. A swordsman lives by steadiness.”"],
["「查看得出你諗過先出手，此習慣值千金。」","“You thought before striking. That habit is worth gold.”"],
["「好。下一課，難少少，取消驚。」","“Good. Next lesson is a little harder — don't be afraid.”"],
["「這一招乾淨俐落。」","“Clean and sharp. Even I want to applaud — but I'll hold back.”"],
["恭喜完成全部七章。從今天起，你就是無極傳人。","All seven chapters done. You are no longer a disciple — Wuju Heir, that title is yours."],
["完成。由今日起，你是"," complete. From today, you are a "],
["。繼續，取消驕傲。",". Keep going, and don't get proud."],
["練習賽落敗","Practice match lost"],["重新挑戰練習賽","Play the practice match again"],
["返回教學列表","Back to tutorial list"],
["符文戰場對戰","Riftbound Battle"],["主階段","Main Phase"],["起始階段","Beginning Phase"],
["開局調度","Mulligan"],["對局結束","Match over"],["手牌","Hand"],["經驗","XP"],
["暗藏","Hidden"],["額外能量","Bonus Energy"],["法術能量","Spell Energy"],
["休眠金幣","Exhausted Gold"],["金幣","Gold"],["棄牌","Trash"],["已出","Played"],
["英雄","Champion"],["異能","Ability"],["用異能","Use ability"],["活躍","Ready"],
["休眠","Exhausted"],["未導引","None channeled"],["基地","Base"],["已裝備","attached"],
["增益","Buff"],["暈眩","Stunned"],["符文堆","Rune Deck"],["卡背朝上","face down"],
["你控制","You control"],["無人控制","Uncontrolled"],["爭奪中","Contested"],
["法術對決中","Showdown"],["輕觸此處移動到此戰場","Tap here to move to this battlefield"],
["長按放大戰場卡查看詳細效果","Long-press to enlarge the battlefield card"],
["長按查看詳細效果","long-press for details"],["長按放大","long-press to enlarge"],
["長按查看詳情","long-press for details"],["聊天","Chat"],["投降","Concede"],
["大廳","Lobby"],["離開","Leave"],["音樂同音效：","Music & sound: "],
["半3D牌桌＋2.5D企牌開關","Semi-3D board + 2.5D standees toggle"],["2.5D企牌開關","2.5D standees toggle"],
["你持有焦點：打出牌或傳遞焦點","Focus is yours: play a card or pass focus"],
["焦點在","Focus is with "],["手：等該單位行動或傳遞焦點"," — wait for them to act or pass focus"],
["已選","Selected "],["輕觸目的地移動","tap a destination to move"],
["返回基地","Return to base"],["前往","Move to "],["敵方戰力","enemy Might "],
["（空）","(empty)"],["取消選擇","Clear selection"],["戰況","Log"],["結束回合","End Turn"],
["處理中……","Resolving…"],["回合正在行動……","'s turn…"],
["返回連線大廳","Back to online lobby"],["再來一局","Play again"],
["軍團：棄牌區打出不死軍團（3能量+狂怒符能）","Legion: play Undying Legion from trash (3 Energy + Fury Power)"],
["已選擇「","Selected “"],
["」・拉去發光位置放手，或輕觸掣打出","” · drag to a glowing spot and release, or tap a button to play"],
["輕觸手牌放大・拖曳至戰場即可打出・長按查看詳情","Tap a card to enlarge · drag to a battlefield to play · long-press for details"],
["對決可打","Playable in showdown"],["可反應","Reaction ready"],["可打出","Playable"],
["無手牌","No cards in hand"],["法術對決可打出","playable in the showdown"],
["反應窗口可打出","playable in the reaction window"],["費用足夠","affordable"],
["輕觸放大，拖曳至戰場即可打出","tap to enlarge, drag to a battlefield to play"],
["戰況紀錄","Battle log"],
["對局結束，輕觸「再來一局」或返回大廳。","Match over — tap Play again or return to the lobby."],
["法術對決","Showdown"],["反應窗口","Reaction window"],["連鎖","Chain"],
["你持有焦點","Focus is yours"],
["：打出行動／反應牌，或輕觸「傳遞焦點」給",": play an Action/Reaction card, or tap Pass Focus to give it to "],
["對方已經傳遞，你再傳遞就會","They already passed — if you pass again, it will "],
["結束對決、結算戰鬥","end the showdown and resolve combat"],["結算","resolve"],
["手：請等待對手出牌或交回焦點。"," — wait for them to play a card or pass focus back."],
["你已經傳遞，該單位再傳遞就會","You already passed — if they pass again, it will "],
["堆疊：","Stack: "],["結算前","before resolving"],["動畫・","Anim · "],
["動畫速度：慢／正常／快／即時","Animation speed: Slow / Normal / Fast / Instant"],
["動畫速度，目前","Animation speed, now "],
["焦點持有者（左：對手，右：你）","Focus holder (left: opponent, right: you)"],
["起手換牌","Mulligan"],
["選擇最多2張放到一旁換走，或保留手牌開始對局。","Set aside up to 2 cards to replace, or keep your hand to start."],
["據守計分","hold scoring"],["導引符文","channel runes"],["抽牌","draw"],["喚醒","ready up"],
["正在行動，請留意對手打出的卡牌；當對方進入我方控制的戰場時，將展開法術對決。請留意焦點的轉移。","is acting — watch what they play. Moving into an occupied battlefield starts a showdown and focus passes to you."],
["主階段・移動","Main Phase · Move"],["名單位","units"],["（總戰力","(total Might "],
["）：輕觸發光的戰場／基地移動，入有人的戰場會開法術對決。","): tap a glowing battlefield/base to move. Entering an occupied battlefield starts a showdown."],
["張手牌","cards in hand"],["可打出（以青光標示）","affordable (teal glow)"],
["名活躍單位","ready units"],["可移動（輕觸單位選擇）","can move (tap a unit to select)"],
["沒有可打出的手牌、無單位可移動，可以","No affordable cards and no units can move — you can "],
["主階段・你的回合","Main Phase · Your turn"],["傳遞焦點","Pass Focus"],
["對戰開始","Match start"],["對手","Opponent"],["你先手","You go first"],
[" 先手"," goes first"],["先手","First"],["後手","Second"],
["後手首回合導引 3 張符文（平時 2 張）","Second player channels 3 runes on turn 1 (usually 2)"],
["牌組「","Deck “"],
["副牌換牌：下一步決定是否進行（你","Sideboarding: decide next whether to play (you "],
["張・對手","cards · opponent "],
["副牌：雙方未設定，照原牌組開始","Side deck: neither player set one — starting with original decks"],
["輕觸任何位立即繼續・不輕觸會自動入下一步","Tap anywhere to continue · auto-advances if you don't"],
["對戰介紹：","Match intro: "],
["最多選出 2 張牌放到一旁。你抽同樣數量的牌，然後將放到一旁的牌置於主牌堆底部。輕觸牌放到一旁，再輕觸一次還原。","Set aside up to 2 cards. Draw that many, then put the set-aside cards on the bottom of your Main Deck. Tap a card to set it aside; tap again to restore."],
["放到一旁","Set aside"],["保留手牌","Keep hand"],["確認換牌","Confirm mulligan"],
["輕觸放到一旁換走","tap to set aside and replace"],["換走","replace"],
["是否進行 Side Deck（副牌換牌）？","Play with Side Deck sideboarding?"],
["對手是","Your opponent is "],
["玩的話，開局抽牌之前雙方可以將副牌與主牌堆","If you play, before the opening draw both players swap side-deck cards with their Main Deck "],
["一換一","one-for-one"],
["（主牌堆保持"," (Main Deck stays at "],
["張），亦可以換指定英雄；不玩就照原牌組直接開始。"," cards), and you may change your Chosen Champion. Skip to start with your original deck."],
["你副牌","Your side deck"],["張・對手副牌","cards · opponent side deck"],
["（你未設定副牌，玩的話你無法更換牌，但對手可以換）"," (you have no side deck set, so you can't swap, but your opponent can)"],
["玩，換牌","Yes, sideboard"],["不玩，直接開始","No, start now"],
["副牌換牌（Side Deck）","Sideboard (Side Deck)"],["對手：","Opponent: "],
["你用「","You are using “"],
["主牌堆與副牌","Main Deck and side deck swap "],
["：先輕觸一張主牌（換出），再輕觸一張副牌（換入），也可以先選擇副牌。主牌堆保持",": tap a main-deck card (out), then a side-deck card (in) — either order works. Main Deck stays at "],
["指定英雄目前是「","Chosen Champion is now “"],
["重置","Reset"],["不換牌，直接開始","No swaps, start now"],["確認換牌，開始","Confirm swaps & start"],
["輕觸主牌堆中的英雄即可將其設為指定英雄。如要指定副牌中的英雄，請先選擇一張主牌與其交換。","Tap a Champion in the Main Deck to make it your Chosen Champion. Tap one in the side deck and you must first pick a main-deck card to swap out."],
["輕觸以換出","tap to swap out"],["輕觸以換入","tap to swap in"],["換出","Out"],["換入","In"],
["你這副牌未設定副牌，無法更換牌。可以照原牌組開始，或之後去組牌器加副牌。","This deck has no side deck, so no swaps. Start with the original deck, or add a side deck in the builder later."],
["已重置，返回原本牌組","Reset to the original deck"],["取消選取","Selection cleared"],
["技能描述","Card text"],["完整效果：","Full effect:"],["完整效果","Full effect"],
["衍生物","Token"],["戰場","Battlefield"],["你控制","You control it"],["AI 控制","AI controls it"],
["⛔ 禁卡：繁中第二賽季（2026-11-23 生效）構築賽禁用，不可放入牌組","⛔ Banned: TC Season 2 (effective 2026-11-23) Constructed ban — can't be in a deck"],
["第一彈環境可用；第二／三彈環境跟繁中第二賽季禁卡表禁用","Legal in Set 1 format; banned in Set 2/3 formats under the TC Season 2 ban list"],
["⛔ 國際賽區 2v2 禁用（1v1 可用）","⛔ Banned in international 2v2 (legal in 1v1)"],
["⛔ 禁卡","⛔ Banned"],["能量","Energy"],["符能","Power"],["戰力","Might"],
["行動","Action"],["反應","Reaction"],["法術","Spell"],
["狂怒","Fury"],["止靜","Calm"],["心智","Mind"],["身軀","Body"],["渾沌","Chaos"],["秩序","Order"],
["征服","Conquer"],["據守","Hold"],["遊走","Ganking"],["強攻","Assault"],["堅守","Shield"],
["坦克","Tank"],["偏折","Deflect"],["急速","Accelerate"],["瞬息","Temporary"],
["軍團","Legion"],["狩獵","Hunt"],["等級","Level"],["伏擊","Ambush"],["後排","Backline"],
["預見","Vision"],["亡語","Deathwish"],["專屬","Signature"],["暈眩","Stun"],
["符文戰場規則（練習版跟足核心規則）","Riftbound Rules (practice version follows the core rules)"],
["組牌：","Deck building: "],
["1張傳奇、至少40張主牌（同名最多3張，含1張指定英雄）、剛好12張符文、3張不同名戰場。所有卡流派須符合傳奇兩個流派；專屬卡最多3張。","1 Legend, at least 40 main-deck cards (max 3 copies of a name, including 1 Chosen Champion), exactly 12 runes, 3 differently-named battlefields. Every card's domains must match your Legend's two domains; max 3 Signature cards."],
["副牌（Side Deck）：","Side Deck: "],
["每副牌組可以另外帶最多10張副牌，僅可放入單位/法術/裝備（不可放符文、傳奇、戰場），主牌+副牌同名合共最多3張、專屬卡合共最多3張，流派/禁卡/環境規則與主牌一樣。組牌器上面切換「副牌 Side Deck」就組到，保存/匯出會一起帶埋。對戰前（AI 同連線都是）會問你是否進行 Side Deck；玩就在開局抽牌之前與主牌堆一換一（主牌堆保持40張），可以換指定英雄，確認好先開始；不玩就照原牌組直接打。連線要雙方都同意玩、各自換好確認先開局。","Each deck may also carry up to 10 side-deck cards (units/spells/gear only — no runes, Legends or battlefields). Main + side combined max 3 copies of a name and 3 Signature cards; domain/ban/format rules match the main deck. Switch to Side Deck in the builder to build it; saving/exporting includes it. Before a match (AI and online) you're asked whether to sideboard; if yes, swap one-for-one with the Main Deck before the opening draw (Main Deck stays at 40), possibly changing your Chosen Champion, then confirm to start. Online requires both players to agree and confirm."],
["反應法術可以不打出：","Reaction spells are optional: "],
["對手打出法術結算之前，如果你手上有付得起的法術或反制牌，會彈窗給你選擇打邊張（之後選擇目標）或「不打出／跳過」。不打出就給對手法術照常結算，同一窗口不會再彈；反應牌永遠不會自動幫你打出。對決內打行動/反應/暗藏牌一樣可以選擇不打出，輕觸「傳遞焦點」給對方。","Before an opponent's spell resolves, if you hold an affordable Reaction spell or counter, a prompt lets you pick one (then its target) or choose Don't play / Skip. Skipping lets their spell resolve and won't prompt again in that window; Reaction cards are never auto-played. In a showdown you may likewise decline Action/Reaction/Hidden cards and tap Pass Focus."],
["瞬息（Temporary）：","Temporary: "],
["有瞬息的單位/裝備，在控制者起始階段開始、據守計分之前被消滅（喚醒之後先觸發），所以不可靠自己據守得分。瞬息是觸發式異能，會上連鎖：雙方可以打反應法術回應，不打出就讓過結算。消滅是真消滅，亡語照觸發，守護天使/中婭沙漏等替代效應照適用；多個瞬息只觸發一次。裝備住的裝備文字不生效，其瞬息不會觸發，甩了裝備才會。精靈/映像衍生物都有瞬息。","Units/gear with Temporary are killed at the start of their controller's Beginning Phase, before hold scoring (after readying), so they can't score by holding themselves. Temporary is a triggered ability that goes on the chain: both players may respond with Reaction spells, or pass to resolve. The kill is real — Deathwish triggers and replacement effects like Guardian Angel / Zhonya's Hourglass still apply; multiple Temporary instances trigger once. Attached gear's text is inactive, so its Temporary doesn't trigger until detached. Sprite/Reflection tokens have Temporary."],
["禁卡：","Bans: "],
["第二、三彈環境適用繁體中文賽區第二賽季官方禁卡表（2026-11-23 生效）：打擊宣言、達瑞文・征服勇士、戰或逃、廢料堆，及戰場夢境之樹、力量方尖碑、掠奪者船頭禁用，不可放入牌組；第一彈環境是禁卡表生效之前，呢啲卡照用得。輕觸設定或對戰頁「禁卡表」查看全表同來源。","Set 2/3 formats use the official TC Season 2 ban list (effective 2026-11-23): Strike Declaration, Draven, Conquering Warrior, Fight or Flight, Scrapheap, and the battlefields Dreaming Tree, Obelisk of Power and Reaver's Row are banned and can't be in a deck. Set 1 format predates the ban list, so those cards are legal there. Tap Ban list in Settings or Battle for the full list and source."],
["教學模式：","Tutorial mode: "],
["底部「教學」分類有易大師章節教學（7 章 21 課，第四章專講法術對決），同正常對戰分開，進度存在本機，順序解鎖、可以重玩。","The Tutorial tab has Master Yi's chapter lessons (7 chapters, 21 lessons; Chapter 4 is all about showdowns), separate from normal matches, with progress saved locally, sequential unlocks and replays."],
["開局：","Setup: "],
["傳奇與指定英雄放場邊，雙方各隨機1張戰場放中間（共2張），抽4張，可調度換最多2張。後攻首回合導引3張符文（平時2張）。","Legend and Chosen Champion start beside the board; each player puts a random battlefield in the middle (2 total), draws 4, and may mulligan up to 2. The second player channels 3 runes on turn 1 (usually 2)."],
["回合：","Turn: "],
["喚醒 → 起始（據守計分）→ 導引2符文 → 抽1 → 主階段 → 結束（單位回復）。","Ready → Beginning (hold scoring) → channel 2 runes → draw 1 → Main Phase → end (units recover)."],
["費用：","Costs: "],
["能量費用靠休眠符文；符能費用靠回收對應流派符文到符文堆底。同一符文可先休眠再回收。","Energy costs exhaust runes; Power costs recycle a matching-domain rune to the bottom of the Rune Deck. The same rune can be exhausted first, then recycled."],
["單位：","Units: "],
["休眠進場到基地或你控制的戰場。移動須休眠，基地↔戰場；遊走可戰場↔戰場。強攻=進攻戰力+，堅守=防守戰力+，坦克=戰鬥傷害先分配，暈眩=本回合戰鬥傷害0，增益=永久戰力+1（消耗後消失）。","Enter exhausted at base or a battlefield you control. Moving exhausts the unit, base↔battlefield; Ganking allows battlefield↔battlefield. Assault = +Might attacking, Shield = +Might defending, Tank = combat damage assigned first, Stun = 0 combat damage this turn, Buff = permanent +1 Might (gone when spent)."],
["法術對決與戰鬥：","Showdowns & combat: "],
["移動到有人的戰場開啟法術對決，進攻方先持有","Moving into an occupied battlefield starts a showdown; the attacker holds "],
["焦點","focus"],
["。持有焦點一方可以打出行動／反應／暗藏牌，打完焦點轉移至對方；不打出就輕觸「傳遞焦點」。雙方連續傳遞，法術對決先結束、結算戰鬥：雙方總戰力同時分配傷害，致命先、坦克先、不可過量分配。存活者回復；防守方存活則進攻方返回基地。對戰畫面頂部提示欄會一直顯示目前咩階段、焦點在哪個手、下一步做到乜；爭奪中的戰場會泛紅光，雙方總戰力徽章並排顯示。",". The focus holder may play Action/Reaction/Hidden cards, then focus passes; or tap Pass Focus to decline. When both pass in a row, the showdown ends and combat resolves: both sides' total Might is assigned as damage simultaneously, lethal first, Tank first, no over-assignment. Survivors recover; if defenders survive, attackers return to base. The hint bar atop the battle screen always shows the phase, who holds focus and what to do next; contested battlefields glow red with both Might totals side by side."],
["動畫速度：","Animation speed: "],
["設定 Sheet 滑桿或對戰提示欄右邊可以選擇慢／正常／快／即時；即時會跳過過場同節奏等待，結果照入戰況紀錄。","Use the Settings slider or the right end of the battle hint bar to pick Slow / Normal / Fast / Instant; Instant skips transitions and pacing waits, with results still logged."],
["得分：","Scoring: "],
["征服（取得控制）1分；自己回合開始據守每個戰場1分；同一戰場同一回合最多1分。先到8分贏；","Conquer (take control) for 1 point; at the start of your turn, hold each battlefield for 1 point; max 1 point per battlefield per turn. First to 8 wins; "],
["最後一分","the final point"],
["不能靠單一征服取得（改抽1張），須靠據守或同回合兩個戰場都得分。主牌堆抽空燃盡，對手得1分並洗回棄牌區。"," can't come from a single conquer (draw 1 instead) — it must come from holding, or scoring at both battlefields in one turn. Drawing from an empty Main Deck burns out: the opponent scores 1 and you shuffle your trash back."],
["連線對戰：","Online battles: "],
["底部「連線」分類建立房間並取得房號，朋友入房號加入，無須帳號。雙方選擇牌組、環境要一致（第一彈／第二彈／第三彈），輕觸準備後房主開打。房主部機跑規則，客人只看到自己手牌同公開資訊，對手手牌同牌堆次序不會外洩。大廳同對局中都可以聊天；斷線後用相同的房號重新加入，即可繼續對局對局。好友名單存在本機，邀請即是開房並複製房號給你傳給朋友。","In the Online tab, create a room for a code or join a friend's code — no account. Both pick decks and must match formats (Set 1 / Set 2 / Set 3); when both are ready the host starts. The host's device runs the rules; the guest only sees their own hand and public information — the opponent's hand and deck order never leak. Chat works in the lobby and in match; rejoining with the same code after a disconnect resumes. Friends are saved locally; Invite creates a room and copies the code to send."],
["我的牌組保存：","Saving my decks: "],
["組牌器保存、編輯、刪除同匯入的牌組會自動存入此裝置此 app／瀏覽器，下次開啟時仍會保留牌組及環境設定。Muse 內同主屏幕 app 是兩個分開的儲存，不會自動同步；搬牌組去另一邊要用牌組庫的「匯出全部我的牌組（備份碼）」再在另一邊匯入。如果瀏覽器封鎖儲存，牌組庫會出警告，時要靠備份碼保存。","Decks saved, edited, deleted or imported in the builder are stored automatically in this app/browser on this device, still in the library next time, with your format remembered. Muse and the home-screen app have separate storage and don't sync; move decks with Export all my decks (backup code) in the library, then import on the other side. If the browser blocks storage, the library warns you and backup codes are the way to keep decks."],
["環境：","Formats: "],
["主頁或設定選擇第一彈環境（起源＋試煉之地，272主牌／16傳奇／24戰場，禁卡表未生效）、第二彈環境（再加鑄魂淬鍊，466主牌／28傳奇／39戰場）或第三彈環境（再加潛能怒放，658主牌／40傳奇／54戰場）。牌組庫、組牌器、預組、AI 牌組及連線對戰均適用所選環境；第二、三彈環境禁卡表相同（繁中第二賽季），第一彈環境不適用禁卡表。你自己組的牌組會標示「第幾彈起可用」，在不符的環境會暫時不顯示，切換環境就見返，不會遺失。","Pick on Home or in Settings: Set 1 format (Origins + Proving Grounds, 272 main-deck cards / 16 Legends / 24 battlefields, no ban list), Set 2 format (adds Spiritforged, 466 / 28 / 39) or Set 3 format (adds Unleashed, 658 / 40 / 54). Library, builder, prebuilt decks, AI decks and online all follow the format; Set 2/3 share the TC Season 2 ban list, Set 1 has none. Your decks are tagged with the earliest format they're legal in and are hidden (not lost) in formats where they don't fit — switch format to see them again."],
["潛能怒放新機制：","New in Unleashed: "],
["經驗（XP）靠狩獵同卡牌效果獲得，不會自動消失；狩獵N＝征服／據守時獲得N經驗；等級N＝經驗夠N先有該效果；伏擊＝單位可當反應打到有己方單位的戰場（對決中）；後排＝戰鬥傷害最後分配；預知N＝查看牌堆頂N張，可回收任意數量。巴龍可以開第三個戰場「巴龍巢穴」，單位可由任意位置移動過去。","XP comes from Hunt and card effects and doesn't fade. Hunt N = gain N XP when you conquer/hold; Level N = effect active at N+ XP; Ambush = play the unit as a Reaction to a battlefield with your units (in a showdown); Backline = combat damage assigned last; Vision N = look at the top N cards and recycle any number. Baron can open a third battlefield, Baron Pit, which units can move to from anywhere."],
["暗藏：","Hidden: "],
["付任意符能將暗藏牌面朝下放你控制的戰場，之後免費以反應打出。金幣衍生物休眠進場，活躍後可消耗產生任意符能。偏折：敵方以法術/異能選擇該單位須額外付符能。增益每名單位最多一個（+1戰力，可消耗）。","Pay any Power to put a Hidden card face down at a battlefield you control, then play it later as a Reaction for free. Gold tokens enter exhausted and, once ready, can be spent for any Power. Deflect: enemies must pay extra Power to choose that unit with spells/abilities. Each unit can have at most one Buff (+1 Might, spendable)."],
["半3D牌桌＋2.5D企牌：","Semi-3D board + 2.5D standees: "],
["成個對局是斜視牌桌，基地同戰場的單位以全張真卡圖做企牌，垂直企在卡座上面，角度同牌桌斜度一致，有厚度同接觸影；傳奇區只是卡牌。召喚會升起現形，戰鬥同對決有企牌過場（衝鋒前傾、受擊震動閃光、傷害數字、陣亡倒下淡出）；專屬技能、傳奇異能、英雄登場、征服同據守就用圖標橫幅清晰顯示（例如「征服戰場 +1分」），不遮牌桌。輕觸任何位置可跳過，頂欄「3D」掣可成套關閉。","The match is a tilted board; units at base and battlefields stand as full real-card-art standees, upright on their bases at the board's angle, with thickness and contact shadows; the Legend zone is just the card. Summons rise into view; combat and showdowns animate the standees (charge lean, hit shake/flash, damage numbers, death fall/fade); Signature skills, Legend abilities, Champion arrivals, conquers and holds show as clear icon banners (e.g. “Conquer battlefield +1 pt”) without covering the board. Tap anywhere to skip; the 3D button in the top bar turns it all off."],
["真卡圖：","Real card art: "],
["手牌、場上單位、牌組庫同組牌器都用繁中真卡圖；","Hand, units in play, library and builder all use real TC card art; "],
["長按任何卡牌","long-press any card"],
["（手牌、單位、傳奇、戰場、棄牌區頂）可以放大查看全圖同技能描述，不會誤觸出牌。對戰畫面跟現實 playmat 佈局：對手在上（棄牌／符文／符文牌堆、主牌堆／基地／英雄／傳奇），中間左右兩個戰場夾住 0–8 分計分軌，你在下（傳奇／英雄／基地／主牌堆、符文牌堆／符文／棄牌）。"," (hand, unit, Legend, battlefield, top of trash) to enlarge it and read its text without misplaying. The battle screen follows a real playmat: opponent on top (trash / runes / Rune Deck, Main Deck / base / Champion / Legend), two battlefields in the middle around the 0–8 score track, you below (Legend / Champion / base / Main Deck, Rune Deck / runes / trash)."],
["卡池：起源（OGN）＋試煉之地（OGS）＋鑄魂淬鍊（SFD）＋潛能怒放（UNL 219編號：180主牌＋12傳奇＋12專屬＋15戰場）全部卡——658張主牌、40位傳奇、54張戰場，異畫／簽名版同名不重複計。潛能怒放繁中名同卡文跟編年史繁中對照，卡圖暫用簡中卡面，繁中 2026-12-25 發售。全部卡效果跟真卡文實作，包括打出/征服/據守/亡語/移動/進攻防守觸發、啟動異能、裝備費用、偏折收費、暗藏/反應/反制窗口、替代死亡、奪取控制、放逐，同經驗/狩獵/等級/伏擊/後排/預知。","Card pool: every card from Origins (OGN) + Proving Grounds (OGS) + Spiritforged (SFD) + Unleashed (UNL, 219 numbers: 180 main-deck + 12 Legends + 12 Signature + 15 battlefields) — 658 main-deck cards, 40 Legends, 54 battlefields, alternate-art/signature versions not double-counted. Unleashed TC names/text follow the Chronicle TC reference; card faces are temporarily Simplified Chinese until the TC release on 2026-12-25. All card effects follow the real card text, including play/conquer/hold/Deathwish/move/attack/defend triggers, activated abilities, equip costs, Deflect payments, Hidden/Reaction/counter windows, death replacement, control stealing, banishing, and XP/Hunt/Level/Ambush/Backline/Vision."],
["⛔ 官方禁卡表（","⛔ Official ban list ("],
["環境・繁體中文賽區第二賽季）"," format · TC Season 2)"],
["第一彈環境：禁卡表未生效。","Set 1 format: no ban list in effect."],
["你目前使用的是起源＋試煉之地時期，下面這張第二賽季禁卡表（2026-11-23 生效）當時尚未公布，所以第一彈環境的所有卡牌及戰場均可使用，組牌器不會封鎖。下面列出嚟給你對照第二／三彈環境。","You're playing the Origins + Proving Grounds era; the Season 2 ban list below (effective 2026-11-23) didn't exist yet, so every card and battlefield is legal in Set 1 format and the builder won't block them. Listed for comparison with Set 2/3 formats."],
["生效日期：2026-11-23","Effective: 2026-11-23"],
["（鑄魂淬鍊時期）。來源：官方粉專公告（2026-11-14）《符文戰場》繁體中文賽區禁卡表調整；整理頁"," (Spiritforged era). Source: official page announcement (2026-11-14), Riftbound TC ban-list update; compiled at "],
["符文戰場編年史・禁卡表","Riftbound Chronicle · Ban list"],
["。與官方公告不符時以官方為準。",". If this differs from the official announcement, the official version prevails."],
["構築賽（Constructed）禁用以下","Constructed bans the following "],
["張卡 + 3 個戰場","cards + 3 battlefields"],
["，不可放入主牌／副牌／戰場。此處的牌組庫同組牌器會標示「⛔ 禁卡」並阻止加入；牌組含禁卡會判為不合法。",", which can't go in the main deck / side deck / battlefields. The library and builder here mark them “⛔ Banned” and block adding them; a deck containing banned cards is illegal."],
["禁用卡牌（4）","Banned cards (4)"],["禁用戰場（3）","Banned battlefields (3)"],
["第三彈「潛能怒放」繁中 2026-12-25 發售","Set 3 “Unleashed” TC releases 2026-12-25 with "],
["沒有新禁卡表","no new ban list"],
["，第二彈與第三彈環境均適用上述禁卡表；第一彈環境是禁卡表生效之前的時期，不適用此表。未生效（繁中目前可用）：國際賽區已禁的艾克・回溯、匿蹤追獵者、卡牌騙術、競技場之巔、登峰之路，要等第四彈在繁中發售後先加入；中婭沙漏、星角獸牧人、夜曲・夢魘、割魂手喇煞、布琳希爾・雷霆之歌、耀眼極光、誘餌鉤、神皇座台、",", so Set 2 and Set 3 formats both use the list above; Set 1 format predates it and doesn't. Not yet in effect (currently legal in TC): internationally banned Ekko, Recurrence; Stealthy Pursuer; Card Trickery; Arena's Apex; Path to the Peak join only after Set 4 releases in TC; Zhonya's Hourglass, Starhorn Shepherd, Nocturne, Nightmare; Karthus, Harvester of Souls; Brynhildr, Song of Thunder; Dazzling Aurora; Bait Hook; God-Emperor's Throne; and "],
["燦星之泉（UNL-215，國際賽區已禁）","Star Spring (UNL-215, banned internationally)"],
["等，要等第五彈在繁中發售後先加入——即是燦星之泉在繁中第三彈環境仍然可用。易大師・無極劍聖只是國際賽區 2v2 禁用，1v1 可用。"," join only after Set 5 releases in TC — so Star Spring is still legal in TC Set 3 format. Master Yi, Wuju Bladesman is banned only in international 2v2; legal in 1v1."],
["變成主畫面 App","Make it a home-screen app"],
["用 Safari 輕觸「分享」→「加入主畫面」，主屏幕就會有「符文戰場」圖示，輕觸開全屏玩，無須再次搜尋。","In Safari tap Share → Add to Home Screen; a Riftbound icon appears on your home screen and opens fullscreen."],
["如何加","How to add"],["無須提我","Don't remind me"],["唔使","No thanks"],
["變成主畫面 App，輕觸查看如何加","Make it a home-screen app — tap to see how"],
["加入主畫面（當 App 用）","Add to Home Screen (use as an app)"],
["✓ 已加入主畫面","✓ On home screen"],["已從主畫面開啟","Already running as a home-screen app"],
["已加入主畫面，以後輕觸「符文戰場」圖示就開到","Added to home screen — tap the Riftbound icon to open it"],
["只存本次開啟","this session only"],["同對手講句…","Say something to your opponent…"],
["取消","Cancel"],["完成","Done"],["關閉","Close"],["知道","Got it"],["明白","Got it"],
["確認","Confirm"],["保存","Save"],["刪除","Delete"],["編輯","Edit"],["匯入","Import"],["匯出","Export"],
["傳遞焦點","Pass Focus"],["不打出／跳過","Don't play / Skip"],["唔打","Don't play"],["跳過","Skip"],
["選擇","Choose"],["目標","target"],["打出","Play"],["移動","move"],["進攻","attack"],["防守","defend"],
["抽","draw"],["棄","discard"],["消滅","kill"],["傷害","damage"],["回復","recover"],
["左邊戰場","left battlefield"],["右邊戰場","right battlefield"],["左邊","left"],["右邊","right"],
["目的地","destination"],["一名單位","a unit"],["單位","unit"],["符文","rune"],["戰場","battlefield"],
["手牌","hand"],["牌組","deck"],["回合","turn"],["開始階段","Beginning Phase"],["行動階段","Action phase"],
["撳","Tap"],["揀","choose"],["而家","now"],["呢個","this"],["呢度","here"],["呢課","this lesson"],
["唔好","don't"],["唔使","no need to"],["唔會","won't"],["不可","can't"],["可以","can"],
["已經","already"],["之後","afterwards"],["之前","before"],["如果","if"],["仲","still"],
["你嘅","your"],["佢嘅","their"],["你","You"],["佢","they"],["對手","opponent"],["朋友","friend"],
["嘅",""],["咗",""],["喺","in"],["係","is"],["唔","not"],["冇","no"],["・"," · "],["／"," / "],
["由淺入深","from basics to advanced"],["完成一課解鎖下一課","Finish one to unlock the next"],
["以查看牌表","to view the deck list"],["練習版","Practice"],["英雄套牌","Champion Deck"],
["的牌組"," deck"],["輕觸以換","tap to change"],["輕觸以選擇","tap to choose"],["輕觸以查看","tap to view"],
["用","Use "],
["：",": "],["，",", "],["。",". "],["；","; "],["（"," ("],["）",") "],["「","“"],["」","”"]
];
const I18N_PATTERNS=[
[/(\d+) 章由淺入深/g,"$1 chapters, step by step"],
[/(\d+) 課由淺入深/g,"$1 lessons from basics to advanced"],
[/我的 (\d+) 副/g,"mine: $1"],
[/先到 (\d+) 分贏/g,"First to $1 points wins"],
[/先到 (\d+) 分/g,"First to $1 points"],
[/我的牌組 (\d+) 副/g,"My decks: $1 "],
[/(\d+) 張可打出/g,"$1 playable"],
[/完成 (\d+)／(\d+) 課/g,"Completed $1/$2 lessons"],
[/教學 (\d+)\/(\d+) 課/g,"Tutorial $1/$2 lessons"],
[/進度 (\d+)\/(\d+) 課/g,"Progress $1/$2 lessons"],
[/步驟 (\d+)\/(\d+)/g,"Step $1/$2"],
[/已選(\d+)名（戰力(\d+)）/g,"Selected $1 (Might $2)"],
[/打出(\d+)費/g,"Play ($1)"],
[/(\d+)費×(\d+)/g,"$1-cost ×$2"],
[/主×(\d+) 副×(\d+)/g,"Main ×$1 Side ×$2"],
[/你(\d+):(\d+)/g,"You $1:$2"],
[/符文(\d+)\/(\d+)/g,"Runes $1/$2"],
[/手牌（(\d+)）/g,"Hand ($1)"],
[/回合(\d+)/g,"Turn $1"],
[/全(\d+)張/g,"$1 in total"],
[/(\d+) 張主牌/g,"$1 main-deck cards"],
[/(\d+) 位傳奇/g,"$1 Legends"],
[/(\d+) 張/g,"$1 cards"],
[/(\d+) 副/g,"$1 decks"],
[/(\d+) 課/g,"$1 lessons"],
[/(\d+) 章/g,"$1 chapters"],
[/(\d+) 分/g,"$1 pts"],
[/(\d+)費/g,"$1 cost"],
[/戰力(\d+)/g,"Might $1"],
[/(\d+)能量/g,"$1 Energy"],
[/(\d+)符能/g,"$1 Power"],
[/(\d+)經驗/g,"$1 XP"],
[/更換了 (\d+) 對/g,"swapped $1 pairs"],
[/調度時更換了 (\d+) 張牌/g,"mulliganed $1 cards"]
];
const I18N_MAP=new Map();I18N_PAIRS.forEach(p=>{if(!I18N_MAP.has(p[0]))I18N_MAP.set(p[0],p[1])});
const I18N_RE=new RegExp(I18N_PAIRS.map(p=>p[0]).sort((a,b)=>b.length-a.length)
.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),"g");
function translateText(s){
if(uiLang!=="en"||!s||!/[\u4e00-\u9fff]/.test(s))return s;
let out=s;
for(const[re,rep]of I18N_PATTERNS)out=out.replace(re,rep);
out=out.replace(I18N_RE,m=>I18N_MAP.get(m)||m);
return out.replace(/ {2,}/g," ").replace(/ ([,.!?;:])/g,"$1")}
const I18N_SKIP="script,style,textarea,.ztext,.chatmsg,.hname,.lname,.dname,[data-noi18n]";
let i18nBusy=false;
function translateDom(root){
if(uiLang!=="en"||!root||i18nBusy||typeof document.createTreeWalker!=="function"||typeof NodeFilter==="undefined")return;
i18nBusy=true;
try{
const scope=root.nodeType===1?root:document.body;
if(scope&&scope.closest&&scope.closest(I18N_SKIP)&&scope!==document.body)return;
const walker=document.createTreeWalker(scope,NodeFilter.SHOW_TEXT);
const nodes=[];let n;
while((n=walker.nextNode())){
if(!/[\u4e00-\u9fff]/.test(n.nodeValue))continue;
const par=n.parentElement;
if(par&&par.closest(I18N_SKIP))continue;
nodes.push(n)}
nodes.forEach(t=>{const v=translateText(t.nodeValue);
if(v!==t.nodeValue)t.nodeValue=v});
const els=scope.querySelectorAll?scope.querySelectorAll("[placeholder],[title],[aria-label],[alt]"):[];
els.forEach(el=>{
if(el.closest(I18N_SKIP))return;
["placeholder","title","aria-label","alt"].forEach(a=>{
const v=el.getAttribute(a);
if(v&&/[\u4e00-\u9fff]/.test(v)){const t=translateText(v);
if(t!==v)el.setAttribute(a,t)}})});
}finally{i18nBusy=false}}
if(typeof document!=="undefined"&&document.documentElement){
document.documentElement.lang=uiLang==="en"?"en":"zh-Hant";
if(typeof MutationObserver!=="undefined"){
const i18nObs=new MutationObserver(ms=>{
if(uiLang!=="en"||i18nBusy)return;
ms.forEach(m=>{
if(m.type==="childList")m.addedNodes.forEach(nd=>{
if(nd.nodeType===1)translateDom(nd);
else if(nd.nodeType===3&&nd.parentElement&&!nd.parentElement.closest(I18N_SKIP)){
const v=translateText(nd.nodeValue);if(v!==nd.nodeValue)nd.nodeValue=v}});
else if(m.type==="characterData"){
const nd=m.target;
if(nd.parentElement&&!nd.parentElement.closest(I18N_SKIP)){
const v=translateText(nd.nodeValue);if(v!==nd.nodeValue)nd.nodeValue=v}}
else if(m.type==="attributes"&&m.target.nodeType===1)translateDom(m.target)});
i18nObs.takeRecords()});
i18nObs.observe(document.documentElement,{childList:true,subtree:true,
characterData:true,attributes:true,
attributeFilter:["placeholder","title","aria-label","alt"]})}
if(document.body)translateDom(document.body)}

/* 分類 Tab Bar：主頁／對戰／牌組／教學／連線（設定收喺玩家 Sheet，唔佔分類） */
function tabBarHtml(){const active=view==="builder"?"library":view;
 const tabs=[["home","主頁","home"],["battle","對戰","battle"],["library","牌組","deck"],["tutorial","教學","school"],["online","連線","online"]];
 return `<nav class="tabbar" aria-label="主導航">${tabs.map(t=>`<button class="${active===t[0]?"on":""}" onclick="goTab('${t[0]}')" aria-current="${active===t[0]?"page":"false"}">${tabIcon(t[2])}<span>${t[1]}</span></button>`).join("")}</nav>`}
/* 玩家頂欄：紅漩渦 logo 頭像＋暱稱／環境；撳玩家開設定 Sheet，
   右邊圓掣係規則同設定。弟子稱號只喺教學入面顯示，頂欄唔出。 */
function langSegHtml(big,fromSettings){
 return `<div class="langseg${big?" big":""}" role="group" aria-label="語言 Language">
 <button class="${uiLang==="zh"?"on":""}" onclick="setUiLang('zh'${fromSettings?",true":""})" aria-pressed="${uiLang==="zh"}">繁中</button>
 <button class="${uiLang==="en"?"on":""}" onclick="setUiLang('en'${fromSettings?",true":""})" aria-pressed="${uiLang==="en"}">EN</button></div>`}
window.setUiLang=function(lang,fromSettings){
 uiLang=lang==="en"?"en":"zh";lsSet(LANG_KEY,uiLang);
 if(document.documentElement)document.documentElement.lang=uiLang==="en"?"en":"zh-Hant";
 render();if(fromSettings)settingsSheet();
 if(typeof translateDom==="function")translateDom(document.body)};
/* 撳頭像：底部 Sheet 揀任何傳奇做頭像（全 40 位，唔跟環境），存本機 */
let avatarReturnSettings=false;
window.avatarSheet=function(fromSettings){avatarReturnSettings=!!fromSettings;
 const sets=["起源","試煉之地","鑄魂淬鍊","潛能怒放"];
 showModal(`<div class="sheettitle">選擇傳奇做頭像</div>
 <p class="small mut" style="text-align:center;margin-top:-8px">輕觸一位傳奇立即換頭像，頂欄、設定同連線都會用該單位</p>
 <div class="legtilegrid" style="margin-bottom:14px">
 <button class="legtile ${!social.avatarLegend?"on":""}" onclick="pickAvatar('')" aria-label="預設紅漩渦頭像">
 <span class="avatadefault" style="position:absolute;inset:0"><img src="assets/icon-192.png" alt="符文戰場紅漩渦標誌"></span>
 ${!social.avatarLegend?'<span class="selmark">✓</span>':""}<span class="lname">預設紅漩渦</span></button></div>
 ${sets.map(set=>`<h3 style="font-family:var(--serif);letter-spacing:.1em">${set}</h3>
 <div class="legtilegrid">${Object.values(LEGENDS).filter(l=>l.set===set).map(l=>{
  const on=social.avatarLegend===l.id;
  return `<button class="legtile ${on?"on":""}" onclick="pickAvatar('${l.id}')" aria-label="用${esc(l.zh)}做頭像">
  <img src="${legendImg(l)}" alt="${esc(l.zh)} 真卡圖">${on?'<span class="selmark">✓</span>':""}
  <span class="lname">${l.zh}</span></button>`}).join("")}</div>`).join("")}
 <div class="acts"><button onclick="${avatarReturnSettings?"settingsSheet()":"closeModal()"}">取消</button></div>`)};
window.pickAvatar=function(id){social.avatarLegend=LEGENDS[id]?id:"";saveSocial();
 const back=avatarReturnSettings;avatarReturnSettings=false;
 render();if(back)settingsSheet();else closeModal();
 showToast(social.avatarLegend?"頭像已換："+LEGENDS[social.avatarLegend].zh:"已恢復預設的紅色漩渦頭像")};
/* 撳玩家名：改名對話框，存本機，VS／連線／聊天即刻用新名 */
window.editNameSheet=function(){
 showModal(`<div class="sheettitle">修改玩家名稱</div>
 <div class="nameedit"><input id="playernameinput" value="${esc(social.nickname)}" maxlength="16"
  placeholder="玩家名稱（例如 John）" aria-label="玩家名稱" autocomplete="off"
  onkeydown="if(event.key==='Enter')savePlayerName()"></div>
 <p class="small mut" style="line-height:1.65;text-align:center">最多 16 個字，會顯示在 VS、連線對戰及聊天。留空時將使用「玩家」。</p>
 <div class="acts"><button onclick="closeModal()">取消</button>
 <button class="primary" onclick="savePlayerName()">保存名稱</button></div>`);
 const el=document.querySelector("#playernameinput");
 if(el&&el.focus){el.focus();if(el.select)el.select()}};
window.savePlayerName=function(){const el=document.querySelector("#playernameinput");
 const v=el?el.value:"";closeModal();saveNickname(v)};
function appBarHtml(sub){
 return `<div class="playerbar">
 <button class="pava" onclick="avatarSheet()" aria-label="頭像，輕觸以選擇傳奇做頭像" title="選擇傳奇做頭像">${myAvatarHtml()}</button>
 <button class="pnamebtn" onclick="editNameSheet()" aria-label="玩家名稱 ${esc(myName())}，輕觸以修改名稱" title="修改名稱">
 <span class="pmeta"><b>${esc(myName())}</b>
 <span>${sub||envShort()+"環境"}</span></span></button>
 ${langSegHtml(false,false)}
 <button class="iconbtn" onclick="showRules()" aria-label="規則" title="規則">${tabIcon("rules")}</button>
 <button class="iconbtn" onclick="settingsSheet()" aria-label="設定" title="設定">${tabIcon("gear")}</button></div>`}
/* 設定 Bottom Sheet：PTCG Settings 式開關＋滑桿。改完即刻重開 Sheet 更新狀態，
   唔使跳頁；環境切換會重砌牌組池，Sheet 跟住刷新。 */
window.setAudioVol=function(v){auVol=Math.max(0,Math.min(2,Number(v)||0));auInit();
 if(auMaster)auMaster.gain.setTargetAtTime(AU_VOL[auVol],auCtx.currentTime,0.05);
 render();settingsSheet()};
window.setAnimSpeedIdx=function(v){const s=ANIM_SPEEDS[Math.max(0,Math.min(ANIM_SPEEDS.length-1,Number(v)||0))];
 if(!s)return;animSpeed=s[0];lsSet("riftbound-anim-speed",animSpeed);render();settingsSheet()};
window.settingsToggle3d=function(){toggleCutscene();settingsSheet()};
window.settingsEnv=function(e){setEnv(e);settingsSheet()};
window.settingsGo=function(v){closeModal();goTab(v)};
window.settingsSheet=function(){
 const ai=ANIM_SPEEDS.findIndex(s=>s[0]===animSpeed);
 const row=(icon,title,sub,val,onclick)=>`<button class="approw" onclick="${onclick}"><span class="ricon">${tabIcon(icon)}</span><span class="rmain"><b>${title}</b><span class="rsub">${sub}</span></span>${val?`<span class="rval">${val}</span>`:""}<span class="chev">›</span></button>`;
 showModal(`<div class="sheettitle">設定</div>
 <div class="setprofile"><button class="pava" onclick="avatarSheet(true)" aria-label="頭像，輕觸以選擇傳奇做頭像">${myAvatarHtml()}</button>
 <button class="pnamebtn" onclick="editNameSheet()" aria-label="玩家名稱 ${esc(myName())}，輕觸以修改名稱"><span class="pmain" style="display:block"><b>${esc(myName())}</b>
 <span>教學 ${tutDoneCount()}/${TUT_LEVELS.length} 課・我的牌組 ${userDecks.length} 副</span>
 <span>符文戰場練習 v1.3 beta・${envName()}</span>
 <span>輕觸頭像換傳奇・輕觸名改名</span></span></button></div>
 <div class="setgroup"><h3>語言 Language</h3><div class="setcard" style="padding:16px 18px">
 ${langSegHtml(true,true)}
 <p class="small mut" style="line-height:1.65;margin:12px 0 0">英文會翻譯介面、提示、教學同按鈕；卡名同卡文保留卡牌語言。English translates the interface, hints, tutorial and buttons; card names and card text stay in the card language.</p>
 </div></div>
 <div class="setgroup"><h3>聲音</h3><div class="setcard">
 <div class="setrow"><div class="smain"><b>音樂同音效</b><span class="ssub">背景音樂同對戰音效音量</span></div>
 <span class="sval">${auVol===0?"靜音":auVol===1?"低":"高"}</span></div>
 <div class="setslider"><span class="sicon">${tabIcon("sound")}</span>
 <input type="range" min="0" max="2" step="1" value="${auVol}" style="--fill:${auVol*50}%"
  onchange="setAudioVol(this.value)" aria-label="音樂同音效音量"></div>
 <div class="setticks"><span>靜音</span><span>低</span><span>高</span></div>
 </div></div>
 <div class="setgroup"><h3>畫面同節奏</h3><div class="setcard">
 <div class="setrow"><div class="smain"><b>半3D牌桌／2.5D企牌</b><span class="ssub">對戰畫面企牌同牌桌效果</span></div>
 <button class="switch ${csEnabled?"on":""}" onclick="settingsToggle3d()" role="switch" aria-checked="${csEnabled}" aria-label="半3D牌桌同2.5D企牌"><i></i></button></div>
 <div class="setrow"><div class="smain"><b>動畫速度</b><span class="ssub">抽牌、移動、過場同提示節奏</span></div>
 <span class="sval">${animSpeedLabel()}</span></div>
 <div class="setslider"><span class="sicon">${tabIcon("battle")}</span>
 <input type="range" min="0" max="3" step="1" value="${ai}" style="--fill:${ai/3*100}%"
  onchange="setAnimSpeedIdx(this.value)" aria-label="動畫速度"></div>
 <div class="setticks"><span>慢</span><span>正常</span><span>快</span><span>即時</span></div>
 </div></div>
 <div class="setgroup"><h3>環境（格式）</h3><div class="setcard" style="padding:16px 18px">
 ${envSegHtml("settingsEnv",true)}
 <p class="small mut" style="line-height:1.65;margin:12px 0 0">牌組庫、組牌器、預組同 AI 牌組跟環境。第一彈環境禁卡表未生效；第二、三彈跟繁中第二賽季禁卡表。</p>
 </div></div>
 <div class="setgroup"><h3>更多</h3><div class="appgroup" style="margin:0">
 ${row("phone","加入主畫面","當 App 用，全屏開 game","","closeModal();installApp()")}
 ${row("rules","點玩／規則","核心規則、連線、保存、環境","","closeModal();showRules()")}
 ${row("ban","官方禁卡表","繁中第二賽季・2026-11-23 生效","","closeModal();showBanList()")}
 ${row("backup","牌組備份","匯出／匯入備份碼，搬去另一部裝置",userDecks.length+" 副","settingsGo('library')")}
 </div></div>
 ${persistLineHtml()}
 <div class="acts"><button class="primary" onclick="closeModal()">完成</button></div>`)}
function largeTitleHtml(title,sub){return `<div class="largetitle"><h1>${title}</h1>${sub?`<p>${sub}</p>`:""}</div>`}
window.deckPicker=function(which){const cur=which==="ai"?aiDeckIdx:playerDeckIdx;
 ask(`<h2>${which==="ai"?"選擇 AI 牌組":"選擇你的牌組"}</h2><p class="small mut">${envName()}・輕觸一副立即換</p>
 ${deckPool.map((d,i)=>{const l=LEGENDS[d.legend];const errs=validateDeck(d);
  return `<button class="pickrow" onclick="pickDeck('${which}',${i})"><img src="${legendImg(l)}" alt="${esc(l.zh)}" loading="lazy">
  <span class="pmain"><b>${esc(d.name)}</b><span class="psub">${l.zh}・指定英雄 ${CARDS[d.champion].zh}${d.custom?"・我的牌組":d.auto?"・自動組牌":""}・${deckEnvTag(d)}${errs.length?'・<span class="err">不合法</span>':""}</span></span>
  ${i===cur?'<span class="check">✓</span>':""}</button>`}).join("")}
 <div class="acts"><button onclick="answer(null)">取消</button></div>`)};
window.pickDeck=function(which,i){if(which==="ai")aiDeckIdx=i;else playerDeckIdx=i;answer(null);render()};
window.legendSheet=function(){ask(`<h2>全部傳奇</h2><p class="small mut">${envName()}・輕觸一位立即用其牌組去對戰設定</p>
 ${envDef().legendSets.map(set=>`<h3 style="font-family:var(--serif);letter-spacing:.1em">${set}</h3>
 <div class="legtilegrid">${Object.values(LEGENDS).filter(l=>l.set===set).map(l=>{const on=deckPool[playerDeckIdx]&&deckPool[playerDeckIdx].legend===l.id;
  return `<button class="legtile ${on?"on":""}" onclick="answer(null);pickLegend('${l.id}')" aria-label="用${esc(l.zh)}的牌組">
  <img src="${legendImg(l)}" alt="${esc(l.zh)} 真卡圖" loading="lazy">${on?'<span class="selmark">✓</span>':""}
  <span class="lname">${l.zh}</span></button>`}).join("")}</div>`).join("")}
 <div class="acts"><button onclick="answer(null)">關閉</button></div>`)};

function unitHtml(u){const c=CARDS[u.cardId];const name=u.tokenName||c.zh;
 const canAct=u.owner===0&&G.turn===0&&G.phase==="main"&&u.ready;
 const ability=u.owner===0&&G.turn===0&&G.phase==="main"&&(hasFx(u,"viPump")||hasFx(u,"leeAscetic")||hasFx(u,"sett")||hasFx(u,"udyr")||u.cardId==="ogn111"||u.cardId==="unl160"||(typeof u.loc==="number"&&G.bfs[u.loc].id==="unlbf213")||(FULL_ACT[u.cardId]&&FULL_ACT[u.cardId].unit));
 const st=[u.buffs?`<i>增益×${u.buffs}</i>`:"",u.equip?`<i>裝備+${u.equip}</i>`:"",u.damage?`<i class="hurt">傷${u.damage}</i>`:"",u.stunned?`<i class="hurt">暈眩</i>`:"",u.ready?"":`<i>休眠</i>`].join("");
 const art=u.token&&TOKEN_INFO[u.token]?`<img src="${tokenImg(u.token)}" alt="${esc(name)}衍生物卡圖" loading="lazy">${u.token==="reflection"?'<i class="tokenbadge">映像</i>':""}`
  :u.token?`<div class="tokencard">${esc(name)}</div>`
  :`<img src="${cardImg(c)}" alt="${esc(name)}" loading="lazy">`;
 const isChamp=!!(c&&c.tags.includes(P(u.owner).legend.champ));
 const summonCls=seenUnitUids.has(u.uid)?"":" summon-in";seenUnitUids.add(u.uid);
 const ucCol=c?DOMCOL[c.domains[0]]:DOMCOL[P(u.owner).legend.domains[0]];
 return`<div class="ucard ${u.owner===0?"me":"foe"} ${u.ready?"":"exh"} ${canAct?"canact":""} ${selectedUnits.has(u.uid)?"sel":""}${targetMode&&targetMode.has(u.uid)?" targetable":""}${isChamp?" champ":""}${summonCls}" data-uid="${u.uid}" style="--uc:${ucCol}"
  ${u.token&&TOKEN_INFO[u.token]?`data-zoom="token:${u.token}"`:`data-zoom="card:${u.cardId}"`} onclick="unitTap(${u.uid})" role="button" aria-label="${esc(name)}，戰力${might(u)}，長按放大" title="${esc(name)}（長按放大）">
 ${art}<div class="mt">${might(u)}</div>
 <div class="ust">${st}</div>
 ${ability?`<button class="abilitybtn" onclick="event.stopPropagation();unitAbility(${u.uid})">用異能</button>`:""}
 </div>`}
/* 六流派符文符號（跟核心規則134.2形狀：狂怒三尖圓／止靜葉／心智日月／身軀菱形／渾沌六角漩渦／秩序翼形），以流派色呈現，唔用單字 */
function runeSym(domain){const s={
 Fury:'<path d="M12 1.5 14.6 7.2A7.4 7.4 0 1 1 9.4 7.2Z"/><circle cx="12" cy="13.4" r="3.1" fill="rgba(0,0,0,.28)"/>',
 Calm:'<path d="M20.5 3.5C11 4 4.8 9.6 4.2 19.8 14.4 19.2 20 13 20.5 3.5Z"/><path d="M5.6 18.4C8.6 13.4 13 8.8 18.6 5.4" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.7" stroke-linecap="round"/>',
 Mind:'<path d="M15.8 3.2a8.6 8.6 0 1 0 5 13.4A10.4 10.4 0 0 1 15.8 3.2Z"/><circle cx="16.6" cy="8.2" r="3" /><path d="M16.6 1.8v2M21.4 3.6l-1.4 1.4M23 8.2h-2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" fill="none"/>',
 Body:'<path d="M12 1.8 20.6 8.6 16.8 21.4H7.2L3.4 8.6Z"/><path d="M12 1.8 16.8 21.4M12 1.8 7.2 21.4M3.4 8.6h17.2" fill="none" stroke="rgba(0,0,0,.32)" stroke-width="1.5"/>',
 Chaos:'<path d="M12 1.6 21 6.8v10.4L12 22.4 3 17.2V6.8Z"/><path d="M12 7.2a4.8 4.8 0 1 1-4.8 4.8 3.4 3.4 0 1 0 3.4-3.4 2 2 0 1 1-2 2" fill="none" stroke="rgba(0,0,0,.4)" stroke-width="1.8" stroke-linecap="round"/>',
 Order:'<path d="M12 3.4 15 9.4l7.6-3.2-4.4 6.2 3.4.6-6.2 4.4L12 21.6l-3.4-4.2-6.2-4.4 3.4-.6L1.4 6.2 9 9.4Z"/><path d="M12 8.6 14 12l-2 3.4L10 12Z" fill="rgba(0,0,0,.3)"/>'};
 return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">${s[domain]||s.Order}</svg>`}
function runeHtml(p){return p.runes.map(r=>`<div class="rune d-${r.domain} ${r.ready?"":"exh"}" role="img" aria-label="${DOM[r.domain]}符文${r.ready?"（活躍）":"（休眠）"}" title="${DOM[r.domain]}符文${r.ready?"（活躍）":"（休眠）"}">${runeSym(r.domain)}</div>`).join("")||'<span class="mut">未導引</span>'}
function zoneBox(label,inner,cls,attrs){return `<div class="zonebox ${cls||""}" ${attrs||""}><span class="zlabel">${label}</span>${inner}</div>`}
function deckZone(count,label,attrs,kind){return zoneBox(label,`<div class="deckback" role="img" aria-label="${label}，${count} 張，卡背朝上">${cardBackHtml(kind,label+"卡背")}</div><div class="zcount">${count} 張</div>`,"",attrs||"")}
function trashZone(p,pi){const top=p.trash[p.trash.length-1];
 return zoneBox("棄牌",top?`<img class="trashimg" src="${cardImg(CARDS[top])}" alt="棄牌區頂 ${esc(CARDS[top].zh)}" data-zoom="card:${top}" loading="lazy"><div class="zcount">${p.trash.length} 張</div>`
  :`<div class="deckback" style="opacity:.35">空</div><div class="zcount">0 張</div>`,"",
  pi===undefined?"":'data-trash="'+pi+'"')}
function heroZone(pi){const p=P(pi),l=p.legend;
 return zoneBox("傳奇",`<span class="readybadge ${p.legendReady?"":"exh"}">${p.legendReady?"活躍":"休眠"}</span>
 <div class="heroslot ${p.legendReady?"":"exh"}"><img class="heroimg" src="${legendImg(l)}" alt="${esc(l.zh)}${p.legendReady?"":"（休眠）"}" data-zoom="legend:${l.id}" loading="lazy"></div>
 ${pi===0&&(LEGEND_ACTIVE.includes(l.id)||[0,1].some(i=>G.bfs[i].id==="sfdbf208"&&G.bfs[i].controller===0))?`<button class="mini ${G.turn===0&&G.phase==="main"&&p.legendReady?"playable":""}" ${G.turn===0&&G.phase==="main"?"":"disabled"} onclick="useLegend()">異能</button>`:""}`)}
function champZone(pi){const p=P(pi);
 if(!p.championZone)return zoneBox("英雄",`<div class="deckback" style="opacity:.35">已出</div><div class="zcount">指定英雄</div>`,"",'data-champ="'+pi+'"');
 const c=CARDS[p.championZone];
 return zoneBox("英雄",`<img class="champimg" src="${cardImg(c)}" alt="${esc(c.zh)}" data-zoom="card:${c.id}" loading="lazy">
 ${pi===0?`<button class="mini ${G.turn===0&&G.phase==="main"&&canAffordCard(p,c)?"playable":""}" ${G.turn===0&&G.phase==="main"?"":"disabled"} onclick="playChampion()">打出${c.energy}費</button>`:`<div class="zcount">${c.energy}費・戰力${c.might}</div>`}`,"",'data-champ="'+pi+'"')}
function baseZone(pi){const p=P(pi);const units=p.units.filter(u=>u.loc==="base");
 const gear=p.gear.length?`<div class="gearrow"><span class="glabel">裝備</span>${p.gear.map((g,i)=>{const gc=CARDS[g.cardId];
   const hasAb=fxOps(gc,"gear").length||(FULL_ACT[g.cardId]&&!FULL_ACT[g.cardId].unit)||["ogn040","ogn081","ogn120","ogn163","ogn204","ogn245"].includes(g.cardId);
   const ec=EQUIP_COST[g.cardId];
   return `<span class="gearchip ${g.ready?"":"exh"}" data-gearkey="${pi}:${i}" data-zoom="card:${g.cardId}" title="${esc(gc.zh)}${g.ready?"（活躍）":"（休眠）"}，長按放大"><span class="gearthumb"><img src="${cardImg(gc)}" alt="${esc(gc.zh)}" loading="lazy"></span><span>${gc.zh}${g.might?" +"+g.might:""}${g.attached?"（已裝備）":""}${g.ready?"":"（休眠）"}</span></span>
   ${pi===0&&isEquipment(gc)?`<button ${G.turn===0&&G.phase==="main"?"":"disabled"} onclick="equip(${i})">裝備${g.cardId==="unl158"?"1經驗":g.cardId==="unl188"?"≤3能量+1符能":ec?(ec[0]?ec[0]+"能量+":"")+"1符能":""}</button>`:""}
   ${pi===0&&hasAb?`<button ${G.turn===0&&G.phase==="main"?"":"disabled"} onclick="gearAbility(${i})" title="${esc(FULL_ACT[g.cardId]?FULL_ACT[g.cardId].label:"")}">${FULL_ACT[g.cardId]?esc(FULL_ACT[g.cardId].label):"用異能"}</button>`:""}`}).join("")}</div>`:"";
 const dest=pi===0&&moveDests().includes("base");
 return zoneBox("基地",`<div class="matunits">${units.map(unitHtml).join("")}</div>${gear}`,dest?"desthl":"",
  'data-base="'+pi+'"'+(pi===0?' onclick="baseTap(event)"':""))}
function runesZone(pi){const p=P(pi);
 return zoneBox(`符文 <b>${readyRunes(p)}/${p.runes.length} 活躍</b>`,
 `<div class="runes">${runeHtml(p)}</div>
 <div class="statrow"><span class="xpspan" title="經驗：狩獵同卡牌效果獲得，等級效果同付經驗異能用">經驗 <b>${p.xp||0}</b></span>${p.gold||p.goldExh?`<span class="goldtok" data-zoom="token:gold" title="金幣衍生物（長按放大）">${p.gold?`<span class="goldthumb"><img src="${tokenImg("gold")}" alt="金幣衍生物卡圖"></span>金幣 <b>×${p.gold}</b>`:""}${p.goldExh?`<span class="goldthumb exh"><img src="${tokenImg("gold")}" alt="休眠金幣衍生物卡圖"></span><span class="mut">休眠金幣 <b>×${p.goldExh}</b></span>`:""}</span>`:""}${p.energyPool?`<span>額外能量 <b>${p.energyPool}</b></span>`:""}${p.energyPoolSpell?`<span>法術能量 <b>${p.energyPoolSpell}</b></span>`:""}${allHidden(p).length?`<span>暗藏 <b>×${allHidden(p).length}</b></span>`:""}${pi===1?`<span class="opphandbacks" title="${oppLabel()}手牌 ${p.hand.length} 張（卡背朝上）"><span class="ohfan">${Array.from({length:Math.min(p.hand.length,7)},()=>cardBackHtml("main","")).join("")}</span>${oppLabel()}手牌 <b>${p.hand.length}</b></span>`:""}</div>`)}
function hiddenBacksHtml(pi,bf){return hiddenIds(P(pi),bf).map(id=>`<span class="hiddenback" ${pi===0&&id?`data-zoom="card:${id}" title="你的暗藏牌（面朝下，長按查看卡面）"`:`title="暗藏牌（面朝下）"`} role="img" aria-label="${pi===0?"你的":""+oppLabel()}暗藏牌，面朝下">${cardBackHtml("main","暗藏牌卡背")}<i>暗藏</i></span>`).join("")}
function bfZone(i){const bf=G.bfs[i],b=BFS[bf.id];
const dest=moveDests().includes(i);
const contested=bfContested(i),inShowdown=!!(G.combat&&G.combat.bf===i);
const myT=bfMight(i,0),foeT=bfMight(i,1);
return `<div class="bfbox ${bf.controller===0?"ctrl0":bf.controller===1?"ctrl1":""} ${dest?"desthl":""} ${contested?"contested":""} ${inShowdown?"showdownbf":""}"
data-zoom="bf:${bf.id}" onclick="bfTap(event,${i})" role="button"
aria-label="戰場「${esc(b.zh)}」${bf.controller!==null?(bf.controller===0?"，你控制":"，"+oppLabel()+" 控制"):"，無人控制"}${contested?"，爭奪中，你總戰力"+myT+"，"+oppLabel()+"總戰力"+foeT:""}${dest?"，輕觸此處移動單位到此戰場":"，長按查看詳細效果"}"
title="長按放大戰場卡查看詳細效果">
<img class="bfbg" src="${bfImg(b)}" alt="${esc(b.zh)} 戰場卡" loading="lazy"><div class="bfshade"></div>
${contested?`<div class="contesttag">${inShowdown?"法術對決中":"爭奪中"}</div>`:""}
<div class="bfinner">
<div class="bfhead2"><span class="bfname">${b.zh}</span>
<span class="ctrlbadge ${bf.controller===0?"me":bf.controller===1?"foe":""}">${bf.controller!==null?(bf.controller===0?"你控制":oppLabel()+" 控制"):"無人控制"}</span></div>
<div class="bfside foe"><span class="sidechip foe${contested&&foeT>myT?" win":""}" title="${oppLabel()} 單位總戰力"><span class="sidewho">${oppLabel()}</span><b>${foeT}</b></span>
<div class="matunits">${hiddenBacksHtml(1,i)}${bfUnits(i,1).map(unitHtml).join("")}</div></div>
<div class="bfside me"><span class="sidechip me${contested&&myT>foeT?" win":""}" title="你的單位總戰力"><span class="sidewho">你</span><b>${myT}</b></span>
<div class="matunits">${hiddenBacksHtml(0,i)}${bfUnits(i,0).map(unitHtml).join("")}</div></div>
</div>${dest?'<div class="bfdest">輕觸此處移動到此戰場</div>':""}</div>`}
function scoreTracker(){const a=P(1).score,b=P(0).score;
 const grid=(nums,score,cls)=>`<div class="scoregrid">${nums.map(n=>`<i class="${n<=score?"on "+cls:""}">${n}</i>`).join("")}</div>`;
 return `<div class="scoretrack"><div class="who foe">${oppLabel()} ${a}分</div>
 ${grid([0,1,2,3,4,5,6,7],a,"foe")}<div class="score8">8</div>
 ${grid([7,6,5,4,3,2,1,0],b,"me")}<div class="who me">你 ${b}分</div></div>`}
window.toggleLog=function(open){logOpen=open===undefined?!logOpen:open;render()};
function renderGame(){const p=P(0),ai=P(1);
 const myTurn=G.turn===0&&G.phase==="main"&&!G.over;
 const phaseName=G.over?"對局結束":G.phase==="setup"?"開局調度":G.phase==="start"?"起始階段":"主階段";
 const playable=myTurn?p.hand.filter(id=>canAffordCard(p,CARDS[id])).length:0;
 const sel=[...selectedUnits].map(unitByUid).filter(Boolean);
 const dests=moveDests();
 const latest=G.log.length?stripTags(G.log[0]):"";
  let status,actions="";
const foc=G.focus;
const sdIds=foc&&foc.holder===0&&foc.kind==="showdown"?playableInShowdown(0):[];
const rxIds=foc&&foc.holder===0&&foc.kind==="reaction"
?p.hand.filter(id=>CARDS[id].timing.includes("reaction")&&canAffordCard(p,CARDS[id])):[];
if(G.over)status="對局結束";
else if(foc&&(foc.kind==="showdown"||foc.kind==="reaction"||foc.kind==="chain")){
status=foc.holder===0?"你持有焦點：打出牌或傳遞焦點"
:"焦點在"+oppLabel()+"手：等該單位行動或傳遞焦點";
actions=`<button onclick="toggleLog(true)">戰況</button>`}
 else if(sel.length){status=`已選${sel.length}名（戰力${sel.reduce((t,u)=>t+might(u,"atk"),0)}）輕觸目的地移動`;
  actions=dests.map(d=>`<button class="primary" onclick="moveSelected(${d==="base"?"'base'":d})">${d==="base"?"返回基地":"前往"+BFS[G.bfs[d].id].zh+(bfUnits(d,1).length?"（敵方戰力"+bfUnits(d,1).reduce((t,u)=>t+might(u,"def"),0)+"）":"（空）")}</button>`).join("")
   +`<button onclick="clearSelection()">取消選擇</button>`}
 else if(myTurn){status=playable?`你的回合：${playable}張可打出・輕觸單位移動`:"你的回合：沒有可打出的手牌・移動或結束";
  actions=`${p.trash.includes("unl025")&&legionReady(p)&&canPay(p,3,1,"Fury")?'<button class="primary" onclick="playUndying()">軍團：棄牌區打出不死軍團（3能量+狂怒符能）</button>':""}<button onclick="toggleLog(true)">戰況</button><button class="gold endturn" onclick="endTurn()">結束回合</button>`}
 else if(G.turn===0)status="處理中……";
 else{status=oppLabel()+" 回合正在行動……";
  actions=`<button onclick="toggleLog(true)">戰況</button><button class="gold endturn" disabled>結束回合</button>`}
 if(G.over)actions=online?`<button onclick="toggleLog(true)">戰況</button><button class="primary" onclick="view='online';render()">返回連線大廳</button>`
  :`<button onclick="toggleLog(true)">戰況</button><button class="primary" onclick="startGame()">再來一局</button>`;
 return`<div class="game ${G.combat?"cam-combat"+G.combat.bf:G.turn===0?"cam-me":"cam-ai"} phase-${G.phase}">
 <div class="topbar">${navBrand("符文戰場對戰")}
 <span class="turnpill ${G.turn===0?"me":"foe"}"><span class="dot"></span>回合${G.turnNo} ${G.turn===0?"你":oppLabel()}<span class="turnphase">・${phaseName}</span></span>
 <div class="hud"><span class="hudchip score" title="你 ${p.score} 分，${oppLabel()} ${ai.score} 分，先到 ${G.victory} 分">你${p.score}:${ai.score}</span>
 <span class="hudchip energy">符文${readyRunes(p)}/${p.runes.length}</span>
 <span class="hudchip hand">手牌 ${p.hand.length}</span>
 ${(p.xp||ai.xp||formatEnv==="set3")?`<span class="hudchip xp" title="你 ${p.xp||0} 經驗，${oppLabel()} ${ai.xp||0} 經驗">經驗 ${p.xp||0}:${ai.xp||0}</span>`:""}</div>
 <button onclick="toggleCutscene()" aria-label="2.5D企牌開關" title="半3D牌桌＋2.5D企牌開關">3D${csEnabled?"●":"○"}</button><button onclick="toggleAudio()" aria-label="音樂同音效音量" title="音樂同音效：${auLabel()}">♪${auVol===0?"✕":auVol}</button><button onclick="showRules()" aria-label="規則" title="規則">？</button>
 ${online?`<button onclick="toggleChat()">聊天<span class="chatbadge" style="display:none"></span></button>
 ${online.inMatch?'<button class="danger" onclick="concedeOnline()">投降</button>':""}
 <button onclick="view='online';render()">大廳</button>`
 :'<button onclick="view=\'home\';render()">離開</button>'}</div>
 ${hintBarHtml()}
${online&&!online.connected?`<div class="banner">⚠ 同${esc(online.oppName||"對手")}的連線已中斷，對局暫停。${online.role==="guest"?"輕觸「大廳」並使用相同房號重新加入。":"請等待對方使用相同房號重新加入，以恢復對局。"}</div>`:""}
 ${G.banner?`<div class="banner">${esc(G.banner)}</div>`:""}
 <div class="board3d"><div class="mat" aria-label="對戰地圖（半3D牌桌）">
  <div class="mrow opp1">${trashZone(ai,1)}${runesZone(1)}${deckZone(ai.runeDeck.length,"符文堆","","rune")}</div>
  <div class="mrow opp2">${deckZone(ai.mainDeck.length,"主牌堆",'data-maindeck="1"')}${baseZone(1)}${champZone(1)}${heroZone(1)}</div>
  <div class="mrow mid ${G.bfs.length>2?"three":""}">${bfZone(0)}${scoreTracker()}${bfZone(1)}${G.bfs.length>2?bfZone(2):""}</div>
  <div class="mrow me1">${heroZone(0)}${champZone(0)}${baseZone(0)}${deckZone(p.mainDeck.length,"主牌堆",'data-maindeck="0"')}</div>
  <div class="mrow me2">${deckZone(p.runeDeck.length,"符文堆","","rune")}${runesZone(0)}${trashZone(p,0)}</div>
 </div></div>
 <div class="handstrip${handSelValid()?" selecting":""}"><div class="handlabel"><span>手牌（${p.hand.length}）</span>
 <span class="hint">${handSelValid()?"已選擇「"+esc(CARDS[handSel.id].zh)+"」・拉去發光位置放手，或輕觸掣打出":"輕觸手牌放大・拖曳至戰場即可打出・長按查看詳情"}</span><span class="sp"></span>
 ${myTurn?`<span class="playcount">${playable} 張可打出</span>`:""}</div>
 <div class="hand">${p.hand.map((id,i)=>{const c=CARDS[id];const afford=myTurn&&canAffordCard(p,c);
const sdOk=sdIds.includes(id),rxOk=rxIds.includes(id);
  const fanOff=i-(p.hand.length-1)/2;
  const fanDeg=Math.max(-14,Math.min(14,fanOff*3.6)).toFixed(1);
  const fanY=Math.min(13,Math.abs(fanOff)*2.4).toFixed(1);
   const selCls=(handSelValid()?(i===handSel.idx?" selpick":" handdim"):"")
    +(fxHideHandIdx===i?" dragsrc":"")
    +(typeof fxDrawHideIdx!=="undefined"&&fxDrawHideIdx.has(i)?" drawpending":"");
   return`<div class="hcard2 ${sdOk||rxOk?"sdplayable":afford?"playable":myTurn?"dim":""}${selCls}" style="--fan:${fanDeg}deg;--fany:${fanY}px" data-hidx="${i}" data-zoom="card:${id}" onclick="playHand(${i})" role="button" tabindex="0" aria-pressed="${handSelValid()&&i===handSel.idx}" aria-label="${esc(c.zh)}，${cardCost(p,c)}費${sdOk?"，法術對決可打出":rxOk?"，反應窗口可打出":afford?"，費用足夠":""}，輕觸放大，拖曳至戰場即可打出，長按查看詳情">
<img src="${cardImg(c)}" alt="${esc(c.zh)} 真卡圖" loading="lazy">
<span class="costchip">${cardCost(p,c)}</span>${sdOk?'<span class="sdtag">對決可打</span>':rxOk?'<span class="sdtag">可反應</span>':afford?'<span class="playtag">可打出</span>':""}
  <div class="hname">${esc(c.zh)}${cardPowerCost(p,c)?" +"+cardPowerCost(p,c)+"符能":""}</div></div>`}).join("")||'<div class="emptyzone">無手牌</div>'}</div></div>
 <div class="actionbar"><div class="abstatus"><div class="abmain">${status}</div>
 <div class="ablatest" id="ablatest">${esc(latest)}</div></div>${actions}</div>
 </div>`}
function deckOptions(sel){return deckPool.map((d,i)=>`<option value="${i}" ${i===sel?"selected":""}>${esc(d.name)}（${LEGENDS[d.legend].zh}）</option>`).join("")}
function fighterHtml(idx,who,cls){const d=deckPool[idx],l=LEGENDS[d.legend],v=LEGVIS[d.legend];
 return`<div class="fighter ${cls}" style="${legVars(d.legend)}" onclick="deckPicker('${cls==="foe"?"ai":"me"}')" role="button" aria-label="${who}：${esc(d.name)}，輕觸以換牌組"><div class="who">${who}</div>
 <div class="medallion"><img src="${legendImg(l)}" alt="${esc(l.zh)}"></div><div class="fname">${l.zh}</div>
 <div class="fdeck">${esc(d.name)}</div><div class="fdom">${domChips(l.domains)}</div>
 <div><span class="changehint">換牌組</span></div></div>`}
function renderHome(){const d=deckPool[playerDeckIdx];
 const featured=Object.values(LEGENDS).filter(x=>inEnvLegend(x)).slice(0,10);
 const showcase=[playerDeckIdx,...deckPool.map((x,i)=>i).filter(i=>i!==playerDeckIdx&&!deckPool[i].auto)].slice(0,8);
 const diffLabel=difficulty==="easy"?"簡單":difficulty==="hard"?"困難":"普通";
 return`${appBarHtml(envShort()+"環境")}
 <div class="homefill">
 <div class="homeenv"><div class="hehead"><b>環境（格式）</b>
 <span>${envStats().cards} 張主牌・${envStats().legends} 位傳奇・先到 8 分贏</span></div>
 ${envSegHtml("setEnv",true)}</div>
 <div class="cattiles">
 <button class="cattile" onclick="goTab('battle')"><span class="cbadge">${diffLabel}</span>
 <span class="cicon">${tabIcon("battle")}</span><span><b>對戰</b><span class="csub">AI 練習・選擇牌組及難度</span></span></button>
 <button class="cattile" onclick="goTab('library')"><span class="cbadge">${deckPool.length} 副</span>
 <span class="cicon">${tabIcon("deck")}</span><span><b>牌組</b><span class="csub">預組、流行構築、我的 ${userDecks.length} 副</span></span></button>
 <button class="cattile" onclick="goTab('tutorial')"><span class="cbadge">${tutDoneCount()}/${TUT_LEVELS.length} 課</span>
 <span class="cicon">${tabIcon("school")}</span><span><b>教學</b><span class="csub">易大師收徒・${TUT_CHAPTERS.length} 章由淺入深</span></span></button>
 <button class="cattile" onclick="goTab('online')">${social.friends.length?`<span class="cbadge">${social.friends.length} 位好友</span>`:""}
 <span class="cicon">${tabIcon("online")}</span><span><b>連線</b><span class="csub">房號入房・好友・聊天</span></span></button>
 </div>
 <div class="sechead"><h2>牌組精選</h2><button onclick="goTab('library')">全部牌組</button></div>
 <div class="deckrail" aria-label="牌組精選，左右碌查看更多">${showcase.map(i=>deckTileHtml(deckPool[i],i)).join("")}</div>
 </div>
 <div class="sechead"><h2>傳奇精選</h2><button onclick="legendSheet()">全部傳奇</button></div>
 <div class="legrail" aria-label="傳奇精選，左右碌查看更多">${featured.map(x=>{const on=d.legend===x.id;
  return `<button class="legtile ${on?"on":""}" onclick="pickLegend('${x.id}')" aria-label="用${esc(x.zh)}的牌組">
  <img src="${legendImg(x)}" alt="${esc(x.zh)} 真卡圖" loading="lazy">${on?'<span class="selmark">✓</span>':""}
  <span class="lname">${x.zh}</span></button>`}).join("")}</div>
`}
function renderBattle(){
 return`${appBarHtml("AI 對戰")}
 ${largeTitleHtml("對戰","請選擇雙方的牌組及難度，再輕觸「開始對戰」。率先取得 8 分者獲勝。")}
 <div class="matchcard">
 <h3>雙方牌組（輕觸以換）</h3>
 <div class="matchup">${fighterHtml(playerDeckIdx,"你","me")}<div class="vsdiamond">VS</div>${fighterHtml(aiDeckIdx,"AI 對手","foe")}</div>
 <h3>AI 難度</h3>
 <div class="seg">
 <button class="${difficulty==="easy"?"on":""}" onclick="difficulty='easy';render()">簡單<span class="small">・練流程</span></button>
 <button class="${difficulty==="normal"?"on":""}" onclick="difficulty='normal';render()">普通</button>
 <button class="${difficulty==="hard"?"on":""}" onclick="difficulty='hard';render()">困難<span class="small">・會反制</span></button></div>
 <h3>環境（格式）</h3>
 ${envSegHtml("setEnv",true)}
 <p class="small mut" style="line-height:1.65;margin:12px 2px 0">${formatEnv==="set1"?"第一彈時期禁卡表未生效，全部卡可用。":"跟繁中第二賽季禁卡表（2026-11-23 生效）。"}</p>
 </div>
 <div class="startsticky"><button class="primary start" onclick="startGame()">開始對戰</button></div>
 <div class="actiontiles">
 <button onclick="aiDeckIdx=Math.floor(Math.random()*deckPool.length);render()">AI 隨機牌組</button>
 <button class="gold" onclick="goTab('online')">連線對戰</button>
 <button onclick="showRules()">點玩／規則</button>
 <button onclick="showBanList()">禁卡表</button></div>`}
window.pickLegend=function(id){const i=deckPool.findIndex(d=>d.legend===id);if(i>=0)playerDeckIdx=i;view='battle';render();window.scrollTo(0,0)};
function renderLibrary(){
 return`${appBarHtml(envShort()+"環境・"+deckPool.length+" 副")}
 ${largeTitleHtml("牌組",envShort()+"環境全部牌組，輕觸一副查看牌表，或自己組一副。")}
 <div class="libhead"><div class="libsearch"><input id="libdeckq" placeholder="搜尋牌組名／傳奇…" value="${esc(libDeckQ)}" oninput="libDeckQ=this.value;document.querySelector('#liblist').innerHTML=libraryListHtml()"></div>
 <button class="primary" onclick="openBuilder()">＋ 新建</button></div>
 <div class="libactions">
 <button onclick="openBuilder()">組牌器</button>
 <button onclick="backupSheet()">匯入／備份</button></div>
 ${persistBannerHtml()}
 <div id="liblist">${libraryListHtml()}</div>`}
window.backupSheet=function(){showModal(`<div class="sheettitle">匯入／備份</div>
 <p class="small mut" style="line-height:1.7;margin-top:0">${storageState==="blocked"
  ?"⚠ 目前無法儲存，牌組僅供本次使用；請匯出並保存備份碼，日後可透過匯入功能還原。"
  :"自組牌組會自動保存在此裝置。備份碼給你搬去另一部裝置，或由 Muse 搬去主屏幕 app（兩邊儲存分開）；匯入會還原全部我的牌組。"}</p>
 <textarea id="importcode" rows="4" style="width:100%" placeholder="貼上牌組碼或全部備份碼"></textarea>
 <div class="acts"><button class="primary" onclick="importDeck()">匯入到牌組庫</button></div>
 <div class="acts"><button onclick="exportAllDecks()" ${userDecks.length?"":"disabled"}>匯出全部我的牌組（${userDecks.length} 副）</button>
 <button onclick="closeModal();showBanList()">禁卡表</button></div>
 <div class="acts"><button onclick="closeModal()">關閉</button></div>`)};
function deckTileHtml(d,i){const l=LEGENDS[d.legend],errs=validateDeck(d);
 return `<button class="decktile ${i===playerDeckIdx?"sel":""}" onclick="deckDetail(${i})" aria-label="${esc(d.name)}，輕觸以查看牌表">
 <img class="cover" src="${legendImg(l)}" alt="${esc(l.zh)} 真卡圖" loading="lazy"><span class="shade"></span>
 <span class="dbadges">${d.custom?'<span>我的牌組</span>':d.auto?'<span>自動組牌</span>':""}<span>${deckEnvTag(d)}</span>${i===playerDeckIdx?'<span>使用中</span>':""}${errs.length?'<span class="bad">不合法</span>':""}</span>
 <span class="inner"><span class="dname">${esc(d.name)}</span>
 <span class="dmeta">${l.zh}・指定英雄 ${CARDS[d.champion].zh}<br>主牌 ${deckCount(d)}${sideCount(d)?"・副牌 "+sideCount(d):""}・符文 ${Object.entries(d.runes).map(([k,v])=>DOM[k]+v).join("/")}</span>
 <span style="display:block;margin-top:7px">${domChips(l.domains)}</span></span></button>`}
window.deckDetail=function(i){if(!deckPool[i])return;ask(deckDetailHtml(i))};
function deckDetailHtml(i){const d=deckPool[i],l=LEGENDS[d.legend],errs=validateDeck(d);
 return `<div class="sheetdeck"><img src="${legendImg(l)}" alt="${esc(l.zh)} 真卡圖">
 <div><h2 style="margin:0">${esc(d.name)}</h2>
 <div class="small mut" style="margin-top:4px;line-height:1.6">${l.zh}・指定英雄 ${CARDS[d.champion].zh}<br>主牌 ${deckCount(d)}・副牌 ${sideCount(d)}/10・符文 ${Object.entries(d.runes).map(([k,v])=>DOM[k]+v).join("/")}</div>
 <div style="margin-top:7px">${domChips(l.domains)}<span class="badge set">${deckEnvTag(d)}</span>${d.custom?'<span class="badge set">我的牌組</span>':""}</div></div></div>
 ${d.note?`<p class="small" style="line-height:1.7">${esc(d.note)} ${d.src?`<a href="${d.src.url}" target="_blank" rel="noopener">${esc(d.src.label)}</a>`:""}</p>`:""}
 <p class="small mut" style="line-height:1.7">戰場：${d.bfs.map(b=>BFS[b].zh).join("、")}<br>${errs.length?'<span class="err">'+errs.join("；")+"</span>":'<span class="ok">✓ 合法牌組</span>'}</p>
 <div class="acts"><button class="primary" onclick="answer(null);playerDeckIdx=${i};view='battle';render();window.scrollTo(0,0)">用這副打 AI</button>
 <button onclick="answer(null);aiDeckIdx=${i};view='battle';render();window.scrollTo(0,0)">給 AI 用</button></div>
 <div class="acts">${d.custom?`<button onclick="answer(null);openEditDeck(${i})">編輯這副</button><button onclick="answer(null);openBuilder(${i})">複製一份</button>`
  :`<button onclick="answer(null);openBuilder(${i})">複製到組牌器</button>`}
 <button onclick="exportDeck(${i})">匯出牌組碼</button>
 ${d.custom?`<button class="danger" onclick="deleteUserDeck(${i})">刪除</button>`:""}</div>
 <h3>主牌表（${deckCount(d)}）</h3>
 ${Object.entries(d.cards).sort((a,b)=>CARDS[a[0]].energy-CARDS[b[0]].energy).map(([id,n])=>`<div class="cardlistrow">
  <img src="${cardImg(CARDS[id])}" alt="${esc(CARDS[id].zh)}" data-zoom="card:${id}" loading="lazy">
  <span class="cmain">${CARDS[id].zh} ${isBannedCard(CARDS[id])?banBadge():""}<br><span class="mut small">${CARDS[id].en} ${CARDS[id].code}・${CARDS[id].energy}費${CARDS[id].power?"+"+CARDS[id].power+"符能":""}${CARDS[id].type==="unit"?"・戰力"+CARDS[id].might:""}</span></span>
  <span class="cqty">×${n}</span></div>`).join("")}
 <h3>副牌 Side Deck（${sideCount(d)}/10）</h3>
 ${sideCount(d)?Object.entries(d.side).sort((a,b)=>CARDS[a[0]].energy-CARDS[b[0]].energy).map(([id,n])=>`<div class="cardlistrow">
  <img src="${cardImg(CARDS[id])}" alt="${esc(CARDS[id].zh)}" data-zoom="card:${id}" loading="lazy">
  <span class="cmain">${CARDS[id].zh} ${isBannedCard(CARDS[id])?banBadge():""}<br><span class="mut small">${CARDS[id].en} ${CARDS[id].code}・${CARDS[id].energy}費${CARDS[id].power?"+"+CARDS[id].power+"符能":""}${CARDS[id].type==="unit"?"・戰力"+CARDS[id].might:""}</span></span>
  <span class="cqty">×${n}</span></div>`).join("")
  :'<p class="small mut" style="line-height:1.6">未設定副牌。複製到組牌器，切換「副牌 Side Deck」加最多10張針對牌；對戰前會問你是否進行換牌。</p>'}
 <div class="acts"><button onclick="answer(null)">關閉</button></div>`}
function libraryListHtml(){const q=libDeckQ.trim().toLowerCase();
 const match=d=>!q||d.name.toLowerCase().includes(q)||LEGENDS[d.legend].zh.includes(libDeckQ.trim())||LEGENDS[d.legend].en.toLowerCase().includes(q);
 const main=deckPool.map((d,i)=>!d.auto&&match(d)?deckTileHtml(d,i):"").join("");
 const auto=deckPool.map((d,i)=>d.auto&&match(d)?deckTileHtml(d,i):"").join("");
 return`
 ${main?`<div class="deckgrid">${main}</div>`:'<p class="mut">找不到符合的牌組。</p>'}
 ${auto?`<div class="sechead"><h2>全卡池自動組牌</h2></div>
 <p class="small mut" style="margin-top:-4px">其餘傳奇每位一副合法牌組，可以直接打或複製去組牌器改。</p>
 <div class="deckgrid">${auto}</div>`:""}
`}
window.exportDeck=async function(i){const code=deckCode(deckPool[i]);
 try{await navigator.clipboard.writeText(code)}catch(e){}
 await ask(`<h3>牌組碼（已嘗試複製）</h3><textarea rows="5" style="width:100%" readonly onclick="this.select()">${code}</textarea>
 <div class="acts"><button class="primary" onclick="answer(null)">完成</button></div>`)};
window.exportAllDecks=async function(){
 if(!userDecks.length){alert2("尚無我的牌組可以匯出");return}
 const code=deckCode({app:"riftbound-practice",v:1,env:formatEnv,decks:userDecks});
 try{await navigator.clipboard.writeText(code)}catch(e){}
 await ask(`<h3>全部我的牌組備份碼（${userDecks.length} 副，已嘗試複製）</h3>
 <p class="small mut">保存好條碼；在另一部裝置／主屏幕 app 的牌組庫貼上匯入，就還原全部牌組。</p>
 <textarea rows="5" style="width:100%" readonly onclick="this.select()">${code}</textarea>
 <div class="acts"><button class="primary" onclick="answer(null)">完成</button></div>`)};
window.importDeck=function(){const raw=parseDeckCode($("#importcode").value);
 const list=Array.isArray(raw)?raw:(raw&&Array.isArray(raw.decks)?raw.decks:(raw?[raw]:null));
 if(!list||!list.length){alert2("牌組碼不正確");return}
 let added=0,updated=0,skipped=0;const imported=[];
 list.forEach(r=>{const d=sanitizeDeck(r);if(!d){skipped++;return}
  imported.push(d);
  const i=userDecks.findIndex(x=>x.id===d.id);
  d.updatedAt=Date.now();
  if(i>=0){userDecks[i]=d;updated++}else{userDecks.push(d);added++}});
 if(!added&&!updated){alert2("牌組碼不正確，內沒有可用牌組");return}
 /* 匯入嘅牌組喺而家環境見唔到就切去啱嘅環境（第一彈牌組唔使切、第二彈切第二彈、第三彈切第三彈），唔好入完見唔到 */
 {const need=imported.filter(d=>!deckInEnv(d)).map(d=>deckMinEnv(d));
  if(need.length)formatEnv=need.sort((a,b)=>ENV_ORDER.indexOf(b)-ENV_ORDER.indexOf(a))[0]}
 persistState("import");rebuildDeckPool();closeModal();render();
 showToast(storageState==="blocked"
  ?"⚠ 已匯入 "+(added+updated)+" 副，但儲存被封鎖，關閉後會遺失，請保存備份碼"
  :"✓ 已匯入 "+added+" 副"+(updated?"、更新 "+updated+" 副":"")+(skipped?"（跳過 "+skipped+" 副不正確）":"")+"，下次開啟遊戲時仍可使用")};
window.openEditDeck=function(i){const d=deckPool[i];if(!d||!d.custom)return;
 builder=cloneDeck(d);builder.side=builder.side||{};builderZone="main";
 builderEditId=d.id;view="builder";render()};
window.deleteUserDeck=async function(i){const d=deckPool[i];if(!d||!d.custom)return;
 const ok=await ask(`<h3>刪除「${esc(d.name)}」？</h3>
 <p class="small mut">刪除後只能透過備份碼還原。</p>
 <div class="acts"><button onclick="answer(null)">取消</button>
 <button class="primary" onclick="answer(true)">刪除</button></div>`);
 if(!ok)return;
 userDecks=userDecks.filter(x=>x.id!==d.id);
 if(builderEditId===d.id)builderEditId=null;
 persistState("delete");rebuildDeckPool();render();
 showToast("已刪除「"+d.name+"」")};
function alert2(msg){ask(`<h3>${esc(msg)}</h3><div class="acts"><button class="primary" onclick="answer(null)">知道</button></div>`)}
window.showBanList=function(){
 const cardRow=c=>`<div class="librow"><img class="libthumb" src="${cardImg(c)}" alt="${esc(c.zh)} 真卡圖" data-zoom="card:${c.id}" loading="lazy"><div class="grow"><b>${c.zh}</b> ${banBadge()}<div class="small mut">${c.en}・${setName(c.set)} ${c.code}・${c.rarity}</div></div></div>`;
 const bfRow=b=>`<div class="librow"><img class="libthumb" src="${bfImg(b)}" alt="${esc(b.zh)} 戰場卡" loading="lazy"><div class="grow"><b>${b.zh}</b> ${banBadge()}<div class="small mut">${b.en}・${b.set} ${b.code}</div></div></div>`;
 ask(`<h2>⛔ 官方禁卡表（${envShort()}環境・繁體中文賽區第二賽季）</h2>
 ${formatEnv==="set1"?'<p class="ok"><b>第一彈環境：禁卡表未生效。</b>你目前使用的是起源＋試煉之地時期，下面這張第二賽季禁卡表（2026-11-23 生效）當時尚未公布，所以第一彈環境的所有卡牌及戰場均可使用，組牌器不會封鎖。下面列出嚟給你對照第二／三彈環境。</p>':""}
 <div class="small" style="line-height:1.7">
 <p><b>生效日期：2026-11-23</b>（鑄魂淬鍊時期）。來源：官方粉專公告（2026-11-14）《符文戰場》繁體中文賽區禁卡表調整；整理頁 <a href="https://riftbound.chroniclecore.com/rules/banned-list" target="_blank" rel="noopener">符文戰場編年史・禁卡表</a>。與官方公告不符時以官方為準。</p>
 <p>構築賽（Constructed）禁用以下 <b>4 張卡 + 3 個戰場</b>，不可放入主牌／副牌／戰場。此處的牌組庫同組牌器會標示「⛔ 禁卡」並阻止加入；牌組含禁卡會判為不合法。</p>
 <h3>禁用卡牌（4）</h3>
 ${Object.values(CARDS).filter(isBannedCardAnyEnv).sort((a,b)=>a.code.localeCompare(b.code)).map(cardRow).join("")}
 <h3>禁用戰場（3）</h3>
 ${Object.values(BFS).filter(isBannedBFAnyEnv).sort((a,b)=>a.code.localeCompare(b.code)).map(bfRow).join("")}
 <p class="mut">第三彈「潛能怒放」繁中 2026-12-25 發售<b>沒有新禁卡表</b>，第二彈與第三彈環境均適用上述禁卡表；第一彈環境是禁卡表生效之前的時期，不適用此表。未生效（繁中目前可用）：國際賽區已禁的艾克・回溯、匿蹤追獵者、卡牌騙術、競技場之巔、登峰之路，要等第四彈在繁中發售後先加入；中婭沙漏、星角獸牧人、夜曲・夢魘、割魂手喇煞、布琳希爾・雷霆之歌、耀眼極光、誘餌鉤、神皇座台、<b>燦星之泉（UNL-215，國際賽區已禁）</b>等，要等第五彈在繁中發售後先加入——即是燦星之泉在繁中第三彈環境仍然可用。易大師・無極劍聖只是國際賽區 2v2 禁用，1v1 可用。</p>
 </div>
 <div class="acts"><button class="primary" onclick="answer(null)">明白</button></div>`)};
window.showRules=function(){ask(`<h2>符文戰場規則（練習版跟足核心規則）</h2>
 <div class="small" style="line-height:1.7">
 <p><b>組牌：</b>1張傳奇、至少40張主牌（同名最多3張，含1張指定英雄）、剛好12張符文、3張不同名戰場。所有卡流派須符合傳奇兩個流派；專屬卡最多3張。</p><p><b>副牌（Side Deck）：</b>每副牌組可以另外帶最多10張副牌，僅可放入單位/法術/裝備（不可放符文、傳奇、戰場），主牌+副牌同名合共最多3張、專屬卡合共最多3張，流派/禁卡/環境規則與主牌一樣。組牌器上面切換「副牌 Side Deck」就組到，保存/匯出會一起帶埋。對戰前（AI 同連線都是）會問你是否進行 Side Deck；玩就在開局抽牌之前與主牌堆一換一（主牌堆保持40張），可以換指定英雄，確認好先開始；不玩就照原牌組直接打。連線要雙方都同意玩、各自換好確認先開局。</p><p><b>反應法術可以不打出：</b>對手打出法術結算之前，如果你手上有付得起的【反應】法術或反制牌，會彈窗給你選擇打邊張（之後選擇目標）或「不打出／跳過」。不打出就給對手法術照常結算，同一窗口不會再彈；反應牌永遠不會自動幫你打出。對決內打行動/反應/暗藏牌一樣可以選擇不打出，輕觸「傳遞焦點」給對方。</p><p><b>瞬息（Temporary）：</b>有瞬息的單位/裝備，在控制者起始階段開始、據守計分之前被消滅（喚醒之後先觸發），所以不可靠自己據守得分。瞬息是觸發式異能，會上連鎖：雙方可以打反應法術回應，不打出就讓過結算。消滅是真消滅，亡語照觸發，守護天使/中婭沙漏等替代效應照適用；多個瞬息只觸發一次。裝備住的裝備文字不生效，其瞬息不會觸發，甩了裝備才會。精靈/映像衍生物都有瞬息。</p><p><b>禁卡：</b>第二、三彈環境適用繁體中文賽區第二賽季官方禁卡表（2026-11-23 生效）：打擊宣言、達瑞文・征服勇士、戰或逃、廢料堆，及戰場夢境之樹、力量方尖碑、掠奪者船頭禁用，不可放入牌組；第一彈環境是禁卡表生效之前，呢啲卡照用得。輕觸設定或對戰頁「禁卡表」查看全表同來源。</p>
 <p><b>教學模式：</b>底部「教學」分類有易大師章節教學（7 章 21 課，第四章專講法術對決），同正常對戰分開，進度存在本機，順序解鎖、可以重玩。</p><p><b>開局：</b>傳奇與指定英雄放場邊，雙方各隨機1張戰場放中間（共2張），抽4張，可調度換最多2張。後攻首回合導引3張符文（平時2張）。</p>
 <p><b>回合：</b>喚醒 → 起始（據守計分）→ 導引2符文 → 抽1 → 主階段 → 結束（單位回復）。</p>
 <p><b>費用：</b>能量費用靠休眠符文；符能費用靠回收對應流派符文到符文堆底。同一符文可先休眠再回收。</p>
 <p><b>單位：</b>休眠進場到基地或你控制的戰場。移動須休眠，基地↔戰場；遊走可戰場↔戰場。強攻=進攻戰力+，堅守=防守戰力+，坦克=戰鬥傷害先分配，暈眩=本回合戰鬥傷害0，增益=永久戰力+1（消耗後消失）。</p>
 <p><b>法術對決與戰鬥：</b>移動到有人的戰場開啟法術對決，進攻方先持有<b>焦點</b>。持有焦點一方可以打出行動／反應／暗藏牌，打完焦點轉移至對方；不打出就輕觸「傳遞焦點」。雙方連續傳遞，法術對決先結束、結算戰鬥：雙方總戰力同時分配傷害，致命先、坦克先、不可過量分配。存活者回復；防守方存活則進攻方返回基地。對戰畫面頂部提示欄會一直顯示目前咩階段、焦點在哪個手、下一步做到乜；爭奪中的戰場會泛紅光，雙方總戰力徽章並排顯示。</p><p><b>動畫速度：</b>設定 Sheet 滑桿或對戰提示欄右邊可以選擇慢／正常／快／即時；即時會跳過過場同節奏等待，結果照入戰況紀錄。</p>
 <p><b>得分：</b>征服（取得控制）1分；自己回合開始據守每個戰場1分；同一戰場同一回合最多1分。先到8分贏；<b>最後一分</b>不能靠單一征服取得（改抽1張），須靠據守或同回合兩個戰場都得分。主牌堆抽空燃盡，對手得1分並洗回棄牌區。</p>
 <p><b>連線對戰：</b>底部「連線」分類建立房間並取得房號，朋友入房號加入，無須帳號。雙方選擇牌組、環境要一致（第一彈／第二彈／第三彈），輕觸準備後房主開打。房主部機跑規則，客人只看到自己手牌同公開資訊，對手手牌同牌堆次序不會外洩。大廳同對局中都可以聊天；斷線後用相同的房號重新加入，即可繼續對局對局。好友名單存在本機，邀請即是開房並複製房號給你傳給朋友。</p><p><b>我的牌組保存：</b>組牌器保存、編輯、刪除同匯入的牌組會自動存入此裝置此 app／瀏覽器，下次開啟時仍會保留牌組及環境設定。Muse 內同主屏幕 app 是兩個分開的儲存，不會自動同步；搬牌組去另一邊要用牌組庫的「匯出全部我的牌組（備份碼）」再在另一邊匯入。如果瀏覽器封鎖儲存，牌組庫會出警告，時要靠備份碼保存。</p><p><b>環境：</b>主頁或設定選擇第一彈環境（起源＋試煉之地，272主牌／16傳奇／24戰場，禁卡表未生效）、第二彈環境（再加鑄魂淬鍊，466主牌／28傳奇／39戰場）或第三彈環境（再加潛能怒放，658主牌／40傳奇／54戰場）。牌組庫、組牌器、預組、AI 牌組及連線對戰均適用所選環境；第二、三彈環境禁卡表相同（繁中第二賽季），第一彈環境不適用禁卡表。你自己組的牌組會標示「第幾彈起可用」，在不符的環境會暫時不顯示，切換環境就見返，不會遺失。</p>
 <p><b>潛能怒放新機制：</b>經驗（XP）靠狩獵同卡牌效果獲得，不會自動消失；狩獵N＝征服／據守時獲得N經驗；等級N＝經驗夠N先有該效果；伏擊＝單位可當反應打到有己方單位的戰場（對決中）；後排＝戰鬥傷害最後分配；預知N＝查看牌堆頂N張，可回收任意數量。巴龍可以開第三個戰場「巴龍巢穴」，單位可由任意位置移動過去。</p>
 <p><b>暗藏：</b>付任意符能將暗藏牌面朝下放你控制的戰場，之後免費以反應打出。金幣衍生物休眠進場，活躍後可消耗產生任意符能。偏折：敵方以法術/異能選擇該單位須額外付符能。增益每名單位最多一個（+1戰力，可消耗）。</p>
 <p><b>半3D牌桌＋2.5D企牌：</b>成個對局是斜視牌桌，基地同戰場的單位以全張真卡圖做企牌，垂直企在卡座上面，角度同牌桌斜度一致，有厚度同接觸影；傳奇區只是卡牌。召喚會升起現形，戰鬥同對決有企牌過場（衝鋒前傾、受擊震動閃光、傷害數字、陣亡倒下淡出）；專屬技能、傳奇異能、英雄登場、征服同據守就用圖標橫幅清晰顯示（例如「征服戰場 +1分」），不遮牌桌。輕觸任何位置可跳過，頂欄「3D」掣可成套關閉。</p>
 <p><b>真卡圖：</b>手牌、場上單位、牌組庫同組牌器都用繁中真卡圖；<b>長按任何卡牌</b>（手牌、單位、傳奇、戰場、棄牌區頂）可以放大查看全圖同技能描述，不會誤觸出牌。對戰畫面跟現實 playmat 佈局：對手在上（棄牌／符文／符文牌堆、主牌堆／基地／英雄／傳奇），中間左右兩個戰場夾住 0–8 分計分軌，你在下（傳奇／英雄／基地／主牌堆、符文牌堆／符文／棄牌）。</p><p class="mut">卡池：起源（OGN）＋試煉之地（OGS）＋鑄魂淬鍊（SFD）＋潛能怒放（UNL 219編號：180主牌＋12傳奇＋12專屬＋15戰場）全部卡——658張主牌、40位傳奇、54張戰場，異畫／簽名版同名不重複計。潛能怒放繁中名同卡文跟編年史繁中對照，卡圖暫用簡中卡面，繁中 2026-12-25 發售。全部卡效果跟真卡文實作，包括打出/征服/據守/亡語/移動/進攻防守觸發、啟動異能、裝備費用、偏折收費、暗藏/反應/反制窗口、替代死亡、奪取控制、放逐，同經驗/狩獵/等級/伏擊/後排/預知。</p></div>
 <div class="acts"><button class="primary" onclick="answer(null)">明白</button></div>`)};
/* ===== 組牌器 ===== */
window.openBuilder=function(idx){builderEditId=null;
 builder=idx!==undefined?cloneDeck(deckPool[idx]):deck("我的牌組","jinx","jinxDemo",{jinxDemo:1},["zaun","targon","void"],{Fury:6,Chaos:6},"自組牌組");
 delete builder.id;delete builder.custom; /* 複製／新建：保存嗰陣當新牌組，唔覆蓋原本嗰副 */
 builder.side=builder.side||{};builderZone="main";
 view="builder";render()};
function builderCards(){const legend=LEGENDS[builder.legend];
 return Object.values(CARDS).filter(c=>inEnvCard(c)&&c.domains.every(d=>legend.domains.includes(d)))
  .filter(c=>!libFilter.domain||c.domains.includes(libFilter.domain))
  .filter(c=>!libFilter.type||c.type===libFilter.type)
  .filter(c=>!libFilter.set||c.set===libFilter.set)
  .filter(c=>!libFilter.rarity||c.rarity===libFilter.rarity)
  .filter(c=>!libFilter.q||c.zh.includes(libFilter.q)||c.en.toLowerCase().includes(libFilter.q.toLowerCase())||c.code.toLowerCase().includes(libFilter.q.toLowerCase()))
  .sort((a,b)=>a.energy-b.energy||a.zh.localeCompare(b.zh))}
window.builderLegendSheet=function(){showModal(`<div class="sheettitle">選擇傳奇</div>
 <p class="small mut" style="text-align:center;margin-top:-8px">${envName()}・換傳奇會清走不符流派的卡</p>
 <div class="legtilegrid">${Object.values(LEGENDS).filter(inEnvLegend).map(l=>{const on=builder.legend===l.id;
  return `<button class="legtile ${on?"on":""}" onclick="closeModal();setLegend('${l.id}')" aria-label="用${esc(l.zh)}做傳奇">
  <img src="${legendImg(l)}" alt="${esc(l.zh)} 真卡圖" loading="lazy">${on?'<span class="selmark">✓</span>':""}
  <span class="lname">${l.zh}</span></button>`}).join("")}</div>
 <div class="acts"><button onclick="closeModal()">取消</button></div>`)};
window.builderChampSheet=function(){const legend=LEGENDS[builder.legend];
 const champs=Object.values(CARDS).filter(c=>c.type==="unit"&&c.tags.includes(legend.champ));
 showModal(`<div class="sheettitle">指定英雄</div>
 ${champs.map(c=>`<button class="pickrow" onclick="closeModal();setChampion('${c.id}')">
 <img src="${cardImg(c)}" alt="${esc(c.zh)}" loading="lazy">
 <span class="pmain"><b>${c.zh}</b><span class="psub">${c.energy}費・戰力${c.might}・${c.code}</span></span>
 ${c.id===builder.champion?'<span class="check">✓</span>':""}</button>`).join("")}
 <div class="acts"><button onclick="closeModal()">取消</button></div>`)};
window.builderBfSheet=function(){const d=builder;
 showModal(`<div class="sheettitle">選擇戰場（${d.bfs.length}/3）</div>
 <p class="small mut" style="text-align:center;margin-top:-8px">全${envStats().bfs}張${formatEnv==="set1"?"・第一彈環境無禁卡":"・禁卡不選擇得"}</p>
 <div class="chiprow bfchips">${Object.entries(BFS).filter(([id,b])=>inEnvBF(b)&&id!=="baronpit"&&id!=="brushbf").map(([id,b])=>`<button class="${d.bfs.includes(id)?"gold":""}" ${isBannedBF(b)?"disabled":""} onclick="toggleBF('${id}');builderBfSheet()" title="${esc(b.text)}">${isBannedBF(b)?"⛔ ":""}${b.zh}<span class="small"> ${b.code}${isBannedBF(b)?" 禁卡":""}</span></button>`).join("")}</div>
 <div class="acts"><button class="primary" onclick="closeModal()">完成</button></div>`)};
window.builderFilterSheet=function(){const legend=LEGENDS[builder.legend];
 showModal(`<div class="sheettitle">篩選卡牌</div>
 <div class="setgroup"><h3>系列</h3><div class="setcard" style="padding:16px 18px">
 <select style="width:100%" onchange="libFilter.set=this.value;renderBuilderList()" aria-label="系列"><option value="">全部系列</option><option value="OGN" ${libFilter.set==="OGN"?"selected":""}>起源</option><option value="OGS" ${libFilter.set==="OGS"?"selected":""}>試煉之地</option>${formatEnv!=="set1"?`<option value="SFD" ${libFilter.set==="SFD"?"selected":""}>鑄魂淬鍊</option>`:""}${formatEnv==="set3"?`<option value="UNL" ${libFilter.set==="UNL"?"selected":""}>潛能怒放</option>`:""}</select></div></div>
 <div class="setgroup"><h3>稀有度</h3><div class="setcard" style="padding:16px 18px">
 <select style="width:100%" onchange="libFilter.rarity=this.value;renderBuilderList()" aria-label="稀有度"><option value="">全部稀有度</option>${["普通","不凡","稀有","史詩"].map(r=>`<option value="${r}" ${libFilter.rarity===r?"selected":""}>${r}</option>`).join("")}</select></div></div>
 <div class="setgroup"><h3>流派</h3><div class="setcard" style="padding:16px 18px">
 <select style="width:100%" onchange="libFilter.domain=this.value;renderBuilderList()" aria-label="流派"><option value="">全部流派</option>${legend.domains.map(d=>`<option value="${d}" ${libFilter.domain===d?"selected":""}>${DOM[d]}</option>`).join("")}</select></div></div>
 <div class="acts"><button onclick="libFilter.set='';libFilter.rarity='';libFilter.domain='';renderBuilderList();builderFilterSheet()">清除篩選</button>
 <button class="primary" onclick="closeModal()">完成</button></div>`)};
function renderBuilder(){const d=builder,legend=LEGENDS[d.legend],errs=validateDeck(d);
 const champ=CARDS[d.champion];
 const curve={};Object.entries(d.cards).forEach(([id,n])=>{curve[CARDS[id].energy]=(curve[CARDS[id].energy]||0)+n});
 const typeChip=(v,label)=>`<button class="${libFilter.type===v?"on":""}" onclick="libFilter.type='${v}';render()">${label}</button>`;
 return`<div class="backhead"><button class="iconbtn" onclick="goTab('library')" aria-label="返回牌組庫">‹</button>
 <div class="btitle"><b>組牌器</b><span>${builderEditId?"正在編輯我的牌組":"組一副新牌組"}・${envShort()}環境</span></div>
 <button class="iconbtn" onclick="showBanList()" aria-label="禁卡表" title="禁卡表">${tabIcon("ban")}</button></div>
 <div class="modecard">
 ${storageState==="blocked"?`<p class="small" style="margin-top:0;color:#ff9d9a">⚠ 儲存被封鎖，保存的牌組關閉後會遺失；保存後去牌組庫匯出備份碼。</p>`:""}
 <input style="width:100%;font-size:18px;font-weight:900" value="${esc(d.name)}" onchange="builder.name=this.value" aria-label="牌組名" placeholder="牌組名">
 <h3>傳奇</h3>
 <button class="deckpickrow" onclick="builderLegendSheet()" aria-label="傳奇 ${esc(legend.zh)}，輕觸以換">
 <img src="${legendImg(legend)}" alt="${esc(legend.zh)}">
 <span class="pmain"><b>${legend.zh}</b><span class="psub">${legend.domains.map(x=>DOM[x]).join("／")}・${legend.set}</span></span>
 <span class="chev">›</span></button>
 <h3>指定英雄</h3>
 <button class="deckpickrow" onclick="builderChampSheet()" aria-label="指定英雄 ${esc(champ.zh)}，輕觸以換">
 <img src="${cardImg(champ)}" alt="${esc(champ.zh)}">
 <span class="pmain"><b>${champ.zh}</b><span class="psub">${champ.energy}費・戰力${champ.might}</span></span>
 <span class="chev">›</span></button>
 <h3>符文（剛好12）</h3>
 ${legend.domains.map(dom=>`<div class="friendrow"><span class="runemini d-${dom}" role="img" aria-label="${DOM[dom]}符文">${runeSym(dom)}</span>
 <div class="fmain"><b>${DOM[dom]}符文</b></div>
 <button class="qtybtn" onclick="adjRune('${dom}',-1)" aria-label="減${DOM[dom]}符文">−</button><b>${d.runes[dom]||0}</b>
 <button class="qtybtn" onclick="adjRune('${dom}',1)" aria-label="加${DOM[dom]}符文">+</button></div>`).join("")}
 <h3>戰場（${d.bfs.length}/3）</h3>
 <button class="deckpickrow" onclick="builderBfSheet()" aria-label="戰場，輕觸以選擇">
 <span class="pmain"><b>${d.bfs.map(b=>BFS[b].zh).join("、")||"未選擇戰場"}</b>
 <span class="psub">輕觸以選擇3張${formatEnv==="set1"?"":"・禁卡不選擇得"}</span></span>
 <span class="chev">›</span></button>
 <div class="${errs.length?"err":"ok"}" style="margin-top:16px"><b>${errs.length?"未合法："+errs.join("；"):"✓ 合法牌組，可以開始對戰"}</b></div>
 <div class="small mut" style="margin-top:6px">主牌 ${deckCount(d)} 張・副牌 ${sideCount(d)}/10・費用曲線 ${Object.entries(curve).sort().map(([k,v])=>k+"費×"+v).join("、")||"—"}</div>
 <button class="primary bigcta" ${errs.length?"disabled":""} onclick="saveBuilder(true)">儲存並對戰</button>
 <div class="libactions"><button ${errs.length?"disabled":""} onclick="saveBuilder(false)">保存到牌組庫</button>
 <button onclick="exportBuilder()">匯出牌組碼</button></div>
 </div>
 <div class="modecard"><h3 style="margin-top:0">卡牌庫（${legend.domains.map(x=>DOM[x]).join("／")}）</h3>
 <div class="seg" role="tablist" aria-label="加卡去主牌堆定副牌">
 <button class="${builderZone==="main"?"on":""}" onclick="builderZone='main';render()">主牌堆（${deckCount(d)}）</button>
 <button class="${builderZone==="side"?"on":""}" onclick="builderZone='side';render()">副牌（${sideCount(d)}/10）</button></div>
 <p class="small mut" style="line-height:1.65">${builderZone==="side"
  ?"正在加入<b>副牌</b>：最多10張，主+副同名合共最多3張。"
  :"正在加入<b>主牌堆</b>，主+副同名合共最多3張。"}</p>
 <div class="libhead" style="margin-top:10px"><div class="libsearch">
 <input placeholder="搜尋卡名／編號" value="${esc(libFilter.q)}" oninput="libFilter.q=this.value;renderBuilderList()" aria-label="搜尋卡牌"></div>
 <button onclick="builderFilterSheet()">篩選</button></div>
 <div class="seg" style="margin-top:10px" role="tablist" aria-label="卡牌類型">
 ${typeChip("","全部")}${typeChip("unit","單位")}${typeChip("spell","法術")}${typeChip("gear","裝備")}</div>
 <div class="small mut" id="libcount" style="margin-top:12px"></div>
 <div id="builderlist">${builderListHtml()}</div></div>
 <div class="modecard"><h3 style="margin-top:0">主牌表（${deckCount(d)}）</h3>
 ${Object.entries(d.cards).sort((a,b)=>CARDS[a[0]].energy-CARDS[b[0]].energy).map(([id,n])=>`<div class="librow"><img class="libthumb" src="${cardImg(CARDS[id])}" alt="${esc(CARDS[id].zh)}" data-zoom="card:${id}" loading="lazy"><div class="grow"><b>${CARDS[id].zh}</b> ${isBannedCard(CARDS[id])?banBadge():""} <span class="mut small">${CARDS[id].energy}費${CARDS[id].type==="unit"?"・戰力"+CARDS[id].might:""}</span></div>
 <button class="qtybtn" onclick="adjCard('${id}',-1,'main')">−</button><b>${n}</b><button class="qtybtn" onclick="adjCard('${id}',1,'main')">+</button></div>`).join("")||'<p class="mut">未加卡</p>'}
 <h3>副牌 Side Deck（${sideCount(d)}/10）</h3>
 ${Object.entries(d.side||{}).sort((a,b)=>CARDS[a[0]].energy-CARDS[b[0]].energy).map(([id,n])=>`<div class="librow"><img class="libthumb" src="${cardImg(CARDS[id])}" alt="${esc(CARDS[id].zh)}" data-zoom="card:${id}" loading="lazy"><div class="grow"><b>${CARDS[id].zh}</b> ${isBannedCard(CARDS[id])?banBadge():""} <span class="mut small">${CARDS[id].energy}費${CARDS[id].type==="unit"?"・戰力"+CARDS[id].might:""}・副牌</span></div>
 <button class="qtybtn" onclick="adjCard('${id}',-1,'side')">−</button><b>${n}</b><button class="qtybtn" onclick="adjCard('${id}',1,'side')">+</button></div>`).join("")||'<p class="mut small" style="line-height:1.65">尚無副牌。切換去「副牌」加針對牌，對戰前可以選擇是否進行換牌。</p>'}
 </div>
 <div class="builderbar"><span class="bstat ${errs.length?"err":"ok"}">${errs.length?"未合法":"✓ 合法"}</span>
 <span class="small mut">主牌 ${deckCount(d)}/40・副牌 ${sideCount(d)}/10・符文 ${Object.values(d.runes).reduce((a,b)=>a+b,0)}/12・戰場 ${d.bfs.length}/3</span>
 <span class="sp"></span>
 <button ${errs.length?"disabled":""} onclick="saveBuilder(false)">保存</button>
 <button class="primary" ${errs.length?"disabled":""} onclick="saveBuilder(true)">儲存並對戰</button></div>`}
function builderListHtml(){const list=builderCards();const lc=$("#libcount");if(lc)lc.textContent="顯示 "+list.length+" 張（"+envShort()+"環境全卡池 "+envStats().cards+" 張主牌）";
 return list.map(c=>{const mainN=builder.cards[c.id]||0,sideN=(builder.side||{})[c.id]||0;
 const n=builderZone==="side"?sideN:mainN;
 const full=mainN+sideN>=3||(builderZone==="side"&&sideCount(builder)>=10);
 return`<div class="librow"><img class="libthumb" src="${cardImg(c)}" alt="${esc(c.zh)} 真卡圖" data-zoom="card:${c.id}" loading="lazy"><div class="grow"><b>${c.zh}</b> ${domChips(c.domains)}<span class="small mut">${c.en}・${c.energy}費${c.power?"+"+c.power+"符能":""}${c.type==="unit"?"・戰力"+c.might:c.type==="spell"?"・法術":"・裝備"}</span>
 <div style="margin:3px 0">${cardBadges(c)}<span class="badge set">主×${mainN} 副×${sideN}</span></div>
 <div class="small mut" data-noi18n="1">${esc(c.text)}</div></div>
 <button class="qtybtn" onclick="adjCard('${c.id}',-1)" ${n?"":"disabled"}>−</button><b>${n}</b>
 <button class="qtybtn" onclick="adjCard('${c.id}',1)" ${full||isBannedCard(c)?"disabled":""} title="${isBannedCard(c)?"禁卡，不可加入牌組":mainN+sideN>=3?"主牌+副牌同名合共最多3張":builderZone==="side"&&sideCount(builder)>=10?"副牌最多10張":""}">+</button></div>`}).join("")||'<p class="mut">無符合的卡</p>'}
window.renderBuilderList=function(){const el=$("#builderlist");if(el)el.innerHTML=builderListHtml()};
window.adjCard=function(id,delta,zone){zone=zone||builderZone;
 builder.side=builder.side||{};
 const map=zone==="side"?builder.side:builder.cards;
 if(delta>0&&isBannedCard(CARDS[id])){showToast("⛔「"+CARDS[id].zh+"」是禁卡，構築賽不可加入牌組");return}
 if(delta>0&&!inEnvCard(CARDS[id])){showToast(cardEnvHint(CARDS[id])+"，不可加入");return}
 if(delta>0&&(builder.cards[id]||0)+(builder.side[id]||0)>=3){
  showToast("「"+CARDS[id].zh+"」主牌+副牌同名合共最多3張");return}
 if(delta>0&&zone==="side"&&sideCount(builder)>=10){
  showToast("副牌最多10張，請先移除一張牌");return}
 const n=(map[id]||0)+delta;
 if(n<=0)delete map[id];else map[id]=Math.min(3,n);render()};
window.adjRune=function(dom,delta){builder.runes[dom]=Math.max(0,(builder.runes[dom]||0)+delta);render()};
window.toggleBF=function(id){if(isBannedBF(BFS[id])){showToast("⛔ 戰場「"+BFS[id].zh+"」是禁卡，構築賽不可選擇");return}
 if(!inEnvBF(BFS[id])){showToast("戰場「"+BFS[id].zh+"」是"+BFS[id].set+"戰場，"+envName()+"不可選擇");return}
 const i=builder.bfs.indexOf(id);
 if(i>=0)builder.bfs.splice(i,1);else if(builder.bfs.length<3)builder.bfs.push(id);render()};
window.setLegend=function(id){const l=LEGENDS[id];
 if(!inEnvLegend(l)){showToast("傳奇「"+l.zh+"」是"+l.set+"傳奇，"+envName()+"不可用");render();return}
 builder.legend=id;
 builder.runes={};builder.runes[l.domains[0]]=6;builder.runes[l.domains[1]]=6;
 Object.keys(builder.cards).forEach(cid=>{if(!CARDS[cid].domains.every(x=>l.domains.includes(x)))delete builder.cards[cid]});
 builder.side=builder.side||{};
 Object.keys(builder.side).forEach(cid=>{if(!CARDS[cid].domains.every(x=>l.domains.includes(x)))delete builder.side[cid]});
 const champ=Object.values(CARDS).find(c=>c.type==="unit"&&c.tags.includes(l.champ));
 builder.champion=champ.id;if(!builder.cards[champ.id])builder.cards[champ.id]=1;render()};
window.setChampion=function(id){builder.champion=id;if(!builder.cards[id])builder.cards[id]=1;render()};
window.saveBuilder=function(play){
 const toSave=cloneDeck(builder);
 if(builderEditId)toSave.id=builderEditId;
 const saved=upsertUserDeck(toSave);
 if(!saved){alert2("牌組資料不完整，無法儲存");return}
 builderEditId=saved.id;builder=cloneDeck(saved);
 rebuildDeckPool();
 const i=deckPool.findIndex(d=>d.id===saved.id);
 if(i>=0)playerDeckIdx=i;
 view=play?"battle":"library";render();savedToast(saved.name)};
window.exportBuilder=async function(){const code=deckCode(builder);
 try{await navigator.clipboard.writeText(code)}catch(e){}
 await ask(`<h3>牌組碼（已嘗試複製）</h3><textarea rows="5" style="width:100%" readonly onclick="this.select()">${code}</textarea><div class="acts"><button class="primary" onclick="answer(null)">完成</button></div>`)};
function syncLogLayer(){const layer=$("#loglayer");if(!layer)return;
 const show=view==="game"&&!!G&&logOpen;
 if(!show){if(lastLogHtml!==null){layer.innerHTML="";lastLogHtml=null}return}
 const html=`<div class="logbg" onclick="if(event.target===this)toggleLog(false)"><div class="logsheet" role="dialog" aria-label="戰況紀錄">
 <div class="loghead"><h3>戰況紀錄</h3><button class="primary" onclick="toggleLog(false)">關閉</button></div>
 <div class="log" id="log">${G.log.map(x=>`<div>${x}</div>`).join("")}</div></div></div>`;
 if(html===lastLogHtml)return;
 const prev=layer.querySelector(".log"),st=prev?prev.scrollTop:0;
 layer.innerHTML=html;lastLogHtml=html;
 const cur=layer.querySelector(".log");if(cur&&st)cur.scrollTop=st}
/* 休眠／活躍切換平滑轉動：render 前記低狀態，render 後邊啲變咗就用 WAAPI 轉過去
   （DOM 每次重建，CSS transition 接唔到；立牌嗰邊由 WebGL exhT 平滑打橫） */
function captureExhState(){
 if(typeof document==="undefined"||!document.querySelectorAll)return null;
 const units=new Map(),gear=new Map();
 document.querySelectorAll(".ucard[data-uid]").forEach(el=>
  units.set(el.getAttribute("data-uid"),{exh:el.classList.contains("exh"),w:el.offsetWidth||0}));
 document.querySelectorAll(".gearchip[data-gearkey]").forEach(el=>
  gear.set(el.getAttribute("data-gearkey"),el.classList.contains("exh")));
 const runes=[...document.querySelectorAll(".runes")].map(box=>
  [...box.querySelectorAll(".rune")].map(el=>el.classList.contains("exh")));
 const legends=[...document.querySelectorAll(".heroslot")].map(el=>el.classList.contains("exh"));
 return{units,gear,runes,legends}}
function animateExhChanges(prev){
 if(!prev||typeof document==="undefined"||!document.querySelectorAll)return;
 if(typeof matchMedia==="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const dur=320,ease="cubic-bezier(.2,.9,.3,1)";
 const spin=(el,exh,extra)=>{if(!el||typeof el.animate!=="function")return;
  const a=extra?extra(exh):[exh?"rotate(0deg)":"rotate(90deg)",exh?"rotate(90deg)":"rotate(0deg)"];
  el.animate([{transform:a[0]},{transform:a[1]}],{duration:dur,easing:ease})};
 document.querySelectorAll(".ucard[data-uid]").forEach(el=>{
  const p=prev.units.get(el.getAttribute("data-uid"));if(!p)return;
  const exh=el.classList.contains("exh");if(p.exh===exh)return;
  spin(el.querySelector("img,.tokencard"),exh);
  if(p.w&&el.offsetWidth&&Math.abs(p.w-el.offsetWidth)>2&&typeof el.animate==="function")
   el.animate([{width:p.w+"px"},{width:el.offsetWidth+"px"}],{duration:dur,easing:ease})});
 document.querySelectorAll(".gearchip[data-gearkey]").forEach(el=>{
  const p=prev.gear.get(el.getAttribute("data-gearkey"));if(p===undefined)return;
  const exh=el.classList.contains("exh");if(p===exh)return;
  spin(el.querySelector(".gearthumb img"),exh)});
 document.querySelectorAll(".runes").forEach((box,bi)=>{
  const prevBox=prev.runes[bi];if(!prevBox)return;
  box.querySelectorAll(".rune").forEach((el,i)=>{
   if(prevBox[i]===undefined)return;
   const exh=el.classList.contains("exh");if(prevBox[i]===exh)return;
   spin(el,exh,e=>e?["rotateX(-24deg) rotate(0deg) scale(1)","rotateX(-24deg) rotate(90deg) scale(.9)"]
    :["rotateX(-24deg) rotate(90deg) scale(.9)","rotateX(-24deg) rotate(0deg) scale(1)"])})});
 document.querySelectorAll(".heroslot").forEach((el,i)=>{
  if(prev.legends[i]===undefined)return;
  const exh=el.classList.contains("exh");if(prev.legends[i]===exh)return;
  spin(el.querySelector(".heroimg"),exh,e=>e?["rotateX(-9deg) rotate(0deg) scale(1)","rotateX(-9deg) rotate(90deg) scale(.55)"]
   :["rotateX(-9deg) rotate(90deg) scale(.55)","rotateX(-9deg) rotate(0deg) scale(1)"])})}
function render(){const app=$("#app");
 if(view!=="game"||!G)clearHandSel();
 const prevExh=captureExhState();
 document.body.classList.toggle("in-game",view==="game"&&!!G);
 app.innerHTML=view==="game"&&G?renderGame()
  :`<div class="screen">${view==="library"?renderLibrary():view==="builder"?renderBuilder():view==="online"?renderOnline():view==="battle"?renderBattle():view==="tutorial"?renderTutorial():renderHome()}</div>${view==="home"?installHintHtml():""}${tabBarHtml()}`;
 animateExhChanges(prevExh);
 scheduleSnapshot();renderChat();syncLogLayer();
 if(typeof tutRenderCoach==="function")tutRenderCoach();
 const b=document.querySelector(".board3d");
 if(b&&b.style){const target=boardCamTransform();b.style.transform=lastBoardTransform;
  if(typeof requestAnimationFrame==="function")requestAnimationFrame(()=>{b.style.transform=target;lastBoardTransform=target});
  else{b.style.transform=target;lastBoardTransform=target}}
 boardSync()}

/* Host bridge renders the match. */
