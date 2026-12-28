// v20d-aligned
const FORMAL='https://dmc-kenneth.github.io/riftbound-practice';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  const m=u.pathname.match(/\/dist\/(art\/.+)$/);
  if(u.origin===location.origin&&m){
    e.respondWith(fetch(FORMAL+'/dist/'+m[1]+u.search,{mode:'cors'}));
  }
});
