// sw.js — KAISER Offline-First PWA Service Worker (GitHub Pages Subpath-Safe)
const CACHE_PREFIX = 'kaiser-';
const SHELL_CACHE = `${CACHE_PREFIX}shell-v12`;
const MODEL_CACHE = `${CACHE_PREFIX}models-v1`;

const toScopeUrl = (path) => new URL(path, self.registration.scope).href;

const APP_SHELL_URLS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png'
].map(toScopeUrl);

const MODEL_EXT_RE = /\.(task|wasm|bin|tflite|json)(\?.*)?$|(-shard\d+)(\?.*)?$/i;
const ALLOWED_HOSTS = new Set([
  self.location.hostname,
  'cdn.jsdelivr.net',
  'storage.googleapis.com'
]);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then((cache) => cache.addAll(APP_SHELL_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  const keep = new Set([SHELL_CACHE, MODEL_CACHE]);
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((k) => k.startsWith(CACHE_PREFIX) && !keep.has(k))
          .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

function isModelOrRuntime(url) {
  if (!ALLOWED_HOSTS.has(url.hostname)) return false;
  if (MODEL_EXT_RE.test(url.pathname)) return true;
  if (url.hostname === 'cdn.jsdelivr.net',
  'storage.googleapis.com' && (url.pathname.includes('@vladmandic/face-api') || url.pathname.includes('@mediapipe/tasks-vision'))) {
    return true;
  }
  return false;
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok && (response.type === 'basic' || response.type === 'cors')) {
    cache.put(request, response.clone());
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(SHELL_CACHE).then((c) => c.put(toScopeUrl('./index.html'), copy));
          }
          return res;
        })
        .catch(() => caches.match(toScopeUrl('./index.html')))
    );
    return;
  }

  if (isModelOrRuntime(url)) {
    event.respondWith(cacheFirst(request, MODEL_CACHE));
    return;
  }

  if (url.origin === self.location.origin && url.href.startsWith(self.registration.scope)) {
    event.respondWith(cacheFirst(request, SHELL_CACHE));
  }
});
