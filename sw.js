self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('EdutechHub',{body:'You have a new message or call'})));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});
