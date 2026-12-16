const CACHE_NAME = "koelschcount-v6";

const FILES_TO_CACHE = [
    "./index.html",
    "./manifest.json",
    "./icons/koelschcount-icon-00263e-192.png",
    "./icons/koelschcount-icon-00263e-512.png"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(FILES_TO_CACHE))
    );
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys
                    .filter(key =>
                        key.startsWith("koelschcount-") &&
                        key !== CACHE_NAME
                    )
                    .map(key => caches.delete(key))
            )
        )
    );
});

self.addEventListener("fetch", event => {
    if (event.request.method !== "GET") return;

    event.respondWith(
        fetch(event.request).catch(() =>
            caches.match(event.request)
        )
    );
});
