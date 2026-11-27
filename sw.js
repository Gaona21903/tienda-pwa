const CACHE = 'tienda-pwa-v2';

const ARCHIVOS = [
  './',
  './index.html',
  './catalogo.html',
  './producto.html',
  './carrito.html',
  './contacto.html',
  './404.html',
  './manifest.json',
  './css/variables.css',
  './css/base.css',
  './css/components.css',
  './css/pages.css',
  './data/productos.json',
  './js/main.js',
  './js/inicio.js',
  './js/catalogo.js',
  './js/producto.js',
  './js/carrito.js',
  './js/contacto.js',
  './img/p1.jpg',
  './img/p2.jpg',
  './img/p3.jpg',
  './img/p4.jpg',
  './img/p5.jpg',
  './img/p6.jpg',
  './img/p7.jpg',
  './img/p8.jpg',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ARCHIVOS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// ignoreSearch: true hace que producto.html?id=2 cargue producto.html desde la caché
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(res => res || fetch(e.request))
  );
});