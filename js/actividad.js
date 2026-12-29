/* ---------- Actividad del día: qué hiciste y cuánto gastaste ----------
   MET = cuántas veces tu gasto en reposo (Compendium of Physical Activities 2024 y tablas afines).
   Se guarda el gasto EXTRA (ver netoK), porque el reposo ya está contado en tu día. */
const ACT={gym:['Gym',[3,3.5,6]],futbol:['Fútbol',[5,7,9.5]],futfun:['Fútbol + funcional',[5,7.5,9.5]],funcional:['Funcional',[5,7,9]],rusa:['Pesa rusa',[5,7.5,9.8]],caminata:['Caminata',[2.8,3.5,4.3]],trote:['Correr',[6,8.3,9.8]],bici:['Bicicleta',[4,6.8,8]],natacion:['Natación',[5.8,7.5,9.8]],voley:['Vóley',[3,4,6]],basquet:['Básquet',[4.5,6.5,8]],baile:['Baile',[4,6,7.5]],hiit:['HIIT o circuito',[5,7.5,9]],yoga:['Yoga o estirar',[2.3,2.5,3]],otro:['Otra',[3,5,7]]};
const INT=['Suave','Normal','Fuerte'],INTX=['Puedes conversar sin problema','Hablas con frases cortas','Casi no puedes hablar'];
const kcalMet=(met,min,kg=weightNow())=>Math.round(netoK(S.p,kg,met,min)/5)*5;
const actK=d=>(S.act[d]||[]).reduce((a,x)=>a+x.k,0);
const agregaAct=(d,x)=>(S.act[d]||(S.act[d]=[])).push(x);
const actNom=x=>x.n||(ACT[x.a]||ACT.otro)[0];
const comido=d=>Object.values(S.eat[d]||{}).reduce((a,x)=>({k:a.k+x.k,P:a.P+x.P,C:a.C+(x.C||0),G:a.G+(x.G||0),inc:a.inc||x.C==null||x.G==null}),{k:0,P:0,C:0,G:0,inc:false});
// Jugaste fuerte hoy o ayer: conviene no hacer pierna.
/* Lo que ya hiciste y deja las piernas cansadas, aunque no estuviera en el plan. El fútbol cansa más rápido. */
const cansaP=d=>(S.act[d]||[]).some(x=>['futbol','futfun'].includes(x.a)?x.m>=20:['funcional','trote','basquet','hiit'].includes(x.a)&&x.m>=40);
const piernasCansadas=()=>[day0(),addD(day0(),-1)].some(cansaP);

let Fa=null; // formulario de actividad
/* De madrugada, lo que anotas casi siempre es del día que recién terminó. */
const madru=()=>minA()<240,diaMad=()=>madru()?addD(day0(),-1):day0();
const nuevaAct=()=>({d:diaMad(),a:'',m:'',i:1,n:'',kc:''});
const estAct=()=>{const m=pt(Fa.m);if(!Fa.a||m<1)return 0;return pt(Fa.kc)>0?Math.round(pt(Fa.kc)):kcalMet(ACT[Fa.a][1][Fa.i],m)};
const txtAct=()=>{const k=estAct();return k?`Gasto extra aproximado: <b>${k} kcal</b>`:'Elige qué hiciste y cuántos minutos.'};
const filaAct=(d,x,i)=>`<div class="fila"><span class="ic">${ico(x.a=='gym'?'gym':x.a=='rusa'?'rusa':'act')}</span><span class="tx"><b>${esc(actNom(x))}</b><small>${x.m} min, ${INT[x.i].toLowerCase()}</small></span><span class="nu">${x.k}<small>kcal</small></span><button data-a="actdel" data-d="${d}" data-i="${i}" class="x" aria-label="Borrar ${esc(actNom(x))}">${ico('x')}</button></div>`;
function vAct(){Fa=Fa||nuevaAct();const l=S.act[Fa.d]||[];return`${volver('hoy','Hoy')}<h1 class="tt">Anotar actividad</h1>${madru()&&Fa.d==addD(day0(),-1)?'<p class="note">Es de madrugada, así que lo anoto en ayer. Si fue hoy, cambia el día abajo.</p>':''}
<section class="card">${chipsF('a',Object.fromEntries(Object.entries(ACT).map(([k,v])=>[k,v[0]])),'¿Qué hiciste?')}${Fa.a=='otro'?`<label class="f"><span>Nombre</span><input data-fa="n" maxlength="30" value="${esc(Fa.n)}" placeholder="Tenis, mudanza..."></label>`:''}
<label class="f"><span>Minutos que te moviste</span><input id="fa-m" data-fa="m" ${num} value="${esc(Fa.m)}" placeholder="60"></label><div class="ch jun">${[30,45,60,90].map(m=>`<button type="button" data-a="fam" data-v="${m}">${m}</button>`).join('')}</div>
${chipsF('i',INT,'Intensidad')}<p class="m">${INTX[Fa.i]}.</p>
<label class="f"><span>Día</span><input type="date" data-fa="d" max="${day0()}" value="${Fa.d}"></label>
<details><summary>Mi reloj me dio las calorías</summary><label class="f"><span>Calorías activas del reloj</span><input data-fa="kc" ${num} value="${esc(Fa.kc)}"></label></details>
<p class="dest" id="fa-k">${txtAct()}</p><p id="fa-e" class="err" role="alert"></p><button class="p full" data-a="actok">Guardar actividad</button></section>
${l.length?`<h2>${Fa.d==day0()?'Hoy':nice(Fa.d)}</h2><section class="card">${l.map((x,i)=>filaAct(Fa.d,x,i)).join('')}</section>`:''}
<p class="m">Se calcula con tu peso, altura, edad, el tiempo y la intensidad. El gasto real puede variar bastante. Cuenta solo el tiempo en movimiento.</p>`}
const chipsF=(k,o,t)=>`<fieldset class="ch"><legend>${t}</legend>${Object.entries(o).map(([v,l])=>`<button type="button" data-a="fa" data-k="${k}" data-v="${v}" aria-pressed="${String(Fa[k])==v}">${l}</button>`).join('')}</fieldset>`;

