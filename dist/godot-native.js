/* UI facade. Model comes from v2.0a state, independent of the classic lobby markup. */
(()=>{
 const shell=document.createElement('div');shell.id='sanctuary';root.prepend(shell);
 const paint=document.createElement('canvas');paint.id='sanctuary-preview';shell.append(paint);
 let pane=null,ready=false,failed=false,mode=0,library=0,prev='';
 // Keep one veil above both renderers. Start only after a presentable frame.
 const veil=document.getElementById('opening-veil');
 let opened=false;
 window.royalReveal=()=>{
  if(opened||!veil)return;
  opened=true;
  veil.addEventListener('animationend',()=>veil.remove(),{once:true});
  veil.style.animationPlayState='running';
  setTimeout(()=>veil.remove(),1700)
 };
 setTimeout(window.royalReveal,5500);
 const openingEpoch=Date.now()/1000;
 let studyChapter=-1;
 let atTitle=true,model=null;const t=tr, el=id=>document.getElementById(id);
 const url=s=>new URL(s,document.baseURI).href;
 const pic=k=>royalArt(url(art(k)));
 const domain=i=>(DECKS[i].domains||LEGENDS[record(i).legend].domains).map(domainName).join('  ·  ');
 const fullName=i=>DECKS[i].custom?DECKS[i].name:(en?DECKS[i].en:DECKS[i].zh);
 function theme(){
 const i=level-1;
 return {level,en,wash:url('royal/wash.svg?rev=cobalt23'),brand:url('art/icon-192.png'),still:false,
  backdrop:url('art/'+['hero','season-spirit','season-unleashed'][i]+'.webp'),
  edition:['ORIGINS','SPIRITFORGED','UNLEASHED'][i],tint:['52ddff','ffc666','d495ff'][i],
  covers:[['yasuo','jinx','lux'],['draven','fiora','irelia'],['khazix','vex','rengar']][i].map(n=>url('art/l-'+n+'.webp'))}
 }
 function getModel(){
 const s=page==='play'&&(mode||lobbyState().waiting)?'queue':page,online=lobbyState().online,op=t('在線','online');
 let m={screen:s,...theme(),avatar:pic(leg(avatar)),username,onlineCount:'●  '+(online??'—')+' '+op,lang:en?'繁中':'EN',set:envNames()[level-1],setSub:envSubtitles()[level-1],title:t('符文戰場','Riftbound'),brand:url('art/icon-192.png'),wordmark:'R I F T B O U N D',prepare:t('準備對戰','Prepare'),notice:t('v2.0d  ·  非官方非牟利練習版','v2.0d  ·  Unofficial practice'),active:page,mine:fullName(me),mineLabel:t('出戰牌組','YOUR DECK'),mineSub:domain(me),mineArt:pic(leg(me)),legendId:leg(me).slice(2)};
 if(atTitle&&s==='home'){
  return {...m,screen:'intro',openingEpoch,homeBackdrop:m.backdrop,backdrop:url('royal/legends-wide.webp?rev=v20a'),poster:url('royal/legends-tall.webp?rev=v20a'),titleMark:url('royal/title-mark.png'),enter:t('輕  觸  開  始','T A P   T O   S T A R T')};
 }
 navs.forEach((key,i)=>{m['nav.'+key]=navText()[i];m['?nav.'+key]=page===key?'selected':'empty'});
 if(s==='play'||s==='queue'){
 const a=lobbyState(),q=document.querySelector('[data-queue-count]')?.textContent||0;
 Object.assign(m,{duelTitle:t('對戰準備','Duel'),mode0:t('AI 練習','Practice'),mode1:t('隨機配對','Matchmaking'),enemy:fullName(foe),enemyLabel:t('AI 對手','OPPONENT'),enemySub:domain(foe),enemyArt:pic(leg(foe)),difficulty:t('AI 難度','Difficulty'),random:t('隨機對手','Shuffle'),diff0:t('簡單','Easy'),diff1:t('普通','Normal'),diff2:t('困難','Hard'),start:t('進入戰場','Enter arena'),rules:t('原版規則   ·   AI 對戰','Original rules   ·   Practice duel'),fieldArt:url('art/vault.webp'),queueInfo:t('在線 ','Online ')+(online??'—')+t('   ·   等候中 ','   ·   Waiting ')+q,queueTime:a.waiting?t('配對中 ','Searching ')+(el('lobbywaittime')?.textContent||''):t('配對相同環境及版本的玩家','Match by format and version'),queue:a.waiting?t('取消配對','Cancel'):online==null?t('配對服務暫時不可用','Matchmaking unavailable'):t('開始配對','Find match')});
 m.fieldsLabel=t('我的戰場','Battlefields');record(me).bfs.forEach((k,i)=>{m['field'+i]=titleOf(k);m['field'+i+'Art']=pic(k)});
 m['?diff'+diff]='selected';m['?mode'+Number(s==='queue')]='selected';
 }
 if(s==='decks'){
 const ids=options().filter(i=>!library||(library===1?DECKS[i].custom:!DECKS[i].custom));
 Object.assign(m,{vaultTitle:t('牌組庫','Decks'),library0:t('全部','All'),library1:t('我的牌組','Custom'),library2:t('預組','Presets'),new:t('＋  新建牌組','＋  Create deck'),backup:t('匯入／備份','Backup'),empty:t('此環境尚無自組牌組','No custom decks in this format'),decks:ids.map(i=>({id:i,name:deckTitle(i),art:pic(leg(i)),domain:domain(i),edition:envNames()[DECKS[i].level-1]+'  ·  '+(DECKS[i].custom?t('自組','Custom'):t('預組','Preset')),pick:me===i?t('出戰中','Active'):t('選用','Use'),'?picked':me===i?'selected':'dark'}))});m['?library'+library]='selected';
 }
 if(s==='learn'){
 const done=tutProgressNew(),n=TUT_FLAT.findIndex((l,i)=>!done.includes(i)&&tutUnlockedNew(i,done));
 const classView=studyChapter>=0,chapter=TUT_CATALOG[studyChapter];
 const current=TUT_FLAT[Math.max(0,n)],pad=i=>String(i).padStart(2,'0');
 const path=classView?TUT_FLAT.filter(l=>l.chapter===studyChapter):TUT_CATALOG;
 const lessons=classView?path:TUT_FLAT;
 const next=lessons.find(l=>!done.includes(l.flatIdx)&&tutUnlockedNew(l.flatIdx,done))||lessons[0];
 const local=done.filter(id=>lessons.some(l=>l.flatIdx===id)).length;
 const available=tutUnlockedNew(next.flatIdx,done);
 Object.assign(m,{backdrop:url('royal/summit.webp'),master:url('royal/yi.webp'),scrollKey:'study'+studyChapter,
  training:classView?t('所有章節','Chapters'):t('無極道場','Training'),rank:tutRankNew(done),
  progress:local+' / '+lessons.length+t(' 課',' lessons'),progressValue:local/lessons.length,next:next.flatIdx,
  focusLabel:classView?chapter.title.split('・')[0]:t('修練進度','Progress')+'   ·   '+tutRankNew(done),
  focusName:classView?chapter.title.split('・')[1]:current.title,
  focusHint:classView?(available?chapter.sub:t('完成上一章後解鎖','Finish the previous chapter first')):TUT_CATALOG[current.chapter].title,
  formatName:m.set,studyIndex:Math.max(0,path.findIndex(l=>l===(classView?current:TUT_CATALOG[current.chapter]))),
  resume:available?(done.includes(next.flatIdx)?t('重溫課堂','Replay'):done.length?t('繼續修練','Continue'):t('開始修練','Start')):t('返回目前課堂','Current lesson'),
  chapters:classView?t('課堂','Lessons'):t('修練章節','Chapters'),reset:!classView&&done.length?t('重置進度','Reset'):'',
  section:classView,chaptersList:path.map((item,i)=>{
   const start=classView?item:TUT_FLAT.find(l=>l.chapter===i);
   const list=classView?[item]:TUT_FLAT.filter(l=>l.chapter===i);
   const count=list.filter(l=>done.includes(l.flatIdx)).length;
   const complete=count===list.length,locked=!tutUnlockedNew(start.flatIdx,done),active=list.includes(current)&&n>=0;
   return {id:classView?start.flatIdx:i,number:pad(i+1),name:classView?item.title:item.title.split('・')[1],
   detail:item.sub,locked,blocked:classView&&locked,active,complete,
   '?row':active?'current':locked?'locked':'deck','?type':locked?'quiet':'name',
   done:complete?t('完成','Done'):classView?locked?t('未解鎖','Locked'):t('開始','Start'):count+' / '+list.length}
  })});
 if(!available)m.next=current.flatIdx;
 }
 if(s==='online')Object.assign(m,{roomTitle:t('好友對戰','Friends'),create:t('建立房間','Create room'),join:t('輸入房號','Join by code'),matchRule:t('雙方需要相同版本及環境','Use the same version and format'),friends:t('好友','Friends'),addFriend:t('＋ 新增好友','＋ Add friend'),empty:t('加入好友後即可邀請對戰','Add a friend to invite them'),friendsList:netFriendsList().map((f,i)=>({id:i,name:f.name,invite:t('邀請開房','Invite')}))});
 if(s==='builder'){
 const map=draftMap(),v=validateDeck(draft),cards=buildCards();
 Object.assign(m,{draft:draft.name,zone0:t('主牌  ','Main  ')+sum(draft.cards)+'/40',zone1:t('副牌  ','Side  ')+sum(draft.side)+'/10',legend:t('傳奇','Legend'),champion:t('英雄','Hero'),runes:t('符文','Runes'),fields:t('戰場','Fields'),search:buildQuery||t('搜尋卡名或編號','Search cards'),type:({unit:t('單位','Units'),gear:t('裝備','Gear'),spell:t('法術','Spells')})[buildType]||t('全部類型','All types'),grid:buildGrid==='large'?t('縮細','Small'):t('放大','Large'),scope0:t('卡牌庫','Pool'),scope1:t('已加入','In deck'),compact:buildGrid==='small',validation:(v.length?t('檢查牌組','Validate'):t('合法牌組','Legal'))+'  ·  '+t('符文 ','Runes ')+sum(draft.runes)+'/12  ·  '+t('戰場 ','Fields ')+draft.bfs.length+'/3',save:t('儲存','Save'),equip:t('儲存並選用','Save & use'),empty:t('沒有符合的卡牌','No matching cards'),pool:cards.map(c=>({id:c.id,art:pic(c.id),fallback:url('art/'+c.id+'.webp'),name:(isBannedCard(c)?t('禁 · ','Ban · '):'')+titleOf(c.id),n:String(map[c.id]||0),plus:'＋',minus:'−','?allowed':addAllowed(c)?'selected':'dark'}))});
 m['?scope'+Number(buildScope==='chosen')]='selected';m['?zone'+Number(buildZone==='side')]='selected';m.scrollKey=[buildQuery,buildZone,buildScope,buildType,buildGrid,draft.legend].join('|')
 }
 return m
 }
 function entry(title,value,action,max=60){
 window.royalEdit({title,value,max,apply:action})
 }
 window.royalFilter=k=>{buildType=k;closeSheet();refreshCards();sync()};
 window.royalSet=i=>{closeSheet();setLevel(i);sync()};
 function chapter(i){
  if(studyChapter<0){studyChapter=i;return}
  if(TUT_FLAT[i]?.chapter===studyChapter&&tutUnlockedNew(i,tutProgressNew()))startGuided(i)
 }
 function dispatch(key,id){
 window.royalAudio?.unlock(); /* iframe 撳掣都要起音樂，唔使去設定調音量 */
 if(model?.screen==='intro'){if(key==='enter'){veil?.remove();atTitle=false;sync()}return}
 if(model?.screen==='review')return royalReview.act(key,id);
 if(key==='acceptOpening')return acceptOpening(id);
 if(key==='completeOpening')return completeOpening(id);
 if(key==='editorApply'||key==='editorCancel'||key==='viewerClose')return royalSpecialAction(key,id);
 if(model?.screen==='mull'||model?.screen==='viewer'||model?.screen==='editor')return;
 if(key.startsWith('story')||key==='passFocus'||key==='startPrep'||key==='adjustPrep'||key==='endHold'||(model?.screen==='panel'&&['dismissPanel','chooseOption','increase','decrease','peek'].includes(key)))return royalOption(key,id);
 if(!battle.hidden||!modal.hidden||!model)return;
 if(key.startsWith('go.')){studyChapter=-1;mode=0;go(key.slice(3))}
 else if(/^field[0-2]$/.test(key))inspect(record(me).bfs[+key.at(-1)]);
 else if(key.startsWith('diff'))difficulty(+key.at(-1));
 else if(key.startsWith('library'))library=+key.at(-1);
 else if(key.startsWith('mode')){if(!lobbyState().waiting)mode=+key.at(-1);else notify(t('請先取消配對','Cancel matchmaking first'))}
 else ({
 profile,news:showAnnouncement,lang:locale,settings:royalMotionKit.settings,env:()=>sheet(t('選擇環境','Select format'),envNames().map((a,i)=>btn(a+'  ·  '+envSubtitles()[i]+(i===level-1?'  ✓':''),'royalSet('+i+')',i===level-1?'gold':'secondary')).join('')),
 prepare:()=>{mode=0;go('play')},mine:()=>selectDeck(0),enemy:()=>selectDeck(1),random:randomFoe,start:()=>startBattle(),queue:()=>lobbyState().waiting?lobbyCancel():lobbyState().online!=null&&lobbyQueue(),
 new:()=>openBuilder(),backup:backupSheet,edit:()=>openBuilder(+id),pick:()=>choose(+id,0),
 studyBack:()=>{studyChapter=-1},resume:()=>startGuided(Math.max(0,model.next)),open:()=>chapter(+id),reset:()=>tutProgressNew().length&&sheet(t('重置教學進度','Reset lessons'),btn(t('確認重置','Reset'),'closeSheet();resetTutorialProgress()','secondary')),
 create:()=>netCreateRoom(),join:()=>entry(t('輸入房號','Room code'),'',v=>netJoinRoom(v),12),addFriend:()=>entry(t('好友名稱','Friend name'),'',netAddFriend,16),invite:()=>netInviteFriend(+id),remove:()=>sheet(t('移除好友','Remove friend'),'<p>'+escapeText(netFriendsList()[+id].name)+'</p>'+btn(t('確認移除','Remove'),'netRemoveFriend('+Number(id)+');closeSheet()','secondary')),
 back:()=>go('decks'),rename:()=>entry(t('牌組名稱','Deck name'),draft.name,v=>{draft.name=v;preserveBuilder()}),more:builderMore,
 legend:pickLegend,champion:pickChampion,runes:pickRunes,fields:pickFields,zone0:()=>setBuildZone('main'),zone1:()=>setBuildZone('side'),scope0:()=>setBuildScope('pool'),scope1:()=>setBuildScope('chosen'),
 grid:()=>setBuildGrid(buildGrid==='small'?'large':'small'),type:()=>sheet(t('卡牌類型','Card type'),['','unit','spell','gear'].map((k,i)=>btn((en?['All','Units','Spells','Gear']:['全部','單位','法術','裝備'])[i],"royalFilter('"+k+"')",k===buildType?'gold':'secondary')).join('')),
 search:()=>entry(t('搜尋卡名或編號','Search cards'),buildQuery,v=>{buildQuery=v.trim();preserveBuilder()}),minus:()=>buildAdjust(id,-1),plus:()=>buildAdjust(id,1),inspect:()=>inspect(id),check:validationSheet,save:()=>saveDraft(false),equip:()=>saveDraft(true),previous:()=>swap(-1),next:()=>swap(1)
 })[key]?.();
 sync()
 }
 // A hidden Godot lobby should not compete with the arena for WebGL time.
 let lastActive=null;
 function syncActivity(){
  const active=!shell.hidden&&!document.hidden;
  if(ready&&lastActive!==active){
   try{pane.contentWindow.godotUiActive(active);lastActive=active}catch(_){fallback()}
  }
 }
 document.addEventListener('visibilitychange',syncActivity);
 window.addEventListener('pageshow',()=>{lastActive=null;syncActivity();refresh()});
 // Lay out whole paragraphs once. Both renderers receive the same baselines,
 // including the wider alternate used if the device rotates during a prompt.
 const ruler=document.createElement('canvas').getContext('2d');
 function flowLines(value,width,px){
  ruler.font=px+'px RSans, sans-serif';
  const lines=[];
  for(const segment of value.split('\n')){
   let line='';
   for(const ch of segment.trim()){
    if(line&&ruler.measureText(line+ch).width>width){
     let cut=line.length;
     if(/[a-zA-Z0-9]/.test(ch)){
      const n=line.search(/[a-zA-Z0-9]+$/);if(n>0)cut=n
     }
     // Move the whole punctuation cluster (e.g. 」，) with its preceding glyph.
     while(cut>0&&(/^[。，、！？；：）】》」』…,.!?]/.test((line.slice(cut)+ch).trimStart())||/[「『（【《]$/.test(line.slice(0,cut).trimEnd()))){
      cut-=Array.from(line.slice(0,cut)).pop().length
     }
     if(!cut)cut=line.length;
     lines.push(line.slice(0,cut).trimEnd());line=line.slice(cut).trimStart()
    }
    if(line||ch.trim())line+=ch
   }
   if(line)lines.push(line)
  }
  return lines
 }
 function flowModel(m){
  if(m.screen==='story'){
   let px=17,lines=flowLines(m.line,319,px);
   while(lines.length>4&&px>13)lines=flowLines(m.line,319,--px);
   m.speechLines=lines;m.voiceSize=px
  }
  if(m.screen==='panel')for(const row of m.entries){
   if(row.kind!=='textblock')continue;
   row.lines=flowLines(row.label,334,14);
   row.wideLines=m.duelDialog?flowLines(row.label,496,14):row.lines
  }
 }
 document.fonts?.load('14px RSans').then(refresh).catch(()=>{});
 function sync(){
 let sheet=null;
 try{sheet=window.royalSpecial?.()||window.royalReview?.model()||window.royalPanel?.()||openingModel()}catch(err){console.warn('Panel compatibility',err)}
 const normal=battle.hidden&&!lobby.hidden&&page!=='edit'&&!(page==='online'&&netState());
 const active=!!sheet||normal;
 document.documentElement.classList.toggle('sanctum',active);
 shell.hidden=!active;syncActivity();
 shell.classList.toggle('panel',!!sheet);
 shell.classList.toggle('over-mat',sheet?.screen==='mull');
 if(!active){window.royalCanvas?.suspend();model=null;prev='';return}
 const m=sheet?{...theme(),...sheet}:getModel();
 m.duelDialog=!battle.hidden&&m.screen==='panel';flowModel(m);
 shell.classList.toggle('dawn',m.screen==='intro');
 /* Editor needs the HTML .ime-entry visible/tappable for the iOS keyboard;
    native Godot iframe would cover it and CSS hides it in native mode. */
 if(m.screen==='editor')shell.classList.remove('native');
 shell.classList.toggle('duel-dialog',m.duelDialog);
 if(m.screen==='mull'&&model?.screen!=='mull')requestAnimationFrame(refresh);
 if(m.screen==='story'){m.backdrop=url('royal/summit.webp');m.yi=url('royal/yi.webp');m.garen=url('royal/garen.webp')}
 if(m.screen==='panel'&&!m.panelArt)m.panelArt=url('art/'+leg(me)+'.webp');
 const json=JSON.stringify(m);
 if(prev!==json){
 if(m.screen!==model?.screen&&['home','intro','mull','play','decks','learn','online'].includes(m.screen))royalMotionKit.sample('menu');
 model=m;handoff();prev=json;window.royalCanvas?.update(m);if(ready){try{pane.contentWindow.godotUiReceive(json)}catch(_){fallback()}}}
 if(!failed&&!pane)boot()
 }
 function boot(){
 pane=document.createElement('iframe');pane.title='Arcane Royal · Godot';pane.src='https://dmc-kenneth.github.io/riftbound--practice-preview/dist/godot-ui.html?rev=sel1';shell.append(pane);
 const target=pane;setTimeout(()=>{if(pane===target&&!shell.classList.contains('native'))fallback()},32000)
 }
 function fallback(){failed=true;ready=false;pane?.remove();pane=null;shell.classList.remove('native');window.royalCanvas?.update(model)}
 window.godotNativeFail=(source,reason)=>{if(pane?.contentWindow===source){console.warn('Compatibility renderer',reason);fallback()}};
 window.godotNativeReady=source=>{if(pane?.contentWindow!==source)return;ready=true;syncActivity();if(ready&&prev)source.godotUiReceive(prev)};
 // A late WebGL startup must not cut away an in-flight canvas transition.
 function handoff(){
  if(!ready||!pane?.dataset.painted||!model||['mull','editor','viewer'].includes(model.screen))return;
  if(!window.royalCanvas?.inFlight())shell.classList.add('native')
 }
 window.royalMotionDone=handoff;
 window.royalFirstFrame=source=>{if(pane?.contentWindow===source){pane.dataset.painted='1';handoff();window.royalReveal()}};
 window.godotNativeAction=(source,id,op,value)=>{if(source===pane?.contentWindow&&shell.classList.contains('native'))queueMicrotask(()=>dispatch(id,value))};
 window.royalDispatch=dispatch;
 let scheduled=false;
 function refresh(){if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;if(!pane)shell.classList.remove('native');sync()})}}
 const observer=new MutationObserver(refresh);
 window.royalRefresh=refresh;
 observer.observe(modal,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['hidden']});
 const oldPrompt=royalRuntime.prompt;
 royalRuntime.prompt=(...args)=>{oldPrompt(...args);refresh()};
 observer.observe(lobby,{attributes:true,childList:true,subtree:true,characterData:true});observer.observe(battle,{attributes:true,attributeFilter:['hidden']});
 window.royalModel=()=>model;
 document.addEventListener('keydown',e=>{if(model?.screen==='intro'&&['Enter',' '].includes(e.key)){e.preventDefault();dispatch('enter');return}if(e.key==='Escape'&&['viewer','mull','editor'].includes(model?.screen)){e.stopImmediatePropagation();if(model.screen!=='mull')dispatch(model.screen==='viewer'?'viewerClose':'editorCancel')}},true);
 sync();
})();
