const cacheName = 'piac-pwa-v3';
const filesToCache = [
    '/',
    '/index.html',
    '/style.css',
    '/js/main.js',
    '/images/cat.jpg'
];

// Instalacja Service Workera i cache'owanie zasobów statycznych
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(cacheName).then((cache) => {
            return cache.addAll(filesToCache);
        })
    );
});

// Aktywacja i czyszczenie starych cache
self.addEventListener('activate', (event) => {
    const cacheWhitelist = [cacheName];
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cache) => {
                    if (!cacheWhitelist.includes(cache)) {
                        return caches.delete(cache);
                    }
                })
            );
        })
    );
});

// Pobieranie zasobów (Fetch) z obsługą dynamicznego cache'owania (Punkt 7 instrukcji)
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            // Zwróć z cache jeśli jest, w przeciwnym razie pobierz z sieci
            return response || fetch(event.request).then((fetchResponse) => {
                // Jeśli metoda to GET, zapisz nowo pobrany plik w cache (dynamiczne buforowanie)
                if (event.request.method === 'GET') {
                    return caches.open(cacheName).then((cache) => {
                        cache.put(event.request, fetchResponse.clone());
                        return fetchResponse;
                    });
                }
                return fetchResponse;
            });
        }).catch(() => {
            // Fallback dla braku połączenia (gdy nie ma w cache i nie ma sieci)
            if (event.request.mode === 'navigate') {
                return caches.match('/index.html');
            }
        })
    );
});