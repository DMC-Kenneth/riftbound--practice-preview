/* Anonymous usage stats: counts only (visits / games started, finished,
   abandoned), keyed by a random local id that is hashed server-side.
   No name, no personal data, no gameplay content is sent. */
(()=>{const API='https://riftbound-lobby.riftbound-hk.workers.dev/stats';
let pid='';try{pid=localStorage.getItem('arcane-royal:anon-id')||'';
 if(!/^[A-Za-z0-9-]{8,64}$/.test(pid)){pid='p-'+Math.random().toString(36).slice(2)+Date.now().toString(36);
  localStorage.setItem('arcane-royal:anon-id',pid)}}catch(e){pid='p-session-'+Math.random().toString(36).slice(2)}
const ver=()=>{const m=document.title.match(/v\d+\.\d+[a-z]?/);return m?m[0]:''};
window.royalStats=function(event,mode){try{
 const body=JSON.stringify({pid,event,mode:mode||undefined,ver:ver()});
 if(navigator.sendBeacon&&event!=='visit'){
   if(navigator.sendBeacon(API,new Blob([body],{type:'text/plain'})))return}
 fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body,keepalive:true}).catch(()=>{});
}catch(e){}};
window.addEventListener('pagehide',()=>{const g=window.__statGame;
 if(g&&g.started&&!g.finished&&!g.abandoned){g.abandoned=true;window.royalStats('game_abandon',g.mode)}});
window.royalStats('visit');
})();
