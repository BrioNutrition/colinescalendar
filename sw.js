// Cache hors-ligne : la 2e ouverture est quasi instantanée.
// Pages : réseau d'abord (version à jour), copie gardée si le réseau est lent ou absent. Le reste : cache d'abord.
const CACHE = 'coline-20261130210159';
const LOCAL = ['./', 'index.html', 'demo/', 'demo/index.html', 'belle.otf', 'manifest.json', 'tex/t00.webp', 'tex/t01.webp', 'tex/t02.webp', 'tex/t03.webp', 'tex/t04.webp', 'tex/t05.webp', 'tex/t06.webp', 'tex/t07.webp', 'tex/t08.webp', 'tex/t09.webp', 'tex/t10.webp', 'tex/t11.webp', 'tex/t12.webp', 'tex/t13.webp', 'tex/t14.webp', 'tex/t15.webp', 'tex/t16.webp', 'tex/t17.webp', 'tex/t18.webp', 'tex/t19.webp', 'tex/t20.webp', 'tex/t21.webp', 'tex/t22.webp', 'tex/t23.webp', 'tex/t24.webp', 'tex/t25.webp', 'tex/t26.webp', 'tex/t27.webp', 'tex/t28.webp', 'tex/t29.webp', 'tex/t30.webp', 'tex/t31.webp', 'tex/t32.webp', 'tex/t33.webp', 'tex/t34.webp', 'tex/t35.webp', 'tex/t36.webp', 'tex/t37.webp', 'tex/t38.webp', 'tex/t39.webp', 'tex/t40.webp', 'tex/t41.webp', 'tex/t42.webp', 'tex/t43.webp', 'tex/t44.webp', 'tex/t45.webp', 'tex/t46.webp', 'tex/t47.webp', 'tex/t48.webp', 'tex/t49.webp', 'tex/t50.webp', 'tex/t51.webp', 'tex/t52.webp', 'tex/t53.webp', 'tex/t54.webp', 'tex/t55.webp', 'tex/t56.webp', 'tex/t57.webp'];
const EXTERNE = ['https://cdn.jsdelivr.net/combine/npm/three@0.128.0/build/three.min.js,npm/three@0.128.0/examples/js/controls/OrbitControls.min.js,npm/three@0.128.0/examples/js/shaders/CopyShader.min.js,npm/three@0.128.0/examples/js/shaders/LuminosityHighPassShader.min.js,npm/three@0.128.0/examples/js/postprocessing/EffectComposer.min.js,npm/three@0.128.0/examples/js/postprocessing/ShaderPass.min.js,npm/three@0.128.0/examples/js/postprocessing/RenderPass.min.js,npm/three@0.128.0/examples/js/postprocessing/UnrealBloomPass.min.js,npm/three@0.128.0/examples/js/geometries/RoundedBoxGeometry.min.js'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all([
    c.addAll(LOCAL),
    ...EXTERNE.map((u) => fetch(u, { mode: 'cors' }).then((r) => c.put(u, r)).catch(() => {}))
  ])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const page = req.mode === 'navigate';
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const enCache = await c.match(req, { ignoreSearch: page });
    const reseau = fetch(req).then((r) => { if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()); return r; });
    if (page) {
      // page : toujours la dernière version si le réseau répond vite, sinon la copie gardée
      const delai = new Promise((ok) => setTimeout(() => ok(enCache), enCache ? 1500 : 8000));
      return Promise.race([reseau.catch(() => enCache), delai]).then((r) => r || reseau);
    }
    if (enCache) return enCache;
    return reseau.catch(() => enCache);
  }));
});
