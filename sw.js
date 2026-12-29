/* Guarda la app completa en el teléfono para que abra sin internet.
   IMPORTANTE: al cambiar cualquier archivo de la app, sube este número y VER en js/guardado.js.
   Así los teléfonos se enteran de que hay versión nueva.
   Aquí solo se guardan archivos de la app: los datos de cada uno viven en localStorage. */
const VERSION = 35;
const CACHE = 'plan-gym-app-' + VERSION;
// Lo necesario para abrir. Las fotos bajan después, de a pocas.
const ARCHIVOS = [
  './', 'manifest.webmanifest', 'estilos.css',
  'js/ejercicios.js', 'js/comidas.js', 'js/platos.js', 'js/catalogo.js', 'js/calculos.js', 'js/guardado.js',
  'js/actividad.js', 'js/partidos.js', 'js/motiva.js', 'js/pantallas.js',
  'js/propios.js', 'js/pesa.js', 'js/objetivo.js', 'js/dia.js', 'js/reloj.js', 'js/historia.js', 'js/semana.js', 'js/pro.js', 'js/biblio.js', 'js/ajusta.js', 'js/numeros.js','js/anotar.js','js/orden.js','js/guia.js','js/elige.js', 'js/avisos.js', 'js/escaner.js', 'js/fotos.js', 'iconos/aviso.png', 'js/nube.js', 'js/reinicio.js', 'js/app.js',
  'fuentes/barlow-400.woff2', 'fuentes/barlow-500.woff2', 'fuentes/barlow-600.woff2', 'fuentes/barlow-condensed-700.woff2', 'fuentes/barlow-condensed-800i.woff2',
  'mascota/fuerza.webp', 'mascota/festeja.webp',
  'iconos/icono.svg', 'iconos/icono-180.png'
];
// Si cambias una foto, ponle otro nombre: las que ya están en el teléfono no se vuelven a bajar.
const FOTOS = ['iconos/app-192.png', 'iconos/app-512.png', 'iconos/app-m-192.png', 'iconos/app-m-512.png'].concat(`arrozatun arrozconpollo arrozhuevos arrozpollohuevo atunhuevo2 atunpalta2 avmanz avplat batido batidohuevo bistec2 bistecarroz bistecpapa brasa calentado camotehuevo camotehuevos camotequeso cancha causa chaufa choclo choclohuevos ensaladapollo estofado frejolatun frejolbistec gelatina guiso huevofrito2 huevopalta2 huevorev huevosmanz lentejashuevos lentejaspollo lomo manzcanela manzhuevo manzqueso manzyog naguadito najigallina nalbondigas nanticucho narrozmariscos navfresas nbatfresa nbatmango nbrochetas nbrocolicarne ncaldo ncamarones ncamotepollo ncarapulcra ncausitas ncerdohorno ncerdoverd nchaufaquinua nchocloatun ncremazapallo nensgarb nenslentejas nensquinua nescabeche nfresayog nfrutaqueso ngarbpollo ngarbtost nhabas nhamburguesa nheladoplat nhigado nhuevochamp nhuevorelleno nhuevostomate nlocro nmandmani nmangoyog nomelette npachamanca npallares npancaprese npancerdo npanpaltatom npanpavita npanqueques npavita nperahuevo npeschorno npescvapor npimientos npinaqueso npizzapan nplatasado npollochamp npollolimon nquinotto nquinualeche nrollpavita nsalpicon nsandiaqueso nsangrecita nsecopollo nsolterito nsopapollo nsudado ntacoslechuga ntallsaltado ntallverde ntortatun ntortespinaca nuvasqueso nyogmango nyucahuevos nzapallitos pan1atun pan1huevo pan1palta pan1pollo pan1queso panplat panpolloyog papaatun papahuevoqueso papahuevos papaspollo paphuevos papplatyog papyog pescadoarroz pescadocamote plathuevo platleche platyog polloarroz pollocamote pollohorno pollopalta2 pollopapa pollosaltado pollotom2 queso2 tallarinatun tallarinpollo tortillapan tortillapollo tortleche tortpapa yogavplat yogpapav`.split(' ').map(f => 'platos/' + f + '.webp'), `pe1 pe2 pe3 pi1 pi2 pi3 fl1 fl2 re1 re2 re3 ja1 ja2 ja3 ho1 ho2 la1 la2 po1 po2 tr1 tr2 tr3 bi1 bi2 bi3 cu1 cu2 cu3 ex1 ca1 ca2 fe1 fe2 pa1 pa2 pa3 za1 co1 co2 co3 co4 pe4 pe5 fl3 re4 re5 ja4 ja5 ja6 ho3 ho4 la3 po3 tr4 tr5 bi4 bi5 cu4 cu5 cu6 ex2 ca3 ca4 ca5 fe3 pa4 za2 gl1 gl2 ad1 co5 co6 pe6 pe7 fl4 re6 re7 ja7 ja8 ho5 po4 tr6 tr7 bi6 cu7 cu8 ca6 ca7 gl3 pa5 za3 po5 po6 ho6 fr1 ho7 mr1 mr2 fr2 cu9 cub ca8 ca9 ja9 jaa jab rea jac jad jae reb jaf rec co7 co8 co9 coa cob cod coe cof pe8 pe9 fl5 pi4 fl6 fl7 fl8 pea ad2 tr8 tr9 tra trb trc trd tre trf trg bi7 bi8 bi9 bia bib bic tz1 tz2 tz3 an1 an2 pa6 pa7 fe4 gl4 tz4 bid bie bif big fr3 ho8 trh tri fea cuc za4 za5 coh coi coj cok pi5 peb gl5 an3 red ree pi6 cud col con coo bik hoc po7 tzm la4 cuk caa cop tz6 tz7 trj trk peg peh pei pej pel pi9 fla flb flc reh rei rej rek rem ren jak jal jan hod hoe hof hog hoh la5 la6 la7 la8 fr4 fr5 fr6 po9 poa pob poc mr3 trn tro trp trq trr trs trt tru bil bin bio bip biq bir bis bit biu biv biw an4 an5 an6 an7 an8 tz8 tz9 tza tzb cul cum cun cuo za6 za7 za8 za9 zaa cac cad cae caf cag cah glb glc gld glf fee pac pad pae cor cos cot cou cov cow cox coy coz co10 co11 co12 co13 co14 co15 cu20 cu21 re21 re22 pe21 ho21 ho22 ho23 ho24 co23 bi20 pe23 bi21 bi22 bi23 bi24 ho26 pe24 tr21 tr22 re24 po20 an21 tz22 cu25 cu26 za22 tr23 tr24 tr25 tr26 pe25 bi25 bi26 bi27 re25 co24 cinta elip bici remo escal trot kbr kbp kbh kbs kpm kpa kzu kf8 krt kpu ksu kth kdc kwi recu`.split(' ').flatMap(f => ['ejer/' + f + '.webp', 'ejer/' + f + '-m.webp']));

