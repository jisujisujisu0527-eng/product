// service-worker.js — offline shell for dailybible.uk
const CACHE_NAME = 'daily-bible-cache-v9.9';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/style.css',
  '/main.js',
  '/lang.js',
  '/verses.js',
  '/daily-verse.js',
  '/verse-draw.js',
  '/firebase-config.js',
  '/firebase-firestore-service.js',
  '/app-features.js',
  '/a11y.js',
  '/warmth.js',
  '/verse/',
  '/wallpapers',
  '/wallpapers-data.js',
  '/lanterns',
  '/postcards',
  '/postcards-data.js',
  '/puzzle',
  '/puzzle.js',
  '/soul-match',
  '/soul-match.js',
  '/verse-wall.js',
  '/images/postcards/london-rain-thumb.jpg',
  '/images/postcards/thames-lanterns-thumb.jpg',
  '/images/postcards/bench-light-thumb.jpg',
  '/images/postcards/sunset-window-thumb.jpg',
  '/assets/wallpapers/thumbs/not-reign.jpg',
  '/assets/wallpapers/thumbs/once-for-all.jpg',
  '/assets/wallpapers/thumbs/death-no-dominion.jpg',
  '/assets/wallpapers/thumbs/no-longer-bound.jpg',
  '/assets/wallpapers/thumbs/alive-together.jpg',
  '/assets/wallpapers/thumbs/justified-free.jpg',
  '/assets/wallpapers/thumbs/risen-with-christ.jpg',
  '/assets/wallpapers/thumbs/united-with-christ.jpg',
  '/assets/wallpapers/thumbs/faithful-steward.jpg',
  '/assets/wallpapers/thumbs/nothing-can-separate.jpg',
  '/assets/wallpapers/thumbs/alive-to-god.jpg',
  '/assets/wallpapers/thumbs/newness-of-life.jpg',
  '/assets/wallpapers/thumbs/died-to-sin.jpg',
  '/assets/wallpapers/thumbs/grace-gift.jpg',
  '/assets/wallpapers/thumbs/overflowing-grace.jpg',
  '/assets/wallpapers/thumbs/reign-in-life.jpg',
  '/assets/wallpapers/thumbs/grace-step.jpg',
  '/assets/wallpapers/thumbs/lamp-to-my-feet.jpg',
  '/assets/wallpapers/thumbs/walk-together.jpg',
  '/assets/wallpapers/thumbs/lantern-waiting.jpg',
  '/assets/wallpapers/thumbs/new-strength.jpg',
  '/new-year',
  '/new-year.js',
  '/assets/qr/sunday-school.png',
  '/worksheet/not-reign',
  '/worksheet/once-for-all',
  '/worksheet/death-no-dominion',
  '/worksheet/alive-together',
  '/worksheet/justified-free',
  '/worksheet/no-longer-bound',
  '/worksheet/risen-with-christ',
  '/worksheet/united-with-christ',
  '/worksheet/faithful-steward',
  '/worksheet/nothing-can-separate',
  '/worksheet/alive-to-god',
  '/worksheet/newness-of-life',
  '/worksheet/died-to-sin',
  '/worksheet/overflowing-grace',
  '/worksheet/grace-gift',
  '/worksheet/reign-in-life',
  '/worksheet/grace-step',
  '/worksheet/new-life',
  '/worksheet/todays-word',
  '/worksheet/fruit-tree',
  '/bible-quiz',
  '/bible-people',
  '/disciple-test',
  '/sunday-school',
  '/sunday-school-data.js',
  '/sunday-school.js',
  '/disciple-test.js',
  '/bible-quiz-data.js',
  '/bible-people-data.js',
  '/bible-explore.js',
  '/blog-data.js',
  '/favicon.svg',
  '/favicon.ico',
  '/images/favicon-mascot-64.png',
  '/images/worksheets/worksheet-20-not-reign-thumb.jpg',
  '/images/worksheets/worksheet-19-once-for-all-thumb.jpg',
  '/images/worksheets/worksheet-18-death-no-dominion-thumb.jpg',
  '/images/worksheets/worksheet-15-no-longer-bound-thumb.jpg',
  '/images/worksheets/worksheet-17-alive-together-thumb.jpg',
  '/images/worksheets/worksheet-16-justified-free-thumb.jpg',
  '/images/worksheets/worksheet-14-risen-with-christ-thumb.jpg',
  '/images/worksheets/worksheet-13-united-with-christ-thumb.jpg',
  '/images/worksheets/worksheet-12-faithful-steward-thumb.jpg',
  '/images/worksheets/worksheet-11-nothing-can-separate-thumb.jpg',
  '/images/worksheets/worksheet-10-alive-to-god-thumb.jpg',
  '/images/worksheets/worksheet-6-grace-gift-thumb.jpg',
  '/images/worksheets/worksheet-9-newness-of-life-thumb.jpg',
  '/images/worksheets/worksheet-8-died-to-sin-thumb.jpg',
  '/images/worksheets/worksheet-7-overflowing-grace-thumb.jpg',
  '/images/worksheets/worksheet-1-todays-word-thumb.jpg',
  '/images/worksheets/worksheet-2-fruit-tree-thumb.jpg',
  '/images/worksheets/worksheet-3-new-life-thumb.jpg',
  '/images/worksheets/worksheet-5-reign-in-life-thumb.jpg',
  '/images/worksheets/worksheet-4-grace-step-thumb.jpg',
  '/images/mascot-icon-192.png',
  '/manifest.json'
];

// Install Event
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS_TO_CACHE))
      .then(() => self.skipWaiting())
  );
});

// Activate Event (Delete old caches)
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) return caches.delete(cache);
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event: leave API calls and other origins to the network,
// serve the static shell stale-while-revalidate.
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;

  event.respondWith(
    caches.match(request).then(response => {
      const fetchPromise = fetch(request).then(networkResponse => {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, responseToCache));
        }
        return networkResponse;
      }).catch(() => response);

      return response || fetchPromise;
    })
  );
});
