/* 更新公告：每次更新後玩家第一次開 game 彈出，睇完唔再彈；
   設定入面可以隨時再開嚟睇。新增更新時喺 CHANGELOG 最前加一項，
   id 用日期+序號，唔好重用舊 id。 */
const CHANGELOG=[
 {id:'2026-12-25-1',version:'v1.9m',date:'2026-12-25',items:[
  '反應窗口會顯示法術目標：對方打出有目標嘅法術時，窗口會寫明目標單位（邊個嘅、喺邊個戰場、戰力幾多），你睇清楚先決定打唔打反應。',
  '手上有反制牌但付唔起時，反應窗口會照彈出並顯示邊張打唔到、缺咩（能量不足定缺邊種符能），唔再靜默跳過；付唔付得起嘅判斷同時計埋印記同傳奇符能。'
 ],footer:'符文戰場繁中版現於12月25號正式登場，祝各位武運昌隆。'}
];
const ANNOUNCE_SEEN='arcane-royal:announce-seen';
function announceSeenId(){try{return localStorage.getItem(ANNOUNCE_SEEN)||''}catch(e){return ''}}
function markAnnounceSeen(){try{localStorage.setItem(ANNOUNCE_SEEN,CHANGELOG[0].id)}catch(e){}}
function showAnnouncement(){
 const a=CHANGELOG[0];if(!a)return;
 sheet(tr('更新公告','What\'s new'),
  `<p><b>${a.version}</b> · ${a.date}</p>`+
  a.items.map(x=>`<p>・${escapeText(x)}</p>`).join('')+
  (a.footer?`<p style="margin-top:14px;text-align:center"><b>${escapeText(a.footer)}</b></p>`:'')+
  btn(tr('知道啦','Got it'),'markAnnounceSeen();closeSheet()','gold'));
}
function maybeShowAnnouncement(){
 if(CHANGELOG.length&&announceSeenId()!==CHANGELOG[0].id)showAnnouncement();
}
setTimeout(maybeShowAnnouncement,600);
