/* 半自動糾正模式（host 端）：玩家標記判錯＋手動改局面，capture 局面報告俾 Muse 查 Rulebook/Judge FAQ。
   引擎修正經 bridge royalEngine.correct()；連線/教學只記錄唔改局面（bridge 亦有 guard）。 */
const CORR_STORE='arcane-royal:corrections:v1';
const CORR_CATS=['應該可以翻開暗藏','呢隻怪唔應該死','呢隻怪應該死','費用應該減1','費用唔應該咁收','應該得到征服分','唔應該得分','戰力計錯','傷害計錯','目標揀錯/唔俾揀','效果冇觸發','效果唔應該觸發','AI行動唔合法','其他'];
let corr=null;
const corrVer=()=>{const m=document.title.match(/v\d+\.\d+[a-z]?/);return m?m[0]:'?'};
const corrMode=()=>battleOpts?.online?'online':(battleOpts&&battleOpts.tutorial!=null?'tutorial':'ai');
function corrLoad(){try{const a=JSON.parse(localStorage.getItem(CORR_STORE)||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}}
function corrStore(a){try{localStorage.setItem(CORR_STORE,JSON.stringify(a.slice(-50)))}catch(e){}}
const corrLocName=loc=>loc==='base'?tr('基地','Base'):tr('戰場','BF')+(loc+1)+' '+title(game.fields[loc].id);
function corrUnitStr(pi,u){
 const gear=attachedGear(pi,u.uid).map(g=>title(g.cardId)).join('、');
 return u.name+'['+corrLocName(u.loc)+' 戰力'+u.might+(u.damage?' 傷'+u.damage:'')+(u.buffs?' 增益+'+u.buffs:'')+(u.ready?'':' 休眠')+(u.stunned?' 暈眩':'')+(gear?' 裝備:'+gear:'')+']';
}
function corrScene(){
 const g=game;
 return {
  ver:corrVer(),env:formatEnv,mode:corrMode(),
  turnNo:g.turnNo,turn:g.turn===0?'你':(corrMode()==='online'?'對手':'AI'),phase:g.phase,
  focus:g.focus?{holder:g.focus.holder,kind:g.focus.kind}:null,
  victory:g.victory,
  fields:g.fields.map((f,i)=>({bf:i+1,name:title(f.id),controller:f.controller===null?'中立':f.controller===0?'你':'對方'})),
  players:g.players.map((p,pi)=>({
   who:pi===0?'你':(corrMode()==='online'?'對手':'AI'),
   legend:title('l-'+p.legend),score:p.score,
   hand:pi===0?p.hand.map(c=>title(c.id)):p.handCount+'張(未知)',
   deck:p.deck,runeDeck:p.runeDeck,
   runes:p.runes.filter(r=>r.ready).length+'/'+p.runes.length+'活躍',
   xp:p.xp,gold:p.gold+'/'+(p.gold+p.goldExh),energy:p.energy,
   champion:p.champion?title(p.champion):null,
   units:p.units.map(u=>corrUnitStr(pi,u)),
   gear:p.gear.filter(x=>x.attached==null).map(x=>title(x.cardId)),
   hidden:p.hidden.map((h,i)=>h.length?'戰場'+(i+1)+':'+(pi===0?h.map(k=>title(k)).join('、'):h.length+'張'):'').filter(Boolean),
   trash:p.trash.map(k=>title(k))
  })),
  logs:g.logs.slice(0,30).slice().reverse()
 };
}
function corrSyncNote(){const n=document.querySelector('#corr-note');if(n&&corr)corr.note=n.value}
function correctOpen(){
 if(!game){notify(tr('入咗對戰先用到糾正模式','Enter a duel first'));return}
 if(!corr)corr={scene:corrScene(),cat:'',logPick:'',unitPick:'',note:'',edits:[],at:new Date().toISOString()};
 const n=corrLoad().length;
 const canEdit=game.canAct&&corrMode()==='ai';
 sheet(tr('⚑ 半自動糾正','⚑ Correction mode'),
  '<small>'+tr('標記邊步判錯、寫低正確應該點；可以即時手動改局面繼續打。儲存後匯出報告貼俾 Muse，佢查 Rulebook/Judge FAQ 核實，Hang 批准先修引擎。','Mark the wrong ruling, note what should happen, optionally fix the board and keep playing. Export the report for review.')+'</small>'
  +(corrMode()!=='ai'?'<p class="corr-warn">'+tr('連線/教學模式：只記錄，唔改局面。','Online/tutorial: record only, board edits disabled.')+'</p>'
    :canEdit?'':'<p class="corr-warn">'+tr('而家唔係你主階段：可以標記記錄，手動修正要等你主階段。','Not your main phase: marking works, board edits wait for your main phase.')+'</p>')
  +'<h3>'+tr('1. 邊類問題？','1. Category')+'</h3><div class="corr-chips">'
  +CORR_CATS.map(c=>btn(c,`corrSetCat('${c}')`,'corr-chip'+(corr.cat===c?' on':''))).join('')+'</div>'
  +'<h3>'+tr('2. 邊步判錯？（最近紀錄，撳一條）','2. Which step?')+'</h3><div class="corr-logs">'
  +game.logs.slice(0,12).map((s,i)=>btn(escapeText(s),`corrPickLog(${i})`,'corr-log'+(corr.logPick===s?' on':''))).join('')+'</div>'
  +'<h3>'+tr('涉及單位（可選）','Unit involved (optional)')+'</h3><div class="corr-chips">'
  +[0,1].flatMap(pi=>game.players[pi].units.map(u=>btn((pi?'對方 ':'我方 ')+escapeText(u.name),`corrPickUnit(${pi},${u.uid})`,'corr-chip'+(corr.unitPick===(pi+':'+u.uid)?' on':'')))).join('')+'</div>'
  +'<h3>'+tr('3. 正確應該點？','3. What should happen?')+'</h3>'
  +'<textarea id="corr-note" rows="3" maxlength="500" placeholder="'+tr('例如：我暗藏咗一回合，法術對決應該俾我翻開','e.g. hidden since last turn, showdown should let me flip it')+'">'+escapeText(corr.note)+'</textarea>'
  +'<h3>'+tr('4. 手動修正局面（即時生效，繼續打）','4. Manual board fix')+'</h3>'
  +(corr.edits.length?'<small>'+tr('已做修正：','Applied: ')+corr.edits.map(e=>escapeText(e)).join('；')+'</small>':'')
  +'<div class="corr-chips">'+[0,1].flatMap(pi=>game.players[pi].units.map(u=>btn((pi?'對方 ':'我方 ')+escapeText(u.name)+' · '+u.might,`corrUnitSheet(${pi},${u.uid})`,'corr-chip'))).join('')+'</div>'
  +btn(tr('玩家工具（分數/抽棄牌/費用/符文/復活）','Player tools'),'corrPlayerSheet()')
  +btn(tr('儲存呢宗糾正報告','Save report'),'corrSave()','gold')
  +btn(tr('匯出已存報告','Export saved reports')+' ('+n+')','corrExportSheet()')
  +btn(tr('放棄呢宗，返戰場','Discard and resume'),'corr=null;closeSheet()'));
}
function corrSetCat(c){corrSyncNote();corr.cat=corr.cat===c?'':c;correctOpen()}
function corrPickLog(i){corrSyncNote();const s=game.logs[i];corr.logPick=corr.logPick===s?'':s;correctOpen()}
function corrPickUnit(pi,uid){corrSyncNote();const k=pi+':'+uid;corr.unitPick=corr.unitPick===k?'':k;correctOpen()}
function corrDo(op){
 const r=frame?.contentWindow?.royalEngine?.correct?.(op);
 if(!r){notify(tr('引擎未就緒','Engine not ready'));return false}
 if(!r.ok){notify(r.msg);return false}
 corr.edits.push(r.msg);notify('⚑ '+r.msg);return true;
}
function corrUnitSheet(pi,uid){
 corrSyncNote();
 const u=game.players[pi].units.find(x=>x.uid===uid);
 if(!u){correctOpen();return}
 const b=(label,op)=>btn(label,`corrUnitDo(${pi},${uid},'${op}')`,'corr-chip');
 sheet(escapeText((pi?'對方 ':'我方 ')+u.name),
  '<small>'+escapeText(corrUnitStr(pi,u))+'</small>'
  +'<h3>'+tr('傷害','Damage')+' '+u.damage+'</h3><div class="corr-chips">'+b('傷+1','damage:1')+b('傷−1','damage:-1')+b(tr('清零','Clear'),'damage:clear')+'</div>'
  +'<h3>'+tr('增益/戰力','Buff/Might')+' +'+u.buffs+'</h3><div class="corr-chips">'+b(tr('增益+1','Buff +1'),'buff:1')+b(tr('增益−1','Buff −1'),'buff:-1')+'</div>'
  +'<h3>'+tr('狀態','State')+'</h3><div class="corr-chips">'+b(u.ready?tr('改休眠','Exhaust'):tr('改活躍','Ready'),'ready')+b(u.stunned?tr('解暈眩','Unstun'):tr('加暈眩','Stun'),'stun')+'</div>'
  +'<h3>'+tr('移動到','Move to')+'</h3><div class="corr-chips">'+b(tr('基地','Base'),'move:base')+game.fields.map((f,i)=>b(corrLocName(i),'move:'+i)).join('')+'</div>'
  +'<h3>'+tr('移除','Remove')+'</h3><div class="corr-chips">'+b(tr('消滅（唔觸發亡語）','Kill (no deathknell)'),'kill')+b(tr('收回手牌','Return to hand'),'bounce')+'</div>'
  +btn(tr('返糾正面板','Back'),'correctOpen()'));
}
function corrUnitDo(pi,uid,op){
 const [kind,arg]=op.split(':');
 let o=null;
 if(kind==='damage')o={kind,uid,delta:arg==='clear'?-99:+arg};
 else if(kind==='buff')o={kind,uid,delta:+arg};
 else if(kind==='move')o={kind,uid,loc:arg==='base'?'base':+arg};
 else o={kind,uid};
 if(corrDo(o)){if(kind==='kill'||kind==='bounce')correctOpen();else corrUnitSheet(pi,uid)}
}
function corrPlayerSheet(){
 corrSyncNote();
 const tool=(pi,label,op)=>btn(label,`corrPlayerDo(${pi},'${op}')`,'corr-chip');
 const col=pi=>'<div class="corr-col"><h3>'+(pi?tr('對方','Foe'):tr('我方','You'))+' · '+game.players[pi].score+tr('分',' pts')+'</h3><div class="corr-chips">'
  +tool(pi,tr('分+1','Score +1'),'score:1')+tool(pi,tr('分−1','Score −1'),'score:-1')
  +tool(pi,tr('抽1張','Draw 1'),'draw')
  +tool(pi,tr('能量+1','Energy +1'),'energy:1')+tool(pi,tr('能量−1','Energy −1'),'energy:-1')
  +tool(pi,tr('經驗+1','XP +1'),'xp:1')+tool(pi,tr('經驗−1','XP −1'),'xp:-1')
  +tool(pi,tr('金幣+1','Gold +1'),'gold:1')+tool(pi,tr('金幣−1','Gold −1'),'gold:-1')
  +tool(pi,tr('符文活躍1','Ready rune'),'runeReady')+tool(pi,tr('符文休眠1','Exhaust rune'),'runeExhaust')
  +tool(pi,tr('導引符文','Channel'),'channel')+tool(pi,tr('回收符文','Recycle rune'),'recycleRune')
  +tool(pi,tr('傳奇活躍/休眠','Legend ready'),'legendReady')
  +btn(pi?tr('隨機棄1手牌','Discard random'):tr('棄手牌…','Discard…'),pi?`corrPlayerDo(1,'discard')`:'corrDiscardSheet()','corr-chip')
  +btn(tr('棄牌區復活/攞返…','Trash revive/return…'),`corrTrashSheet(${pi})`,'corr-chip')
  +'</div></div>';
 sheet(tr('玩家工具','Player tools'),'<div class="corr-cols">'+col(0)+col(1)+'</div>'+btn(tr('返糾正面板','Back'),'correctOpen()'));
}
function corrPlayerDo(pi,op){
 const [kind,arg]=op.split(':');
 const o=arg!=null?{kind,pi,delta:+arg}:{kind,pi};
 if(corrDo(o))corrPlayerSheet();
}
function corrDiscardSheet(){
 sheet(tr('棄邊張手牌？','Discard which?'),
  game.players[0].hand.map((c,i)=>btn(escapeText(title(c.id)),`corrDiscardDo(${i})`,'battle-listcard')).join('')
  +btn(tr('返玩家工具','Back'),'corrPlayerSheet()'));
}
function corrDiscardDo(i){if(corrDo({kind:'discard',pi:0,idx:i}))corrPlayerSheet()}
function corrTrashSheet(pi){
 const trash=game.players[pi].trash;
 const uniq=[...new Set(trash)];
 sheet((pi?tr('對方','Foe'):tr('我方','You'))+tr('棄牌區',' trash'),
  uniq.length?uniq.map(id=>'<div class="corr-trashrow"><span>'+escapeText(title(id))+' ×'+trash.filter(x=>x===id).length+'</span><span>'
   +(CARDS[id]?.type==='unit'?btn(tr('復活到基地','Revive to base'),`corrTrashDo(${pi},'${id}','revive')`,'corr-chip'):'')
   +btn(tr('攞返手牌','To hand'),`corrTrashDo(${pi},'${id}','trashToHand')`,'corr-chip')+'</span></div>').join('')
  :'<p>'+tr('棄牌區係空嘅','Trash is empty')+'</p>',
  null);
 /* sheet() 第三參數係 back callback；上面傳 null，改用下面粒掣返去 */
 document.querySelector('.sheet .stack').insertAdjacentHTML('beforeend',btn(tr('返玩家工具','Back'),'corrPlayerSheet()'));
}
function corrTrashDo(pi,cardId,kind){
 const o=kind==='revive'?{kind,pi,cardId,loc:'base',ready:false}:{kind,pi,cardId};
 if(corrDo(o))corrTrashSheet(pi);
}
function corrSave(){
 corrSyncNote();
 if(!corr.cat&&!corr.note.trim()&&!corr.edits.length){notify(tr('揀個類別或者寫低正確應該點先','Pick a category or write what should happen'));return}
 const unit=corr.unitPick?(()=>{const[pi,uid]=corr.unitPick.split(':');const u=game.players[+pi].units.find(x=>x.uid===+uid);return u?corrUnitStr(+pi,u):corr.unitPick})():'';
 const report={id:Date.now(),at:corr.at,cat:corr.cat||'其他',logPick:corr.logPick,unit,note:corr.note.trim(),edits:corr.edits,scene:corr.scene};
 const all=corrLoad();all.push(report);corrStore(all);
 corr=null;
 notify(tr('糾正報告已儲存','Report saved'));
 corrExportSheet();
}
function corrText(r){
 const s=r.scene;
 const lines=[
  '【符文戰場糾正報告】'+s.ver+' · '+({set1:'第一彈',set2:'第二彈',set3:'第三彈'}[s.env]||s.env)+' · '+({ai:'AI對戰',online:'連線',tutorial:'教學'}[s.mode]||s.mode),
  '問題類別：'+r.cat,
  r.logPick?'判錯嗰步：'+r.logPick:'',
  r.unit?'涉及單位：'+r.unit:'',
  r.note?'玩家認為正確：'+r.note:'',
  r.edits.length?'玩家手動修正：'+r.edits.join('；'):'',
  '局面（標記時）：第'+s.turnNo+'回合 '+s.turn+'回合 '+s.phase+(s.focus?' 焦點:'+s.focus.kind+'/'+s.focus.holder:'')+' 先到'+s.victory+'分',
  '戰場：'+s.fields.map(f=>f.bf+'.'+f.name+'('+f.controller+')').join(' '),
  ...s.players.map(p=>p.who+' '+p.legend+' '+p.score+'分 手牌:'+(Array.isArray(p.hand)?p.hand.join('、')||'無':p.hand)+' 主牌'+p.deck+' 符文'+p.runes+'(堆'+p.runeDeck+') XP'+p.xp+' 金幣'+p.gold+' 能量'+p.energy
   +'\n 單位:'+(p.units.join(' ')||'無')
   +(p.gear.length?'\n 裝備(未裝):'+p.gear.join('、'):'')
   +(p.hidden.length?'\n 暗藏:'+p.hidden.join(' '):'')
   +'\n 棄牌:'+(p.trash.join('、')||'無')),
  '最近紀錄：\n'+s.logs.map(x=>'· '+x).join('\n'),
  'JSON碼：CORR1.'+btoa(unescape(encodeURIComponent(JSON.stringify(r))))
 ].filter(Boolean);
 return lines.join('\n');
}
function corrExportSheet(){
 const all=corrLoad();
 sheet(tr('糾正報告匯出','Export correction reports'),
  all.length?all.map((r,i)=>'<div class="corr-report"><b>'+escapeText(r.cat)+'</b><small>'+new Date(r.id).toLocaleString()+' · '+escapeText(r.scene.ver)+' · '+escapeText(r.note||r.logPick||'')+'</small><span>'
   +btn(tr('複製報告','Copy'),`corrCopy(${i})`,'corr-chip')
   +btn(tr('刪除','Delete'),`corrDelete(${i})`,'corr-chip')+'</span></div>').join('')
   +btn(tr('複製全部','Copy all'),'corrCopyAll()','gold')
   +btn(tr('清除全部','Clear all'),'corrClearAll()')
  :'<p>'+tr('未有已存報告。對戰中撳 ⚑ 標記判錯。','No saved reports yet. Tap ⚑ in a duel to mark a ruling.')+'</p>',
  game?()=>correctOpen():null);
}
async function corrCopyText(text){
 try{await navigator.clipboard.writeText(text);notify(tr('已複製，貼俾 Muse 就得','Copied — paste it to Muse'));return true}
 catch(e){
  const ta=document.createElement('textarea');ta.value=text;ta.style.cssText='position:fixed;inset:auto 8px 8px 8px;height:40%';document.body.append(ta);
  ta.focus();ta.select();
  let ok=false;try{ok=document.execCommand('copy')}catch(_){}
  if(ok){ta.remove();notify(tr('已複製，貼俾 Muse 就得','Copied'))}
  else notify(tr('複製唔到，請長按全選下面文字複製','Select the text below to copy'));
  return ok;
 }
}
function corrCopy(i){const all=corrLoad();if(all[i])corrCopyText(corrText(all[i]))}
function corrCopyAll(){corrCopyText(corrLoad().map(corrText).join('\n\n---\n\n'))}
function corrDelete(i){const all=corrLoad();all.splice(i,1);corrStore(all);corrExportSheet()}
function corrClearAll(){
 sheet(tr('清除全部糾正報告？','Clear all reports?'),
  btn(tr('係，清除','Yes, clear'),'corrStore([]);corrExportSheet()','gold')
  +btn(tr('唔好','Keep'),'corrExportSheet()'));
}
