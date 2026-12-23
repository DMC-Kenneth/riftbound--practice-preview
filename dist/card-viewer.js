/* Immersive card viewer: pointer drag tilts the card in 3D while holographic
   glare, rainbow foil and sparkle layers track the finger, then spring back. */
(function(){
 let overlay=null,card=null,raf=0,pointerId=null,startX=0,startY=0,startAt=0,moved=0;
 let target={rx:0,ry:0,tx:0,ty:0,scale:1,mx:50,my:50};
 let current={rx:10,ry:-8,tx:0,ty:14,scale:.88,mx:50,my:50};
 let velocity={rx:0,ry:0,tx:0,ty:0,scale:0,mx:0,my:0};
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 function paint(){
  if(!overlay||!card)return;
  const tilt=Math.min(1,Math.hypot(current.rx,current.ry)/22);
  card.style.transform=`translate3d(${current.tx}px,${current.ty}px,0) rotateX(${current.rx}deg) rotateY(${current.ry}deg) scale(${current.scale})`;
  overlay.style.setProperty('--cv-mx',current.mx+'%');
  overlay.style.setProperty('--cv-my',current.my+'%');
  overlay.style.setProperty('--cv-holo-x',(100-current.mx)+'%');
  overlay.style.setProperty('--cv-holo-y',(100-current.my)+'%');
  overlay.style.setProperty('--cv-sweep-x',current.mx+'%');
  overlay.style.setProperty('--cv-sweep-y',current.my+'%');
  overlay.style.setProperty('--cv-sweep-angle',(105+current.ry*1.6)+'deg');
  overlay.style.setProperty('--cv-holo-opacity',String(.1+tilt*.3));
  overlay.style.setProperty('--cv-glare-opacity',String(.22+tilt*.42));
  overlay.style.setProperty('--cv-spark-opacity',String(.08+tilt*.3));
  overlay.style.setProperty('--cv-spark-x',(current.ry*2.2)+'px');
  overlay.style.setProperty('--cv-spark-y',(current.rx*-2.2)+'px');
  overlay.style.setProperty('--cv-edge-x',(current.ry*-1.2)+'px');
  overlay.style.setProperty('--cv-edge-y',(current.rx*1.2)+'px');
  overlay.style.setProperty('--cv-bg-x',current.mx+'%');
  overlay.style.setProperty('--cv-bg-y',current.my+'%');
  overlay.style.setProperty('--cv-bg-shift-x',(current.ry*-.7)+'px');
  overlay.style.setProperty('--cv-bg-shift-y',(current.rx*.7)+'px');
  card.style.setProperty('--cv-shadow',`${current.ry*-1.7}px ${34+Math.abs(current.rx)*1.1}px 80px #000c`);
 }
 function tick(){
  if(!overlay)return;
  for(const key of Object.keys(current)){
   velocity[key]+=(target[key]-current[key])*.085;
   velocity[key]*=.76;
   current[key]+=velocity[key];
  }
  paint();
  raf=requestAnimationFrame(tick);
 }
 function setFromPointer(e){
  const rect=card.getBoundingClientRect();
  const nx=clamp((e.clientX-(rect.left+rect.width/2))/(rect.width/2),-1.25,1.25);
  const ny=clamp((e.clientY-(rect.top+rect.height/2))/(rect.height/2),-1.25,1.25);
  target={rx:-ny*16,ry:nx*20,tx:nx*10,ty:ny*8,scale:1.035,mx:clamp(50+nx*42,4,96),my:clamp(50+ny*42,4,96)};
 }
 function release(e){
  if(pointerId!==e.pointerId)return;
  const quick=performance.now()-startAt<380;
  pointerId=null;
  if(moved<9&&quick){closeCardViewer();return}
  target={rx:0,ry:0,tx:0,ty:0,scale:1,mx:50,my:50};
 }
 function onKey(e){
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeCardViewer()}
 }
 window.closeCardViewer=function(){
  if(!overlay)return;
  cancelAnimationFrame(raf);raf=0;
  document.removeEventListener('keydown',onKey,true);
  overlay.remove();overlay=null;card=null;pointerId=null;
 };
 window.openCardViewer=function(k){
  if(!k||k==='back')return;
  closeCardViewer();
  const name=(typeof titleOf==='function'&&window.DB?.[k])?titleOf(k):k;
  overlay=document.createElement('div');
  overlay.className='card-viewer';
  overlay.setAttribute('role','dialog');
  overlay.setAttribute('aria-modal','true');
  overlay.setAttribute('aria-label',name);
  overlay.innerHTML=`<button class="card-viewer-close" aria-label="${tr('關閉','Close')}">×</button><div class="card-viewer-stage"><div class="card-viewer-card"><img draggable="false" src="${art(k)}" alt=""><i class="card-viewer-holo"></i><i class="card-viewer-sparkle"></i><i class="card-viewer-glare"></i><i class="card-viewer-edge"></i></div></div><div class="card-viewer-hint">${tr('拖動卡牌睇閃卡效果 · 撳一下返回','Drag the card · Tap to return')}</div>`;
  document.querySelector('#root').appendChild(overlay);
  card=overlay.querySelector('.card-viewer-card');
  target={rx:0,ry:0,tx:0,ty:0,scale:1,mx:50,my:50};
  current={rx:10,ry:-8,tx:0,ty:14,scale:.88,mx:50,my:50};
  velocity={rx:0,ry:0,tx:0,ty:0,scale:0,mx:0,my:0};
  overlay.querySelector('.card-viewer-close').addEventListener('pointerdown',e=>{e.stopPropagation()});
  overlay.querySelector('.card-viewer-close').addEventListener('click',e=>{e.stopPropagation();closeCardViewer()});
  overlay.addEventListener('pointerdown',e=>{
   if(pointerId!==null)return;
   pointerId=e.pointerId;startX=e.clientX;startY=e.clientY;startAt=performance.now();moved=0;
   overlay.setPointerCapture?.(e.pointerId);
   setFromPointer(e);e.preventDefault();
  });
  overlay.addEventListener('pointermove',e=>{
   if(pointerId!==e.pointerId)return;
   moved=Math.max(moved,Math.hypot(e.clientX-startX,e.clientY-startY));
   setFromPointer(e);e.preventDefault();
  });
  overlay.addEventListener('pointerup',release);
  overlay.addEventListener('pointercancel',release);
  overlay.addEventListener('contextmenu',e=>e.preventDefault());
  document.addEventListener('keydown',onKey,true);
  paint();raf=requestAnimationFrame(tick);
 };
})();
