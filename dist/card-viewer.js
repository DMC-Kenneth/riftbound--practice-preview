/* Immersive card viewer: pointer drag tilts the card in 3D. Foil is not one
   flat reflection: masks are derived from each card image (bright areas,
   edges/details, saturated colour, frame/text zones and a depth layer), so
   different parts of the artwork catch light at different rates. */
(function(){
 let overlay=null,card=null,raf=0,pointerId=null,startX=0,startY=0,startAt=0,moved=0,openToken=0;
 let target={rx:0,ry:0,tx:0,ty:0,scale:1,mx:50,my:50};
 let current={rx:10,ry:-8,tx:0,ty:14,scale:.88,mx:50,my:50};
 let velocity={rx:0,ry:0,tx:0,ty:0,scale:0,mx:0,my:0};
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const smoothstep=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
 const maskCache=new Map();

 function maskDataUrl(w,h,alpha,blur=0){
  const src=document.createElement('canvas');src.width=w;src.height=h;
  const sctx=src.getContext('2d');const img=sctx.createImageData(w,h);
  for(let i=0;i<alpha.length;i++){
   const o=i*4;img.data[o]=255;img.data[o+1]=255;img.data[o+2]=255;
   img.data[o+3]=Math.round(clamp(alpha[i],0,1)*255);
  }
  sctx.putImageData(img,0,0);
  if(!blur)return src.toDataURL('image/png');
  const out=document.createElement('canvas');out.width=w;out.height=h;
  const ctx=out.getContext('2d');ctx.filter=`blur(${blur}px)`;ctx.drawImage(src,0,0);
  return out.toDataURL('image/png');
 }

 async function buildMasks(k){
  if(maskCache.has(k))return maskCache.get(k);
  const promise=(async()=>{
   const image=new Image();image.crossOrigin='anonymous';image.decoding='async';
   image.src=art(k);
   await image.decode();
   const w=224,h=Math.max(160,Math.round(w*image.naturalHeight/image.naturalWidth));
   const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
   const ctx=canvas.getContext('2d',{willReadFrequently:true});
   ctx.drawImage(image,0,0,w,h);
   const data=ctx.getImageData(0,0,w,h).data;
   const lum=new Float32Array(w*h),sat=new Float32Array(w*h);
   for(let i=0;i<w*h;i++){
    const r=data[i*4]/255,g=data[i*4+1]/255,b=data[i*4+2]/255;
    const max=Math.max(r,g,b),min=Math.min(r,g,b);
    lum[i]=.2126*r+.7152*g+.0722*b;
    sat[i]=max?((max-min)/max):0;
   }
   const bright=new Float32Array(w*h),edge=new Float32Array(w*h),color=new Float32Array(w*h),depth=new Float32Array(w*h),frame=new Float32Array(w*h);
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=y*w+x,u=x/w,v=y/h;
    const xm=Math.max(0,x-1),xp=Math.min(w-1,x+1),ym=Math.max(0,y-1),yp=Math.min(h-1,y+1);
    const gx=(lum[y*w+xp]-lum[y*w+xm])*.5+(lum[yp*w+xp]-lum[yp*w+xm]+lum[ym*w+xp]-lum[ym*w+xm])*.25;
    const gy=(lum[yp*w+x]-lum[ym*w+x])*.5+(lum[yp*w+xp]-lum[ym*w+xp]+lum[yp*w+xm]-lum[ym*w+xm])*.25;
    const grad=Math.hypot(gx,gy);
    const artWeight=v<.58?1:(v<.68?.55:.28); // artwork catches more foil than name/text boxes
    const border=(u<.045||u>.955||v<.035||v>.965)?1:0;
    const nameBand=(v>.575&&v<.665)?1:0;
    const textBand=(v>.68&&v<.955&&u>.06&&u<.94)?.55:0;
    bright[i]=smoothstep(.34,.94,lum[i])*(.5+.5*sat[i])*artWeight;
    edge[i]=clamp((grad-.045)*4.2,0,1)*(.3+.7*Math.max(lum[i],sat[i]));
    color[i]=smoothstep(.24,.88,sat[i])*(1-smoothstep(.72,1,lum[i])*.35)*artWeight;
    depth[i]=clamp(bright[i]*.72+edge[i]*.58,0,1)*artWeight;
    frame[i]=clamp(Math.max(border,nameBand,textBand)*(.35+.65*Math.max(lum[i],edge[i])),0,1);
   }
   return {
    bright:maskDataUrl(w,h,bright,1.1),
    edge:maskDataUrl(w,h,edge,.35),
    color:maskDataUrl(w,h,color,1.4),
    depth:maskDataUrl(w,h,depth,.7),
    frame:maskDataUrl(w,h,frame,.5)
   };
  })();
  maskCache.set(k,promise);
  if(maskCache.size>24)maskCache.delete(maskCache.keys().next().value);
  try{return await promise}catch(e){maskCache.delete(k);throw e}
 }

 async function applyMasks(k,token){
  try{
   const masks=await buildMasks(k);
   if(!overlay||token!==openToken)return;
   for(const [name,url] of Object.entries(masks))overlay.style.setProperty('--cv-mask-'+name,`url("${url}")`);
   overlay.classList.add('masks-ready');
  }catch(e){/* Keep the subtle unmasked glare if canvas/CORS is unavailable. */}
 }

 function paint(){
  if(!overlay||!card)return;
  const tilt=Math.min(1,Math.hypot(current.rx,current.ry)/22);
  card.style.transform=`translate3d(${current.tx}px,${current.ty}px,0) rotateX(${current.rx}deg) rotateY(${current.ry}deg) scale(${current.scale})`;
  overlay.style.setProperty('--cv-mx',current.mx+'%');
  overlay.style.setProperty('--cv-my',current.my+'%');
  overlay.style.setProperty('--cv-holo-x',(100-current.mx)+'%');
  overlay.style.setProperty('--cv-holo-y',(100-current.my)+'%');
  overlay.style.setProperty('--cv-color-x',(50+(current.mx-50)*.55)+'%');
  overlay.style.setProperty('--cv-color-y',(50+(current.my-50)*.55)+'%');
  overlay.style.setProperty('--cv-edge-x-pos',(50+(current.mx-50)*1.35)+'%');
  overlay.style.setProperty('--cv-edge-y-pos',(50+(current.my-50)*1.35)+'%');
  overlay.style.setProperty('--cv-sweep-x',current.mx+'%');
  overlay.style.setProperty('--cv-sweep-y',current.my+'%');
  overlay.style.setProperty('--cv-sweep-angle',(105+current.ry*1.6)+'deg');
  overlay.style.setProperty('--cv-bright-opacity',String(.08+tilt*.42));
  overlay.style.setProperty('--cv-color-opacity',String(.05+tilt*.34));
  overlay.style.setProperty('--cv-detail-opacity',String(.1+tilt*.58));
  overlay.style.setProperty('--cv-frame-opacity',String(.08+tilt*.4));
  overlay.style.setProperty('--cv-depth-opacity',String(.1+tilt*.34));
  overlay.style.setProperty('--cv-depth-x',(current.ry*.3)+'px');
  overlay.style.setProperty('--cv-depth-y',(current.rx*-.3)+'px');
  overlay.style.setProperty('--cv-texture-opacity',String(.04+tilt*.24));
  overlay.style.setProperty('--cv-glare-opacity',String(.14+tilt*.3));
  overlay.style.setProperty('--cv-spark-opacity',String(.05+tilt*.34));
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
  openToken++;
  cancelAnimationFrame(raf);raf=0;
  document.removeEventListener('keydown',onKey,true);
  overlay.remove();overlay=null;card=null;pointerId=null;
 };
 window.openCardViewer=function(k){
  if(!k||k==='back')return;
  closeCardViewer();
  const token=++openToken;
  const name=(typeof titleOf==='function'&&window.DB?.[k])?titleOf(k):k;
  overlay=document.createElement('div');
  overlay.className='card-viewer';
  overlay.setAttribute('role','dialog');
  overlay.setAttribute('aria-modal','true');
  overlay.setAttribute('aria-label',name);
  overlay.innerHTML=`<button class="card-viewer-close" aria-label="${tr('關閉','Close')}">×</button><div class="card-viewer-stage"><div class="card-viewer-card"><img draggable="false" src="${art(k)}" alt=""><img class="card-viewer-depth" draggable="false" src="${art(k)}" alt=""><i class="card-viewer-layer card-viewer-holo-bright"></i><i class="card-viewer-layer card-viewer-holo-color"></i><i class="card-viewer-layer card-viewer-holo-frame"></i><i class="card-viewer-layer card-viewer-texture"></i><i class="card-viewer-layer card-viewer-holo-edge"></i><i class="card-viewer-sparkle"></i><i class="card-viewer-glare"></i><i class="card-viewer-edge"></i></div></div><div class="card-viewer-hint">${tr('拖動卡牌睇閃卡效果 · 撳一下返回','Drag the card · Tap to return')}</div>`;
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
  applyMasks(k,token);
 };
})();
