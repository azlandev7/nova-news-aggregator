const VERSION = 'v1'
const SHELL = `novanews-shell-${VERSION}`
const RUNTIME = `novanews-runtime-${VERSION}`
const SHELL_ASSETS = [
  '/',
  '/manifest.webmanifest',
  '/data/news-1.json'
]
self.addEventListener('install', e=>{
  e.waitUntil(caches.open(SHELL).then(c=>c.addAll(SHELL_ASSETS)).then(()=>self.skipWaiting()))
})
self.addEventListener('activate', e=>{
  e.waitUntil((async()=>{
    const keys = await caches.keys()
    await Promise.all(keys.filter(k=>![SHELL,RUNTIME].includes(k)).map(k=>caches.delete(k)))
    await self.clients.claim()
  })())
})
self.addEventListener('fetch', e=>{
  const url = new URL(e.request.url)
  if(e.request.method !== 'GET') return
  if(url.origin === location.origin){
    if(url.pathname.startsWith('/data/')){
      e.respondWith(networkThenCache(e.request))
      return
    }
    if(url.pathname.endsWith('.png')||url.pathname.endsWith('.jpg')||url.pathname.endsWith('.jpeg')||url.pathname.endsWith('.webp')){
      e.respondWith(cacheFirst(e.request))
      return
    }
    if(e.request.mode === 'navigate'){
      e.respondWith(fetch(e.request).catch(()=> caches.match('/'))) 
      return
    }
  }
})
async function networkThenCache(req){
  try{
    const res = await fetch(req)
    const cache = await caches.open(RUNTIME)
    cache.put(req, res.clone())
    return res
  }catch(err){
    const cached = await caches.match(req)
    if(cached) return cached
    throw err
  }
}
async function cacheFirst(req){
  const cached = await caches.match(req)
  if(cached) return cached
  const res = await fetch(req)
  const cache = await caches.open(RUNTIME)
  cache.put(req, res.clone())
  return res
}