/* ---------- Mi entreno: ver lo que toca, quitar, agregar y recién empezar ---------- */
let eG='';
const limpiaSel=z=>isObj(z)&&isDate(z.d)&&typeof z.b=='string'?{d:z.d,b:z.b.slice(0,90),v:Number.isInteger(z.v)&&z.v>=0&&z.v<7?z.v:null,q:(Array.isArray(z.q)?z.q:[]).filter(exOk).slice(0,20),m:[...new Set(Array.isArray(z.m)?z.m:[])].filter(exOk).slice(0,12)}:null;
/* Lo que guardaste para siempre, por nombre de día. */
const limpiaFij=o=>Object.fromEntries(Object.entries(isObj(o)?o:{}).slice(0,40).map(([k,z])=>[k.slice(0,90),limpiaSel({...(isObj(z)?z:{}),d:day0(),b:'',v:null})]).filter(([k,z])=>k&&z&&(z.q.length||z.m.length)).map(([k,z])=>[k,{q:z.q,m:z.m}]));
const fijE=d=>Object.hasOwn(S.fij,d.n)?S.fij[d.n]:null;
const igE=(a,b)=>[...a.q].sort().join()==[...b.q].sort().join()&&[...a.m].sort().join()==[...b.m].sort().join();
/* Día base: el que elegiste para hoy o el que toca. */
function baseE(){const pl=plan(),z=S.sel?.d==day0()?S.sel:null,v=z&&z.v!=null&&pl[z.v]?z.v:null,ta=v==null?tocaA():null,d=ta||pl[v??toca(pl).i],b=(v??'')+d.n;return{d,ta,v,b,z:z&&z.b==b?z:fijE(d)}}
/* Ese día con tus cambios. */
function diaEl(o=baseE()){const{d,z}=o;if(!z)return d;const hay=new Set(d.xs.map(x=>x.id)),xs=[...d.xs.filter(x=>!z.q.includes(x.id)),...z.m.filter(k=>exOk(k)&&!hay.has(k)&&pool(k.slice(0,2)).includes(k)).map(xLibre)];if(!xs.length&&z===fijE(d))return d;return{...d,xs,min:minDia(xs)}}
const txFij=d=>{const z=fijE(d);if(!z)return'';const l=a=>a.map(k=>E[k][0]).join(', '),q=z.q.filter(k=>d.xs.some(x=>x.id==k)),m=z.m.filter(k=>exOk(k)&&!d.xs.some(x=>x.id==k));return q.length||m.length?`<p class="note"><b>Tu versión guardada.</b>${q.length?` Sin ${l(q)}.`:''}${m.length?` Con ${l(m)}.`:''}</p>`:''}
const selE=o=>{const c={d:day0(),b:o.b,v:o.v,q:[...(o.z?.q||[])],m:[...(o.z?.m||[])]};S.sel=c;return c};
const lbE=x=>{const k=vacias(x)[0]?.[0];return`${rx(x)}${k&&!x.sec?`, ${k} kg`:''}`};
const filaEl=(id,on,t)=>`<div class="fila fe${on?'':' no'}"><button class="mf0" data-a="verE" data-v="${id}" aria-label="Ver cómo se hace ${E[id][0]}">${mini(id)}</button><button class="fe1" data-a="ele" data-v="${id}" aria-pressed="${on}"><span class="tx"><b>${E[id][0]}</b><small>${t}</small></span><span class="cq">${on?ico('ok'):ico('mas')}</span></button></div>`;
/* Una sugerencia por músculo del día: primero lo que ya conoces, luego máquinas. */
function sugE(o,xs){const ya=new Set([...o.d.xs,...xs].map(x=>x.id)),gs=[...new Set(o.d.xs.map(x=>x.id.slice(0,2)))];return gs.map(g=>{const p=porTipo(pool(g)).filter(k=>!ya.has(k));return p.find(k=>S.last[k])||p[0]}).filter(Boolean).slice(0,6)}
function vPre(){if(S.cur)return`${volver('hoy','Hoy')}<h1 class="tt">Mi entreno</h1><p class="note">Ya tienes una sesión abierta. Ahí puedes cambiar o agregar ejercicios.</p><button class="p full" data-a="tab" data-v="hoy">Ir a mi sesión</button>`;
const o=baseE(),d=diaEl(o),pl=plan(),n=d.xs.length,on=new Set(d.xs.map(x=>x.id)),su=sugE(o,d.xs),mx=S.p.mins-carMin(),pasa=d.min>mx+10,tc=toca(pl),pier=o.v!=null&&d.pier&&sinPierna(),ca=o.z&&(o.z.q.length||o.z.m.length),fi=fijE(o.d),gu=!!n&&!igE(o.z||{q:[],m:[]},fi||{q:[],m:[]});
return`${volver('hoy','Hoy')}<h1 class="tt">Mi entreno</h1><section class="card"><h3>${d.n}</h3><p class="m">Toca un ejercicio para quitarlo o ponerlo. Toca la foto para ver cómo se hace.</p>${o.d.xs.map(x=>filaEl(x.id,on.has(x.id),lbE(x))).join('')}${d.xs.filter(x=>!o.d.xs.some(q=>q.id==x.id)).map(x=>filaEl(x.id,true,lbE(x)+'. Lo pusiste tú')).join('')}${gu?`<button class="full sep" data-a="elf">${ca?'Que salga así siempre':'Olvidar mis cambios guardados'}</button>`:fi?'<p class="cons">Guardado: este día te sale así cada vez.</p>':''}${ca?'<button class="full sep" data-a="ele0">Volver a lo que me sugieres</button>':''}</section>
${pier?`<p class="note"><b>${pier}.</b> Si haces pierna, que sea suave.</p>`:''}${pasa?`<p class="note">Van unos ${d.min} minutos y tú tienes ${mx} para las pesas. Quita alguno o hazlo con calma.</p>`:''}
${su.length?`<h2>También te sugiero</h2><section class="card">${su.map(k=>filaEl(k,false,`${GRUPOS[k.slice(0,2)]}. ${S.last[k]?`Última vez: ${n1(Math.max(...S.last[k].s.map(s=>s[0])))} kg`:nomT(k)}`)).join('')}</section>`:''}
<details class="card" id="eot"><summary>Buscar por músculo</summary>${eG?`<div class="cab"><h3>${GRUPOS[eG]}</h3><button data-a="eleg" data-v="${eG}">Otro músculo</button></div>`:gruposE(eG,'eleg')}${eG?porTipo(pool(eG)).map(k=>filaEl(k,on.has(k),`${S.last[k]?`Última vez: ${n1(Math.max(...S.last[k].s.map(s=>s[0])))} kg. `:''}${nomT(k)}`)).join(''):''}</details>
<details class="card"><summary>Hacer otro día de mi rutina</summary><div class="ch">${pl.map((q,i)=>`<button data-a="eled" data-v="${i}" aria-pressed="${o.v==i||o.v==null&&!o.ta&&tc.i==i}">${q.n}</button>`).join('')}</div>${o.v!=null?'<button class="full sep" data-a="eled" data-v="">Volver al que me toca hoy</button>':''}</details>
<div class="fijo"><button class="p full" data-a="start" ${n?'':'disabled'}>${n?`Empezar: ${n} ${n==1?'ejercicio':'ejercicios'}, ${d.min} min`:'Elige al menos uno'}</button></div>`}
const AEL={
ele:b=>{const o=baseE(),z=selE(o),k=b.v;if(!exOk(k))return;const L=o.d.xs.some(x=>x.id==k)?z.q:z.m,i=L.indexOf(k);if(i<0){if(L==z.m&&z.m.length>=12)return;L.push(k)}else L.splice(i,1);save();render()},
ele0:()=>{const o=baseE();S.sel={d:day0(),b:o.b,v:o.v,q:[],m:[]};save();render()},
elf:()=>{const o=baseE(),z=o.z||{q:[],m:[]},n=o.d.n,a=S.fij[n];if(z.q.length||z.m.length)S.fij[n]={q:[...z.q],m:[...z.m]};else delete S.fij[n];deshacer(S.fij[n]?'Guardado para siempre':'Cambios olvidados',()=>{if(a)S.fij[n]=a;else delete S.fij[n]});save();render()},
eleg:b=>{eG=eG==b.v?'':b.v;render()},
eled:b=>{const v=b.v===''?null:+b.v,d=v==null?null:plan()[v];S.sel=d?{d:day0(),b:v+d.n,v,q:[...(fijE(d)?.q||[])],m:[...(fijE(d)?.m||[])]}:null;save();render(1)}};
