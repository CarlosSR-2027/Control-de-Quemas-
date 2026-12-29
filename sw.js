var C='cq-v2',SHELL=['./','./index.html','llama-192.png','llama-512.png','quemas.webmanifest'],LIBS=['www.gstatic.com','cdnjs.cloudflare.com','cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return Promise.all(SHELL.map(function(u){return c.add(u).catch(function(){})}))}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(K){return Promise.all(K.filter(function(k){return k!==C}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var q=e.request;if(q.method!=='GET')return;var u;try{u=new URL(q.url)}catch(x){return}
 if(u.origin===self.location.origin){
  if(/[?&]v=/.test(u.search))return;
  if(q.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname)){
   e.respondWith(fetch(q).then(function(r){if(r&&r.ok){var cp=r.clone();caches.open(C).then(function(c){c.put('./index.html',cp)})}return r}).catch(function(){return caches.match('./index.html').then(function(m){return m||caches.match('./')})}));return}
  e.respondWith(caches.match(q).then(function(m){var n=fetch(q).then(function(r){if(r&&r.ok){var cp=r.clone();caches.open(C).then(function(c){c.put(q,cp)})}return r}).catch(function(){return m});return m||n}));return}
 if(LIBS.indexOf(u.hostname)>=0&&!/firestore|googleapis\.com\/(google\.firestore|identitytoolkit)/.test(u.href)){
  e.respondWith(caches.match(q).then(function(m){if(m)return m;return fetch(q).then(function(r){if(r&&(r.ok||r.type==='opaque')){var cp=r.clone();caches.open(C).then(function(c){c.put(q,cp)})}return r})}))}});
self.addEventListener('notificationclick',function(e){e.notification.close();var ir=(e.notification.data&&e.notification.data.ir)||'';
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(L){for(var i=0;i<L.length;i++){var c=L[i];if('focus' in c){return c.focus().then(function(w){(w||c).postMessage({ir:ir});return w})}}if(self.clients.openWindow)return self.clients.openWindow('./'+(ir?'?ir='+encodeURIComponent(ir):''))}))});
