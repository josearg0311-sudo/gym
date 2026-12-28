/* Guarda la app completa en el teléfono para que abra sin internet.
   IMPORTANTE: al cambiar cualquier archivo de la app, sube este número.
   Así los teléfonos se enteran de que hay versión nueva.
   Aquí solo se guardan archivos de la app: los datos de cada uno viven en localStorage. */
const VERSION = 11;
const CACHE = 'plan-gym-app-' + VERSION;
const ARCHIVOS = [
  './', 'manifest.webmanifest', 'estilos.css',
  'js/ejercicios.js', 'js/comidas.js', 'js/platos.js', 'js/catalogo.js', 'js/calculos.js', 'js/guardado.js',
  'js/actividad.js', 'js/partidos.js', 'js/motiva.js', 'js/pantallas.js',
  'js/propios.js', 'js/pesa.js', 'js/nube.js', 'js/app.js',
  'fotos1.webp', 'fotos2.webp', 'fotos3.webp', 'fotos4.webp', 'fotos5.webp', 'fotos6.webp',
  'fuentes/barlow-400.woff2', 'fuentes/barlow-500.woff2', 'fuentes/barlow-600.woff2', 'fuentes/barlow-condensed-700.woff2', 'fuentes/barlow-condensed-800i.woff2',
  'mascota/fuerza.webp', 'mascota/festeja.webp',
  'iconos/icono.svg', 'iconos/icono-180.png', 'iconos/icono-192.png', 'iconos/icono-512.png', 'iconos/icono-adaptable-512.png'
].concat(`arrozatun arrozconpollo arrozhuevos arrozpollohuevo atunhuevo2 atunpalta2 avmanz avplat batido batidohuevo bistec2 bistecarroz bistecpapa brasa calentado camotehuevo camotehuevos camotequeso cancha causa chaufa choclo choclohuevos ensaladapollo estofado frejolatun frejolbistec gelatina guiso huevofrito2 huevopalta2 huevorev huevosmanz lentejashuevos lentejaspollo lomo manzcanela manzhuevo manzqueso manzyog naguadito najigallina nalbondigas nanticucho narrozmariscos navfresas nbatfresa nbatmango nbrochetas nbrocolicarne ncaldo ncamarones ncamotepollo ncarapulcra ncausitas ncerdohorno ncerdoverd nchaufaquinua nchocloatun ncremazapallo nensgarb nenslentejas nensquinua nescabeche nfresayog nfrutaqueso ngarbpollo ngarbtost nhabas nhamburguesa nheladoplat nhigado nhuevochamp nhuevorelleno nhuevostomate nlocro nmandmani nmangoyog nomelette npachamanca npallares npancaprese npancerdo npanpaltatom npanpavita npanqueques npavita nperahuevo npeschorno npescvapor npimientos npinaqueso npizzapan nplatasado npollochamp npollolimon nquinotto nquinualeche nrollpavita nsalpicon nsandiaqueso nsangrecita nsecopollo nsolterito nsopapollo nsudado ntacoslechuga ntallsaltado ntallverde ntortatun ntortespinaca nuvasqueso nyogmango nyucahuevos nzapallitos pan1atun pan1huevo pan1palta pan1pollo pan1queso panplat panpolloyog papaatun papahuevoqueso papahuevos papaspollo paphuevos papplatyog papyog pescadoarroz pescadocamote plathuevo platleche platyog polloarroz pollocamote pollohorno pollopalta2 pollopapa pollosaltado pollotom2 queso2 tallarinatun tallarinpollo tortillapan tortillapollo tortleche tortpapa yogavplat yogpapav`.split(' ').map(f => 'platos/' + f + '.webp'));

self.addEventListener('install', e => {
  // 'reload' evita que se cuele un archivo viejo de la memoria del navegador.
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS.map(a => new Request(a, {cache: 'reload'})))));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('plan-gym-app-') && k != CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// La versión nueva espera hasta que la persona toque "Actualizar".
self.addEventListener('message', e => { if (e.data == 'actualizar') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method != 'GET' || new URL(r.url).origin != location.origin) return;
  e.respondWith(caches.open(CACHE)
    .then(c => r.mode == 'navigate' ? c.match('./') : c.match(r, {ignoreSearch: true}))
    .then(hit => hit || fetch(r).then(n => {
      // Otra app de la misma dirección puede vaciar esta memoria: se vuelve a llenar sola.
      if (n.ok) { const k = n.clone(); caches.open(CACHE).then(c => c.put(r.mode == 'navigate' ? './' : r, k)).catch(() => {}); }
      return n;
    })));
});
