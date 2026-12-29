const CACHE_NAME = 'mamrys-app-shell-v5';
const scopeUrl = new URL('./', self.registration.scope);

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const response = await fetch(scopeUrl, { cache: 'reload' });
    if (!response.ok) throw new Error('App shell indisponible.');
    await cache.put(scopeUrl, response.clone());
    const html = await response.text();
    const references = [...html.matchAll(/(?:src|href)=["']([^"']+)["']/g)].map((match) => match[1]);
    const shellUrls = new Set([
      new URL('sw.js', scopeUrl).href,
      new URL('icons/icon-192.svg', scopeUrl).href,
      new URL('icons/icon-512.svg', scopeUrl).href,
    ]);
    for (const reference of references) {
      const url = new URL(reference, scopeUrl);
      if (url.origin === scopeUrl.origin && url.pathname.startsWith(scopeUrl.pathname)) shellUrls.add(url.href);
    }
    await Promise.all([...shellUrls].map(async (url) => {
      try {
        const shellResponse = await fetch(url, { cache: 'reload' });
        if (shellResponse.ok) await cache.put(url, shellResponse);
      } catch {
        // L'app reste installable même si une ressource facultative n'est pas joignable.
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((name) => name.startsWith('mamrys-app-shell-') && name !== CACHE_NAME).map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== scopeUrl.origin || !url.pathname.startsWith(scopeUrl.pathname)) return;
  // Réseau d'abord : la nouvelle version s'affiche tout de suite ; le cache sert sans internet.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone()).catch(() => {});
      return response;
    } catch (error) {
      const cached = await cache.match(request) || (request.mode === 'navigate' && await cache.match(scopeUrl));
      if (cached) return cached;
      throw error;
    }
  })());
});