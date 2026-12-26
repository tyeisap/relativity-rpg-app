// 一度開けば電波がなくても遊べるようにする。更新すると VERSION が変わる
const VERSION = 'rpg-670e0ca0a6';
const FILES = ["./","manifest.webmanifest","icon-192.png","icon-512.png","assets/index-C7G7hCdg.css","assets/index-BxwZVazn.js","assets/KaTeX_AMS-Regular-BQhdFMY1.woff2","assets/KaTeX_Caligraphic-Bold-Dq_IR9rO.woff2","assets/KaTeX_Caligraphic-Regular-Di6jR-x-.woff2","assets/KaTeX_Fraktur-Bold-CL6g_b3V.woff2","assets/KaTeX_Fraktur-Regular-CTYiF6lA.woff2","assets/KaTeX_Main-Bold-Cx986IdX.woff2","assets/KaTeX_Main-BoldItalic-DxDJ3AOS.woff2","assets/KaTeX_Main-Italic-NWA7e6Wa.woff2","assets/KaTeX_Main-Regular-B22Nviop.woff2","assets/KaTeX_Math-BoldItalic-CZnvNsCZ.woff2","assets/KaTeX_Math-Italic-t53AETM-.woff2","assets/KaTeX_SansSerif-Bold-D1sUS0GD.woff2","assets/KaTeX_SansSerif-Italic-C3H0VqGB.woff2","assets/KaTeX_SansSerif-Regular-DDBCnlJ7.woff2","assets/KaTeX_Script-Regular-D3wIWfF6.woff2","assets/KaTeX_Size1-Regular-mCD8mA8B.woff2","assets/KaTeX_Size2-Regular-Dy4dx90m.woff2","assets/KaTeX_Size4-Regular-Dl5lxZxV.woff2","assets/KaTeX_Typewriter-Regular-CO6r4hn1.woff2","assets/dotgothic16-japanese-400-normal-By0eIGRw.woff2","assets/dotgothic16-latin-400-normal-0saKJoPg.woff2"];
addEventListener('install', (e) => { skipWaiting(); e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES))); });
addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('rpg-') && k !== VERSION).map((k) => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const k = r.clone(); caches.open(VERSION).then((c) => c.put('./', k)); } return r; }).catch(() => caches.match('./'))); return; }
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});
