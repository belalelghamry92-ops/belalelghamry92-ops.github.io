const CACHE='alaab-v9';
const SHELL=['./','index.html','quiz.html',
  'manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','app.js'];
const GAMES=['/alaab/','/bayan/','/mona/','/bayan-run/'];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>
    Promise.all(SHELL.concat(GAMES).map(function(u){
      return fetch(new Request(u,{cache:'reload'})).then(function(r){
        if(r&&r.ok)return c.put(u,r);
      }).catch(function(){});
    }))
  ).then(()=>self.skipWaiting()));
});

self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys()
    .then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
});

function isGame(path){
  return GAMES.some(g=>path===g||path===g+'index.html');
}

self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin)return;

  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);

    if(isGame(url.pathname)){
      const hit=await cache.match(req,{ignoreSearch:true});
      if(hit){
        fetch(req).then(r=>{if(r&&r.ok)cache.put(req,r.clone())}).catch(()=>{});
        return hit;
      }
      try{
        const res=await fetch(req);
        if(res&&res.ok)cache.put(req,res.clone());
        return res;
      }catch(err){ throw err; }
    }

    try{
      const res=await fetch(url.href,{cache:'no-store',credentials:'same-origin'});
      if(res&&res.ok&&res.type==='basic')cache.put(req,res.clone());
      return res;
    }catch(err){
      const hit=await cache.match(req,{ignoreSearch:true});
      if(hit)return hit;
      if(req.mode==='navigate'){
        const fb=await cache.match('index.html');
        if(fb)return fb;
      }
      throw err;
    }
  })());
});
