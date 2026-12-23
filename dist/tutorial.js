/* Unified tutorial: old 7-chapter/21-lesson Yi course adapted into new UI.
   Catalog metadata mirrors dist/runtime/original.js TUT_CHAPTERS (engine owns setups/steps/progress). */
const TUT_CATALOG=[{"id": "ch1", "title": "第一章・踏入道場", "sub": "認識戰場、回合流程、符文", "story": "易大師喺無極道場門口等你：「劍，要由握劍開始學。」蓋倫自告奮勇做陪練——佢話輸俾新手都唔介意（佢未必知自己會輸幾多次）。", "lessons": [{"id": "setup", "title": "開局與調度", "sub": "傳奇、英雄、戰場、手牌點嚟", "objective": "完成調度 → 打出一名單位到基地 → 結束回合"}, {"id": "turnflow", "title": "回合流程", "sub": "開始階段 → 行動 → 結束回合", "objective": "睇開始階段自動做咗乜 → 打出發條管理員 → 結束回合"}, {"id": "runes", "title": "符文：能量與符能", "sub": "導引、休眠符文、回收符文", "objective": "打出易大師・沉靜冥思（5能量＋1止靜符能）"}]}, {"id": "ch2", "title": "第二章・出牌、移動與得分", "sub": "休眠進場、征服、據守", "story": "基本功練好，易大師帶你去戰場邊：「得分唔係靠殺，係靠企得住。」蓋倫喺對面揮手，話佢已經準備好俾你征服。", "lessons": [{"id": "enter", "title": "打出單位與休眠進場", "sub": "單位一般打去基地，休眠進場", "objective": "打出堅毅普羅 → 結束回合 → 下回合移動征服左邊戰場"}, {"id": "playunit", "title": "活躍進場：迎敵之息", "sub": "效果令單位企直進場，即刻移動", "objective": "先打迎敵之息，再打單位活躍進場並移動征服戰場"}, {"id": "conquer", "title": "移動與征服", "sub": "基地出發，獨佔戰場得分", "objective": "移動堅毅普羅去左邊戰場征服，得 1 分"}, {"id": "hold", "title": "據守得分", "sub": "守住戰場，每回合開始得分", "objective": "據守得分後，將御水者直接打入你控制嘅戰場"}]}, {"id": "ch3", "title": "第三章・戰鬥與傷害", "sub": "總戰力、同時傷害、防守撤退", "story": "蓋倫終於肯還手。易大師按住你膊頭：「戰鬥唔係鬥邊個大隻，係鬥邊個計得準。」", "lessons": [{"id": "combat", "title": "總戰力與同時傷害", "sub": "進攻防守同時分配傷害", "objective": "帶易大師・精湛同嬉鬧幽靈進攻，贏戰鬥征服戰場"}, {"id": "defend", "title": "防守、撤退與控制權", "sub": "守得住，進攻方要撤退", "objective": "結束回合，等蓋倫進攻，喺對決傳遞焦點，靠防守戰力守住戰場"}, {"id": "buff", "title": "增益與戰力計算", "sub": "臨時戰力、增益指示物點計", "objective": "打紀律俾御水者，再移動征服左邊戰場"}]}, {"id": "ch4", "title": "第四章・法術對決", "sub": "焦點傳遞、行動反應、雙方傳遞先結算", "story": "易大師收起笑容：「成隻遊戲最易輸嘅地方，唔係戰鬥，係對決嗰幾秒。呢一章，慢慢嚟。」", "lessons": [{"id": "focus", "title": "法術對決（一）：焦點傳遞", "sub": "邊個持有焦點、點傳俾對方", "objective": "御水者進攻 → 喺對決傳遞焦點 → 雙方傳遞後戰鬥結算征服"}, {"id": "showdown", "title": "法術對決（二）：行動與反應牌", "sub": "對決入面打牌扭轉戰局", "objective": "御水者進攻，對決入面打準備應戰贏戰鬥"}, {"id": "bothpass", "title": "法術對決（三）：對手回應", "sub": "傳遞唔係結束，對方可以出招再傳返嚟", "objective": "雙單位進攻 → 先傳遞 → 蓋倫打準備應戰 → 你打紀律回應 → 雙方傳遞結算"}, {"id": "hiddenflip", "title": "法術對決（四）：翻開暗藏牌", "sub": "暗藏牌喺對決免費翻開", "objective": "結束回合 → 蓋倫進攻 → 對決翻開暗藏格擋 → 守住戰場"}]}, {"id": "ch5", "title": "第五章・法術、暗藏與反制", "sub": "反應窗口、反制、法術時機", "story": "對決學完，易大師教你拆招：「對方出劍嗰一刻，先係你出招嘅時機。」", "lessons": [{"id": "counter", "title": "暗藏與反制", "sub": "反應窗口、暗藏牌免費翻開", "objective": "暗藏格擋 → 用抗爭反制袖劍 → 普羅存活"}, {"id": "timing", "title": "法術時機與抽牌", "sub": "行動、反應、暗藏點分", "objective": "打冥想抽牌，再打出堅毅普羅到基地"}]}, {"id": "ch6", "title": "第六章・關鍵字與裝備", "sub": "遊走、強攻、坦克、裝備費用", "story": "易大師拎出一柄劍俾你：「關鍵字係招式名，裝備係劍本身。兩樣都要識。」", "lessons": [{"id": "keywords", "title": "關鍵字總覽：遊走", "sub": "強攻、堅守、坦克、偏折、急速、遊走", "objective": "用遊走將易大師・精湛由左邊戰場直接移動去右邊戰場征服"}, {"id": "equip", "title": "裝備", "sub": "打出裝備、付裝備費用、加戰力", "objective": "打出兇殘之柄裝俾御水者，再進攻征服"}]}, {"id": "ch7", "title": "第七章・最後一分與畢業", "sub": "最後一分、燃盡、完整練習賽", "story": "最後一章。易大師企喺戰場中央：「贏，唔係攞到最後一分嗰下，係之前每一步都冇行錯。」蓋倫深呼吸，準備打真嘅。", "lessons": [{"id": "finalpoint", "title": "最後一分", "sub": "單一征服攞唔到最後一分", "objective": "7 分征服唔得分 → 下回合據守攞最後一分"}, {"id": "burn", "title": "燃盡", "sub": "牌堆抽空，對手得分", "objective": "打冥想觸發燃盡，睇住對手得 1 分（記住呢個教訓）"}, {"id": "fullgame", "title": "完整練習賽・畢業戰", "sub": "用易大師預組打一場完整對局", "objective": "贏完整練習賽，先到 8 分畢業"}]}];
const TUT_RANKS_NEW=["入門弟子","練劍弟子","守陣弟子","悟劍弟子","破招弟子","鑄劍弟子","親傳弟子","無極傳人"];
const TUT_FLAT=[];TUT_CATALOG.forEach((ch,ci)=>ch.lessons.forEach((lv,li)=>TUT_FLAT.push({...lv,chapter:ci,lessonInChapter:li,flatIdx:TUT_FLAT.length})));
/* Progress: same keys as classic engine, incl. v1 ten-lesson migration (read-only here;
   engine writes v2 on completion). */
