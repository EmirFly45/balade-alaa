// Balade d'Alaa : l'app marche sans réseau (fichiers gardés dans le téléphone)
const CACHE = 'balade-v21';
const FICHIERS = ['./', './index.html', './manifest.webmanifest', './tips.json', './qr.png', './icone_180.png', './icone_192.png', './icone_512.png', './img/atomium.jpg','./img/cinquantenaire.jpg','./img/galeries.jpg','./img/grandplace.jpg','./img/manneken.jpg','./img/montdesarts.jpg','./img/palais.jpg','./img/parc.jpg','./img/sablon.jpg','./img/stecat.jpg','./img/ticket.jpg','./img/tableau.jpg','./img/zavhall.jpg','./img/zavescal.jpg','./img/zavquai.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // réseau d'abord (pour recevoir les mises à jour et les conseils d'Amir), sinon la copie gardée dans le téléphone
  const copie = () => caches.match(e.request, { ignoreSearch: true });
  e.respondWith(fetch(e.request, { cache: 'no-store' }).then(r => {
    if (!r.ok) return copie().then(m => m || r);
    const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r;
  }).catch(() => copie()));
});
