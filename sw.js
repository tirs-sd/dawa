/* يجعل لوحة الدعوات قابلة للتثبيت كتطبيق. تُحمَّل الصفحة من الشبكة دائماً (أحدث نسخة)، وتُحفظ نسخة احتياطية لحالة انقطاع الاتصال. لا تُخزَّن بيانات الدعوات. */
const C = 'dawa-shell-v1';
const SHELL = ['admin.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'fonts/cairo-arabic-500-normal.woff2', 'fonts/cairo-arabic-700-normal.woff2', 'fonts/cairo-arabic-800-normal.woff2', 'fonts/cairo-latin-500-normal.woff2', 'fonts/cairo-latin-700-normal.woff2', 'fonts/cairo-latin-800-normal.woff2'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).catch(() => {})); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); } return res; }).catch(() => caches.match(r).then(m => m || caches.match('admin.html'))));
});
