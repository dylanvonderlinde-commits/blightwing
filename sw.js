// Network first, so updates show up; cache is the offline fallback.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open('bw').then(async c=>{try{const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}catch{return(await c.match(e.request))||Response.error()}}))});
