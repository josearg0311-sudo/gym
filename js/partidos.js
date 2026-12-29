/* ---------- Partidos: calendario y día de pierna ----------
   S.par = {sem:{día de la semana: deporte}, f:{fecha: deporte}, no:[fechas en que no se juega]} */
const DEP=['futbol','futfun','basquet','voley','otro'],DIAS=['lunes','martes','miércoles','jueves','viernes','sábado','domingo'];
const partido=d=>S.par.f[d]||(!S.par.no.includes(d)&&S.par.sem[dow(d)])||'';
const cuando=d=>d==day0()?'Hoy':d==addD(day0(),1)?'Mañana':nice(d).replace(/^./,c=>c.toUpperCase());
const proximos=(n=6)=>{const o=[];for(let i=0;i<120&&o.length<n;i++){const d=addD(day0(),i),a=partido(d);if(a)o.push([d,a])}return o};
/* Por qué hoy no conviene hacer pierna; vacío si no hay problema. */
function sinPierna(){const h=day0();return partido(h)?'Hoy juegas':partido(addD(h,1))?'Mañana juegas':partido(addD(h,-1))?'Ayer jugaste':piernasCansadas()?'Tus piernas ya trabajaron fuerte':''}
/* Día que toca. Si es de pierna y hay partido cerca, adelanta el siguiente que no lo sea; la pierna queda pendiente.
   Solo empieza la vuelta siguiente si no hay otro día adelantado, para no repetir torso sin hacer pierna. */
function toca(pl=plan()){const n=pl.length,i=S.next%n,por=sinPierna();if(!pl[i].pier||!por||S.fz==pl[i].k)return{i,por:pl[i].pier?'':por};
for(let j=1;j<n;j++){const q=(i+j)%n;if(q<i&&S.ade.length)break;if(!pl[q].pier&&!S.ade.includes(pl[q].k))return{i:q,por,mov:pl[i].n}}return{i,por,espera:1}}
/* Al terminar un día: si se adelantó, el que tocaba sigue pendiente y este no se repite. */
function avanza(k,pl=plan()){const n=pl.length;S.fz='';if(pl[S.next%n].k!=k){if(!S.ade.includes(k))S.ade.push(k);return}
S.next=(S.next+1)%n;for(let j=0;j<n&&S.ade.includes(pl[S.next].k);j++){S.ade=S.ade.filter(x=>x!=pl[S.next].k);S.next=(S.next+1)%n}}
let Fp={a:'futbol',d:''};
function vPart(){const l=proximos();return`${volver('hoy','Hoy')}<h1 class="tt">Tus partidos</h1><p class="m">Si juegas hoy, mañana o jugaste ayer, la app adelanta otro día y deja la pierna para después.</p>
<section class="card"><fieldset class="ch"><legend>¿Qué juegas?</legend>${DEP.map(k=>`<button type="button" data-a="para" data-v="${k}" aria-pressed="${Fp.a==k}">${k=='otro'?'Otro deporte':ACT[k][0]}</button>`).join('')}</fieldset>
<fieldset class="ch"><legend>Días fijos de cada semana</legend>${DIAS.map((n,i)=>`<button type="button" data-a="parsem" data-v="${i}" aria-pressed="${!!S.par.sem[i]}">${n.replace(/^./,c=>c.toUpperCase())}</button>`).join('')}</fieldset>
<label class="f"><span>O una fecha suelta</span><input type="date" id="pd" min="${day0()}" value="${isDate(Fp.d)&&Fp.d>=day0()?Fp.d:addD(day0(),1)}"></label><p id="pe" class="err" role="alert"></p><button class="p full" data-a="parok">Agregar partido</button></section>
<h2>Próximos</h2><section class="card">${l.map(([d,a])=>`<div class="fila"><span class="ic">${ico('act')}</span><span class="tx"><b>${cuando(d)}</b><small>${ACT[a][0]}${S.par.f[d]?'':', fijo'}</small></span><button class="x" data-a="parno" data-v="${d}" aria-label="Ese día no juego: ${cuando(d)}">${ico('x')}</button></div>`).join('')||'<p class="m">Todavía no hay partidos.</p>'}</section>${l.length?'<p class="m">La X quita solo ese día. Para quitar un día fijo, tócalo arriba.</p>':''}${vFut()}`}
/* Fila en Hoy: partido de hoy para anotar, o el próximo. */
function filaPart(){const h=day0(),a=partido(h),l=proximos(1)[0],ya=(S.act[h]||[]).some(x=>x.a==a);
return a&&!ya?`<section class="card"><div class="fila"><span class="mini hecho k">${ico('act')}</span><span class="tx"><b>Hoy juegas</b><small>${ACT[a][0]}</small></span></div><button class="p full" data-a="jugue" data-v="${a}">Ya jugué, anotar</button><div class="dos sep"><button data-a="cal" data-v="futbol">Calentar</button><button data-a="tab" data-v="part">Partidos</button></div></section>`
:`<button class="fila sola" data-a="tab" data-v="part"><span class="mini hecho k">${ico('act')}</span><span class="tx"><b>${l&&l[0]!=h?'Próximo partido':'Tus partidos'}</b><small>${l&&l[0]!=h?`${cuando(l[0])}, ${ACT[l[1]][0].toLowerCase()}`:l?'Hoy ya jugaste. Cuenta cómo les fue':'Ponlos y la app mueve tu día de pierna'}</small></span>${ico('ir')}</button>`}

