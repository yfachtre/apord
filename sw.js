// Service Worker für Hintergrund-Benachrichtigungen

self.addEventListener('install', (event) => {
    // Erzwingt, dass der Service Worker sofort aktiv wird
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    // Übernimmt sofort die Kontrolle über die Seite
    event.waitUntil(clients.claim());
});

// Diese Funktion wird aufgerufen, wenn ein Timer in deiner App abläuft
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    // Öffnet die App, wenn man auf die Nachricht klickt
    event.waitUntil(
        clients.matchAll({ type: 'window' }).then((clientList) => {
            if (clientList.length > 0) return clientList[0].focus();
            return clients.openWindow('/');
        })
    );
});
