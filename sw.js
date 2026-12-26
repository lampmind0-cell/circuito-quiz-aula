"use strict";

const PREFIXO = `circuito-quiz:${self.registration.scope}:`;
const CACHE = PREFIXO + "v1"; // mude para v2, v3... quando alterar ficheiros
const FICHEIROS = [
  "./", "./index.html", "./style.css", "./app.js", "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/icon-512.png"
];

self.addEventListener("install", evento => {
  evento.waitUntil(
    caches.open(CACHE).then(cache =>
      cache.addAll(FICHEIROS.map(f => new Request(f, { cache: "reload" })))
    )
  );
});

self.addEventListener("activate", evento => {
  evento.waitUntil(
    caches.keys().then(nomes => Promise.all(
      nomes.filter(n => n.startsWith(PREFIXO) && n !== CACHE).map(n => caches.delete(n))
    ))
  );
});

self.addEventListener("fetch", evento => {
  const pedido = evento.request;
  if (pedido.method !== "GET" || !pedido.url.startsWith(self.registration.scope)) return;
  evento.respondWith(
    caches.open(CACHE).then(async cache => {
      const guardado = await cache.match(pedido, { ignoreSearch: true });
      if (guardado) return guardado;
      try {
        return await fetch(pedido);
      } catch (erro) {
        if (pedido.mode === "navigate") return cache.match("./index.html");
        throw erro;
      }
    })
  );
});