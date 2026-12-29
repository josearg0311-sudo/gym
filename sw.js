/* Guarda la app completa en el teléfono para que abra sin internet.
   IMPORTANTE: al cambiar cualquier archivo de la app, sube este número y VER en js/guardado.js.
   Así los teléfonos se enteran de que hay versión nueva.
   Aquí solo se guardan archivos de la app: los datos de cada uno viven en localStorage. */
const VERSION = 36;
const CACHE = 'plan-gym-app-' + VERSION;
// Lo necesario para abrir. Las fotos bajan después, de a pocas.
const ARCHIVOS = [
  './', 'manifest.webmanifest', 'estilos.css',
  'js/ejercicios.js', 'js/comidas.js', 'js/platos.js', 'js/catalogo.js', 'js/calculos.js', 'js/guardado.js',
  'js/actividad.js', 'js/partidos.js', 'js/motiva.js', 'js/pantallas.js',
  'js/propios.js', 'js/pesa.js', 'js/objetivo.js', 'js/dia.js', 'js/reloj.js', 'js/historia.js', 'js/semana.js', 'js/pro.js', 'js/biblio.js', 'js/masejer.js', 'js/ajusta.js', 'js/numeros.js','js/anotar.js','js/orden.js','js/guia.js','js/elige.js', 'js/avisos.js', 'js/escaner.js', 'js/fotos.js', 'iconos/aviso.png', 'js/nube.js', 'js/reinicio.js', 'js/app.js',
  'fuentes/barlow-400.woff2', 'fuentes/barlow-500.woff2', 'fuentes/barlow-600.woff2', 'fuentes/barlow-condensed-700.woff2', 'fuentes/barlow-condensed-800i.woff2',
  'mascota/fuerza.webp', 'mascota/festeja.webp',
  'iconos/icono.svg', 'iconos/icono-180.png'
];
// Si cambias una foto, ponle otro nombre: las que ya están en el teléfono no se vuelven a bajar.
const FOTOS = ['iconos/app-192.png', 'iconos/app-512.png', 'iconos/app-m-192.png', 'iconos/app-m-512.png'].concat(`arrozatun arrozconpollo arrozhuevos arrozpollohuevo atunhuevo2 atunpalta2 avmanz avplat batido batidohuevo bistec2 bistecarroz bistecpapa brasa calentado camotehuevo camotehuevos camotequeso cancha causa chaufa choclo choclohuevos ensaladapollo estofado frejolatun frejolbistec gelatina guiso huevofrito2 huevopalta2 huevorev huevosmanz lentejashuevos lentejaspollo lomo manzcanela manzhuevo manzqueso manzyog naguadito najigallina nalbondigas nanticucho narrozmariscos navfresas nbatfresa nbatmango nbrochetas nbrocolicarne ncaldo ncamarones ncamotepollo ncarapulcra ncausitas ncerdohorno ncerdoverd nchaufaquinua nchocloatun ncremazapallo nensgarb nenslentejas nensquinua nescabeche nfresayog nfrutaqueso ngarbpollo ngarbtost nhabas nhamburguesa nheladoplat nhigado nhuevochamp nhuevorelleno nhuevostomate nlocro nmandmani nmangoyog nomelette npachamanca npallares npancaprese npancerdo npanpaltatom npanpavita npanqueques npavita nperahuevo npeschorno npescvapor npimientos npinaqueso npizzapan nplatasado npollochamp npollolimon nquinotto nquinualeche nrollpavita nsalpicon nsandiaqueso nsangrecita nsecopollo nsolterito nsopapollo nsudado ntacoslechuga ntallsaltado ntallverde ntortatun ntortespinaca nuvasqueso nyogmango nyucahuevos nzapallitos pan1atun pan1huevo pan1palta pan1pollo pan1queso panplat panpolloyog papaatun papahuevoqueso papahuevos papaspollo paphuevos papplatyog papyog pescadoarroz pescadocamote plathuevo platleche platyog polloarroz pollocamote pollohorno pollopalta2 pollopapa pollosaltado pollotom2 queso2 tallarinatun tallarinpollo tortillapan tortillapollo tortleche tortpapa yogavplat yogpapav`.split(' ').map(f => 'platos/' + f + '.webp'), `pe1 pe2 pe3 pi1 pi2 pi3 fl1 fl2 re1 re2 re3 ja1 ja2 ja3 ho1 ho2 la1 la2 po1 po2 tr1 tr2 tr3 bi1 bi2 bi3 cu1 cu2 cu3 ex1 ca1 ca2 fe1 fe2 pa1 pa2 pa3 za1 co1 co2 co3 co4 pe4 pe5 fl3 re4 re5 ja4 ja5 ja6 ho3 ho4 la3 po3 tr4 tr5 bi4 bi5 cu4 cu5 cu6 ex2 ca3 ca4 ca5 fe3 pa4 za2 gl1 gl2 ad1 co5 co6 pe6 pe7 fl4 re6 re7 ja7 ja8 ho5 po4 tr6 tr7 bi6 cu7 cu8 ca6 ca7 gl3 pa5 za3 po5 po6 ho6 fr1 ho7 mr1 mr2 fr2 cu9 cub ca8 ca9 ja9 jaa jab rea jac jad jae reb jaf rec co7 co8 co9 coa cob cod coe cof pe8 pe9 fl5 pi4 fl6 fl7 fl8 pea ad2 tr8 tr9 tra trb trc trd tre trf trg bi7 bi8 bi9 bia bib bic tz1 tz2 tz3 an1 an2 pa6 pa7 fe4 gl4 tz4 bid bie bif big fr3 ho8 trh tri fea cuc za4 za5 coh coi coj cok pi5 peb gl5 an3 red ree pi6 cud col con coo bik hoc po7 tzm la4 cuk caa cop tz6 tz7 trj trk peg peh pei pej pel pi9 fla flb flc reh rei rej rek rem ren jak jal jan hod hoe hof hog hoh la5 la6 la7 la8 fr4 fr5 fr6 po9 poa pob poc mr3 trn tro trp trq trr trs trt tru bil bin bio bip biq bir bis bit biu biv biw an4 an5 an6 an7 an8 tz8 tz9 tza tzb cul cum cun cuo za6 za7 za8 za9 zaa cac cad cae caf cag cah glb glc gld glf fee pac pad pae cor cos cot cou cov cow cox coy coz co10 co11 co12 co13 co14 co15 cu20 cu21 re21 re22 pe21 ho21 ho22 ho23 ho24 co23 bi20 pe23 bi21 bi22 bi23 bi24 ho26 pe24 tr21 tr22 re24 po20 an21 tz22 cu25 cu26 za22 tr23 tr24 tr25 tr26 pe25 bi25 bi26 bi27 re25 co24 cinta elip bici remo escal trot kbr kbp kbh kbs kpm kpa kzu kf8 krt kpu ksu kth kdc kwi recu co30 co31 co32 co33 co34 co35 co36 co37 co38 co39 co40 co41 co42 co43 co44 co45 co46 co47 co48 co49 ca30 tr30 tr31 tr32 ho30 pe30 pe31 pe32 pe33 pe34 pe35 pe36 pe37 fe30 za30 za31 cu30 gl30 gl31 gl32 ja30 ja31 ja32 ja33 tz30 tr33 pe38 co50 za32 co51 re30 po30 ca31 ca32 ad30 tr34 pe39 pa30 fl30 mr30 mr31 gl33 co52 gl34 la30 ho31 tz31 cu31 tr35 gl35 fe31 pe40 pe41 ho32 ho33 co53 co54 pe42 co55 ca33 co56 co57 sa10 sa11 sa12 sa13 sa14 sa15 sa16 sa17 sa18 sa19 sa20 sa21 sa22 sa23 sa24 sa25 sa26 sa27 sa28 sa29 sa30 sa31 sa32 sa33 sa34 sa35 es10 es11 es12 es13 es14 es15 es16 es17 es18 es19 es20 es21 es22 es23 es24 es25 es26 es27 es28 es29 es30 es31 es32 es33 es34 es35 es36 es37 es38 es39 es40 es41 es42 es43 es44 es45 es46 es47 es48 es49 es50 es51 es52 es53 es54 es55 es56 es57 es58 es59 es60 es61 es62 es63 es64 es65 es66 es67 es68 es69 es70 es71 es72 es73 es74 es75 es76 es77 es78 es79 es80 an30 ho34 cu32 ca34 co58 fl31 mr32 fl32 la31 po31 ho35 tr36 bi30 ja34 tr37 bi31 cu33 co59 ca35 cu34 tr38 co60 ho36 ho37 cu35 ca36 ca37 an31 ja35 ca38 cu36 ca39 cu37 ho38 co61 ca40 co62 fr30 ca41 re31 co63 bi32 co64 pe43 pe44 re32 ho39 co65 an32 cu38 ho40 co66 pa31 fr31 ca42 ca43 tz32 bi33 ca44 ca45 tr39 ho41 ca46 fr32 po32 an33 an34 tz33 tr40 za33 pe45 bi34 cu39 cu40 fr33 ca47 ca48 ca49 ca50 pi30 bi35 la32 ho42 cu41 ca51 la33 sa36 gl36 sa37 tr41 bi36 bi37 ca52 cu42 cu43 ho43 ho44 ho45 ca53 re33 an35 ca54 pe46 tr42 tr43 an36 tr44 ca55 ca56 ho46 ca57 ca58 co67 ho47 ca59 pe47 ca60 cu44 po33 ca61 tr45 tr46 bi38 an37 ho48 an38 an39 an40 fr34 pe48 ca62 co68 cu45 tz34 cu46 ca63 tz35 cu47 ca64 ho49 ca65 cu48 cu49 cu50 tr47 bi39 fr35 fr36 bi40 ho50 ho51 an41 ca66 re34 fr37 ca67 ca68 ho52 cu51 pe49 ja36 fe32 an42 bi41`.split(' ').flatMap(f => ['ejer/' + f + '.webp', 'ejer/' + f + '-m.webp']));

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
