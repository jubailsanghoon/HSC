const CACHE_NAME = 'hsc-pro-v1.1.56';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './favicon.ico',
  './shared-header-kit/header-kit.css',
  './shared-header-kit/header-kit.js',
  './shared-header-kit/company-brand.js',
  './shared-header-kit/icons/iskorea-logo.png',
  './shared-header-kit/icons/flag_ko.png',
  './shared-header-kit/icons/flag_en.png',
  './shared-header-kit/icons/flag_zh.png',
  './shared-header-kit/icons/flag_ja.png',
  './shared-header-kit/icons/flag_es.png',
  './shared-header-kit/icons/flag_vi.svg',
  './shared-header-kit/icons/flag_id.svg',
  './shared-header-kit/icons/flag_th.svg',
  './shared-header-kit/icons/flag_hi.svg',
  './shared-header-kit/icons/flag_bn.svg',
  './shared-header-kit/icons/flag_pt.svg',
  './shared-header-kit/icons/flag_tr.svg',
  './shared-header-kit/icons/flag_de.svg',
  './shared-header-kit/icons/flag_pl.svg',
  './css/style.css',
  './icons/hsc-logo.svg',
  './icons/hsc-favicon.svg',
  './icons/hsc-favicon-32.png',
  './icons/hsc-icon-32.png',
  './icons/hsc-icon-192.png',
  './icons/hsc-icon-512.png',
  './locales/ko.js',
  './locales/en.js',
  './locales/zh.js',
  './locales/ja.js',
  './locales/es.js',
  './locales/vi.js',
  './locales/id.js',
  './locales/th.js',
  './locales/hi.js',
  './locales/bn.js',
  './locales/pt.js',
  './locales/tr.js',
  './locales/de.js',
  './locales/pl.js',
  './js/i18n.js',
  './js/calculator.js',
  './js/beam_presets.js',
  './js/qr_code.js',
  './js/sketch.js',
  './js/sketch_3d.js',
  './js/data_store.js',
  './js/records_ui.js',
  './js/help_manual.js',
  './js/auth_license.js',
  './js/main.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((key) => (key !== CACHE_NAME ? caches.delete(key) : null))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(event.request).then((r) => r || caches.match(event.request, { ignoreSearch: true })))
  );
});
