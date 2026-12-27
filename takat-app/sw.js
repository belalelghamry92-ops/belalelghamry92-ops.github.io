/* تكات — service worker: المنيو والأسعار والصور بتشتغل بدون نت */
const CACHE = 'takat-app-v1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-512-maskable.png'];
const MENU = [
  '../takat/assets/thumbs/baniyeh-farakh.jpg',
  '../takat/assets/thumbs/beef-burger.jpg',
  '../takat/assets/thumbs/chicken-burger-v2.jpg',
  '../takat/assets/thumbs/cordon-bleu.jpg',
  '../takat/assets/thumbs/daoud-basha.jpg',
  '../takat/assets/thumbs/entrecote.jpg',
  '../takat/assets/thumbs/escalope.jpg',
  '../takat/assets/thumbs/fajita.jpg',
  '../takat/assets/thumbs/hawawshi.jpg',
  '../takat/assets/thumbs/kofta-rice.jpg',
  '../takat/assets/thumbs/kofta-smoked.jpg',
  '../takat/assets/thumbs/liver.jpg',
  '../takat/assets/thumbs/mombar.jpg',
  '../takat/assets/thumbs/nuggets.jpg',
  '../takat/assets/thumbs/roast-beef.jpg',
  '../takat/assets/thumbs/shawarma-beef.jpg',
  '../takat/assets/thumbs/shawarma-chicken.jpg',
  '../takat/assets/thumbs/shish.jpg',
  '../takat/assets/thumbs/smoked-chicken.jpg',
  '../takat/assets/thumbs/strips-v2.jpg',
  '../takat/assets/logo-original.jpg',
  '../takat/favicon.png',
  '../takat/assets/fonts/reem-kufi-700.woff2'
];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', function(e){
  e.waitUntil((async function(){
    const c = await caches.open(CACHE);
    await c.addAll(SHELL);
    /* صور وأصناف المنيو — best effort عشان مايفشلش التثبيت لو صورة وقعت */
    await Promise.all(MENU.map(function(u){ return c.add(u).catch(function(){}); }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', function(e){
  e.waitUntil((async function(){
    const ks = await caches.keys();
    await Promise.all(ks.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', function(e){
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  /* عدّاد الزوار: نت بس */
  if (url.hostname.indexOf('abacus') !== -1) return;

  const isFont = FONT_HOSTS.indexOf(url.hostname) !== -1;

  if (req.mode === 'navigate'){
    e.respondWith((async function(){
      const c = await caches.open(CACHE);
      const hit = await c.match('index.html');
      const net = fetch(req).then(function(r){
        if (r && r.ok) c.put('index.html', r.clone());
        return r;
      }).catch(function(){ return null; });
      if (hit){ net.catch(function(){}); return hit; }
      const r = await net;
      if (r) return r;
      return new Response('أوفلاين', {status: 503, headers: {'Content-Type':'text/plain; charset=utf-8'}});
    })());
    return;
  }

  e.respondWith((async function(){
    const c = await caches.open(CACHE);
    const hit = await c.match(req, {ignoreSearch: true});
    if (hit){
      fetch(req).then(function(r){
        if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone());
      }).catch(function(){});
      return hit;
    }
    try {
      const r = await fetch(req);
      if (r && (r.ok || r.type === 'opaque') && (isFont || url.origin === self.location.origin)) c.put(req, r.clone());
      return r;
    } catch (err){
      if (isFont) return new Response('', {status: 504});
      throw err;
    }
  })());
});
