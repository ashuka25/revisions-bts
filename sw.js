/* Révisions BTS — fonctionnement hors connexion (service worker)
   - fichiers du site : réseau d'abord (toujours la dernière version), copie en cache si pas de réseau
   - bibliothèques externes (MathJax, Supabase, polices) : cache d'abord, mise à jour en arrière-plan
   - Supabase et Google (connexion, données) : jamais mis en cache */
var VERSION = 'bts-v1';
var SITE = 'site-' + VERSION, EXT = 'ext-' + VERSION;
var COEUR = [
  './', 'index.html', 'compte.js', 'identite.js', 'confidentialite.html', 'manifest.webmanifest',
  'contenu/matieres.js', 'contenu/annales.js', 'contenu/electrotechnique.js', 'contenu/physique.js', 'contenu/maths.js',
  'contenu/maintenance.js', 'contenu/projet.js', 'contenu/anglais-technique.js', 'contenu/anglais.js', 'contenu/culture-generale.js',
  'img/fond.jpg', 'img/fond-flou.jpg', 'icones/icone-192.png', 'icones/icone-512.png'
];
var EXTERNES = [
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2',
  'https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg.js'
];

self.addEventListener('install', function(e){
  e.waitUntil((async function(){
    var c = await caches.open(SITE);
    await Promise.all(COEUR.map(function(u){ return c.add(new Request(u, { cache: 'reload' })).catch(function(){}); }));
    var x = await caches.open(EXT);
    await Promise.all(EXTERNES.map(function(u){ return fetch(u, { mode: 'cors' }).then(function(r){ if (r.ok) return x.put(u, r); }).catch(function(){}); }));
    self.skipWaiting();
  })());
});
self.addEventListener('activate', function(e){
  e.waitUntil((async function(){
    var keys = await caches.keys();
    await Promise.all(keys.filter(function(k){ return k !== SITE && k !== EXT; }).map(function(k){ return caches.delete(k); }));
    await self.clients.claim();
  })());
});

function jamais(url){
  var h = url.hostname;
  if (/supabase\.co$/.test(h)) return true;
  if (/(^|\.)google\.com$/.test(h)) return true;
  if (/googleapis\.com$/.test(h) && h !== 'fonts.googleapis.com') return true;
  return false;
}
self.addEventListener('fetch', function(e){
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (jamais(url)) return;                                   // données et connexion : toujours en direct
  if (url.origin === self.location.origin) {
    if (url.searchParams.has('code') || url.searchParams.has('error')) return;   // retour de connexion Google
    e.respondWith((async function(){
      var c = await caches.open(SITE);
      try {
        var r = await fetch(req, { cache: 'no-cache' });
        if (r && r.ok) c.put(req.mode === 'navigate' ? 'index.html' : req, r.clone());
        return r;
      } catch(err) {
        var m = await c.match(req.mode === 'navigate' ? 'index.html' : req, { ignoreSearch: true });
        if (m) return m;
        if (req.mode === 'navigate') { var i = await c.match('./'); if (i) return i; }
        throw err;
      }
    })());
    return;
  }
  if (/cdn\.jsdelivr\.net$|fonts\.googleapis\.com$|fonts\.gstatic\.com$/.test(url.hostname)) {
    e.respondWith((async function(){
      var c = await caches.open(EXT), m = await c.match(req);
      var net = fetch(req).then(function(r){ if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()); return r; }).catch(function(){ return null; });
      if (m) { e.waitUntil(net); return m; }
      var r = await net; if (r) return r;
      return new Response('', { status: 504 });
    })());
  }
});
