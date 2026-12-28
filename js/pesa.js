/* ---------- Pesa rusa en casa: sesiones cortas con reloj ----------
   Va en su propio historial (S.kb): no llena discos ni cuenta como día de gym. */
const KKG=[4,6,8,10,12,14,16,18,20,24,28,32];
// minutos: [calentar (min), ejercicios, vueltas, estirar (min)]. Cada ejercicio dura 1 min y hay 1 min entre vueltas.
const KMIN={15:[3,3,3,1],20:[4,4,3,2],25:[4,4,4,2]};
const kbLista=g=>Object.keys(KB).filter(k=>KB[k][4]==g&&(KB[k][3]==0||(S.p.lvl==1&&!S.p.med))&&!S.p.pain.some(x=>KB[k][2].includes(x)));
/* Arma el circuito: alterna zonas entre sesiones y respeta tus molestias. */
function kbArmar(min=S.kb.min){const n=KMIN[min][1],s=S.kb.log.length,gs=s%2?['cadera','jalar','core','pierna','empuje']:['pierna','empuje','core','cadera','jalar'],x=[];
for(let v=0;x.length<n&&v<6;v++)for(const g of gs){const o=kbLista(g).filter(k=>!x.includes(k));if(o.length&&x.length<n)x.push(o[(s>>1)%o.length])}return x}
function kbFases(c){const[cal,,v,est]=KMIN[c.min],t=c.lvl?40:30,f=[{t:'cal',s:cal*60}];
for(let r=0;r<v;r++){c.x.forEach((k,i)=>{f.push({t:'tra',s:t,i,r});f.push({t:'des',s:60-t,i,r})});if(r<v-1)f.push({t:'vue',s:60,r})}f.push({t:'est',s:est*60});return f}
const kbSeg=c=>((c.p||Date.now())-c.t0)/1e3;
function kbAhora(c){let q=kbSeg(c);const f=kbFases(c);for(let i=0;i<f.length;i++){if(q<f[i].s)return{i,f:f[i],n:f[i+1],q:f[i].s-q,de:f.length};q-=f[i].s}return null}
const reloj=s=>{s=Math.ceil(s);return`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
const kbFoto=k=>KB[k][5]?pics({id:KB[k][5],nom:KB[k][0]}):'';
let kbT=0,kbF=-1,luz=null;
let quiereLuz=false,pideLuz=false;
async function despierta(si){quiereLuz=si;try{if(!si){const l=luz;luz=null;await l?.release();return}if(luz||pideLuz||document.hidden)return;pideLuz=true;const l=await navigator.wakeLock?.request('screen');pideLuz=false;if(!quiereLuz){await l?.release();return}luz=l||null;l?.addEventListener('release',()=>{if(luz==l)luz=null})}catch{pideLuz=false}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&quiereLuz)despierta(true)});
/* El reloj sale de la hora real, así no se atrasa si la pantalla se apaga. */
function kbCorre(){clearInterval(kbT);const c=S.kb.cur;if(!c||c.p){despierta(false);return}despierta(true);kbF=kbAhora(c)?.i??-1;
kbT=setInterval(()=>{const c=S.kb.cur;if(!c||c.p){clearInterval(kbT);return}const a=kbAhora(c);if(!a){kbFin();return}
if(a.i!=kbF){kbF=a.i;c.v=Date.now();save();try{navigator.vibrate?.(a.f.t=='tra'?[200,100,200]:300)}catch{}if(tab=='pesa')render()}else if($('#kbt'))$('#kbt').textContent=reloj(a.q)},250)}
function kbFin(){const c=S.kb.cur,tot=kbFases(c).reduce((a,x)=>a+x.s,0),m=Math.max(1,Math.round(Math.min(tot,kbSeg(c))/60));S.kb.log.push({d:c.d,kg:c.kg,min:m,x:c.x});agregaAct(c.d,{a:'rusa',m,i:c.lvl?1:0,k:kcalMet(ACT.rusa[1][c.lvl?1:0],m)});S.kb.cur=null;kbCorre();save();if(tab=='pesa')render(1)}
const kbTotal=()=>{const n=S.kb.log.filter(l=>l.d>=monday()).length;return`${n} esta semana, ${S.kb.log.length} en total`};
function vPesa(){const c=S.kb.cur;if(c){const a=kbAhora(c);if(a){const f=a.f,sig=a.n&&(a.n.t=='tra'?KB[c.x[a.n.i]][0]:a.n.t=='est'?'Estirar':a.n.t=='vue'?'Descanso entre vueltas':''),v=KMIN[c.min][2],k=f.t=='tra'?c.x[f.i]:null;
return`<h2>${c.p?'Sesión en pausa':'Pesa rusa, '+c.kg+' kg'}</h2><div class="kbr ${f.t=='tra'?'on':''}"><p>${{cal:'Calienta',tra:'Trabaja',des:'Descansa',vue:'Descansa y toma agua',est:'Estira suave'}[f.t]}${f.r!=null?`, vuelta ${f.r+1} de ${v}`:''}</p><b id="kbt" role="timer">${reloj(a.q)}</b><p>${k?KB[k][0]:sig?'Sigue: '+sig:''}</p></div>
<div class="ch"><button class="p" data-a="kbpausa">${c.p?'Seguir':'Pausa'}</button><button data-a="kbsalta">Saltar</button><button data-a="kbsale">${armed=='kb'?'Toca otra vez':kbSeg(c)>=300?'Terminar y guardar':'Descartar'}</button></div>
${f.t=='cal'?'<p>Mueve cadera, hombros y tobillos, haz sentadillas sin peso y marcha en el sitio.</p>':f.t=='est'?'<p>Estira cadera, piernas y espalda, respirando lento.</p>':''}${k?`${kbFoto(k)}<p>${KB[k][1]}</p>`:a.n?.t=='tra'?`${kbFoto(c.x[a.n.i])}<p>${KB[c.x[a.n.i]][1]}</p>`:''}<p class="m">Si algo te da un dolor punzante, para.</p>`}}
const x=kbArmar(),l=S.kb.log[S.kb.log.length-1],[,,v]=KMIN[S.kb.min];
return`${volver('hoy','Hoy')}<h1 class="tt">Pesa rusa en casa</h1><p class="m">No cuenta como día de gym. Al terminar se anota sola en tu actividad.</p>${S.p.med?'<p class="note">Marcaste una condición, medicación o embarazo. Pregunta a tu médico antes de hacer estas sesiones.</p>':''}${S.cur?'<p class="note">Termina primero tu sesión de gym.</p>':''}
<fieldset class="ch"><legend>Peso de tu pesa (kg)</legend>${KKG.map(k=>`<button type="button" data-a="kbkg" data-v="${k}" aria-pressed="${S.kb.kg==k}">${k}</button>`).join('')}</fieldset><p class="m">Usa una con la que hagas 12 repeticiones sin perder la postura.${l?` Última vez: ${l.kg} kg, ${l.min} min.`:''}</p>
<fieldset class="ch"><legend>Duración</legend>${Object.keys(KMIN).map(m=>`<button type="button" data-a="kbmin" data-v="${m}" aria-pressed="${S.kb.min==m}">${m} min</button>`).join('')}</fieldset>
<h3>Tu circuito: ${v} vueltas</h3><p>${S.p.lvl==1?'40 segundos de trabajo y 20 de descanso':'30 segundos de trabajo y 30 de descanso'} por ejercicio.</p>${S.p.pain.length?'<p class="note">Quité ejercicios que suelen cargar la zona que marcaste.</p>':''}${x.map((k,i)=>`<section class="card"><div class="exh"><span class="num">${i+1}</span><h3>${KB[k][0]}</h3></div>${kbFoto(k)}<p>${KB[k][1]}</p></section>`).join('')}
<p id="kbe" class="err" role="alert"></p><button class="p full" data-a="kbva" ${S.cur?'disabled':''}>Empezar</button>${S.kb.log.length?`<h2>Tus sesiones de pesa rusa</h2><p>${kbTotal()}.</p>`:''}`}
const vKbAva=()=>S.kb.log.length?`<h2>Pesa rusa en casa</h2><section class="card"><p>${kbTotal()}. No cuentan como día de gym.</p><details><summary>Últimas sesiones</summary>${[...S.kb.log].reverse().slice(0,12).map(l=>`<p><b>${nice(l.d)}:</b> ${l.kg} kg, ${l.min} min. ${l.x.map(k=>KB[k]?.[0]||k).join(', ')}.</p>`).join('')}</details></section>`:'';
const AK={
kbkg:b=>{S.kb.kg=+b.v;save();render()},kbmin:b=>{S.kb.min=+b.v;save();render()},
kbva:()=>{if(!S.kb.kg){$('#kbe').textContent='Elige el peso de tu pesa.';return}const t=Date.now();S.kb.cur={d:day0(),kg:S.kb.kg,min:S.kb.min,lvl:S.p.lvl,x:kbArmar(),t0:t,v:t,p:0};save();kbCorre();render(1)},
kbpausa:()=>{const c=S.kb.cur,t=Date.now();if(c.p){c.t0+=t-c.p;c.p=0;c.v=t}else c.p=t;save();kbCorre();render()},
kbsalta:()=>{const c=S.kb.cur,a=kbAhora(c);if(!a)return;c.t0-=a.q*1e3+5;if(!kbAhora(c)){kbFin();return}c.v=Date.now();save();kbCorre();render(1)},
kbsale:()=>{if(!arm('kb'))return;if(kbSeg(S.kb.cur)>=300){kbFin();return}S.kb.cur=null;save();kbCorre();render(1)}};