/* ---------- Anotar comida: rápido, buscar o pegar lista ---------- */
let Fc=null; // {m:'0'|'x', modo, q, n,k,P,C,G, tx, l}
const nuevaCom=(m,d=day||day0())=>({m:String(m??momA(d)),modo:'bus',t:[],d,q:'',n:'',k:'',P:'',C:'',G:'',tx:'',l:null,h:d==day0()?hm(minA()):'',ht:0});
const PEDIDO='Te mando capturas de Fitia. Devuélveme solo una lista de texto, sin comentarios, con una línea por alimento y este formato exacto:\nDesayuno: Pan con pollo, 400 kcal, 30 g P, 45 g C, 10 g G\nUsa los momentos Desayuno, Media mañana, Almuerzo, Media tarde, Cena o Extra. No sumes totales. Si un dato no se ve, no lo pongas.';
const sinT=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
/* Lee líneas como "Pan con pollo 400 calorías" o "Cena: Sopa, 250 kcal, 20 g P". */
function leerLista(t){const ms=MEALS[S.p.meals];let mom=null;const o=[],mal=[];
const N='(\\d{1,3}(?:[.,]\\d{3})+|\\d+(?:[.,]\\d+)?)',val=x=>/^\d{1,3}([.,]\d{3})+$/.test(x)?+x.replace(/[.,]/g,''):pt(x);
for(let l of t.split(/\n/)){l=l.replace(/[*_•·#|]|^\s*[-–—]\s*/g,' ').replace(/\s+/g,' ').trim();if(!l)continue;
const mm=sinT(l).match(/^(desayuno|media manana|snack manana|refrigerio|merienda|almuerzo|media tarde|snack tarde|lonche|cena|antes de dormir|snacks?|extras?)\b\s*:?\s*/);
if(mm){const w=mm[1],ty=/desayuno/.test(w)?'d':/almuerzo/.test(w)?'a':/cena/.test(w)?'c':/extra/.test(w)?'x':'s',ix=ms.map((m,i)=>[m,i]).filter(([m])=>m[0]==ty);const e=ix.find(([m])=>sinT(m[1])==w);
// Solo es un momento si va con dos puntos o solo en la línea.
if(/:\s*$/.test(mm[0])||mm[0].length>=l.length||/^\s*[\d(]/.test(l.slice(mm[0].length))){mom=e?e[1]:/manana/.test(w)&&ix[0]?ix[0][1]:/tarde|lonche|merienda/.test(w)&&ix.length?ix[Math.min(1,ix.length-1)][1]:ix[0]?ix[0][1]:'x';const solo=mm[0].length>=l.length||/^\s*\(?[\d.,]+\s*(k?cal|calor)\w*\)?$/i.test(l.slice(mm[0].length));l=l.slice(mm[0].length).trim();if(solo||!l)continue}}
if(/^(total|meta|restante|quedan|consumid)/i.test(l))continue;
let r=l,k=null;const saca=re=>{const m=r.match(re);if(!m)return null;r=r.replace(m[0],' ');return val(m[1])};
k=saca(new RegExp(N+'\\s*(?:k?cal(?:or[ií]as?)?s?\\b)','i'))??saca(new RegExp('(?:k?cal(?:or[ií]as)?)\\s*:?\\s*'+N,'i'));
const mac=(a,b)=>saca(new RegExp(N+'\\s*(?:g|gr|gramos)?\\.?\\s*(?:de\\s+)?(?:'+a+')(?![\\wáéíóúñ])'))??saca(new RegExp(N+'\\s*g\\s*'+b+'(?![\\wáéíóúñ])'))??saca(new RegExp('(?<![\\wáéíóúñ])(?:'+a+'|'+b+')\\s*:?\\s*'+N+'\\s*(?:gramos|gr|g)?(?![\\wáéíóúñ])'));
const P=mac('[Pp]rote[ií]nas?|[Pp]rot','P'),C=mac('[Cc]arbohidratos?|[Cc]arbs?|HC','C'),G=mac('[Gg]rasas?','G');
if(k==null){const m=r.match(new RegExp('[,:;(\\s-]'+N+'\\s*\\)?[,;.\\s]*$'));if(m){k=val(m[1]);r=r.slice(0,m.index)}}
const n=limpio(r.replace(/\(\s*\)/g,'').replace(/[,;:=\s-]+(?=[,;:=])/g,'').replace(/^[\s,;:.=-]+|[\s,;:.=-]+$/g,''),60);
if(!n||k==null||k<=0||k>5000){mal.push(l.slice(0,40));continue}
const lim=(x,a)=>x==null||x<0||x>a?null:Math.round(x);o.push({n,k:Math.round(k),P:lim(P,400),C:lim(C,900),G:lim(G,400),m:mom})}
return{o,mal}}
// Fitia y las capturas traen varias cosas para el mismo momento: cada una se guarda aparte.
function anotar(d,m,x){const e=S.eat[d]||(S.eat[d]={});let i=Date.now();while(e['x'+i])i++;const o={n:limpio(x.n,60),k:Math.round(x.k),P:Math.round(x.P||0),o:1};for(const c of['C','G'])if(x[c]!=null)o[c]=Math.round(x[c]);if(m!=='x'&&m!=null)o.m=+m;if(x.h!=null)o.h=x.h;if(x.u&&x.q>0){o.q=x.q;o.u=x.u}e['x'+i]=o}
/* Lista para buscar: tus platos, tus escaneados, alimentos sueltos y las comidas de casa y de la calle. */
const LB=()=>una('lb',()=>{const mios=S.md.map(d=>{const s=[0,0,0,0];for(const[f,g]of d.x)F[f][1].forEach((v,i)=>s[i]+=v*g/100);return{n:d.n,g:'Mis platos',k:Math.round(s[0]),P:Math.round(s[1]),C:Math.round(s[2]),G:Math.round(s[3]),z:3}}),cods=Object.values(S.cod).map(x=>({n:x.n,g:'escaneado',gr:x.m,s:x.s,z:2})),al=Object.keys(F).map(f=>({n:F[f][0],f,z:1}));return[...mios,...cods,...al,...COMIDAS.map(x=>['Bebidas','Porciones sueltas','Fruta y ligeros'].includes(x.g)?{...x,z:1}:x)].map(x=>({x,t:sinT(x.n)}))});
/* Una letra de diferencia: "seviche" encuentra ceviche. */
const cerca1=(a,b)=>{if(Math.abs(a.length-b.length)>1)return false;let i=0;while(i<a.length&&a[i]==b[i])i++;return a.slice(i+1)==b.slice(i+1)||a.slice(i)==b.slice(i+1)||a.slice(i+1)==b.slice(i)};
/* Otros nombres para lo mismo. */
const SIN={sandwich:'sanguche',sandwiches:'sanguche',sanduche:'sanguche',whey:'proteina',menestra:'lentejas',menestras:'lentejas',frijol:'frejol',frijoles:'frejoles',cebiche:'ceviche',gaseosas:'gaseosa',fanta:'gaseosa',sprite:'gaseosa',pepsi:'gaseosa',cola:'coca',banana:'platano',aguacate:'palta',patatas:'papas',chela:'cerveza',chelas:'cerveza',tallarines:'tallarin',pasta:'fideos',espagueti:'tallarin',mani:'mani'};
function busca(q){const w=sinT(q.trim()).split(/\s+/).filter(x=>x&&!/^(con|de|y|al|a|la|el|en)$/.test(x)).map(x=>SIN[x]||x);if(!w.length)return[];const L=LB();let r=L.filter(({t})=>w.every(p=>t.includes(p)));
if(!r.length)r=L.filter(({t})=>{const l=t.split(/[^a-z0-9]+/);return w.every(p=>t.includes(p)||p.length>3&&l.some(z=>cerca1(p,z)))});
const pri=({x,t})=>(t.startsWith(w[0])?/^(s|es)?([^a-z]|$)/.test(t.slice(w[0].length))?0:12:new RegExp('(^|[^a-z])'+w[0].replace(/[^a-z0-9]/g,'')).test(t)?20:60)+t.length*.6-(x.z?18:0);return r.map(z=>[pri(z),z.x]).sort((a,b)=>a[0]-b[0]).slice(0,15).map(z=>z[1])}
function vAnota(){Fc=Fc||nuevaCom();const ms=MEALS[S.p.meals],modo=Fc.modo,mo=`<fieldset class="ch"><legend>¿En qué momento?</legend>${ms.map((m,i)=>[i,m[1]]).concat([['x','Extra']]).map(([v,l])=>`<button type="button" data-a="fcm" data-v="${v}" aria-pressed="${Fc.m==v}">${l}</button>`).join('')}</fieldset>`;
return`${volver('comidas','Comidas')}<h1 class="tt">Anotar comida</h1><div class="cab dcom"><span>${Fc.d==day0()?'Para <b>hoy</b>':Fc.d==addD(day0(),-1)?'Para <b>ayer</b>':nice(Fc.d)}${madru()&&Fc.d==addD(day0(),-1)?', porque es de madrugada':''}</span>${Fc.d==day0()||Fc.d==addD(day0(),-1)?`<button data-a="comdia">Es de ${Fc.d==day0()?'ayer':'hoy'}</button>`:''}</div><div class="seg" role="group" aria-label="Forma de anotar">${[['bus','Buscar'],['rap','A mano'],['peg','Pegar lista']].map(([k,l])=>`<button data-a="fcmodo" data-v="${k}" aria-pressed="${modo==k}">${l}</button>`).join('')}</div>
${modo=='bus'?mo+vBusca():modo=='rap'?`<section class="card">${mo}<label class="f"><span>Qué comiste</span><input id="o-n" data-fc="n" maxlength="60" value="${esc(Fc.n)}" placeholder="Pan con pollo"></label><div class="two"><label class="f"><span>Calorías</span><input id="o-k" data-fc="k" ${num} value="${esc(Fc.k)}" placeholder="400"></label><label class="f"><span>Proteína (g)</span><input id="o-p" data-fc="P" ${num} value="${esc(Fc.P)}" placeholder="Opcional"></label><label class="f"><span>Carbohidratos (g)</span><input data-fc="C" ${num} value="${esc(Fc.C)}" placeholder="Opcional"></label><label class="f"><span>Grasa (g)</span><input data-fc="G" ${num} value="${esc(Fc.G)}" placeholder="Opcional"></label></div><fieldset class="ch jun"><legend>¿No sabes las calorías? Calcula a ojo</legend>${[[300,'Poco'],[600,'Normal'],[850,'Bastante'],[1200,'Muchísimo']].map(([v,l])=>`<button type="button" data-a="plnose" data-v="${v}" aria-pressed="${pt(Fc.k)==v}">${l}, ${mil(v)}</button>`).join('')}</fieldset><p id="om" class="err" role="alert"></p><button class="p full" data-a="other">${Fc.t.length?'Agregar a mi plato':'Anotar'}</button></section>${vHoraC()}`
:`<section class="card"><h3>Desde Fitia, con capturas</h3><ol class="pasos"><li>Copia este pedido y pégalo en tu chat con Claude, junto con tus capturas.</li><li>Copia la lista que te responde.</li><li>Pégala abajo.</li></ol><button class="full" data-a="compedido">Copiar pedido</button><p id="cp" class="m" role="status"></p></section>
<section class="card">${mo}<label class="f"><span>Tu lista, una comida por línea</span><textarea id="fc-t" data-fc="tx" rows="6" placeholder="Pan con pollo 400 calorías&#10;Cena: Sopa de pollo, 250 kcal, 20 g P">${esc(Fc.tx)}</textarea></label><p class="m">Si una línea no dice el momento, va al que marques arriba.</p><p id="om" class="err" role="alert"></p>${Fc.l?`${Fc.l.o.map((x,i)=>`<div class="fila"><span class="tx"><b>${esc(x.n)}</b><small>${x.m=='x'||(x.m==null&&Fc.m=='x')?'Extra':ms[x.m??Fc.m][1]}${x.P!=null?`, ${x.P} g de proteína`:''}</small></span><span class="nu">${x.k}<small>kcal</small></span><button class="x" data-a="comquita" data-i="${i}" aria-label="Quitar ${esc(x.n)}">${ico('x')}</button></div>`).join('')}${Fc.l.mal.length?`<p class="note">No entendí: ${Fc.l.mal.map(esc).join('; ')}. Agrega sus calorías.</p>`:''}${Fc.l.o.length?`<button class="p full" data-a="comlista">Anotar ${Fc.l.o.length} ${Fc.l.o.length==1?'comida':'comidas'}, ${mil(Fc.l.o.reduce((a,x)=>a+x.k,0))} kcal</button>`:''}`:'<button class="p full" data-a="comlee">Revisar lista</button>'}</section>`}`}
const AC={
fa:b=>{Fa[b.k]=b.k=='i'?+b.v:b.v;render()},fam:b=>{Fa.m=b.v;render()},
actir:()=>{Fa=nuevaAct();tab='act';render(1)},
actok:()=>{const m=pt(Fa.m),k=estAct();if(!Fa.a||m<1||m>600||k>6000){$('#fa-e').textContent=!Fa.a?'Elige qué hiciste.':'Revisa los minutos: entre 1 y 600.';return}if(!isDate(Fa.d)||Fa.d>day0()){$('#fa-e').textContent='Revisa la fecha.';return}
const x={a:Fa.a,m:Math.round(m),i:Fa.i,k};if(Fa.a=='otro'&&limpio(Fa.n,30))x.n=limpio(Fa.n,30);agregaAct(Fa.d,x);Fa=null;save();tab='hoy';render(1)},
actdel:b=>{const l=S.act[b.d],[z]=l.splice(+b.i,1);if(z)deshacer('Actividad borrada',()=>{(S.act[b.d]=S.act[b.d]||[]).splice(+b.i,0,z)});if(!l.length)delete S.act[b.d];save();render()},
comir:b=>{if(b.hoy)day=day0();Fc=nuevaCom(b.m,b.m==null&&(!day||day==day0())?diaMad():undefined);if(b.modo)Fc.modo=b.modo;if(Bo&&Bo.d==Fc.d){Fc.t=Bo.t;if(b.m==null)Fc.m=Bo.m}Bo=null;tab='anota';render(1)},
comdia:()=>{const a=Fc.d==day0(),n=nuevaCom(null,a?addD(day0(),-1):day0());Fc.d=n.d;Fc.m=n.m;Fc.h=n.h;render()},
fcm:b=>{Fc.m=b.v;render()},fcmodo:b=>{Fc.modo=b.v;render(1)},
other:()=>{const k=pt(Fc.k),n=limpio(Fc.n,60);if(!n||k<=0||k>5000||pt(Fc.P)<0||pt(Fc.P)>400||pt(Fc.C)>900||pt(Fc.G)>400){$('#om').textContent='Pon qué comiste y un estimado de calorías.';return}
const v=c=>/\d/.test(Fc[c])?pt(Fc[c]):null;if(Fc.t.length){Fc.t.push(deX({n,k,P:v('P'),C:v('C'),G:v('G')}));Object.assign(Fc,{modo:'bus',n:'',k:'',P:'',C:'',G:''});render(1);return}anotar(Fc.d,Fc.m,{n,k,P:v('P'),C:v('C'),G:v('G'),h:deHm(Fc.h)});Fc=null;save();SB={},tab='comidas';render(1)},
comlee:()=>{Fc.l=leerLista(Fc.tx);if(!Fc.l.o.length&&!Fc.l.mal.length){Fc.l=null;$('#om').textContent='Pega tu lista primero.';return}render()},
comquita:b=>{Fc.l.o.splice(b.i,1);if(!Fc.l.o.length)Fc.l=null;render()},
comlista:()=>{for(const x of Fc.l.o)anotar(Fc.d,x.m??Fc.m,x);Fc=null;save();SB={},tab='comidas';render(1)},
compedido:async()=>{try{await navigator.clipboard.writeText(PEDIDO);$('#cp').textContent='Copiado. Pégalo en Claude con tus capturas.'}catch{$('#cp').textContent=PEDIDO}}};
