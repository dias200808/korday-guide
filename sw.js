/*
  Офлайн-режим гида.
  Файлы сайта: сначала сеть (чтобы правки приходили сразу), без сети — сохранённая копия.
  Leaflet и плитки карты: сначала сохранённая копия (они не меняются).
  При правке content.js увеличьте VERSION и номер ?v= в index.html.
*/
var VERSION = "korday-v11";
var TILES = "korday-tiles";
var CORE = [
  "./",
  "index.html",
  "content.js?v=11",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png",
  "photos/bauyrsak.jpg",
  "photos/beshbarmak.jpg",
  "photos/kymyz.jpg",
  "photos/kuyrdak.jpg",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(VERSION).then(function (c) {
      return Promise.all(CORE.map(function (u) {
        return c.add(new Request(u, { mode: u.indexOf("http") === 0 ? "cors" : "same-origin" })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== VERSION && k !== TILES; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

function trim(cacheName, max) {
  caches.open(cacheName).then(function (c) {
    c.keys().then(function (keys) {
      if (keys.length > max) c.delete(keys[0]).then(function () { trim(cacheName, max); });
    });
  });
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);

  // Плитки карты OpenStreetMap
  if (url.hostname === "tile.openstreetmap.org") {
    e.respondWith(
      caches.open(TILES).then(function (c) {
        return c.match(req).then(function (hit) {
          return hit || fetch(req).then(function (res) { c.put(req, res.clone()); trim(TILES, 400); return res; });
        });
      })
    );
    return;
  }

  // Библиотека карты
  if (url.hostname === "unpkg.com") {
    e.respondWith(caches.match(req).then(function (hit) {
      return hit || fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(VERSION).then(function (c) { c.put(req, copy); });
        return res;
      });
    }));
    return;
  }

  // Файлы самого гида
  if (url.origin === self.location.origin) {
    e.respondWith(
      fetch(req).then(function (res) {
        if (res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) {
          if (hit) return hit;
          if (req.mode === "navigate") return caches.match("./").then(function (r) { return r || caches.match("index.html"); });
          return caches.match(req, { ignoreSearch: true });
        });
      })
    );
  }
});
