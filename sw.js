/* युक्तधारा VGPP - Service Worker (इन्स्टॉलसाठी आवश्यक). नवीन प्रकाशनात CACHE चा क्रमांक वाढवा. */
const CACHE = 'vgpp-v46';
const ASSETS = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).catch(() => {}));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* नेहमी आधी नेटवर्क (ताजी फाईल), नेट नसल्यास साठवलेली. API (POST/दुसरी साइट) कधीच साठवत नाही. */
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => {
    if (res && res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)).catch(() => {}); }
    return res;
  }).catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
});
