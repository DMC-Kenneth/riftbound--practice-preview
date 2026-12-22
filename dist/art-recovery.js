// Images can be interrupted by mobile network or WebKit memory pressure. Retry
// the same supplied art once; never silently substitute an unrelated card.
document.addEventListener('error',event=>{
 const img=event.target;
 if(!(img instanceof HTMLImageElement))return;
 const src=img.getAttribute('src')||'';
 if(!/(?:^|\/)art\/[^/?#]+\.(?:webp|jpg|png)(?:[?#]|$)/i.test(src))return;
 if(!img.dataset.artRetry){
  img.dataset.artRetry='1';
  const url=new URL(src,location.href);url.searchParams.set('retry','1');
  img.src=url.href;return;
 }
 const file=src.split('?')[0].split('/').pop(),name=img.dataset.artLabel||img.alt||file;
 img.alt=name+' · '+(document.documentElement.lang==='en'?'image unavailable':'卡圖暫未載入');
 img.classList.add('art-unavailable');img.title=img.alt;
 console.warn('Card image failed after retry:',file);
},true);
