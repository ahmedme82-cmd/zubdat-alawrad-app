const CACHE_NAME = 'zubda-awrad-v2';
const CORE_ASSETS = [
  './',
  'index.html',
  'data.js',
  'manifest.json',
  'icons/icon-192.png',
  'icons/icon-512.png',
  "images/page-001.jpg",
  "images/page-002.jpg",
  "images/page-003.jpg",
  "images/page-004.jpg",
  "images/page-005.jpg",
  "images/page-006.jpg",
  "images/page-007.jpg",
  "images/page-008.jpg",
  "images/page-009.jpg",
  "images/page-010.jpg",
  "images/page-011.jpg",
  "images/page-012.jpg",
  "images/page-013.jpg",
  "images/page-014.jpg",
  "images/page-015.jpg",
  "images/page-016.jpg",
  "images/page-017.jpg",
  "images/page-018.jpg",
  "images/page-019.jpg",
  "images/page-020.jpg",
  "images/page-021.jpg",
  "images/page-022.jpg",
  "images/page-023.jpg",
  "images/page-024.jpg",
  "images/page-025.jpg",
  "images/page-026.jpg",
  "images/page-027.jpg",
  "images/page-028.jpg",
  "images/page-029.jpg",
  "images/page-030.jpg",
  "images/page-031.jpg",
  "images/page-032.jpg",
  "images/page-033.jpg",
  "images/page-034.jpg",
  "images/page-035.jpg",
  "images/page-036.jpg",
  "images/page-037.jpg",
  "images/page-038.jpg",
  "images/page-039.jpg",
  "images/page-040.jpg",
  "images/page-041.jpg",
  "images/page-042.jpg",
  "images/page-043.jpg",
  "images/page-044.jpg",
  "images/page-045.jpg",
  "images/page-046.jpg",
  "images/page-047.jpg",
  "images/page-048.jpg",
  "images/page-049.jpg",
  "images/page-050.jpg",
  "images/page-051.jpg",
  "images/page-052.jpg",
  "images/page-053.jpg",
  "images/page-054.jpg",
  "images/page-055.jpg",
  "images/page-056.jpg",
  "images/page-057.jpg",
  "images/page-058.jpg",
  "images/page-059.jpg",
  "images/page-060.jpg",
  "images/page-061.jpg",
  "images/page-062.jpg",
  "images/page-063.jpg",
  "images/page-064.jpg",
  "images/page-065.jpg",
  "images/page-066.jpg",
  "images/page-067.jpg",
  "images/page-068.jpg",
  "images/page-069.jpg",
  "images/page-070.jpg",
  "images/page-071.jpg",
  "images/page-072.jpg",
  "images/page-073.jpg",
  "images/page-074.jpg",
  "images/page-075.jpg",
  "images/page-076.jpg",
  "images/page-077.jpg",
  "images/page-078.jpg",
  "images/page-079.jpg",
  "images/page-080.jpg",
  "images/page-081.jpg",
  "images/page-082.jpg",
  "images/page-083.jpg",
  "images/page-084.jpg",
  "images/page-085.jpg",
  "images/page-086.jpg",
  "images/page-087.jpg",
  "images/page-088.jpg",
  "images/page-089.jpg",
  "images/page-090.jpg",
  "images/page-091.jpg",
  "images/page-092.jpg",
  "images/page-093.jpg",
  "images/page-094.jpg",
  "images/page-095.jpg",
  "images/page-096.jpg",
  "images/page-097.jpg",
  "images/page-098.jpg",
  "images/page-099.jpg",
  "images/page-100.jpg",
  "images/page-101.jpg",
  "images/page-102.jpg",
  "images/page-103.jpg",
  "images/page-104.jpg",
  "images/page-105.jpg",
  "images/page-106.jpg",
  "images/page-107.jpg",
  "images/page-108.jpg",
  "images/page-109.jpg",
  "images/page-110.jpg",
  "images/page-111.jpg",
  "images/page-112.jpg",
  "images/page-113.jpg",
  "images/page-114.jpg",
  "images/page-115.jpg",
  "images/page-116.jpg",
  "images/page-117.jpg",
  "images/page-118.jpg",
  "images/page-119.jpg",
  "images/page-120.jpg",
  "images/page-121.jpg",
  "images/page-122.jpg",
  "images/page-123.jpg",
  "images/page-124.jpg",
  "images/page-125.jpg",
  "images/page-126.jpg",
  "images/page-127.jpg",
  "images/page-128.jpg",
  "images/page-129.jpg",
  "images/page-130.jpg",
  "images/page-131.jpg",
  "images/page-132.jpg",
  "images/page-133.jpg",
  "images/page-134.jpg",
  "images/page-135.jpg",
  "images/page-136.jpg",
  "images/page-137.jpg",
  "images/page-138.jpg",
  "images/page-139.jpg",
  "images/page-140.jpg",
  "images/page-141.jpg",
  "images/page-142.jpg",
  "images/page-143.jpg",
  "images/page-144.jpg",
  "images/page-145.jpg",
  "images/page-146.jpg",
  "images/page-147.jpg",
  "images/page-148.jpg",
  "images/page-149.jpg",
  "images/page-150.jpg",
  "images/page-151.jpg",
  "images/page-152.jpg",
  "images/page-153.jpg",
  "images/page-154.jpg",
  "images/page-155.jpg",
  "images/page-156.jpg",
  "images/page-157.jpg",
  "images/page-158.jpg",
  "images/page-159.jpg",
  "images/page-160.jpg"
];

self.addEventListener('install', function(event){
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache){
      return cache.addAll(CORE_ASSETS).catch(function(err){ console.warn('cache addAll failed', err); });
    }).then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(event){
  event.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.filter(function(k){ return k !== CACHE_NAME; }).map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(event){
  /* Only handle GET requests; let everything else hit the network normally */
  if(event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then(function(cached){
      if(cached) return cached;
      return fetch(event.request).then(function(resp){
        /* only cache successful same-origin responses */
        if(resp && resp.ok && new URL(event.request.url).origin === self.location.origin){
          var clone = resp.clone();
          caches.open(CACHE_NAME).then(function(cache){ cache.put(event.request, clone); });
        }
        return resp;
      }).catch(function(){
        /* offline fallback: serve the app shell for navigations */
        if(event.request.mode === 'navigate'){
          return caches.match('./index.html');
        }
        return Response.error();
      });
    })
  );
});
