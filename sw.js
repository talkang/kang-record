// 레마 노트 (모바일 PWA) — 서비스 워커: 오프라인 캐시
'use strict';

const VERSION = 'kang-haru-v1.2.9';
// 같은 버전 번호(v1.2.9)로 자잘한 수정을 다시 올린 적이 있어 캐시 이름에 개정 번호를 붙인다 (옛 캐시와 확실히 갈라 새로 받게)
const CACHE = VERSION + '-r3';
const ASSETS = [
  './', './index.html', './manifest.json?v=1.2.9', './css/style.css?v=1.2.9',
  './js/data.js?v=1.2.9', './js/util.js?v=1.2.9', './js/lectionary.js?v=1.2.9', './js/torah-data.js?v=1.2.9', './js/torah.js?v=1.2.9', './js/google-calendar.js?v=1.2.9', './js/store.js?v=1.2.9', './js/ui.js?v=1.2.9',
  './js/views-shared.js?v=1.2.9', './js/views-today.js?v=1.2.9', './js/views-calendar.js?v=1.2.9', './js/views-ministry.js?v=1.2.9', './js/views-more.js?v=1.2.9', './js/app.js?v=1.2.9',
  './fonts/GowunBatang-Regular.woff2', './fonts/GowunBatang-Bold.woff2', './fonts/GowunDodum.woff2',
  './icons/icon-192.png?v=1.2.9', './icons/icon-512.png?v=1.2.9', './icons/icon-maskable-192.png?v=1.2.9', './icons/icon-maskable-512.png?v=1.2.9', './icons/apple-touch-icon.png?v=1.2.9'
];

self.addEventListener('install', (e) => {
  // GitHub Pages의 HTTP 캐시(max-age=600)를 건너뛰고 새 파일을 받아 캐시에 넣는다
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(ASSETS.map((url) =>
        fetch(new Request(url, { cache: 'reload' })).then((res) => {
          if (!res.ok) throw new Error('캐시 실패: ' + url + ' (' + res.status + ')');
          return c.put(url, res);
        })
      )))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    const old = keys.filter((k) => k !== CACHE);
    await Promise.all(old.map((k) => caches.delete(k)));
    await self.clients.claim();
    // 예전 버전 캐시가 있던 업데이트라면, 열려 있는 화면을 새 자산으로 한 번 새로 불러온다
    if (old.length) {
      const list = await self.clients.matchAll({ type: 'window' });
      list.forEach((c) => { if (typeof c.navigate === 'function') c.navigate(c.url).catch(() => {}); });
    }
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // 화면(index.html)은 온라인이면 새로 받고, 오프라인이면 캐시로
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(new Request(req.url, { cache: 'no-store' })).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put('./index.html', copy));
        return res;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }

  // 정적 파일은 지금 버전 쿼리와 정확히 같은 캐시 먼저, 없으면 받아서 저장
  e.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
