const CACHE='eko-servis-public-261224163940';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys()) if(name!==CACHE && name.startsWith('eko-servis-public-')) await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const request=event.request, url=new URL(request.url);
  if(request.method!=='GET'||url.pathname.endsWith('/versiya.json')||!request.url.startsWith(self.registration.scope))return;
  const isAsset=/\.(js|css|webp|png|svg|woff2)$/.test(url.pathname)&&url.searchParams.has('v') || /\.woff2$/.test(url.pathname);
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE), saved=await cache.match(request);
    if(isAsset&&saved)return saved;
    try {
      const response=await fetch(request);
      if(response.ok && response.type!=='opaque') await cache.put(request,response.clone());
      return response;
    } catch(error){if(saved)return saved;throw error;}
  })());
});
