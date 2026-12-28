
const prefix='lector-pdr:'+self.registration.scope+':'
const cache=prefix+'8b747e23e7c6bfd4'
const urls=["./","192.png","512.png","icon.svg","index.html","manifest.webmanifest","vista.svg","assets/index-B3B5k8MR.css","assets/index-l6M5vZR9.js"].map(f=>new URL(f,self.registration.scope).href)
self.addEventListener('install',event=>event.waitUntil(caches.open(cache).then(c=>c.addAll(urls)).then(()=>self.skipWaiting())))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cache)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return
 const url=new URL(event.request.url);url.search=''
 if(urls.includes(url.href))event.respondWith(caches.open(cache).then(c=>c.match(url.href)).then(found=>found||fetch(event.request)))
})
