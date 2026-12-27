self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('notificationclick',function(e){e.notification.close();var ir=(e.notification.data&&e.notification.data.ir)||'';
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(L){for(var i=0;i<L.length;i++){var c=L[i];if('focus' in c){return c.focus().then(function(w){(w||c).postMessage({ir:ir});return w})}}if(self.clients.openWindow)return self.clients.openWindow('./'+(ir?'?ir='+encodeURIComponent(ir):''))}))});
