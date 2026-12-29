/* ---------- Platos, ingredientes y ejercicios propios ---------- */
const GRUPOS={pe:'Pecho',pi:'Pecho inclinado',fl:'Aperturas de pecho',re:'Espalda, remo',ja:'Espalda, jalón',ho:'Hombros, press',la:'Hombros, lateral',po:'Hombros, parte de atrás',tr:'Tríceps',bi:'Bíceps',cu:'Pierna, sentadilla o prensa',ex:'Cuádriceps',ca:'Cadera y glúteos',fe:'Femorales',pa:'Pantorrillas',za:'Zancadas',gl:'Glúteos y abductores',ad:'Aductores',co:'Abdomen y core',fr:'Hombros, frontal',mr:'Hombro, rotadores',tz:'Trapecios',an:'Antebrazos',sa:'Saltos',es:'Estiramientos'};
const MOM={d:'Desayuno',a:'Almuerzo',s:'Media mañana o tarde',c:'Cena'};
const ALP={...AL,pescado:'Pescado o mariscos',carne:'Carne, pollo o pescado'};
const nuevoId=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,4);
let Fm=null; // formulario abierto

/* Pasa lo propio guardado en S a las listas que usa el resto de la app. */
function registrar(o=S){for(const k in F)if(k[0]=='x')delete F[k];for(const k in E)if(k.includes('_'))delete E[k];for(let i=D.length;i--;)if(typeof D[i].i=='string')D.splice(i,1);
for(const[k,f]of Object.entries(o.mf))F[k]=[f.n,f.m,f.al.join(' ')];
for(const d of o.md)D.push({i:d.id,t:d.t,n:d.n,x:roles(d.x)});
for(const[k,e]of Object.entries(o.me))E[k]=[e.n,'',e.tip,e.dz,0,{foto:e.foto,del:e.del}]}
/* Decide qué ingrediente sube o baja para llegar a tu meta: proteína, carbohidrato o fijo. */
function roles(x){const r=x.map(([f,g])=>{const[k,p,c]=F[f][1];return[f,g,p*4>=k*.25&&p*g>=400?'p':c*4>=k*.5&&c*g>=1000?'c':'f']});
if(r.length&&r.every(z=>z[2]=='f'))r.reduce((a,b)=>F[b[0]][1][0]*b[1]>F[a[0]][1][0]*a[1]?b:a)[2]='c';return r}

