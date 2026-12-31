// Guarda el juego en el iPad para jugar sin internet.
// Al cambiar una imagen, sube el número de V.
const V='dk-1',FILES=["./", "manifest.webmanifest", "img/bg-bano.jpg", "img/bg-calcetines.jpg", "img/bg-comida.jpg", "img/bg-dinos.jpg", "img/bg-disco.jpg", "img/bg-gatos.jpg", "img/bg-salon.jpg", "img/bg-verdura.jpg", "img/ch-aguacate.png", "img/ch-croqueta.png", "img/ch-dino.png", "img/ch-gato.png", "img/ch-panda.png", "img/ch-peque.png", "img/ch-perro.png", "img/ch-reno.png", "img/ch-unicornio.png", "img/e-abuela.png", "img/e-brocoli.png", "img/e-gallina.png", "img/e-llama.png", "img/e-ovni.png", "img/e-patata.png", "img/e-pato.png", "img/e-perezoso.png", "img/e-pinguino.png", "img/e-queso.png", "img/e-rana.png", "img/e-tiburon.png", "img/e-vaca.png", "img/e-vater.png", "img/icon-180.png", "img/icon-192.png", "img/icon-512.png", "img/icon-mask.png", "img/outfit.woff2", "img/p-boat.png", "img/p-branch.png", "img/p-house.png", "img/p-log.png", "img/p-shroom.png", "img/p-snow.png", "img/tree1.png", "img/tree2.png", "img/treehouse.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('dk-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode!=='navigate'){e.respondWith(caches.match(r,{ignoreSearch:true}).then(c=>c||fetch(r)));return}
 // La página: primero la versión nueva; si no hay internet o tarda 3 s, la guardada
 const net=fetch(r).then(async x=>{if(x.ok){const c=await caches.open(V);await c.put('./',x.clone())}return x});
 const slow=new Promise(ok=>setTimeout(ok,3000)).then(()=>caches.match('./')).then(c=>c||net);
 e.respondWith(Promise.race([net,slow]).catch(()=>caches.match('./')));e.waitUntil(net.catch(()=>{}))});
