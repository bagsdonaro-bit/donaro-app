/* Service worker mínimo: habilita a instalação como app; não guarda cache (dados sempre atuais). */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
