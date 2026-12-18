const CACHE = 'cari-x-v1';
const FAIL = ['./', 'index.html', 'aras-sederhana.html', 'tema.css', 'warna-kacang.css', 'warna-biasa.css', 'tajuk.png', 'kacang.png', 'biasa-biasa.png', 'masak.png', 'dewa.png', 'bingkai.png', 'plat.png', 'mula.png', 'seterusnya.png', 'aras.png', 'icon-192.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FAIL.map(f => c.add(f).catch(() => {})))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
/* Rangkaian dahulu supaya kemas kini fail sentiasa sampai; guna simpanan hanya jika luar talian. Skrip Google Sheet tidak disentuh. */
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); }
    return res;
  }).catch(() => caches.match(r)));
});