/* ---------- Récords: se calculan del historial ----------
   Peso: más kilos que nunca. Fuerza: mejor combinación de kilos y repeticiones. Sin kilos: más repeticiones o segundos. */
const mejor=s=>s.reduce((a,q)=>!a||q[0]>a[0]||q[0]==a[0]&&q[1]>a[1]?q:a,null);
const sumaRec=(r,id,s,d)=>{const v=s.filter(q=>q[1]>0);if(!v.length||AY(id)||id.startsWith('es'))return null;const o=r[id],kg=!SEG.includes(id)&&v.some(q=>q[0]>0),m=kg?mejor(v):v.reduce((a,q)=>q[1]>a[1]?q:a),f=kg?v.reduce((a,q)=>e1([q])>e1([a])?q:a):m;let t='',q=m;
if(o){if(kg&&m[0]>(o.m[0]||0))t='peso';else if(kg&&e1([f])>e1([o.f])*1.001){t='fuerza';q=f}else if(!kg&&!o.kg&&m[1]>o.m[1])t='reps'}
const n=r[id]={kg:kg||!!o?.kg,m:o&&(kg?mejor([o.m,m]):o.kg||o.m[1]>=m[1]?o.m:m)||m,f:o?(kg&&e1([f])>e1([o.f])?f:!kg&&!o.kg?(o.m[1]>=m[1]?o.m:m):o.f):f,d:!o||t?d:o.d,n:(o?.n||0)+1};return t?{id,t,q,a:o.m}:null};
const records=()=>una('re',buscaRec);
function buscaRec(){const r={},hoy=[],todos=[];for(const l of S.log)for(const[id,s]of l.x){const z=sumaRec(r,id,s,l.d);if(z){todos.push({...z,d:l.d});if(l.d==day0())hoy.push(z)}}return{r,hoy,todos}}
const txRec=(id,q)=>SEG.includes(id)?`${q[1]} s`:q[0]>0?`${n1(q[0])} kg x ${q[1]}`:`${q[1]} repeticiones`;
/* Récord en vivo: compara lo que llevas marcado con todo lo anterior. */
const recVivo=(id,s)=>{const v=s.filter(q=>q[2]).map(q=>[pt(q[0]),pt(q[1])]);if(!v.length)return null;const{r}=records();return r[id]?sumaRec({[id]:r[id]},id,v,day0()):null};
const placa=(id,z)=>`<p class="rec">${ico('copa')}<span><b>Nuevo récord${z.t=='peso'?' de peso':z.t=='fuerza'?' de fuerza':''}</b><br>${txRec(id,z.q)}. Antes: ${txRec(id,z.a)}.</span></p>`;
const listaRec=()=>Object.entries(records().r).filter(([id])=>E[id]).sort((a,b)=>a[1].d<b[1].d?1:a[1].d>b[1].d?-1:b[1].n-a[1].n);
const filaRec=([id,x])=>`<div class="fila">${mini(id)}<span class="tx"><b>${E[id][0]}</b><small>${mayu(nice(x.d))}${x.kg&&(x.f[0]!=x.m[0]||x.f[1]!=x.m[1])?`. Mejor serie: ${txRec(id,x.f)}`:''}</small></span><span class="nu">${x.kg?n1(x.m[0]):x.m[1]}<small>${x.kg?`kg x ${x.m[1]}`:SEG.includes(id)?'segundos':'reps'}</small></span></div>`;
const vRecAva=()=>{const l=listaRec();return`<h2>Tus récords</h2><section class="card">${l.length?l.slice(0,5).map(filaRec).join('')+(l.length>5?`<button class="full" data-a="tab" data-v="rec">Ver los ${l.length}</button>`:''):'<p class="m">Salen solos con los pesos que anotas en cada sesión.</p>'}</section>`};
const vRec=()=>`${volver('avance','Avance')}<h1 class="tt">Tus récords</h1><p class="m">Primero los más recientes. La primera vez en una máquina es tu punto de partida.</p><section class="card">${listaRec().map(filaRec).join('')||'<p class="m">Todavía no hay sesiones.</p>'}</section>`;
const APa={
para:b=>{Fp.a=b.v;render()},
parsem:b=>{const s=S.par.sem;if(s[b.v])delete s[b.v];else{s[b.v]=Fp.a;S.par.no=S.par.no.filter(d=>dow(d)!=b.v)}save();render()},
parok:()=>{const d=$('#pd').value;if(!isDate(d)||d<day0()){$('#pe').textContent='Elige una fecha desde hoy.';return}S.par.f[d]=Fp.a;S.par.no=S.par.no.filter(x=>x!=d);Fp.d='';save();render()},
parno:b=>{delete S.par.f[b.v];if(S.par.sem[dow(b.v)])S.par.no.push(b.v);save();render()},
jugue:b=>{Fa={...nuevaAct(),a:b.v};tab='act';render(1)}};
