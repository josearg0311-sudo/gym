/* ---------- El día como venga: qué haces hoy, en qué gym y qué tanto sigues la comida ---------- */
/* Equipo que pide cada ejercicio; con uno de los que lista basta. '' es peso corporal. */
const EQN={maq:'Máquinas de pecho, hombros y brazos',esp:'Equipo de espalda (jalón y remo)',cua:'Equipo de cuádriceps',mp:'Equipo de piernas (prensa y femorales)',mx:'Hack, abductores y pantorrillas',pol:'Poleas',smi:'Smith',man:'Mancuernas y banca',bar:'Barra y discos',fij:'Barra para dominadas'};
const EQ={};for(const[e,l]of Object.entries({'smi fij':'red','fij maq':'ja9',maq:'pe1 pi1 fl1 ho1 po1 tr3 bi2 pe4 pe5 ho3 tr5 bi4 co5 ca5 tz5 la4 caa cop',esp:'re1 re4 ja6 jaj','pol esp':'re2 ja1 ja2 ja3 jab rea',cua:'ex1 ex2',mp:'cu1 fe1 fe2 pa3 cu6',mx:'cu2 pa1 pa2 cu5 fe3 gl1 ad1 cu9 ca8 tz2 pa6 fe4 gl4 cuj cuk gl8 gl9 pab',pol:'fl2 la2 po2 tr1 tr2 bi1 co2 co3 fl3 re5 ja4 ja5 la3 po3 tr4 bi5 ca4 gl2 po5 po6 ho6 fr1 ho7 mr1 mr2 ca9 jaa jac jad jae reb jaf co7 co8 co9 coa cob cod coe cof pe8 fl5 pi4 fl6 fl7 fl8 pea ad2 tr8 tr9 tra trb trc trd tre trg bi7 bi8 bi9 bia bib bic tz1 tz3 an1 an2 col bik hoc po7 trj gla',smi:'pe2 pi2 ho4 cu4 ca3 pa4 za2 fr2 cub rec pe9 trf pa7 tz6 tz7 cab',man:'pe3 pi3 re3 ho2 la1 bi3 cu3 ca1 za1 fl4 re6 ja7 po4 tr6 pa5 za3 tz4 bid bie bif fr3 ho8 trh tri fea cuc za4 za5 an3 coo',bar:'ca2 pe7 re7 ho5 bi6 cu7 ca6 big ree pi6 cud',fij:'ja8 coj peb con trk','':'coh coi cok pi5 gl5 co1 co4 co6 pe6 tr7 cu8 ca7 gl3'}))for(const k of l.split(' '))EQ[k]=e;
for(const k in VARI)EQ[k]??=EQ[fot(k)];
const GYM0=()=>[{n:'Gym completo',q:Object.keys(EQN)},{n:'Gym con poco equipo',q:['esp','cua','mp','man','bar']}];
const gymsC=()=>S.gyms||GYM0(),gymI=()=>Math.min(S.gy||0,gymsC().length-1),gymA=()=>gymsC()[gymI()];
/* Los ejercicios que agregaste tú se muestran en tu primer gym. */
const hayEq=id=>id.includes('_')?!gymI():!EQ[id]||EQ[id].split(' ').some(e=>gymA().q.includes(e));
/* Cada gym recuerda sus cambios de ejercicio por separado. */
const altK=k=>gymI()?gymI()+':'+k:k;
/* Si en ese gym no hay nada para un grupo, entra el más parecido. */
const PARE={fe:['ca','gl'],ex:['cu','za'],cu:['za','ca'],ja:['re'],re:['ja'],ad:['za','gl'],gl:['ca'],fl:['pe'],pi:['pe'],la:['ho'],ho:['la'],po:['re'],za:['cu'],ca:['gl']};
/* ---------- Entrenos de la semana: cuenta todo, no solo el gym ---------- */
const diaE=w=>diasS(w).filter(d=>d<=day0()&&nSes(d)>0).length;
const semE=()=>una('se',()=>diaE(monday()));
/* ---------- Hoy ---------- */
const diaH=(d=day0())=>S.dia[d]||[],PLH={gym:'Gym',futbol:'Fútbol',rusa:'Pesa rusa',nada:'Hoy no entreno'};
const eligeH=()=>{const h=day0(),l=diaH().filter(k=>k!='lib');return partido(h)&&!l.includes('futbol')&&!l.includes('nada')?[...l,'futbol']:l};
/* Se muestra la rutina si no elegiste nada o si elegiste gym. */
const vaGym=()=>{const l=diaH().filter(k=>k!='lib');return!l.length||l.includes('gym')};
const libS=d=>diasS(monday(d)).filter(x=>S.dia[x]?.includes('lib'));
/* Hasta 2 días libres por semana no rompen la racha. */
const esLibre=d=>S.dia[d]?.includes('lib')&&libS(d).slice(0,2).includes(d);
function consD(){const l=eligeH(),g=l.includes('gym'),f=l.includes('futbol'),r=l.includes('rusa');
return l.includes('nada')?'Descansar también es parte del plan. Tu rutina te espera donde la dejaste.':g&&f&&r?'Es bastante para un día. Haz el gym corto y deja la pesa rusa para mañana si te sientes cansado.':g&&f?'Gym de torso y corto, unas horas antes del partido. La pierna queda para otro día.':f&&r?'Pesa rusa de 15 minutos y suave, o déjala para mañana. Guarda piernas para el partido.':g&&r?'Primero el gym. La pesa rusa después, solo 15 minutos.':f?'Calienta antes y anota el partido al terminar. Cuenta como entreno de tu semana.':r?'15 a 25 minutos bastan. Cuenta como entreno de tu semana.':''}
/* Ya entrenaste y salió algo más: se suma aquí mismo. */
const MAS={futbol:'Pichanga',rusa:'Pesa rusa',caminata:'Caminata',trote:'Correr',otro:'Otro'};
function vAlgoMas(){const h=day0(),l=S.act[h]||[],k=recK()[0],y=cansaP(h)&&[...semP().esta,...semP().sig].find(q=>q.d==addD(h,1));return`<h3>¿Hiciste algo más?</h3>${l.length?`<p class="m">Hoy llevas: ${l.map(x=>`${esc(x.n||ACT[x.a]?.[0]||'Actividad').replace(/^Gym: /,'')}, ${x.m} min`).join('; ')}.</p>`:''}<div class="ch">${Object.entries(MAS).map(([v,t])=>`<button data-a="jugue" data-v="${v}">${t}</button>`).join('')}</div>${y?`<p class="cons">Tus piernas ya trabajaron hoy. Mañana: ${tipoS(y).t.replace(/^./,c=>c.toLowerCase())}.</p>`:''}<button class="full" data-a="kbrec" data-v="${k}">${ico('rusa')}Hacer pesa rusa con reloj</button>`}
function vDia(){const l=eligeH(),c=consD(),G=gymsC(),lib=diaH().includes('lib'),n=libS(day0()).length;const ya=nSes(day0())>0&&!S.cur;return`<section class="card dia0">${ya?vAlgoMas()+'<details class="sep"><summary>Planear algo para más tarde</summary>':'<h3>¿Qué haces hoy?</h3>'}<p class="m">Elige una o varias. Si no eliges, sigues tu rutina.</p><div class="ch">${Object.entries(PLH).map(([k,t])=>`<button data-a="diaq" data-v="${k}" aria-pressed="${l.includes(k)}">${t}</button>`).join('')}</div>${c?`<p class="cons">${c}</p>`:''}${l.includes('rusa')?`<p class="m">Hoy te conviene ${KBR[recK()[0]][0].toLowerCase()}, ${recK()[1]}.</p><button class="full" data-a="kbrec" data-v="${recK()[0]}">${ico('rusa')}Empezar pesa rusa</button>`:''}${l.includes('nada')?`<button class="full" data-a="cal" data-v="suave">${ico('hoja')}Descanso activo, ${durG('suave')} min</button>`:''}
<button class="full" data-a="hice" data-v="ya">${ico('ok')}Ya entrené: elegir qué hice</button><button class="full" data-a="elm" data-v="m">${ico('gym')}Generar entreno por músculos</button>${ya?'</details>':''}
<button class="lib" data-a="libre" aria-pressed="${lib}"><span class="cj">${lib?ico('ok'):''}</span><span class="tx"><b>Hoy como libre</b><small>${lib?n>2?'Ya usaste tus 2 días libres de la semana. Anota lo que puedas.':'No rompe tu racha. Anota lo que puedas, aunque sea a ojo.':'Hasta 2 días por semana sin romper tu racha'}</small></span></button></section>`}
const vDonde=()=>{const G=gymsC();return`<fieldset class="ch"><legend>¿Dónde entrenas?</legend>${G.map((g,i)=>`<button data-a="gy" data-v="${i}" aria-pressed="${gymI()==i}">${esc(g.n)}</button>`).join('')}<button data-a="tab" data-v="gyms">Editar</button></fieldset>`};
/* ---------- Mis gyms ---------- */
const vGyms=()=>`${volver('rutina','Gym')}<h1 class="tt">Mis gyms</h1><p>Marca qué hay en cada uno. La rutina se arma con eso, y lo que falte se cambia por algo parecido. Siempre cuenta con ejercicios sin equipo.</p>${S.cur?'<p class="note">Termina tu sesión para cambiar esto.</p>':gymsC().map((g,i)=>`<section class="card"><label class="f"><span>Nombre</span><input id="gn-${i}" data-gn="${i}" maxlength="24" value="${esc(g.n)}"></label><fieldset class="ch"><legend>¿Qué hay?</legend>${Object.entries(EQN).map(([k,l])=>`<button data-a="gyq" data-i="${i}" data-v="${k}" aria-pressed="${g.q.includes(k)}">${l}</button>`).join('')}</fieldset>${gymI()==i?'<p class="m">Lo estás usando ahora.</p>':`<button class="full" data-a="gy" data-v="${i}">Usar este gym</button>`}${i?`<button class="full" data-a="gyx" data-v="${i}">Quitar</button>`:''}</section>`).join('')+(gymsC().length<4?'<button class="full" data-a="gym">Agregar otro gym</button>':'')}`;
/* ---------- No seguí el plan: tres toques en vez de contar todo ---------- */
const FLX={p:['Poco','Algo ligero o media porción',.6],n:['Normal','Un plato como siempre',1],b:['Bastante','Plato grande, postre o tragos',1.5]};
const datoF=(m,f)=>{const k=Math.round((m.mk||m.k)*f/10)*10;return{k,P:Math.round(k*.16/4),C:Math.round(k*.46/4),G:Math.round(k*.38/9)}};
function flex(mi){const m=menu(dow(day||day0()),meta(day||day0()),S.eat[day||day0()]||{})[mi];if(!m||m.h)return;abreD(`Tu ${m.n.toLowerCase()}`,`<p>No pasa nada. Dime más o menos cuánto comiste y ajusto lo que te queda del día.</p>${Object.entries(FLX).map(([k,v])=>`<button class="fila" data-a="flexok" data-m="${mi}" data-v="${k}"><span class="tx"><b>${v[0]}</b><small>${v[1]}</small></span><span class="nu">${mil(datoF(m,v[2]).k)}<small>kcal aprox.</small></span></button>`).join('')}<button class="fila" data-a="flexok" data-m="${mi}" data-v="x"><span class="tx"><b>No comí</b><small>Lo reparto en tus otras comidas, sin exagerar</small></span></button><button class="full" data-a="flexd" data-m="${mi}">Anotarlo con detalle</button>`)}
/* ---------- Revisa lo guardado ---------- */
function limpiaDia(o){const dia={},ob=isObj(o.dia)?o.dia:{};for(const[d,l]of Object.entries(ob))if(isDate(d)&&Array.isArray(l)){const z=[...new Set(l.filter(k=>k=='lib'||Object.hasOwn(PLH,k)))];if(z.length)dia[d]=z}
const g=(Array.isArray(o.gyms)?o.gyms:[]).filter(x=>isObj(x)&&limpio(x.n,24)&&Array.isArray(x.q)).slice(0,4).map(x=>({n:limpio(x.n,24),q:Object.keys(EQN).filter(k=>x.q.includes(k))}));return{dia,gyms:g.length?g:null,gy:Number.isInteger(o.gy)&&o.gy>=0&&o.gy<4?o.gy:0}}
const mioG=()=>S.gyms||(S.gyms=GYM0());
const AD={
diaq:b=>{const h=day0(),k=b.v,l=diaH(),lib=l.includes('lib'),on=eligeH().includes(k);let z=eligeH();z=on?z.filter(x=>x!=k):k=='nada'?['nada']:[...z.filter(x=>x!='nada'),k];
// El fútbol de hoy también mueve tu día de pierna.
const f=z.includes('futbol');if(f&&!partido(h)){S.par.no=S.par.no.filter(x=>x!=h);if(!partido(h))S.par.f[h]='futbol'}else if(!f&&partido(h)){delete S.par.f[h];if(S.par.sem[dow(h)]&&!S.par.no.includes(h))S.par.no.push(h)}
if(lib)z=[...z,'lib'];if(z.length)S.dia[h]=z;else delete S.dia[h];save();render()},
libre:()=>{const h=day0(),l=diaH(),z=l.includes('lib')?l.filter(x=>x!='lib'):[...l,'lib'];if(z.length)S.dia[h]=z;else delete S.dia[h];save();render()},
gy:b=>{if(S.cur||!gymsC()[b.v])return;mioG();S.gy=+b.v;elige='';save();render()},
gyq:b=>{if(S.cur)return;const g=mioG()[b.i];g.q=g.q.includes(b.v)?g.q.filter(x=>x!=b.v):[...g.q,b.v];save();render()},
gym:()=>{if(S.cur||gymsC().length>3)return;mioG().push({n:'Otro gym',q:['man']});save();render()},
gyx:b=>{const i=+b.v,L=mioG();if(S.cur||!i||!L[i])return;const a=S.gyms,y=S.gy,al=S.alt;S.gyms=L.filter((x,j)=>j!=i);S.gy=y==i?0:y>i?y-1:y;
S.alt=Object.fromEntries(Object.entries(al).flatMap(([k,v])=>{const m=k.match(/^(\d):(.*)/);return!m||+m[1]<i?[[k,v]]:+m[1]==i?[]:[[m[1]-1+':'+m[2],v]]}));save();render();deshacer('Gym quitado',()=>{if(S.cur)return;S.gyms=a;S.gy=y;S.alt=al})},
flex:b=>{if(b.hoy)day=day0();flex(+b.m)},flexd:b=>{$('#dg').close();A.comir({m:b.m})},
flexok:b=>{const d=day||day0(),mi=+b.m,e=S.eat[d]||(S.eat[d]={}),m=menu(dow(d),meta(d),e)[mi];if(!m||m.h)return;const v=FLX[b.v];e[mi]=v?{n:'Comida libre: '+v[0].toLowerCase(),...datoF(m,v[2]),z:1}:{n:'No comí',k:0,P:0,C:0,G:0,z:1};abre=null;$('#dg').close();save();render();deshacer(v?'Anotado. Ajusté lo que te queda':'Anotado. Repartí lo que falta',()=>{delete S.eat[d]?.[mi]})}};
document.addEventListener('input',e=>{const i=e.target.dataset?.gn;if(i==null||S.cur)return;const n=limpio(e.target.value,24);if(n){mioG()[i].n=n;save()}});
