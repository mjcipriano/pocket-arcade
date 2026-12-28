// Own only the arcade shell and this game's files. Other games use their usual network paths.
const revision='development';
const cacheName='plant-garden-'+revision;
const root=new URL('./',self.location.href),folder='games/acquire-all-the-plants/';
const release=revision==='development'?'':'releases/'+revision+'/';
const files=['catalog.json','sets.json','rules.mjs','bowl.mjs','competitions.mjs','expeditions.mjs','backup.mjs','art.mjs','husbandry.mjs','game.mjs','garden.css','ident.mjs','identart.mjs','sprites.mjs','sprites.webp','itemsheets.mjs',...[0,1,2,3,4,5,6].map(i=>'items/items'+i+'.webp'),'tops.webp',...[0,1,2,3,4,5,6,7].flatMap(i=>['zones/zone'+i+'.webp','zones/top'+i+'.webp']),...[0,1,2,3].flatMap(i=>['zones/map'+i+'.webp',...[0,1,2,3].map(s=>'zones/trail'+i+'-'+s+'.webp')])];
const paths=['','index.html','app.js','style.css','catalog.json',folder+'index.html',...files.map(f=>release+folder+f)];
const deckFolder='games/decked-out-garden/';
paths.push(deckFolder+'index.html',...['game.mjs','engine.mjs','treeart.mjs','plantart.mjs','deck.css','festival.webp','specimens.webp','fieldkit.webp','plates/index.mjs','newsets.mjs','ui.mjs','premium.css',...'scene0 scene1 scene2 rival0 rival1 rival2 win lose set rank i-care i-stress i-guard i-petal i-studio i-glass i-nursery i-wood i-south i-west i-shed i-play i-deck i-binder i-shop i-action pack-studio pack-glass pack-nursery pack-wood pack-south pack-west pack-shed back-studio back-glass back-nursery back-wood back-south back-west back-shed i-blight i-retro i-bonsai i-night i-stitch i-frost i-odd i-fossil i-bog pack-blight pack-retro pack-bonsai pack-night pack-stitch pack-frost pack-odd pack-fossil pack-bog back-blight back-retro back-bonsai back-night back-stitch back-frost back-odd back-fossil back-bog pack-mixed pack-premium'.split(' ').map(n=>'ui/'+n+'.webp')].map(file=>release+deckFolder+file));
paths.push(release+'shared/feedback.mjs');
// Menu card covers, so the offline menu looks the same.
paths.push(...['acquire-all-the-plants','decked-out-garden','night-signal','sorting-shed','spending-all-my-money','tideline','treasure-cove','xeno-vault'].map(id=>'games/'+id+'/cover.webp'));
const urls=paths.map(path=>new URL(path,root).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('plant-garden-')&&key!==cacheName)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==root.origin)return;
 url.search='';url.hash='';if(!urls.includes(url.href))return;
 event.respondWith((async()=>{
 const cache=await caches.open(cacheName);
 if(release&&url.href.includes('/'+release)){const hit=await cache.match(url.href);if(hit)return hit}
 try{const response=await fetch(request);if(response.ok)return response}catch{}
 return await cache.match(url.href)||Response.error();
 })());
});
self.addEventListener('message',event=>{
 if(event.data==='garden-installed-version')event.ports[0]?.postMessage(revision);
});
