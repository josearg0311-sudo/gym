/* ---------- Reiniciar el progreso ----------
   Borra lo anotado y conserva lo que llenaste una vez: tus datos, alergias, molestias, gyms, rutinas y lo creado por ti. */
let reQ='todo';
const REI={todo:['Todo mi progreso',['Entrenos, pesos levantados y récords','Racha, nivel y medallas','Comidas anotadas y agua','Deporte, pasos y sueño','Historial de peso y medidas']],gym:['Solo el gym',['Entrenos y pesos levantados','Récords','Sesiones de pesa rusa','Los puntos y medallas que ganaste con eso']]},
REQ={todo:['Tus datos, tu objetivo y tu peso de hoy','Tus alergias y molestias','Tus gyms y las máquinas que marcaste','Tus rutinas, ejercicios, platos y notas','Tus fotos, partidos fijos y amigos'],gym:['Tus comidas, tu agua y tu peso','Tu fútbol, tus pasos y tu sueño','Tus datos, alergias y molestias','Tus gyms, rutinas, ejercicios y notas']};
function reinicia(q){const h=day0(),b=blank();Object.assign(S,{log:[],last:{},cur:null,next:0,ade:[],fz:'',elg:null,sel:null,card:null});S.kb.cur=null;S.kb.log=[];delete S.dia[h];
// Lo que sumó cada sesión de gym o pesa rusa se va con ella. Fútbol, caminatas y lo demás se quedan.
for(const d in S.act){const l=S.act[d].filter(x=>!['gym','rusa'].includes(x.a));if(l.length)S.act[d]=l;else delete S.act[d]}
if(q=='todo'){const kg=weightNow();for(const k of['eat','hist','agua','sue','act','fut','pas','mds','cin','dia'])S[k]=b[k];S.w=[[h,kg]];S.p.kg=kg;S.d.kg=String(kg);S.adj=0;S.adjAt=h}}
const vRei=()=>{const l=x=>`<ul class="lis">${x.map(z=>`<li>${z}</li>`).join('')}</ul>`;return`${volver('perfil','Perfil')}<h1 class="tt">Reiniciar mi progreso</h1><div class="dos rei" role="group" aria-label="Qué reiniciar">${Object.entries(REI).map(([k,z])=>`<button data-a="reiq" data-v="${k}" aria-pressed="${reQ==k}">${z[0]}</button>`).join('')}</div>
<section class="card"><h3>Se borra</h3>${l(REI[reQ][1])}<h3>Se queda</h3>${l(REQ[reQ])}${S.cur||S.kb.cur?'<p class="note">Tienes una sesión abierta. También se borra.</p>':''}${M?'<p class="m">Se reinicia también en tu cuenta y en tus otros equipos.</p>':''}</section>
<section class="card"><h3>Antes, guarda una copia</h3><p class="m">Si te arrepientes, con ese archivo recuperas todo.</p><button class="full" data-a="bajar">Descargar respaldo</button><p id="wpm" class="m" role="status"></p></section>
<button class="p full" data-a="reini">${armed=='reini'?'Toca otra vez para borrar':reQ=='gym'?'Reiniciar solo el gym':'Reiniciar mi progreso'}</button>`};
const ARei={reiq:b=>{if(Object.hasOwn(REI,b.v)){reQ=b.v;armed='';render()}},
reini:()=>{if(!arm('reini'))return;const an=copia(S),q=reQ;A.norest();reinicia(q);day=null;tab='hoy';save();kbCorre();render(1);deshacer(q=='gym'?'Gym reiniciado':'Progreso reiniciado',()=>poner(an),20)}};