function tutProgressNew(){
 try{
  const raw=localStorage.getItem("fu-wen-zhan-chang-lian-xi:tutorial:v2");
  if(raw){const d=JSON.parse(raw);if(d&&Array.isArray(d.done))return[...new Set(d.done.filter(n=>Number.isInteger(n)&&n>=0&&n<TUT_FLAT.length))]}
  const raw1=localStorage.getItem("fu-wen-zhan-chang-lian-xi:tutorial:v1");
  if(raw1){const d=JSON.parse(raw1);if(d&&Array.isArray(d.done)){const map=["setup","runes","playunit","conquer","hold","combat","showdown","counter","equip","finalpoint"];
   return[...new Set(d.done.map(n=>{const lv=TUT_FLAT.find(l=>l.id===map[n]);return lv?lv.flatIdx:-1}).filter(n=>n>=0))].sort((a,b)=>a-b)}}
 }catch(e){}
 return[]
}
const tutUnlockedNew=(i,done)=>i===0||done.includes(i-1)||done.includes(i);
function tutRankNew(done){const chDone=TUT_CATALOG.filter(ch=>ch.lessons.every(lv=>done.includes(TUT_FLAT.find(f=>f.id===lv.id).flatIdx))).length;return TUT_RANKS_NEW[Math.min(chDone,TUT_RANKS_NEW.length-1)]}
/* Guided proof lesson: 打出單位與休眠進場 (play -> end turn -> move -> conquer). */
const GUIDE_IDX=TUT_FLAT.find(l=>l.id==="enter").flatIdx;

/* Step -> exact target cards/units (audited vs engine setups + step text).
   Only these glow; other playable cards' generic glow is suppressed.
   Keys: lessonId:stepIndex. cards=hand card ids, units=own unit card ids,
   gear=own gear card ids. Steps not listed fall back to hl type
   (endturn button / destination spots / modal prompt). */
