importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:"AIzaSyD8pvY23kj71-cZfQUVpee-VUhBbWYICy0",authDomain:"attar-almoghazy.firebaseapp.com",projectId:"attar-almoghazy",storageBucket:"attar-almoghazy.firebasestorage.app",messagingSenderId:"1086373076781",appId:"1:1086373076781:web:9c8a9c4a6d2fe30b17da4"});
var messaging = firebase.messaging();
messaging.onBackgroundMessage(function(payload) {
  var title = (payload.notification && payload.notification.title) || 'عطارة المغازي';
  var body = (payload.notification && payload.notification.body) || '';
  self.registration.showNotification(title, { body: body, icon: 'icon-192.png', dir: 'rtl', lang: 'ar' });
});
self.addEventListener('notificationclick', function(e) {
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(function(cs) {
    for (var i=0;i<cs.length;i++) { if ('focus' in cs[i]) return cs[i].focus(); }
    return clients.openWindow('./operation.html');
  }));
});
