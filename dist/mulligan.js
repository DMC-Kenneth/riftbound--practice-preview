/* A full-arena, non-modal presentation. The iframe still applies the
   original mulligan algorithm and supplies the actual replacement cards. */
let openingHand=null;
function cancelOpeningHand(){
 if(!openingHand)return;const o=openingHand;openingHand=null;o.el.remove();battle.classList.remove('mulligan-active');o.resolve?.([]);
}
function showOpeningHand(w,data){
 if(!validFrame(w))return Promise.resolve([]);
 cancelOpeningHand();cancelDrag();closeSheet();
 return new Promise(resolve=>{
  const el=document.createElement('section');el.className='opening-hand';el.setAttribute('aria-label',tr('起手換牌','Opening hand'));
  const o={w,el,resolve,picked:new Set(),ids:[...data.hand],confirmed:false};openingHand=o;
  el.innerHTML=`<div class="opening-head"><div class="opening-heading"><h2>${tr('起手換牌','Opening hand')}</h2><b class="opening-count">0 / 2</b></div><p>${tr('選擇最多 2 張不要的手牌；抽取相同數量，再將換走的牌放到主牌堆底。','Choose up to 2 cards to replace. Draw the same number, then put the replaced cards on the bottom.')}</p><span class="opening-order">${data.first?tr('◆ 先手 · 你先攻','◆ First · You go first'):tr('◆ 後手 · AI 先攻','◆ Second · AI goes first')}</span></div><div class="opening-fan" role="group" aria-label="${tr('選取要換走的手牌','Select cards to replace')}"></div><div class="opening-footer"><small>${tr('點選要換走嘅牌，再點一次取消・長按放大睇技能','Tap to replace, tap again to undo · Hold to enlarge')}</small><button class="gold opening-confirm">${tr('保留手牌','Keep hand')}</button></div>`;
  const fan=el.querySelector('.opening-fan'),confirm=el.querySelector('.opening-confirm');
  const cards=(ids)=>{fan.innerHTML=ids.map((id,i)=>`<button type="button" class="opening-card" style="--tilt:${(i-(ids.length-1)/2)*3.8}deg;--offset:${Math.abs(i-(ids.length-1)/2)*7}px" data-open-i="${i}" aria-pressed="false" aria-label="${escapeText(title(id))}">${img(id)}<span>${tr('換走','Replace')}</span></button>`).join('')};o.cards=cards;
  cards(o.ids);battle.append(el);battle.classList.add('mulligan-active');
  /* 長按放大睇技能，放開回復；短撳照舊揀/取消 */
  let holdTimer=null,holdZoom=null,holdFired=false;
  const clearHold=()=>{clearTimeout(holdTimer);holdTimer=null;holdZoom?.remove();holdZoom=null};
  fan.addEventListener('pointerdown',ev=>{
   const n=ev.target.closest('[data-open-i]');if(!n||o.confirmed)return;
   holdFired=false;const id=o.ids[Number(n.dataset.openI)];
   holdTimer=setTimeout(()=>{holdFired=true;
    holdZoom=document.createElement('div');holdZoom.className='hold-zoom';
    holdZoom.innerHTML=img(id)+'<span>'+escapeText(title(id))+'</span>';
    battle.append(holdZoom)},380)});
  ['pointerup','pointercancel','pointerleave'].forEach(t=>fan.addEventListener(t,clearHold));
  fan.addEventListener('contextmenu',ev=>ev.preventDefault());
  fan.addEventListener('click',ev=>{
   if(holdFired){holdFired=false;ev.preventDefault();ev.stopPropagation();return}
   const n=ev.target.closest('[data-open-i]');if(!n||o.confirmed||openingHand!==o)return;
   const i=Number(n.dataset.openI);if(o.picked.has(i))o.picked.delete(i);else if(o.picked.size<2)o.picked.add(i);else{notify(tr('最多換走 2 張','Replace up to 2 cards'));return}
   n.classList.toggle('replace',o.picked.has(i));n.setAttribute('aria-pressed',String(o.picked.has(i)));
   el.querySelector('.opening-count').textContent=o.picked.size+' / 2';confirm.textContent=o.picked.size?tr('確認換 '+o.picked.size+' 張','Replace '+o.picked.size+' card'+(o.picked.size===1?'':'s')):tr('保留手牌','Keep hand');
  });
  confirm.addEventListener('click',async()=>{
   if(o.confirmed||openingHand!==o)return;o.confirmed=true;confirm.disabled=true;confirm.textContent=tr('準備手牌…','Preparing hand…');
   const outgoing=[...fan.querySelectorAll('.replace')];await Promise.all(outgoing.map(n=>n.animate([{opacity:1},{opacity:0,transform:'translateY(-24px) scale(.83)'}],{duration:260,fill:'forwards',easing:'ease-in'}).finished.catch(()=>{})));
   if(openingHand===o){o.resolve=null;resolve([...o.picked])}
  });
  // The actual hand is laid out by paint(); move the cards upward from it.
  requestAnimationFrame(()=>{if(openingHand!==o)return;fan.querySelectorAll('button').forEach((n,i)=>{
   if(o.confirmed)return;const from=hud.querySelector('.hand [data-i="'+i+'"]')?.getBoundingClientRect();const to=n.getBoundingClientRect();
   if(from&&to.width)n.animate([{transform:`translate(${from.left+from.width/2-to.left-to.width/2}px,${from.top+from.height/2-to.top-to.height/2}px) scale(${from.width/to.width})`,opacity:.45},{transform:'none',opacity:1}],{duration:460+i*45,easing:'cubic-bezier(.16,1,.3,1)'});
  })});
 })
}
async function finishOpeningHand(w,ids){
 const o=openingHand;if(!o||o.w!==w||!validFrame(w))return;
 // These are the actual engine-generated replacement cards in their final order.
 const retained=o.ids.filter((_,i)=>!o.picked.has(i));o.cards(ids);
 const cards=[...o.el.querySelectorAll('.opening-card')];cards.forEach(n=>n.disabled=true);
 if(o.picked.size){
  o.el.querySelector('.opening-confirm').textContent=tr('換牌完成','Hand ready');
  cards.slice(retained.length).forEach((n,i)=>n.animate([{transform:'translateY(-32px) scale(.8)',opacity:0},{transform:'none',opacity:1}],{duration:360+i*90,easing:'ease-out'}));
  await wait(500);
 }
 if(openingHand!==o||!validFrame(w))return;
 o.el.classList.add('returning');
 await new Promise(requestAnimationFrame);
 await Promise.all(cards.map((n,i)=>{
  const a=n.getBoundingClientRect(),b=hud.querySelector('.hand [data-i="'+i+'"]')?.getBoundingClientRect();
  const k=b?{transform:`translate(${b.left+b.width/2-a.left-a.width/2}px,${b.top+b.height/2-a.top-a.height/2}px) scale(${b.width/a.width})`,opacity:.8}:{transform:'translateY(35vh) scale(.6)',opacity:0};
  return n.animate([{transform:'none',opacity:1},k],{duration:450+i*45,fill:'forwards',easing:'cubic-bezier(.6,.02,.2,1)'}).finished.catch(()=>{})
 }));
 if(openingHand===o){openingHand=null;o.el.remove();battle.classList.remove('mulligan-active')}
}