const GUIDE_TARGETS={
 "setup:1":{cards:["stalwart","clockwork"]},
 "turnflow:1":{cards:["clockwork"]},
 "runes:1":{cards:["ogs004"]},
 "enter:0":{cards:["stalwart"]},"enter:2":{units:["stalwart"]},
 "playunit:0":{cards:["confront"]},"playunit:1":{cards:["stalwart"]},"playunit:2":{units:["stalwart"]},
 "conquer:0":{units:["stalwart"]},
 "hold:1":{cards:["wielder"]},
 "combat:0":{units:["ogs009","playful"]},
 "buff:0":{cards:["discipline"]},"buff:1":{units:["wielder"]},
 "focus:0":{units:["wielder"]},
 "showdown:0":{units:["wielder"]},
 "bothpass:0":{units:["playful","clockwork"]},
 "counter:0":{cards:["block"]},
 "timing:0":{cards:["meditation"]},"timing:1":{cards:["stalwart"]},
 "keywords:0":{units:["ogs009"]},
 "equip:0":{cards:["sfd042"]},"equip:1":{gear:["sfd042"]},"equip:2":{units:["wielder"]},
 "finalpoint:0":{units:["wielder"]},
 "burn:0":{cards:["meditation"]}
};
let guideIdx=null,guideMini=false;
function guideToggleMini(){guideMini=!guideMini;guidePaint()}
function learnPage(){
 const done=tutProgressNew(),next=TUT_FLAT.findIndex((lv,i)=>!done.includes(i)&&tutUnlockedNew(i,done));
 return heading(tr('教學','Training'),'<small>'+done.length+'/'+TUT_FLAT.length+tr(' 課',' lessons')+'</small>')+
 `<div class="tut-hero"><img src="art/l-masteryi.webp" alt=""><div><b>${tr('易大師收徒','Master Yi\'s course')}</b><span>${tr('7 章 21 課，由淺入深；陪練蓋倫。稱號：','7 chapters, 21 lessons. Rank: ')}${tutRankNew(done)}</span>
 <div class="tut-prog"><i style="width:${Math.round(done.length/TUT_FLAT.length*100)}%"></i></div></div></div>
 <div class="stack">
 ${btn(tr('引導教學（出牌→移動→征服）','Guided lesson (play → move → conquer)'),`startGuided(${GUIDE_IDX},true)`,'gold')}
 ${next>=0?btn(tr('繼續：','Continue: ')+TUT_FLAT[next].title,`startGuided(${next})`):''}
 </div>`+
 TUT_CATALOG.map((ch,ci)=>{
  const chDone=ch.lessons.filter(lv=>done.includes(TUT_FLAT.find(f=>f.id===lv.id).flatIdx)).length;
  return `<div class="tut-chapter"><div class="tut-chead"><b>${ch.title}</b><small>${chDone}/${ch.lessons.length}</small></div><p class="tut-story">${ch.story}</p><div class="stack">`+
  ch.lessons.map(lv=>{const f=TUT_FLAT.find(x=>x.id===lv.id),i=f.flatIdx,isDone=done.includes(i),un=tutUnlockedNew(i,done);
   return `<button class="item tut-row ${isDone?'done':''}" ${un?'':`disabled`} onclick="startGuided(${i})"><span class="tut-no">${isDone?'✓':un?lv.lessonInChapter+1||f.lessonInChapter+1:'🔒'}</span><span><b>${lv.title}</b><small>${lv.sub}・${tr('目標：','Goal: ')}${lv.objective}</small></span>${ico('right')}</button>`}).join('')+
  `</div></div>`}).join('')
}
function startGuided(idx,bypass=false){guideIdx=idx;guideMini=false;startBattle({tutorial:idx,bypass})}
function guideExit(){guideIdx=null;leave();go('learn')}
function guideReplay(){const i=guideIdx;if(i==null)return;startGuided(i,true)}
/* Map classic highlight selectors to new-shell DOM. Dynamic: once a card/unit is
   selected, the glowing destination spot becomes the target. */
