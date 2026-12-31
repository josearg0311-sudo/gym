/* ---------- Avisos en el celular ----------
   El celular arma su lista de los próximos 7 días con tu plan y la sube a tu cuenta. El servidor solo mira la hora y la manda.
   Cada vez que anotas algo la lista se rehace: si ya entrenaste, hoy no te avisa. */
const KA='plan-gym-avisos',AVF='/functions/v1/gym-avisar',puedeAv=()=>'serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window;
let Av={on:0,ocu:0,m:'',h:'',t:0};{const g=leeL(KA);if(g?.on&&M&&g.uid==M.uid)Av.on=1}
const segD=(d,h)=>{const x=toD(d),[a,b]=h.split(':');x.setHours(+a,+b,0,0);return Math.round(x/1e3)};
function agendaAv(){if(!S.p)return[];const h=day0(),ya=Date.now()/1e3+60,R=recD().filter(x=>x[3]),sp=semP(),sem=[...sp.esta,...sp.sig],o=[];
for(let i=0;i<7;i++){const d=addD(h,i),e=S.eat[d]||{},hoy=!i;let ms=null;for(const[k,n,hh]of R){const t=segD(d,hh);if(t<ya)continue;let r=null;
if(k[0]=='c'&&/^c\d$/.test(k)){ms=ms||menu(dow(d),meta(d),e);const m=ms[+k[1]];if(!m||m.h||Object.values(e).some(x=>x.m==+k[1]))continue;r=[`Hora de tu ${n.toLowerCase()}`,m.none||!m.d?'Anota lo que comas.':`${m.d.n}, ${mil(m.k)} kcal.`]}
else if(k=='gym'){const x=sem.find(q=>q.d==d);if(!x||x.ya||hoy&&(S.cur||nSes(d)))continue;r=x.k?[`Hoy toca: ${cortoS(x.n).replace(/^./,c=>c.toLowerCase())}`,`Unos ${x.min} min.${x.mal?' Suave, juegas cerca.':x.p?' También juegas: haz el gym corto.':' Tu sesión ya está lista.'}`]:x.p?['Hoy juegas','Come algo con carbohidratos 2 o 3 horas antes y lleva agua.']:null}
else if(k=='agua'){const a=S.agua[d]||0,v=vasosD(d);if(hoy&&a>=v)continue;r=['Toma agua',hoy?`Vas ${a} de ${v} vasos.`:`Hoy son ${v} vasos.`]}
else if(k=='peso'){if(![0,3].includes(dow(d))||S.w.some(x=>x[0]==d))continue;r=['Toca pesarte','En ayunas y después del baño, para comparar bien.']}
else if(k=='fin'){if(hoy){const L=claves(d).filter(x=>!x.ok&&!x.libre),p=L.find(x=>x.c=='pro');if(!L.length)continue;r=!nCom(d)?['Cierra tu día','Hoy no anotaste comidas. Toma un minuto.']:p?[`${p.w.replace('Faltan','Te faltan')} de proteína`,'Mira en la app qué te conviene ahora.']:['Cierra tu día',`Te falta: ${yM(L.map(x=>x.t.toLowerCase()))}.`]}else r=['Cierra tu día','Mira qué te falta de tus claves.']}
if(r)o.push([t,k,limpio(r[0],80),limpio(r[1],200)])}}
// Si pasan 9 días sin abrir la app, un solo aviso y nada más.
if(R.length)o.push([segD(addD(h,9),'18:00'),'vuelve','Tu plan te espera','Retoma donde quedaste, sin culpa.']);
return o.sort((a,b)=>a[0]-b[0]).slice(0,150)}
const subAv=async()=>(await navigator.serviceWorker.ready).pushManager.getSubscription();
async function subeAv(s,forzar){const j=s.toJSON(),ag=agendaAv(),h=s.endpoint+JSON.stringify(ag);if(!forzar&&h==Av.h)return;await con('/rest/v1/gym_avisos?on_conflict=user_id,endpoint',{m:'POST',b:{user_id:M.uid,endpoint:s.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth,agenda:ag},pr:'resolution=merge-duplicates,return=minimal'});Av.h=h}
async function nuevaSub(){const g=await navigator.serviceWorker.ready,{llave}=await pide(AVF),u=Uint8Array.from(atob(llave.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));let s=await g.pushManager.getSubscription();
if(s){const a=s.options?.applicationServerKey,b=a&&new Uint8Array(a);if(!b||b.length!=u.length||b.some((v,i)=>v!=u[i])){await s.unsubscribe();s=null}}return s||g.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u})}
const ponAv=(on,m)=>{Av.on=on;Av.m=m||'';Av.h=on?Av.h:'';ponL(KA,on&&M?{on:1,uid:M.uid}:null);if(tab=='recs')render()};
async function activaAv(){if(Av.ocu)return;Av.ocu=1;let p;try{p=await Notification.requestPermission()}catch{p='denied'}if(p!='granted'){Av.ocu=0;return ponAv(0,p=='denied'?'':'No diste permiso. Toca otra vez y elige Permitir.')}
Av.m='Activando...';render();try{const s=await nuevaSub();await subeAv(s,1);ponAv(1,'Activados. Te mando uno de prueba.');await pruebaAv(1)}catch(e){ponAv(0,e?.c=='red'?'No hay internet. Prueba cuando tengas señal.':e?.c=='fuera'?'Tu sesión venció. Entra otra vez a tu cuenta.':'Tu celular no dejó activarlos. Prueba otra vez en un momento.')}finally{Av.ocu=0;if(tab=='recs')render()}}
async function pruebaAv(auto){const dice=m=>{Av.m=m;if(tab=='recs')render()};try{const s=await subAv();if(!s)throw 0;await subeAv(s,1);await con(AVF,{m:'POST',b:{endpoint:s.endpoint}});dice('Te mandé uno de prueba. Debe llegar en unos segundos.')}catch(e){dice(e?.s==429?'Espera unos segundos y prueba otra vez.':e?.c=='red'?'No hay internet. Prueba cuando tengas señal.':auto?'Activados, pero la prueba no salió. Toca Enviar prueba.':'No se pudo enviar. Desactívalos y vuelve a activarlos.')}}
/* Se apagan en este celular. Aunque la base no conteste, la dirección deja de servir. */
async function apagaAv(){const m=M;let s=null;try{s=await Promise.race([subAv(),new Promise(r=>setTimeout(()=>r(null),3e3))])}catch{}if(s){if(m&&!m.fin)await con(`/rest/v1/gym_avisos?user_id=eq.${m.uid}&endpoint=eq.${encodeURIComponent(s.endpoint)}`,{m:'DELETE'}).catch(()=>{});await s.unsubscribe().catch(()=>{})}ponAv(0)}
async function alDiaAv(){if(!Av.on||!M||M.fin||Av.ocu||!puedeAv())return;if(Notification.permission!='granted')return ponAv(0);try{let s=await subAv();if(!s)s=await nuevaSub();if(Av.on)await subeAv(s)}catch{}}
const luegoAv=(ms=5e3)=>{if(!Av.on)return;clearTimeout(Av.t);Av.t=setTimeout(alDiaAv,ms)};
/* Tus próximos entrenos se ven también en FOCO (misma cuenta). */
let puH='',puT=0;const proxG=()=>{if(!S.p)return[];const sp=semP(),h=day0();return[...sp.esta,...sp.sig].filter(x=>x.d>=h&&!x.ya&&(x.k||x.p)).slice(0,12).map(x=>({id:x.d,f:x.d,t:x.k?`Entreno: ${cortoS(x.n)}`:'Partido'}))};
async function alPuente(){if(!M||M.fin)return;try{const l=proxG(),h=M.uid+JSON.stringify(l);if(h==puH)return;await con('/rest/v1/puente_proximos?on_conflict=user_id,app',{m:'POST',b:{user_id:M.uid,app:'gym',lista:l,cambiado:new Date().toISOString()},pr:'resolution=merge-duplicates,return=minimal'});puH=h}catch{}}
const luegoPu=(ms=6e3)=>{clearTimeout(puT);puT=setTimeout(alPuente,ms)};luegoPu(5e3);document.addEventListener('visibilitychange',()=>{if(!document.hidden)luegoPu(3e3)});
{const f=alGuardar;alGuardar=()=>{f?.();luegoAv();luegoPu()}}
document.addEventListener('visibilitychange',()=>{if(Av.on){if(document.hidden){clearTimeout(Av.t);alDiaAv()}else luegoAv(2e3)}});luegoAv(4e3);
function vAvC(){const T='<h3>Avisos en este celular</h3>',b=(t,x)=>`<section class="card">${T}${t}${x||''}<p class="m" role="status">${Av.m}</p></section>`;
if(esIOS()&&!instalada())return b('<p>En iPhone funcionan solo con la app instalada. Ábrela en Safari, toca Compartir y luego Agregar a inicio.</p>');
if(!puedeAv())return b('<p>Este navegador no permite avisos. Usa el calendario, más abajo.</p>');
if(!M||M.fin)return b('<p>Necesitas entrar con tu cuenta para que lleguen con la app cerrada.</p>','<button class="p full" data-a="tab" data-v="cuenta">Entrar o crear mi cuenta</button>');
if(Notification.permission=='denied')return b('<p>Están bloqueados. Abre los ajustes de tu celular, busca Modo Bestia en Notificaciones y permítelas. Luego vuelve aquí.</p>');
return Av.on?b('<p><b class="cor">Activos.</b> Si ya cumpliste algo, no te lo recuerda.</p>','<div class="dos"><button data-a="avpr">Enviar prueba</button><button data-a="avno">Desactivar</button></div>'):b('<p>Te digo qué toca entrenar, qué comer y qué te falta, aunque la app esté cerrada.</p>','<button class="p full" data-a="avsi">Activar avisos</button>')}
const IRA=k=>/^c\d$/.test(k)?'comidas':k=='peso'?'avance':'hoy',irA=k=>{if(!S.p||typeof k!='string')return;$('#dg').open&&$('#dg').close();A.tab({v:IRA(k)})};
const AV={avsi:()=>activaAv(),avno:()=>apagaAv(),avpr:()=>pruebaAv()};
