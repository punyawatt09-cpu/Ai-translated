const CACHE = "dict-v3";
const FILES = ["./", "./index.html", "./manifest.json", "./icon.svg", "./words.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

// ลองโหลดจากเน็ตก่อน เพื่อให้ได้ไฟล์เวอร์ชันใหม่เสมอ ถ้าออฟไลน์ค่อยใช้ที่เก็บไว้
self.addEventListener("fetch", e => {
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