function guideTargets(){
 if(guideIdx==null||!game||!game.tutorial)return[];
 const spots=[...battle.querySelectorAll('.spot')];
 if(spots.length)return spots;
 const t=game.tutorial,lv=TUT_FLAT[t.idx],spec=lv?GUIDE_TARGETS[lv.id+':'+t.step]:null;
 if(spec){
  const out=[];
  if(spec.cards){const hand=game.players[0].hand;
   battle.querySelectorAll('.hand button[data-i]').forEach(b=>{const c=hand[+b.dataset.i];if(c&&spec.cards.includes(c.id))out.push(b)})}
  if(spec.units)battle.querySelectorAll('.piece[data-owner="0"][data-uid]').forEach(n=>{if(spec.units.includes(n.dataset.card))out.push(n)});
  if(spec.gear)battle.querySelectorAll('.piece[data-owner="0"][data-gear]').forEach(n=>{if(spec.gear.includes(n.dataset.card))out.push(n)});
  if(out.length)return out;
 }
 const hl=t.hl||'';
 if(hl.includes('endturn')){const b=battle.querySelector('.action button.gold');return b?[b]:[]}
 /* No generic fallback glow: a step without a mapped target (info/modal
    steps) highlights nothing rather than the wrong card. */
 return[]
}
function guidePaint(){
 /* Runtime advances lessons internally （下一課/重玩）; keep host index in sync
    or coach replay/guard act on the previous lesson. */
 if(game&&game.tutorial)guideIdx=game.tutorial.idx;
 battle.querySelectorAll('.guide-hl').forEach(n=>n.classList.remove('guide-hl'));
 let coach=battle.querySelector('.guide-coach');
 battle.classList.toggle('guide-on',guideIdx!=null&&!!(game&&game.tutorial));
 if(guideIdx==null||!game||!game.tutorial){coach?.remove();return}
 /* Coach only in battle: never over lesson intro/dialogue or completion modal. */
 if(frame&&['intro','done'].includes(frame.dataset.promptKind)){coach?.remove();battle.querySelectorAll('.guide-hl').forEach(n=>n.classList.remove('guide-hl'));return}
 const t=game.tutorial,targets=guideTargets();
 targets.forEach(n=>n.classList.add('guide-hl'));
 if(!coach){coach=document.createElement('div');coach.className='guide-coach';battle.append(coach)}
 const dots=Array.from({length:t.steps},(_,i)=>`<i class="${i<t.step?'done':i===t.step?'on':''}"></i>`).join('');
 coach.classList.toggle('prompting',!!(frame&&frame.classList.contains('prompting')));
 coach.classList.toggle('mini',guideMini);
 /* Auto-place opposite the glowing target: target in lower half -> card on top. */
 const br=battle.getBoundingClientRect();
 let atTop=true;
 if(targets.length){const r=targets[0].getBoundingClientRect();atTop=(r.top+r.height/2-br.top)>br.height*0.42}
 coach.classList.toggle('at-top',atTop);coach.classList.toggle('at-bottom',!atTop);
 coach.innerHTML=`<img src="art/l-masteryi.webp" alt="">${guideMini?`<button class="guide-mini-btn" onclick="guideToggleMini()">${tr('易大師提示','Coach tip')} ${Math.min(t.step+1,t.steps)}/${t.steps} ▸</button>`:''}<div class="guide-main">
  <div class="guide-head"><b>${tr('易大師教練','Coach Yi')}</b><span>${t.chapter}・${t.lesson}</span></div>
  <div class="guide-obj">${tr('目標：','Goal: ')}${escapeText(t.objective)}</div>
  <div class="guide-step">${t.text}${game.focus?(t.chapterIdx<3?tr('<br><b>法術對決第四章先學，今課自動傳遞焦點結算。</b>','<br><b>Showdown is chapter 4; auto-passing.</b>'):tr('<br><b>法術對決：撳「傳遞焦點」，雙方傳遞後結算征服。</b>','<br><b>Showdown: tap Pass focus.</b>')):''}</div>
  <div class="guide-foot"><span class="guide-dots">${dots}</span><span>${tr('步驟','Step')} ${Math.min(t.step+1,t.steps)}/${t.steps}</span>
  <button onclick="guideToggleMini()">${tr('收起','Minimise')}</button><button onclick="guideReplay()">${tr('重玩','Replay')}</button><button onclick="guideExit()">${tr('跳過／離開','Skip / exit')}</button></div></div>`;
}
/* Wrong-tap guard: during guided steps, taps outside target/coach/modal get a
   hint instead of messing up the scripted state. */
battle.addEventListener('pointerdown',e=>{
 if(guideIdx==null||!game||!game.tutorial||!modal.hidden)return;
 if(frame&&frame.classList.contains('prompting'))return;
 if(e.target.closest('.guide-coach'))return;
 const targets=guideTargets();if(!targets.length)return;
 if(targets.some(n=>n===e.target||n.contains(e.target)))return;
 /* Allow tapping the selected hand card again (inspect) and menu/log icons. */
 if(e.target.closest('.hand button.picked,.rail .icon'))return;
 e.preventDefault();e.stopPropagation();
 notify(tr('跟住發光位置做：','Follow the glowing target: ')+game.tutorial.text.replace(/<[^>]*>/g,'').slice(0,40)+'…');
},true);
