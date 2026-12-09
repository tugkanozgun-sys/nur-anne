/* Program dosyalarını telefona kaydeder; internet yokken de açılır.
   Bir dosya değişince SURUM'u bir artır: telefonlar yeni sürümü bir sonraki açılışta alır. */
const SURUM = 'nur-anne-5';
const DOSYALAR = ['./', 'index.html', 'stil.css', 'uygulama.js', 'veri/yemekler.js', 'veri/rehber.js', 'veri/sohbet-ayar.js', 'kutuphane/supabase.js',
  'manifest.webmanifest', 'yazi/Nunito.ttf', 'ikon/ikon-192.png', 'ikon/ikon-512.png', 'ikon/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SURUM).then(c => c.addAll(DOSYALAR)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k !== SURUM).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Önce kayıtlı kopyayı göster (hızlı açılır), arkadan internetten tazesini al */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(SURUM).then(async c => {
    const kayitli = await c.match(e.request, { ignoreSearch: true });
    const taze = fetch(e.request).then(r => { if (r && r.ok) c.put(e.request, r.clone()); return r; }).catch(() => kayitli);
    return kayitli || taze;
  }));
});