self.addEventListener('install', e => {
  // 'reload' y ?v= evitan que se cuele un archivo viejo de la memoria del navegador o del servidor.
  e.waitUntil(caches.open(CACHE).then(async c => {
    await Promise.all(ARCHIVOS.map(async a => {
      const r = await fetch(a + '?v=' + VERSION, {cache: 'reload'});
      if (!r.ok) throw new Error(a);
      await c.put(a, r);
    }));
    // Pasa las fotos de la versión anterior, sin gastar datos.
    for (const k of (await caches.keys()).filter(k => k.startsWith('plan-gym-app-') && k != CACHE)) {
      const v = await caches.open(k);
      await Promise.all(FOTOS.map(async f => { const r = await v.match(f); if (r) await c.put(f, r); }));
    }
  }));
});

// Baja las fotos que faltan, de 4 en 4. Si se corta, sigue la próxima vez que se abra la app.
let bajando = null, corte = new AbortController();
async function fotos() {
  const c = await caches.open(CACHE), hay = new Set((await c.keys()).map(r => r.url));
  const faltan = FOTOS.filter(f => !hay.has(new URL(f, self.registration.scope).href));
  let mal = 0;
  const {signal} = corte = new AbortController();
  await Promise.all([0, 1, 2, 3].map(async () => {
    while (faltan.length && mal < 4 && !signal.aborted) {
      const f = faltan.shift();
      try { const r = await fetch(f, {priority: 'low', signal}); if (!r.ok) throw 0; await c.put(f, r); } catch { mal++; }
    }
  }));
  return !mal && !signal.aborted;
}

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('plan-gym-app-') && k != CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// La versión nueva espera hasta que la persona toque "Actualizar".
self.addEventListener('message', e => {
  if (e.data == 'actualizar') self.skipWaiting();
  // La versión nueva no puede entrar mientras esta baja fotos: se corta y luego sigue sola.
  if (e.data == 'parar') corte.abort();
  if (e.data == 'fotos') e.waitUntil((bajando ||= fotos().finally(() => { bajando = null; })).then(ok => { if (ok) e.source?.postMessage('completa'); }).catch(() => {}));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method != 'GET' || new URL(r.url).origin != location.origin) return;
  e.respondWith(caches.open(CACHE)
    .then(c => r.mode == 'navigate' ? c.match('./') : c.match(r))
    .then(hit => hit || fetch(r).then(n => {
      // Otra app de la misma dirección puede vaciar esta memoria: se vuelve a llenar sola.
      if (n.ok) { const k = n.clone(); caches.open(CACHE).then(c => c.put(r.mode == 'navigate' ? './' : r, k)).catch(() => {}); }
      return n;
    })));
});

// Avisos: llegan aunque la app esté cerrada.
self.addEventListener('push', e => {
  let o = {};
  try { o = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(String(o.t || 'Modo Bestia'), {body: String(o.b || ''), icon: 'iconos/app-192.png', badge: 'iconos/aviso.png', tag: 'gym-' + (o.k || 'x'), lang: 'es', data: String(o.k || '')}));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const k = e.notification.data;
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(async l => {
    const c = l.find(x => x.url.startsWith(self.registration.scope));
    if (c) { c.postMessage({ir: k}); return c.focus(); }
    return self.clients.openWindow(self.registration.scope + '?ir=' + encodeURIComponent(k));
  }));
});
