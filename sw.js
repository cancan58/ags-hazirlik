/* AGS Hazırlık: küçük servis çalışanı. index.html önce ağdan, ağ yoksa önbellekten. */
const CACHE='ags-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./index.html','./manifest.webmanifest','./icons/icon-192.png']).catch(()=>{})))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return; /* script.google.com vb. dış istekler hiç dokunulmaz */
  /* sinif.html ve 3B dosyalar önbelleğe alınmaz, doğrudan ağdan gelir */
  const isIndex=u.pathname.endsWith('/index.html')||u.pathname.endsWith('/');
  if(isIndex){
    e.respondWith(fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put('./index.html',cp))}return res}).catch(()=>caches.match('./index.html')));
  }
});
