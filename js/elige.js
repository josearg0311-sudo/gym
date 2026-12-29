/* ---------- Mi entreno: ver lo que toca, quitar, agregar y recién empezar ---------- */
let eG='',eE=false,eL=[]; // músculo que buscas; pantalla de elegir músculos; los marcados
const MSE=()=>[...TODM,'Core'];
const limpiaSel=z=>isObj(z)&&isDate(z.d)&&typeof z.b=='string'?{d:z.d,b:z.b.slice(0,90),v:Number.isInteger(z.v)&&z.v>=0&&z.v<7?z.v:null,q:(Array.isArray(z.q)?z.q:[]).filter(exOk).slice(0,20),m:[...new Set(Array.isArray(z.m)?z.m:[])].filter(exOk).slice(0,12),...(ms=>ms.length?{ms,vi:[...new Set(Array.isArray(z.vi)?z.vi:[])].filter(exOk).slice(0,60)}:{})(MSE().filter(m=>Array.isArray(z.ms)&&z.ms.includes(m)))}:null;
/* Lo que guardaste para siempre, por nombre de día. */
const limpiaFij=o=>Object.fromEntries(Object.entries(isObj(o)?o:{}).slice(0,40).map(([k,z])=>[k.slice(0,90),limpiaSel({...(isObj(z)?z:{}),d:day0(),b:'',v:null})]).filter(([k,z])=>k&&z&&(z.q.length||z.m.length)).map(([k,z])=>[k,{q:z.q,m:z.m}]));
const fijE=d=>Object.hasOwn(S.fij,d.n)?S.fij[d.n]:null;
const igE=(a,b)=>[...a.q].sort().join()==[...b.q].sort().join()&&[...a.m].sort().join()==[...b.m].sort().join();
/* Día base: el que elegiste para hoy o el que toca. */
const claM=(ms,vi=[])=>'m'+ms.map(m=>MSE().indexOf(m)).join('')+(vi.length?'v'+vi.length:'');
/* Entreno armado con esos músculos. vi: ejercicios que ya salieron en las versiones anteriores. */
function genM(ms,vi=[]){const D=sesM(alM(ms),new Set(vi),ms,vi.length>0,true);if(!ms.includes('Core')){D.xs=D.xs.filter(x=>!x.id.startsWith('co'));D.min=minDia(D.xs)}return D}
function baseE(){const pl=plan(),z=S.sel?.d==day0()?S.sel:null;if(z?.ms){const vi=z.vi||[],D=genM(z.ms,vi),b=claM(z.ms,vi);if(D.xs.length)return{d:D,ta:{...D,d:day0(),hoy:true,tu:1},v:null,b,ms:z.ms,vi,z:z.b==b?z:vi.length?null:fijE(D)}}const v=z&&z.v!=null&&pl[z.v]?z.v:null,ta=v==null?tocaA():null,d=ta||pl[v??toca(pl).i],b=(v??'')+d.n;return{d,ta,v,b,z:z&&z.b==b?z:fijE(d)}}
/* Ese día con tus cambios. */
function diaEl(o=baseE()){const{d,z}=o;if(!z)return d;const hay=new Set(d.xs.map(x=>x.id)),xs=ordE(d.xs.filter(x=>!z.q.includes(x.id)),z.m.filter(k=>exOk(k)&&!hay.has(k)&&pool(k.slice(0,2),2).includes(k)).map(xLibre));if(!xs.length&&z===fijE(d))return d;return{...d,xs,min:minDia(xs)}}
const conFij=d=>diaEl({d,z:fijE(d)});
const listaFij=d=>{const e=conFij(d),b=d.xs.map(x=>x.id);return`${fijE(d)&&e!==d?'<p class="m">Tu versión guardada. La cambias en Hoy, en Ver ejercicios.</p>':''}${e.xs.map((x,j)=>b.includes(x.id)?exCard(x,j):`<button class="card ex fila exf" data-a="verE" data-v="${x.id}"><span class="num">${j+1}</span>${mini(x.id)}<span class="tx"><b>${E[x.id][0]}</b><small>${rx(x)}. Agregado</small></span>${ico('play')}</button>`).join('')}`};
const selE=o=>{const c={d:day0(),b:o.b,v:o.v,q:[...(o.z?.q||[])],m:[...(o.z?.m||[])],...(o.ms?{ms:o.ms,vi:o.vi}:{})};S.sel=c;return c};
const lbE=x=>{const k=vacias(x)[0]?.[0];return`${rx(x)}${k&&!x.sec?`, ${k} kg`:''}`};
const filaEl=(id,on,t)=>`<div class="fila fe${on?'':' no'}"><button class="mf0" data-a="verE" data-v="${id}" aria-label="Ver cómo se hace ${E[id][0]}">${mini(id)}</button><button class="fe1" data-a="ele" data-v="${id}" aria-pressed="${on}"><span class="tx"><b>${E[id][0]}</b><small>${t}</small></span><span class="cq">${on?ico('ok'):ico('mas')}</span></button></div>`;
/* Ejercicio de tu entreno: tocarlo muestra cómo se hace, la X lo elimina. */
const filaQ=(id,t)=>`<div class="fila fe"><button class="fev" data-a="verE" data-v="${id}">${mini(id)}<span class="tx"><b>${E[id][0]}</b><small>${t}</small></span></button><button class="x" data-a="ele" data-v="${id}" aria-label="Eliminar ${E[id][0]}">${ico('x')}</button></div>`;
/* Hoy toca descanso y no elegiste otra cosa: devuelve el día de la próxima sesión. */
const descH=o=>{if(o.ms||o.v!=null)return'';if(o.ta)return o.ta.hoy?'':o.ta.d;if(eligeH().includes('gym'))return'';const x=semP().esta.find(q=>q.d==day0());return x&&!x.k&&!x.ya&&sigE()?.d||''};
/* Una sugerencia por músculo del día: primero lo que ya conoces, luego máquinas. */
function sugE(o,xs){const ya=new Set([...o.d.xs,...xs].map(x=>x.id)),gs=[...new Set(o.d.xs.map(x=>x.id.slice(0,2)))];return gs.map(g=>{const f=new Set([...ya].map(fot)),p=porTipo(pool(g)).filter(k=>!ya.has(k)&&k!='la2'),z=p.filter(k=>!f.has(fot(k))),q=z.length?z:p;return q.find(k=>S.last[k])||q[0]}).filter(Boolean).slice(0,6)}
/* Paso 1: marcas músculos. */
const ESTG={can:'Trabajado hace poco',par:'Tienes partido cerca'};
function vGen(){const est=estM(day0()),n=eL.length;return`${volver('hoy','Hoy')}<h1 class="tt">Arma tu entreno</h1><p class="m">Marca qué quieres trabajar. Yo pongo los ejercicios, las series y los pesos.</p><div class="gmu" role="group" aria-label="Músculos">${MSE().map(m=>`<button data-a="elmu" data-v="${m}" aria-pressed="${eL.includes(m)}"><b>${nomM(m)}</b>${ESTG[est[m]]?`<small>${ESTG[est[m]]}</small>`:''}</button>`).join('')}</div><div class="fijo"><button class="p full" data-a="gen" ${n?'':'disabled'}>${n?'Generar entrenamiento':'Marca al menos uno'}</button></div>`}
/* Paso 2, o el día que te toca: la lista lista para empezar. */
function vPre(){if(S.cur)return`${volver('hoy','Hoy')}<h1 class="tt">Mi entreno</h1><p class="note">Ya tienes una sesión abierta. Ahí puedes cambiar o agregar ejercicios.</p><button class="p full" data-a="tab" data-v="hoy">Ir a mi sesión</button>`;
if(eE)return vGen();
const o=baseE(),sm=o.ms||[],d=diaEl(o),pl=plan(),rec=sm.filter(m=>musH()[m]?.d>=addD(day0(),-1)),sp=(sm.some(m=>PIEM.includes(m))||o.v!=null&&d.pier)&&sinPierna(),n=d.xs.length,on=new Set(d.xs.map(x=>x.id)),su=[...sugE(o,d.xs),...o.d.xs.filter(x=>!on.has(x.id)).map(x=>x.id)],mx=S.p.mins-carMin(),pasa=d.min>mx+10,tc=toca(pl),ca=o.z&&(o.z.q.length||o.z.m.length),fi=o.vi?.length?null:fijE(o.d),gu=!!n&&(o.vi?.length?true:!igE(o.z||{q:[],m:[]},fi||{q:[],m:[]})),ult=k=>S.last[k]?`Última vez: ${n1(Math.max(...S.last[k].s.map(s=>s[0])))} kg`:'';
return`${volver('hoy','Hoy')}<h1 class="tt" id="ent">${d.n}</h1><p class="m">${sm.length?'Generado con los músculos que marcaste.':descH(o)?`Hoy te toca descanso. Esto sigue ${cuando(descH(o)).toLowerCase()}, o hazlo hoy si quieres.`:'Es lo que te toca hoy.'}</p><div class="dos geb">${sm.length?`<button data-a="gen" data-v="otra">Otra versión</button><button data-a="elm" data-v="m">Otros músculos</button>`:`<button class="solo" data-a="elm" data-v="m">Generar por músculos</button>`}</div>
${rec.length?`<p class="note"><b>${yM(rec.map((m,i)=>i?nomM(m).toLowerCase():nomM(m)))}:</b> lo trabajaste hoy o ayer. Mejor deja pasar un día, o hazlo suave.</p>`:''}${sp?`<p class="note"><b>${sp}.</b> Deja la pierna para otro día o hazla suave.</p>`:''}${pasa?`<p class="note">Van unos ${d.min} minutos y tú tienes ${mx} para las pesas. Quita alguno o hazlo con calma.</p>`:''}
<section class="card" id="elis">${d.xs.map(x=>filaQ(x.id,lbE(x)+(o.d.xs.some(q=>q.id==x.id)?'':'. Lo pusiste tú'))).join('')||'<p class="m">Eliminaste todos. Agrega uno abajo o vuelve a lo que te sugerí.</p>'}</section><p class="m">Toca un ejercicio para ver cómo se hace. Con la X lo eliminas.</p>
${gu?`<button class="full cbm" data-a="elf">${ca||o.vi?.length?'Que salga así siempre':'Olvidar mis cambios guardados'}</button>`:fi?'<p class="cons">Guardado: este día te sale así cada vez.</p>':''}${ca?'<button class="full cbm" data-a="ele0">Volver a lo que me sugieres</button>':''}
<details class="card" id="eot"><summary>Agregar otro ejercicio</summary><div id="sug">${su.map(k=>filaEl(k,false,`${GRUPOS[k.slice(0,2)]}. ${ult(k)||nomT(k)}`)).join('')}</div><h3 class="sep">Buscar por músculo</h3>${gruposE(eG,'eleg')}<div id="ebu">${eG?corta(porTipo(poolM(eG)),k=>filaEl(k,on.has(k),`${ult(k)?ult(k)+'. ':''}${nomT(k)}`),'mas-e'):''}</div></details>
${sm.length?'<button class="full cbm" data-a="elm" data-v="">Volver a lo que me toca hoy</button>':`<details class="card" id="eod"><summary>Hacer otro día de mi rutina</summary><div class="ch">${pl.map((q,i)=>`<button data-a="eled" data-v="${i}" aria-pressed="${o.v==i||o.v==null&&!o.ta&&tc.i==i}">${q.n}</button>`).join('')}</div>${o.v!=null?'<button class="full sep" data-a="eled" data-v="">Volver al que me toca hoy</button>':''}</details>`}
<div class="fijo"><button class="p full" data-a="start" ${n?'':'disabled'}>${n?`Empezar: ${n} ${n==1?'ejercicio':'ejercicios'}, ${d.min} min`:'Elige al menos uno'}</button></div>`}
const AEL={
elv:()=>{eE=false;tab='pre';render(1)},
elm:b=>{eE=b.v=='m';eL=eE&&S.sel?.d==day0()&&S.sel.ms||[];if(!eE&&S.sel?.ms)S.sel=null;tab='pre';save();render(1)},
elmu:b=>{eL=MSE().filter(m=>eL.includes(m)!=(m==b.v));eE=true;render()},
gen:b=>{const a=S.sel?.d==day0()&&S.sel.ms?S.sel:null,otra=b?.v=='otra'&&a,ms=otra?a.ms:eL;if(!ms.length)return;let vi=[];
if(otra){const v0=a.vi||[],ya=genM(ms,v0).xs.map(x=>x.id);vi=[...new Set([...v0,...ya])];const nu=genM(ms,vi).xs.map(x=>x.id);if(nu.every(k=>vi.includes(k)))vi=[]}
const D=genM(ms,vi),f=vi.length?null:fijE(D);S.sel={d:day0(),b:claM(ms,vi),v:null,q:[...(f?.q||[])],m:[...(f?.m||[])],ms:[...ms],vi};eE=false;tab='pre';save();render(1)},
ele:b=>{const o=baseE(),z=selE(o),k=b.v;if(!exOk(k))return;const L=o.d.xs.some(x=>x.id==k)?z.q:z.m,i=L.indexOf(k);const a=JSON.stringify(S.sel),q=diaEl(baseE()).xs.some(x=>x.id==k);if(i<0){if(L==z.m&&z.m.length>=12)return;L.push(k)}else L.splice(i,1);save();render();if(q)deshacer('Eliminado: '+E[k][0].toLowerCase(),()=>{S.sel=limpiaSel(JSON.parse(a))})},
ele0:()=>{const o=baseE();S.sel={d:day0(),b:o.b,v:o.v,q:[],m:[],...(o.ms?{ms:o.ms,vi:o.vi}:{})};save();render()},
elf:()=>{const o=baseE();let z=o.z||{q:[],m:[]};const n=o.d.n,a=S.fij[n];if(o.vi?.length){const B=genM(o.ms).xs.map(x=>x.id),Y=diaEl(o).xs.map(x=>x.id);z={q:B.filter(k=>!Y.includes(k)),m:Y.filter(k=>!B.includes(k)).slice(0,12)};S.sel={d:day0(),b:claM(o.ms),v:null,q:[...z.q],m:[...z.m],ms:o.ms,vi:[]}}if(z.q.length||z.m.length)S.fij[n]={q:[...z.q],m:[...z.m]};else delete S.fij[n];deshacer(S.fij[n]?'Guardado para siempre':'Cambios olvidados',()=>{if(a)S.fij[n]=a;else delete S.fij[n]});save();render()},
eleg:b=>{eG=eG==b.v?'':b.v;render()},
eled:b=>{const v=b.v===''?null:+b.v,d=v==null?null:plan()[v];S.sel=d?{d:day0(),b:v+d.n,v,q:[...(fijE(d)?.q||[])],m:[...(fijE(d)?.m||[])]}:null;save();render(1)}};
