/* ---------- Pesa rusa en casa: sesiones cortas con reloj ----------
   Va en su propio historial (S.kb): no llena discos ni cuenta como día de gym. */
const KKG=[4,6,8,10,12,14,16,18,20,24,28,32];
// minutos: [calentar (min), ejercicios, vueltas, estirar (min)]. Cada ejercicio dura 1 min y hay 1 min entre vueltas.
const KMIN={10:[2,3,2,1],15:[3,3,3,1],20:[4,4,3,2],25:[4,4,4,2],30:[4,4,5,2]};
/* Rutinas con nombre: [nombre, para qué sirve, ejercicios en orden de preferencia]. La variada cambia sola cada sesión. */
const KBR={var:['Variada','Todo el cuerpo. Cambia en cada sesión.',[]],
pie:['Piernas y glúteos','Fuerza de piernas para el gym y la cancha.',['k1','k3','k13','k16','k4','k2']],
tor:['Brazos y espalda','Empujes, remos y bíceps.',['k6','k8','k19','k9','k7','k17']],
cor:['Abdomen firme','Centro fuerte, con y sin pesa.',['k15','k11','k14','k12','k20','k10']],
que:['Quema rápida','Movimientos grandes que suben el pulso.',['k5','k18','k17','k13','k1','k14','k3']],
fut:['Para fútbol','Cadera, una pierna y equilibrio. No la hagas el día del partido.',['k16','k13','k5','k4','k12','k2','k3']],
sua:['Suave','Para volver o para un día cansado.',['k4','k10','k7','k3','k12','k2']]};
const rutK=()=>S.kb.rut||'var',ritK=()=>{const r=S.kb.rit||(S.p.lvl==1?40:30),m=rutK()=='sua'||S.p.med?30:S.p.lvl==1?45:40;return Math.min(r,m)};
const kbLista=g=>Object.keys(KB).filter(k=>KB[k][4]==g&&(KB[k][3]==0||(S.p.lvl==1&&!S.p.med))&&!S.p.pain.some(x=>KB[k][2].includes(x)));
/* Arma el circuito: alterna zonas entre sesiones y respeta tus molestias. */
function kbArmar(min=S.kb.min){const n=KMIN[min][1],s=S.kb.log.length,gs=s%2?['cadera','jalar','core','pierna','empuje']:['pierna','empuje','core','cadera','jalar'],x=[];
if(rutK()!='var'){const ok=Object.keys(KB).filter(k=>kbLista(KB[k][4]).includes(k)),L=KBR[rutK()][2].filter(k=>ok.includes(k)),q=S.kb.log.filter(l=>l.r==rutK()).length;for(let i=0;i<L.length&&x.length<n;i++)x.push(L[(i+(L.length>n?q:0))%L.length])}
for(let v=0;x.length<n&&v<6;v++)for(const g of gs){const o=kbLista(g).filter(k=>!x.includes(k));if(o.length&&x.length<n)x.push(o[(s>>1)%o.length])}return x}
function kbFases(c){const[cal,,v,est]=KMIN[c.min],t=c.tr||(c.lvl?40:30),f=[{t:'cal',s:cal*60}];
for(let r=0;r<v;r++){c.x.forEach((k,i)=>{f.push({t:'tra',s:t,i,r});f.push({t:'des',s:60-t,i,r})});if(r<v-1)f.push({t:'vue',s:60,r})}f.push({t:'est',s:est*60});return f}
/* Gasto del circuito: sube con el ritmo y con los kilos de tu pesa contra tu peso. */
const kbI=t=>t>=45?2:t>=40?1:0,kbK=(t,kg,m)=>kcalMet([5,7.5,8.6][kbI(t)]*Math.min(1.15,Math.max(.9,.85+.75*kg/weightNow())),m);
const kbSeg=c=>((c.p||Date.now())-c.t0)/1e3;
function kbAhora(c){let q=kbSeg(c);const f=kbFases(c);for(let i=0;i<f.length;i++){if(q<f[i].s)return{i,f:f[i],n:f[i+1],q:f[i].s-q,de:f.length};q-=f[i].s}return null}
const reloj=s=>{s=Math.ceil(s);return`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
const kbFoto=k=>KB[k][5]?pics({id:KB[k][5],nom:KB[k][0]}):'';
let kbQ=0,kbT=0,kbF=-1,luz=null;
let quiereLuz=false,pideLuz=false;
async function despierta(si){quiereLuz=si;try{if(!si){const l=luz;luz=null;await l?.release();return}if(luz||pideLuz||document.hidden)return;pideLuz=true;const l=await navigator.wakeLock?.request('screen');pideLuz=false;if(!quiereLuz){await l?.release();return}luz=l||null;l?.addEventListener('release',()=>{if(luz==l)luz=null})}catch{pideLuz=false}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&quiereLuz)despierta(true)});
/* El reloj sale de la hora real, así no se atrasa si la pantalla se apaga. */
function kbCorre(){clearInterval(kbT);const c=S.kb.cur;if(!c||c.p){despierta(false);return}despierta(true);kbF=kbAhora(c)?.i??-1;
kbT=setInterval(()=>{const c=S.kb.cur;if(!c||c.p){clearInterval(kbT);return}const a=kbAhora(c);if(!a){kbFin();return}
if(a.i!=kbF){kbF=a.i;c.v=Date.now();save();pita(1);try{navigator.vibrate?.(a.f.t=='tra'?[200,100,200]:300)}catch{}if(tab=='pesa')render()}else{const q=Math.ceil(a.q);if(q<4&&q!=kbQ&&a.f.s>5)pita();kbQ=q;if($('#kbt'))$('#kbt').textContent=reloj(a.q)}},250)}
function kbFin(){const c=S.kb.cur,tot=kbFases(c).reduce((a,x)=>a+x.s,0),m=Math.max(1,Math.round(Math.min(tot,kbSeg(c))/60));S.kb.log.push({d:c.d,kg:c.kg,min:m,x:c.x,...(c.rut?{r:c.rut}:{})});agregaAct(c.d,{a:'rusa',m,i:kbI(c.tr||(c.lvl?40:30)),k:kbK(c.tr||(c.lvl?40:30),c.kg,m)});S.kb.cur=null;kbCorre();save();if(tab=='pesa')render(1)}
const kbTotal=()=>{const n=S.kb.log.filter(l=>l.d>=monday()).length;return`${n} esta semana, ${S.kb.log.length} en total`};
function vPesa(){const c=S.kb.cur;if(c){const a=kbAhora(c);if(a){const f=a.f,sig=a.n&&(a.n.t=='tra'?KB[c.x[a.n.i]][0]:a.n.t=='est'?'Estirar':a.n.t=='vue'?'Descanso entre vueltas':''),v=KMIN[c.min][2],k=f.t=='tra'?c.x[f.i]:null;
return`<h2>${c.p?'Sesión en pausa':(c.rut&&c.rut!='var'?KBR[c.rut][0]:'Pesa rusa')+', '+c.kg+' kg'}</h2><div class="kbr ${f.t=='tra'?'on':''}"><p>${{cal:'Calienta',tra:'Trabaja',des:'Descansa',vue:'Descansa y toma agua',est:'Estira suave'}[f.t]}${f.r!=null?`, vuelta ${f.r+1} de ${v}`:''}</p><b id="kbt" role="timer">${reloj(a.q)}</b><p>${k?KB[k][0]:sig?'Sigue: '+sig:''}</p></div>
<div class="ch"><button class="p" data-a="kbpausa">${c.p?'Seguir':'Pausa'}</button><button data-a="kbsalta">Saltar</button><button data-a="kbsale">${armed=='kb'?'Toca otra vez':kbSeg(c)>=300?'Terminar y guardar':'Descartar'}</button></div>
${f.t=='cal'?'<p>Mueve cadera, hombros y tobillos, haz sentadillas sin peso y marcha en el sitio.</p>':f.t=='est'?'<p>Estira cadera, piernas y espalda, respirando lento.</p>':''}${k?`${kbFoto(k)}<p>${KB[k][1]}</p>`:a.n?.t=='tra'?`${kbFoto(c.x[a.n.i])}<p>${KB[c.x[a.n.i]][1]}</p>`:''}<p class="m">Si algo te da un dolor punzante, para.</p>`}}
const x=kbArmar(),l=S.kb.log[S.kb.log.length-1],[,,v]=KMIN[S.kb.min];
return`${volver('hoy','Hoy')}<h1 class="tt">Pesa rusa</h1><p class="m">Cuenta como entreno de tu semana y se anota sola. Tu rutina de gym sigue donde la dejaste.</p>${S.p.med?'<p class="note">Marcaste una condición, medicación o embarazo. Pregunta a tu médico antes de hacer estas sesiones.</p>':''}${S.cur?'<p class="note">Termina primero tu sesión de gym.</p>':''}
<fieldset class="ch"><legend>Peso de tu pesa (kg)</legend>${KKG.map(k=>`<button type="button" data-a="kbkg" data-v="${k}" aria-pressed="${S.kb.kg==k}">${k}</button>`).join('')}</fieldset><p class="m">Usa una con la que hagas 12 repeticiones sin perder la postura.${l?` Última vez: ${l.kg} kg, ${l.min} min.`:''}</p>
<fieldset class="ch"><legend>Duración</legend>${Object.keys(KMIN).map(m=>`<button type="button" data-a="kbmin" data-v="${m}" aria-pressed="${S.kb.min==m}">${m} min</button>`).join('')}</fieldset>
<fieldset class="ch"><legend>Ritmo</legend>${[[30,'Suave, 30 s'],[40,'Normal, 40 s'],[45,'Intenso, 45 s']].filter(([k])=>k<=(rutK()=='sua'||S.p.med?30:S.p.lvl==1?45:40)).map(([k,l])=>`<button type="button" data-a="kbrit" data-v="${k}" aria-pressed="${ritK()==k}">${l}</button>`).join('')}</fieldset>
<h2>Elige tu rutina</h2><div class="kru">${Object.entries(KBR).map(([k,r])=>{const f=k=='var'?'k1':r[2].find(q=>kbLista(KB[q][4]).includes(q)&&KB[q][5])||'k10';return`<button data-a="kbrut" data-v="${k}" aria-pressed="${rutK()==k}"><i style="background-image:url(ejer/${KB[f][5]}-m.webp)"></i><span class="tx"><b>${r[0]}</b><small>${r[1]}</small></span></button>`}).join('')}</div>${rutK()=='fut'&&(partido(day0())||partido(addD(day0(),1)))?'<p class="note">Tienes partido hoy o mañana. Mejor la suave, y guarda piernas.</p>':''}
<h3>${KBR[rutK()][0]}: ${v} vueltas</h3><p>${ritK()} segundos de trabajo y ${60-ritK()} de descanso por ejercicio. El reloj te lleva de uno a otro.${S.kb.kg?` Gastas unas <b>${kbK(ritK(),S.kb.kg,Math.round(kbFases({min:S.kb.min,x,tr:ritK()}).reduce((a,q)=>a+q.s,0)/60))} kcal</b>.`:''}</p>${vSon()}${S.p.pain.length?'<p class="note">Quité ejercicios que suelen cargar la zona que marcaste.</p>':''}${x.map((k,i)=>`<section class="card"><div class="exh"><span class="num">${i+1}</span><h3>${KB[k][0]}</h3></div>${kbFoto(k)}<p>${KB[k][1]}</p></section>`).join('')}
<p id="kbe" class="err" role="alert"></p><button class="p full" data-a="kbva" ${S.cur?'disabled':''}>Empezar</button>${S.kb.log.length?`<h2>Tus sesiones de pesa rusa</h2><p>${kbTotal()}.</p>`:''}`}
const vKbAva=()=>S.kb.log.length?`<h2>Pesa rusa</h2><section class="card"><p>${kbTotal()}.</p><details><summary>Últimas sesiones</summary>${[...S.kb.log].reverse().slice(0,12).map(l=>`<p><b>${nice(l.d)}:</b> ${l.kg} kg, ${l.min} min. ${l.x.map(k=>KB[k]?.[0]||k).join(', ')}.</p>`).join('')}</details></section>`:'';
const AK={
kbkg:b=>{S.kb.kg=+b.v;save();render()},kbmin:b=>{S.kb.min=+b.v;save();render()},
kbva:()=>{if(!S.kb.kg){$('#kbe').textContent='Elige el peso de tu pesa.';return}const t=Date.now();S.kb.cur={d:day0(),kg:S.kb.kg,min:S.kb.min,lvl:S.p.lvl,tr:ritK(),rut:rutK(),x:kbArmar(),t0:t,v:t,p:0};save();pita(1);kbCorre();render(1)},
kbrut:b=>{S.kb.rut=b.v;save();render()},kbrit:b=>{S.kb.rit=+b.v;save();render()},
kbpausa:()=>{const c=S.kb.cur,t=Date.now();if(c.p){c.t0+=t-c.p;c.p=0;c.v=t}else c.p=t;save();kbCorre();render()},
kbsalta:()=>{const c=S.kb.cur,a=kbAhora(c);if(!a)return;c.t0-=a.q*1e3+5;if(!kbAhora(c)){kbFin();return}c.v=Date.now();save();kbCorre();render(1)},
kbsale:()=>{if(!arm('kb'))return;if(kbSeg(S.kb.cur)>=300){kbFin();return}S.kb.cur=null;save();kbCorre();render(1)}};
