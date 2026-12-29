// Cambia la versione quando aggiorni l'app, così i telefoni scaricano i file nuovi
const CACHE = 'travelpack-v4';
const FILES = ['./', 'index.html', 'manifest.json', 'firebase-config.js', 'icon.png', 'icon-192.png', 'icon.svg'];

// Librerie Firebase per la condivisione in famiglia (salvate per poter aprire l'app anche offline)
const FB = 'https://www.gstatic.com/firebasejs/10.12.2/';
const CDN_FILES = [FB + 'firebase-app.js', FB + 'firebase-auth.js', FB + 'firebase-firestore.js'];

self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE).then(async (c) => {
            await c.addAll(FILES);
            await Promise.allSettled(CDN_FILES.map((url) => c.add(url)));
        }).then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys()
            .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});

function putInCache(request, response) {
    if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then(c => c.put(request, copy));
    }
    return response;
}

self.addEventListener('fetch', (e) => {
    const { request } = e;
    if (request.method !== 'GET') return;
    const url = new URL(request.url);

    if (url.origin === self.location.origin) {
        // App: prima la rete (così vedi sempre l'ultima versione), se non c'è usa la copia salvata
        e.respondWith(
            fetch(request)
                .then(res => putInCache(request, res))
                .catch(() => caches.match(request, { ignoreSearch: true })
                    .then(r => r || (request.mode === 'navigate' ? caches.match('index.html') : undefined)))
        );
    } else if (url.href.startsWith(FB)) {
        // Librerie Firebase: non cambiano mai per la stessa versione, prima la cache
        e.respondWith(caches.match(request).then(r => r || fetch(request).then(res => putInCache(request, res))));
    }
    // Tutto il resto (i dati di Firestore) passa direttamente alla rete
});