/* Palabras que delatan una alergia aunque la persona no la marque. */
const DELATA={lacteo:/leche|queso|yogur|mantequilla(?! de mani)|crema|whey|suero|helado|manjar|mozzarella|parmesano|requeson|natilla/,gluten:/\bpan(es)?\b|trigo|avena|fideo|pasta|tallar|harina|galleta|cebada|torta\b|empan|pizza|cerveza|granola|semola|seitan|cuscus|sillao/,huevo:/huevo|mayonesa|\bclaras?\b|merengue/,pescado:/pescado|atun|salmon|bonito|trucha|jurel|caballa|anchov|sardina|tilapia|camaron|langost|pulpo|calamar|marisco|conch|cangrejo|choro|ceviche/,soya:/soya|soja|tofu|sillao|tempeh/,mani:/\bmani(es)?\b|cacahuate/,carne:/carne|pollo|\bres\b|cerdo|chancho|jamon|salchich|hot ?dog|chorizo|pav[oi]|cordero|\bcuy\b|higado|tocino|\bpato\b|lomo|bistec|mollej|anticuch/};
const sugiere=n=>{const t=n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');return Object.keys(DELATA).filter(k=>DELATA[k].test(t))};
const enLista=a=>a.map(k=>ALP[k]).join(', ');

const campoM=(k,l,a='')=>`<label class="f"><span>${l}</span><input data-m="${k}" value="${esc(Fm[k]??'')}" ${a}></label>`;
const opcM=(k,o,t,multi)=>`<fieldset class="ch"><legend>${t}</legend>${Object.entries(o).map(([v,l])=>`<button type="button" data-a="${multi?'mmulti':'muno'}" data-k="${k}" data-v="${v}" aria-pressed="${multi?(Fm[k]||[]).includes(v):Fm[k]==v}">${l}</button>`).join('')}</fieldset>`;
const pieM=t=>`<p id="me" class="err" role="alert">${Fm.av?esc(Fm.av):''}</p><button class="p full" data-a="mok">${Fm.av?'Está bien, guardar así':t}</button><p><button class="full" data-a="mno">Cancelar</button></p>`;
const totalM=()=>{const s=[0,0];for(const[f,g]of Fm.x){const q=pt(g);s[0]+=F[f][1][0]*q/100;s[1]+=F[f][1][1]*q/100}return`En total: ${Math.round(s[0])} kcal y ${Math.round(s[1])} g de proteína`};
const alDe=x=>Object.keys(AL).filter(a=>x.some(([f])=>F[f][2].split(' ').includes(a)));

/* Dice si un plato propio sale en el plan y, si no, por qué. */
function estado(d){const x=D.find(z=>z.i===d.id),al=alDe(d.x).filter(a=>S.p.al.includes(a)),no=d.x.filter(([f])=>S.p.no.includes(f)).map(([f])=>F[f][0]);
if(al.length)return{m:`No sale en tu plan: lleva ${enLista(al)}.`};if(no.length)return{m:`No sale en tu plan: marcaste que no te gusta ${no.join(', ')}.`};
const mi=MEALS[S.p.meals].findIndex(z=>z[0]==d.t);if(mi<0)return{m:'No sale en tu plan: con tus comidas al día no hay ese momento.'};
const w=dow(day||day0()),m=menu(w)[mi];if(m.use?.some(z=>z.d.i===x.i))return{ok:1,key:w+'-'+mi};
const t=target(),q=portion(x,t.k*MEALS[S.p.meals][mi][2],t.P*MEALS[S.p.meals][mi][2]);return{m:`No sale en tu plan: queda en ${q.k} kcal y ese momento necesita unas ${Math.round(t.k*MEALS[S.p.meals][mi][2]/10)*10}.`}}

function vPlatos(){if(Fm?.tipo=='ingr')return vIngr();if(Fm?.tipo=='plato')return vPlato();const fs=Object.entries(S.mf);
return`${volver('comidas','Comidas')}<h1 class="tt">Mis platos</h1><p class="m">Entran en la rotación de tu menú y en la lista de compras. Si llevan algo que marcaste como alergia, no salen.</p><button class="p full" data-a="mplato">Crear un plato</button>
${S.md.map(d=>{const e=estado(d);return`<section class="card"><p class="m">${MOM[d.t]}</p><h3>${d.n}</h3><p>${d.x.map(([f,g])=>`${F[f][0]} ${g} g`).join(', ')}.</p>${e.ok?'':`<p class="note">${e.m}</p>`}<div class="ch">${e.ok?`<button class="p" data-a="musar" data-k="${e.key}" data-v="${d.id}">Ponerlo ${day&&day!=day0()?'el '+nice(day):'hoy'}</button>`:''}<button data-a="mplato" data-v="${d.id}">Editar</button><button data-a="mborrar" data-k="md" data-v="${d.id}">${armed=='md'+d.id?'Toca otra vez para borrar':'Borrar'}</button></div></section>`}).join('')||'<p class="m">Todavía no tienes platos propios.</p>'}
<h2>Mis ingredientes</h2><p class="m">Para lo que no está en la lista de la app.</p><button class="full" data-a="mingr">Crear un ingrediente</button>
${fs.map(([k,f])=>{const u=S.md.some(d=>d.x.some(z=>z[0]==k));return`<div class="card"><b>${f.n}</b><p class="m">${f.m[0]} kcal por 100 g. ${f.al.length?'Lleva: '+enLista(f.al):'Sin alergias de la lista'}.</p><div class="ch"><button data-a="mingr" data-v="${k}">Editar</button>${u?'<span class="m">Está en un plato</span>':`<button data-a="mborrar" data-k="mf" data-v="${k}">${armed=='mf'+k?'Toca otra vez para borrar':'Borrar'}</button>`}</div></div>`}).join('')}`}
function vPlato(){const al=alDe(Fm.x),op=ks=>ks.sort((a,b)=>F[a][0].localeCompare(F[b][0])).map(k=>`<option value="${k}">${F[k][0]}</option>`).join(''),li=Object.keys(F).filter(k=>!Fm.x.some(z=>z[0]==k));
return`<h2>${Fm.id?'Editar plato':'Nuevo plato'}</h2>${campoM('n','Nombre del plato','maxlength="50"')}${opcM('t',MOM,'¿Cuándo lo comes?')}
<h3>Ingredientes</h3><p class="m">Pon los gramos ya cocidos, como van al plato. La app los ajusta a tus calorías.</p>${Fm.x.map(([f,g],i)=>`<div class="ing"><span>${F[f][0]}</span><input ${num} data-mg="${i}" value="${esc(g)}" placeholder="g" aria-label="Gramos de ${F[f][0]}"><button data-a="mquitar" data-i="${i}" aria-label="Quitar ${F[f][0]}">Quitar</button></div>`).join('')}
<label class="f"><span>Agregar ingrediente</span><select id="ms"><option value="">Elige uno</option>${Object.keys(S.mf).length?`<optgroup label="Mis ingredientes">${op(li.filter(k=>k[0]=='x'))}</optgroup>`:''}<optgroup label="De la app">${op(li.filter(k=>k[0]!='x'))}</optgroup></select></label><button data-a="mingr">No está en la lista</button>
<p><b id="mt">${totalM()}</b></p>${al.length?`<p>Lleva: ${enLista(al)}.</p>`:''}${pieM('Guardar plato')}`}
function vIngr(){return`<h2>${Fm.id?'Editar ingrediente':'Nuevo ingrediente'}</h2>${campoM('n','Nombre','maxlength="40"')}<p class="m">Copia los valores <b>por 100 g</b> de la etiqueta.</p><div class="two">${campoM('k','Calorías (kcal)',num)}${campoM('p','Proteína (g)',num)}${campoM('c','Carbohidratos (g)',num)}${campoM('g','Grasa (g)',num)}</div>
${opcM('al',{...ALP,nada:'Nada de esto'},'¿Qué lleva? Revisa la etiqueta, también las trazas',1)}${pieM('Guardar ingrediente')}`}
function vEjer(){if(Fm?.tipo=='ejer')return`<h2>${Fm.id?'Editar ejercicio':'Nuevo ejercicio'}</h2>${campoM('n','Nombre del ejercicio','maxlength="50"')}
${Fm.id?`<p><b>${GRUPOS[Fm.g]}</b></p>`:`<label class="f"><span>¿Qué trabaja?</span><select data-m="g"><option value="">Elige uno</option>${Object.entries(GRUPOS).map(([k,v])=>`<option value="${k}" ${Fm.g==k?'selected':''}>${v}</option>`).join('')}</select></label>`}
${campoM('tip','Consejo para hacerlo bien (opcional)','maxlength="140"')}${opcM('dz',{...PAIN,nada:'Ninguna'},'¿Qué zona puede molestar al hacerlo?',1)}
<label class="f"><span>Foto (opcional)</span><input type="file" id="ef" accept="image/*"></label>${Fm.foto?`<div class="ph una"><div role="img" aria-label="Tu foto" style="background-image:url(${Fm.foto})"></div></div><button data-a="msinfoto">Quitar foto</button>`:''}${pieM('Guardar ejercicio')}`;
const es=Object.entries(S.me).filter(([,e])=>!e.del);return`${volver('rutina','Gym')}<h1 class="tt">Mis ejercicios</h1><p class="m">Aparecen cuando cambias una máquina por otra, en los de la misma zona. Si cargan una molestia que marcaste, no salen.</p>${S.cur?'<p class="note">Termina o descarta tu sesión para crear o cambiar ejercicios.</p>':'<button class="p full" data-a="mejer">Crear un ejercicio</button>'}
${es.map(([k,e])=>`<section class="card"><p class="m">${GRUPOS[k.split('_')[0]]}</p><h3>${e.n}</h3>${pics({id:k})}${e.tip?`<p>${e.tip}</p>`:''}${S.p.pain.some(x=>e.dz.includes(x))?'<p class="note">No sale en tu rutina: carga una zona que marcaste.</p>':''}${S.cur?'':`<div class="ch"><button data-a="mejer" data-v="${k}">Editar</button><button data-a="mborrar" data-k="me" data-v="${k}">${armed=='me'+k?'Toca otra vez para borrar':'Borrar'}</button></div>`}</section>`).join('')||'<p class="m">Todavía no tienes ejercicios propios.</p>'}`}

/* Guarda y, si el teléfono ya no tiene espacio, deshace el cambio. */
function guardarPropio(cambio){const antes=JSON.stringify({mf:S.mf,md:S.md,me:S.me});cambio();registrar();arreglarSesion();if(save())return true;Object.assign(S,JSON.parse(antes));registrar();save();return false}
/* Un aviso no bloquea: se muestra y el segundo toque guarda. Cualquier cambio lo reinicia. */
const avisa=t=>{if(!t||Fm.av==t)return false;Fm.av=t;render();return true};
const falla=t=>{$('#me').textContent=t};
function cerrar(){const de=Fm?.de;Fm=Fm?.vuelta||null;if(de){tab=de;Bi.n=20}render(1)}
const guardaM={
plato(){const n=limpio(Fm.n,50),x=Fm.x.map(([f,g])=>[f,Math.round(pt(g))]);if(!n)return falla('Pon el nombre del plato.');if(!Fm.t)return falla('Elige cuándo lo comes.');if(!x.length)return falla('Agrega al menos un ingrediente.');if(x.some(z=>z[1]<1||z[1]>1500))return falla('Revisa los gramos: entre 1 y 1500.');
const kc=x.reduce((a,[f,g])=>a+F[f][1][0]*g/100,0);if(kc<30)return falla('Ese plato casi no tiene calorías. Revisa los gramos.');const fal=sugiere(n).filter(a=>!alDe(x).includes(a));if(avisa(fal.length?`El nombre sugiere ${enLista(fal)}, pero ningún ingrediente lo lleva. ¿Falta agregarlo?`:''))return;
const d={id:Fm.id||nuevoId('m'),t:Fm.t,n,x};if(!guardarPropio(()=>{S.md=S.md.filter(z=>z.id!=d.id).concat(d)}))return falla('No hay espacio en el teléfono para guardar esto.');cerrar()},
ingr(){const n=limpio(Fm.n,40),m=['k','p','c','g'].map(k=>n1(pt(Fm[k])));if(!n)return falla('Pon el nombre.');if(['k','p','c','g'].some(k=>!/^\s*\d+([.,]\d+)?\s*$/.test(Fm[k]??'')))return falla('Llena los cuatro valores. Si no tiene, pon 0.');if(m[0]>900||m[1]+m[2]+m[3]>101)return falla('Esos valores no pueden ser por 100 g. Revisa la etiqueta.');
if(!Fm.al.length)return falla('Marca qué lleva, o "Nada de esto".');const al=Fm.al.filter(a=>a!='nada');if(al.includes('pescado')&&!al.includes('carne'))al.push('carne');
const av=[],s=sugiere(n).filter(a=>!al.includes(a)),k2=m[1]*4+m[2]*4+m[3]*9;if(s.length)av.push(`Por el nombre parece llevar ${enLista(s)}. Márcalo si es así.`);if(Math.abs(k2-m[0])>Math.max(30,m[0]*.25))av.push(`Las calorías no cuadran: con esos gramos saldrían unas ${Math.round(k2)}.`);if(avisa(av.join(' ')))return;
const id=Fm.id||nuevoId('x'),v=Fm.vuelta;if(!guardarPropio(()=>{S.mf[id]={n,m,al}}))return falla('No hay espacio en el teléfono para guardar esto.');if(v&&!Fm.id)v.x.push([id,'']);cerrar()},
ejer(){const n=limpio(Fm.n,50);if(!n)return falla('Pon el nombre del ejercicio.');if(!GRUPOS[Fm.g])return falla('Elige qué trabaja.');if(!Fm.dz.length)return falla('Marca qué zona puede molestar, o "Ninguna".');
const e={n,tip:limpio(Fm.tip,140),dz:Fm.dz.filter(a=>a!='nada').join(''),foto:Fm.foto||''};if(!guardarPropio(()=>{S.me[Fm.id||nuevoId(Fm.g+'_')]=e}))return falla('No hay espacio en el teléfono. Prueba sin foto.');cerrar()}};
/* Reduce la foto antes de guardarla: 640 px de lado mayor, unos 50 KB. */
async function leerFoto(f){try{const u=URL.createObjectURL(f),i=new Image;i.src=u;await i.decode();const z=Math.min(1,640/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(i.naturalWidth*z));c.height=Math.max(1,Math.round(i.naturalHeight*z));const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);let q=.72,x=c.toDataURL('image/jpeg',q);while(x.length>9e4&&q>.35)x=c.toDataURL('image/jpeg',q-=.12);if(Fm?.tipo=='ejer'){Fm.foto=x;render()}}catch{if($('#me'))falla('No se pudo leer esa foto. Prueba con otra.')}}
const cambioM=()=>{if(Fm.av){Fm.av='';$('#me').textContent='';$('[data-a=mok]').textContent='Guardar'}};
const AP={
mplato:b=>{const d=S.md.find(z=>z.id==b.v);Fm={tipo:'plato',x:[],t:'',...(d?{id:d.id,n:d.n,t:d.t,x:d.x.map(z=>[z[0],String(z[1])])}:{})};tab='platos';render(1)},
mingr:b=>{const f=S.mf[b.v],v=Fm?.tipo=='plato'?Fm:null;Fm={tipo:'ingr',al:[],vuelta:v,...(f?{id:b.v,n:f.n,k:f.m[0],p:f.m[1],c:f.m[2],g:f.m[3],al:f.al.length?[...f.al]:['nada']}:{})};render(1)},
mejer:b=>{const e=S.me[b.v];Fm={tipo:'ejer',dz:[],g:'',de:b.de||'',...(b.n?{n:limpio(b.n,50).replace(/^./,c=>c.toUpperCase())}:{}),...(e?{id:b.v,g:b.v.split('_')[0],n:e.n,tip:e.tip,foto:e.foto,dz:e.dz?[...e.dz]:['nada']}:{})};tab='ejer';render(1)},
muno:b=>{Fm[b.k]=b.v;Fm.av='';render()},mmulti:b=>{let a=Fm[b.k];a=a.includes(b.v)?a.filter(x=>x!=b.v):b.v=='nada'?['nada']:a.filter(x=>x!='nada').concat(b.v);Fm[b.k]=a;Fm.av='';render()},
mquitar:b=>{Fm.x.splice(b.i,1);Fm.av='';render()},msinfoto:()=>{Fm.foto='';render()},mok:()=>guardaM[Fm.tipo](),mno:cerrar,
musar:b=>{S.pick[b.k]=b.v;save();abre=+b.k.split('-')[1];SB={},tab='comidas';render(1);$('#m-'+abre)?.scrollIntoView({block:'start'})},
mborrar:b=>{if(!arm(b.k+b.v))return;guardarPropio(()=>{if(b.k=='md')S.md=S.md.filter(z=>z.id!=b.v);else if(b.k=='mf'){delete S.mf[b.v];for(const p of[S.p,S.d])p.no=p.no.filter(z=>z!=b.v)}else{
// Si ya lo usaste, queda solo el nombre para que tu historial se entienda.
if(S.log.some(l=>l.x.some(q=>q[0]==b.v)))S.me[b.v]={...S.me[b.v],foto:'',del:1};else{delete S.me[b.v];delete S.last[b.v]}}});render()}};
