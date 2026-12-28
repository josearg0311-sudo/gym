/* ---------- Tu semana: reparte gym, partidos, pesa rusa y descanso, y se rehace si algo cambia ---------- */
const gymD=w=>new Set(S.log.filter(l=>l.d>=w&&l.d<=addD(w,6)).map(l=>l.d));
const puedeG=d=>!S.dg.length||S.dg.includes(dow(d));
/* Qué día de rutina toca en una fecha, con el mismo criterio que usa Hoy. */
function eligeP(st,d,pl){const n=pl.length,i=st.next%n,cerca=partido(d)||partido(addD(d,1))||partido(addD(d,-1))||(d==day0()&&sinPierna());if(!pl[i].pier||!cerca||(d==day0()&&S.fz==pl[i].k))return{i};
for(let j=1;j<n;j++){const q=(i+j)%n;if(q<i&&st.ade.length)break;if(!pl[q].pier&&!st.ade.includes(pl[q].k))return{i:q,mov:pl[i].n}}return{i,mal:partido(d)||partido(addD(d,1))?2:1}}
function sigueP(st,k,pl){const n=pl.length;if(pl[st.next%n].k!=k){if(!st.ade.includes(k))st.ade.push(k);return}st.next=(st.next+1)%n;for(let j=0;j<n&&st.ade.includes(pl[st.next].k);j++){st.ade=st.ade.filter(x=>x!=pl[st.next].k);st.next=(st.next+1)%n}}
const zona=x=>/^full/.test(x.k)?'c':x.pier?'p':'t';
/* Prueba todas las formas de repartir los días que quedan y se queda con la mejor. */
function mejorS(ds,meta,st0,pl,ult,seg0){const n=ds.length,h=day0(),tope=S.p.days>5?6:3;let best=null;for(let b=0;b<1<<n;b++){const st={next:st0.next,ade:[...st0.ade]},r=[];let c=0,g=0,seg=seg0,pre=ult;
for(let i=0;i<n;i++){const d=ds[i],p=partido(d),si=b>>i&1;if(si){g++;const e=eligeP(st,d,pl),x=pl[e.i];if(e.mal)c+=e.mal*65;if(e.mov)c+=6;if(p)c+=32;if(!puedeG(d))c+=130;const z=zona(x);if(pre==z)c+=z=='p'?32:22;else if(pre=='c'||z=='c'&&pre)c+=10;pre=z;sigueP(st,x.k,pl);r.push({d,k:x.k,n:x.n,min:x.min,mov:e.mov,mal:e.mal,p});c+=i*.15}else{pre='';r.push({d,p})}
if(d==h){const l=diaH().filter(k=>k!='lib');if(l.length&&l.includes('gym')!=!!si)c+=500;if(sugM()&&si&&!l.length)c+=5}
if(si||p)seg++;else seg=0;if(seg>tope)c+=48;if(seg>6)c+=80}
c+=Math.abs(meta-g)*(g<meta?90:200);if(!best||c<best.c)best={c,r,st,g,pre,seg}}return best}
let SP0={};
const semP=()=>{const k=VN+day0();if(SP0.k!=k)SP0={k,v:armaSem()};return SP0.v};
function armaSem(){const pl=plan(),h=day0(),w=monday(),hechos=gymD(w),yaHoy=hechos.has(h),st={next:S.next,ade:[...S.ade]},ds=diasS(w).filter(d=>d>h||d==h&&!yaHoy),ayer=addD(h,yaHoy?0:-1),ul=[...S.log].reverse().find(l=>l.d==ayer),dk=ul&&pl.find(x=>x.k==ul.k);
let seg=0;for(let d=ayer;seg<7&&nSes(d)>0;d=addD(d,-1))seg++;const meta=Math.max(0,S.p.days-hechos.size),a=mejorS(ds,meta,st,pl,dk?zona(dk):'',seg);
const nx=Array.from({length:7},(_,i)=>addD(w,7+i)),b=mejorS(nx,+S.p.days,a.st,pl,a.pre,a.seg);
return{w,hechos,meta,entra:a.g,esta:diasS(w).map(d=>a.r.find(x=>x.d==d)||{d,ya:1,p:partido(d)}),sig:b.r}}
/* ---------- Músculos: lo hecho esta semana contra tu plan ---------- */
const MKB={pierna:{Cuádriceps:.5,Glúteos:.25},cadera:{Glúteos:.5,Femorales:.25},jalar:{Espalda:.5,Bíceps:.25},empuje:{Hombros:.25,Pecho:.25,Tríceps:.25},core:{Core:.5}};
const musH=()=>una('mh',()=>{const w=monday(),v={},pon=(m,n,d)=>{const z=v[m]=v[m]||{n:0,d:''};z.n+=n;if(d>z.d)z.d=d};for(const l of S.log)if(l.d>=addD(w,-7))for(const[id,s]of l.x)for(const[m,f]of Object.entries(MU[id.slice(0,2)]||{}))pon(m,l.d>=w?s.length*f:0,f==1?l.d:'');
for(const l of S.kb.log)if(l.d>=addD(w,-7))for(const k of l.x)for(const[m,f]of Object.entries(MKB[KB[k][4]]))pon(m,l.d>=w?f*Math.max(1,Math.round(l.min/6)):0,f==.5?l.d:'');return v});
const faltaM=()=>{const v=volumen(),h=musH();return Object.entries(v).filter(([m])=>m!='Core'&&m!='Aductores').map(([m,n])=>({m,n:Math.round(n),h:h[m]?.n||0,d:h[m]?.d||'',f:Math.min(1,(h[m]?.n||0)/n)}))};
/* Rutina de pesa rusa según lo que menos has trabajado y tus partidos. */
function recK(){const F=faltaM(),av=L=>F.filter(x=>L.includes(x.m)).reduce((a,x)=>a+x.f,0)/L.length,h=day0();if(sugM())return['sua','porque dormiste poco o tienes poca energía'];const pier=av(['Cuádriceps','Glúteos','Femorales']),tor=av(['Espalda','Pecho','Hombros']);if(sinPierna())return['tor','porque tienes partido cerca o las piernas cansadas'];
const sp=semP(),Z=[h,addD(h,1)].map(d=>[...sp.esta,...sp.sig].find(x=>x.d==d)).filter(x=>x?.k&&!x.ya).map(x=>zona(plan().find(p=>p.k==x.k))),toP=Z.some(z=>z!='t'),toT=Z.some(z=>z!='p'),hz=m=>F.some(x=>m.includes(x.m)&&x.d>=addD(h,-1))||(m.includes('Glúteos')?toP:toT);if(pier<=tor&&!hz(['Cuádriceps','Glúteos']))return['pie','porque es lo que menos has trabajado esta semana'];if(!hz(['Espalda','Hombros','Pecho']))return['tor','porque es lo que menos has trabajado esta semana'];return['cor','para no cansar lo que entrenas hoy o mañana']}
/* ---------- Pantallas ---------- */
const cortoS=n=>n.split(':')[0].replace('Cuerpo completo','Completo'),nomD=d=>DIAS[dow(d)].replace(/^./,c=>c.toUpperCase());
const tipoS=x=>{const a=diasA()[x.d];if(x.d<day0()||x.ya){return a?{i:'ok',c:'he',t:a.has('gym')?'Gym hecho':a.has('dep')?'Deporte hecho':'Pesa rusa hecha'}:{i:'',c:'',t:x.d<day0()?'Sin entreno':'Descanso'}}
return x.k?{i:'gym',c:'gy',t:cortoS(x.n)+(x.p?' y '+ACT[x.p][0].toLowerCase():'')}:x.p?{i:'act',c:'pa',t:ACT[x.p][0]}:{i:'hoja',c:'',t:'Descanso'}};
function fraseS(){const s=semP(),h=day0(),x=s.esta.find(q=>q.d==h),y=[...s.esta,...s.sig].find(q=>q.d==addD(h,1)),fal=s.meta-s.entra,t=q=>tipoS(q).t;return`${x.ya?'Hoy ya cumpliste.':`<b>Hoy: ${t(x)}.</b>`} Mañana: ${t(y).replace(/^./,q=>q.toLowerCase())}.${fal>0?` Esta semana entran ${s.entra} de las ${s.meta} sesiones que quedan. No las amontones: la rutina sigue la próxima.`:''}`}
const vSemH=()=>{const s=semP();return`<button class="card sem0" data-a="tab" data-v="sem"><span class="cab"><b>Tu semana</b>${ico('ir')}</span><span class="s7">${s.esta.map(x=>{const t=tipoS(x);return`<span class="${t.c}${x.d==day0()?' hy':''}"><small>${nomD(x.d)[0]}</small><i>${t.i?ico(t.i):''}</i></span>`}).join('')}</span><span class="fr">${fraseS()}</span></button>`};
const filaS=x=>{const t=tipoS(x),h=day0();return`<div class="fila"><span class="mini hecho ${t.c=='he'?'':'k'}">${t.i?ico(t.i):''}</span><span class="tx"><b>${x.d==h?'Hoy':nomD(x.d)}</b><small>${t.t}${x.k&&x.d>=h&&!x.ya?`, unos ${x.min} min`:''}${x.mov?`. Va antes que ${cortoS(x.mov)} por tu partido`:''}${x.mal&&x.d>=h&&!x.ya?'. Suave, 2 series por ejercicio: juegas cerca':''}</small></span></div>`};
function vSem(){const s=semP(),F=faltaM().sort((a,b)=>a.f-b.f),h=day0(),[rk,rp]=recK();return`${volver('hoy','Hoy')}<h1 class="tt">Tu semana</h1><p>${fraseS()}</p>${semanaSuave()?'<p class="note"><b>Semana suave.</b> Vienes de 5 semanas fuertes: mismo peso y menos series.</p>':''}
<section class="card">${s.esta.map(filaS).join('')}</section><p class="m">Si faltas, juegas o cambias de idea, se reparte de nuevo sola. La pierna no cae junto a un partido.</p>
<section class="card"><fieldset class="ch"><legend>¿Qué días puedes ir al gym?</legend>${DIAS.map((n,i)=>`<button data-a="dgs" data-v="${i}" aria-pressed="${S.dg.includes(i)}">${n.replace(/^./,c=>c.toUpperCase())}</button>`).join('')}</fieldset><p class="m">${!S.dg.length?'Si no marcas ninguno, uso todos.':S.dg.length<S.p.days?`Marcaste ${S.dg.length} y tu rutina es de ${S.p.days} días. Marca más, o baja los días en Perfil.`:'Solo te pongo gym en esos días.'}</p><button class="full" data-a="tab" data-v="part">Mis partidos</button></section>
<h2>Tus músculos esta semana</h2><section class="card">${mapaM()}${F.map(x=>`<div class="mu"><span><b>${x.m}</b><small>${n1(Math.round(x.h*2)/2)} de ${x.n} series${x.d==h?'. Hoy':x.d==addD(h,-1)?'. Ayer':''}</small></span><div class="tr"><i class="${x.f>=1?'v':'r'}" style="width:${x.f*100}%"></i></div></div>`).join('')}<p class="m">Cuenta gym y pesa rusa. La pesa rusa vale menos porque el peso es menor. El fútbol cansa la pierna, pero no reemplaza sus series.</p></section>
<h2>Si hoy no vas al gym</h2><button class="fila sola" data-a="kbrec" data-v="${rk}"><span class="mini hecho k">${ico('rusa')}</span><span class="tx"><b>Pesa rusa: ${KBR[rk][0].toLowerCase()}</b><small>Te conviene ${rp}</small></span>${ico('ir')}</button>
<h2>La próxima semana</h2><section class="card">${s.sig.map(filaS).join('')}</section>`}
const AS={dgs:b=>{const i=+b.v;S.dg=S.dg.includes(i)?S.dg.filter(x=>x!=i):[...S.dg,i].sort();save();render()},kbrec:b=>{if(!S.kb.cur)S.kb.rut=b.v;save();tab='pesa';render(1)}};
