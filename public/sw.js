const CACHE_NAME = 'da-brain-v1';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/favicon.svg',
  '/manifest.json',
];

// Install: cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    }).then(() => {
      return self.skipWaiting();
    })
  );
});

// Activate: clean old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    }).then(() => {
      return self.clients.claim();
    })
  );
});

// Fetch: cache-first for static, network-first for API
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // API calls: network first, cache fallback
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => {
          return caches.match(request).then((cached) => {
            if (cached) return cached;
            return new Response(JSON.stringify({ offline: true }), {
              headers: { 'Content-Type': 'application/json' },
            });
          });
        })
    );
    return;
  }

  // Static assets: cache first
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response.status === 200 && request.method === 'GET') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
        }
        return response;
      });
    })
  );
});

// Background Sync: queue game results when offline
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-game-results') {
    event.waitUntil(syncGameResults());
  }
});

async function syncGameResults() {
  const db = await openIndexedDB('da-brain-sync', 1, 'results');
  const results = await db.getAll('results');

  for (const result of results) {
    try {
      const response = await fetch('/api/games/results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(result),
      });
      if (response.ok) {
        await db.delete('results', result.id);
      }
    } catch (err) {
      console.error('Sync failed for result:', result.id);
    }
  }
}

// Push Notifications
self.addEventListener('push', (event) => {
  const data = event.data?.json() || {};
  event.waitUntil(
    self.registration.showNotification(data.title || 'Da Brain', {
      body: data.body || 'זמן לאימון!',
      icon: '/favicon.svg',
      badge: '/favicon.svg',
      tag: data.tag || 'training-reminder',
      data: data.payload || {},
      actions: [
        { action: 'train', title: 'התחל אימון' },
        { action: 'dismiss', title: 'סגור' },
      ],
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const action = event.action;

  if (action === 'train' || !action) {
    event.waitUntil(
      self.clients.matchAll({ type: 'window' }).then((clientList) => {
        if (clientList.length > 0) {
          clientList[0].focus();
          clientList[0].postMessage({ type: 'navigate', path: '/games' });
        } else {
          self.clients.openWindow('/#/games');
        }
      })
    );
  }
});

function openIndexedDB(name, version, storeName) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(name, version);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      resolve({
        getAll: (store) =>
          new Promise((res, rej) => {
            const tx = db.transaction(store, 'readonly');
            const all = tx.objectStore(store).getAll();
            all.onsuccess = () => res(all.result);
            all.onerror = () => rej(all.error);
          }),
        delete: (store, key) =>
          new Promise((res, rej) => {
            const tx = db.transaction(store, 'readwrite');
            const del = tx.objectStore(store).delete(key);
            del.onsuccess = () => res(undefined);
            del.onerror = () => rej(del.error);
          }),
      });
    };
    request.onupgradeneeded = () => {
      request.result.createObjectStore(storeName, { keyPath: 'id' });
    };
  });
}
