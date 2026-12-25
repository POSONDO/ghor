self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Network-first storefront; no order or customer data is cached.
self.addEventListener('fetch',()=>{});
