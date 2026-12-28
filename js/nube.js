/* ---------- Cuenta y nube (opcional) ----------
   La app siempre trabaja con lo guardado en el teléfono. Con cuenta, además lo lleva a la nube y trae lo de tus otros equipos.
   La llave es pública a propósito: solo dice a qué proyecto se llama. Lo que protege los datos son las reglas de la base (nube.sql). */
const NUBE='https://cuwrdlynglhyoidmawcb.supabase.co',LLAVE='sb_publishable_oi7snQPD1YRKYwihnx2DHw_9RfXulA2',KC='plan-gym-cuenta',KB0='plan-gym-base',UID=/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
const leeL=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},ponL=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
let M=leeL(KC),est='',ocC=false,Rn=null,VIS=[],nubeT=0,corre=null,otraV=false,tecla=0;
if(!isObj(M)||!UID.test(M.uid))M=null;
const orde=v=>Array.isArray(v)?v.map(orde):isObj(v)?Object.fromEntries(Object.keys(v).filter(k=>v[k]!==undefined).sort().map(k=>[k,orde(v[k])])):v,tx=v=>v===undefined?'':JSON.stringify(orde(v)),ig=(a,b)=>tx(a)===tx(b),limT=o=>({...o,t:0}),copia=o=>JSON.parse(JSON.stringify(o));
/* Junta lo de dos equipos. b = lo último que tenían igual: lo que cambió uno solo, vale; lo que se anotó en cualquiera, se queda. */
const ENTERO=/^(cur|card|gyms|mr|dg|kb\.cur|(cod|last|me|mf|fut|hist|dia|nt|cfg\.rec)\..+|eat\.[^.]+\..+)$/;
function mezcla(b,m,t,r,hayB){if(ig(m,b))return t;if(ig(t,b)||ig(m,t)||ENTERO.test(r))return m;
if(/^agua\./.test(r))return hayB?Math.max(0,(m||0)+(t||0)-(b||0)):Math.max(m||0,t||0);
if(Array.isArray(m)&&Array.isArray(t)){const c=x=>new Set((x||[]).map(tx)),B=c(b),Mi=c(m),T=c(t);return[...t.filter(x=>!B.has(tx(x))||Mi.has(tx(x))),...m.filter(x=>!T.has(tx(x))&&!B.has(tx(x)))]}
if(isObj(m)&&isObj(t)){const o={};for(const k of new Set([...Object.keys(t),...Object.keys(m)])){const v=mezcla(isObj(b)?b[k]:undefined,m[k],t[k],r?r+'.'+k:k,hayB);if(v!==undefined)o[k]=v}return o}return m===undefined?t:m}
function juntar(b,m,t){m=copia(m);
// Dos extras anotados a la vez en equipos distintos: se quedan los dos.
for(const[d,e]of Object.entries(m.eat||{}))for(const k of Object.keys(e))if(/^x\d+$/.test(k)&&t.eat?.[d]?.[k]&&!b?.eat?.[d]?.[k]&&!ig(e[k],t.eat[d][k])){let n=1;while(e['x'+n]||t.eat[d]['x'+n])n++;e['x'+n]=e[k];delete e[k]}
const o=mezcla(b||undefined,m,t,'',!!b),uni=l=>[...new Map((l||[]).map(x=>[Array.isArray(x)?x[0]:x.id,x])).values()].sort((a,z)=>Array.isArray(a)?a[0]<z[0]?-1:1:0);
o.w=uni(o.w);o.cin=uni(o.cin);o.md=uni(o.md);o.log.sort((a,z)=>a.d<z.d?-1:a.d>z.d?1:0);o.kb?.log?.sort((a,z)=>a.d<z.d?-1:a.d>z.d?1:0);o.t=Math.max(m.t||0,t.t||0);return clean(o)}
class Fallo extends Error{constructor(c,s){super(c);this.c=c;this.s=s}}
async function pide(ruta,{m='GET',b,acc,pr}={}){const q=new AbortController(),z=setTimeout(()=>q.abort(),15e3);let r,j=null;
try{r=await fetch(NUBE+ruta,{method:m,signal:q.signal,cache:'no-store',headers:{apikey:LLAVE,'Content-Type':'application/json',...(acc?{Authorization:'Bearer '+acc}:{}),...(pr?{Prefer:pr}:{})},body:b===undefined?undefined:JSON.stringify(b)});const x=await r.text();try{j=x?JSON.parse(x):null}catch{}}catch{throw new Fallo('red',0)}finally{clearTimeout(z)}
if(!r.ok)throw new Fallo(j?.error_code||j?.code||'error',r.status);return j}
const turno=(n,f)=>navigator.locks?navigator.locks.request('plan-gym-'+n,f):f(),llaves=r=>({acc:r.access_token,ref:r.refresh_token,vence:Date.now()+(r.expires_in||3600)*1e3});
async function acceso(ya){if(!M||M.fin)throw new Fallo('fuera',401);if(!ya&&M.vence-Date.now()>6e4)return M.acc;const v=M.acc;
return turno('llave',async()=>{const g=leeL(KC);if(!g||!M||g.uid!=M.uid)throw new Fallo('fuera',401);if(g.acc!=v&&g.vence-Date.now()>6e4){Object.assign(M,{acc:g.acc,ref:g.ref,vence:g.vence});return M.acc}
try{const r=await pide('/auth/v1/token?grant_type=refresh_token',{m:'POST',b:{refresh_token:g.ref}});if(!M)throw new Fallo('fuera',401);Object.assign(M,llaves(r));ponL(KC,M);return M.acc}catch(e){if([400,401,403].includes(e.s)&&M){M.fin=1;ponL(KC,M);throw new Fallo('fuera',401)}throw e}})}
async function con(ruta,o){try{return await pide(ruta,{...o,acc:await acceso()})}catch(e){if(e.s!=401||e.c=='fuera')throw e;return pide(ruta,{...o,acc:await acceso(true)})}}
const ocupada=()=>$('#dg').open||!$('#cel').hidden||!!porRec||(Date.now()-tecla<15e3&&!!document.activeElement?.matches('input:not([type=checkbox]),textarea,select'));
const ponS=o=>{load(copia(o));if(S.kb.cur&&!S.kb.cur.p)S.kb.cur.p=S.kb.cur.v;kbCorre();if(!S.cur)A.norest();return save()};
const vaciar=()=>{desF=null;Fw={};$('#des').hidden=true;S=blank();VN++;tema();registrar();kbCorre();A.norest();day=null;save()};
async function pasada(){const uid=M.uid,sigue=()=>{if(!M||M.uid!=uid)throw new Fallo('fuera',401)};{const g=leeL(KC);if(g?.uid==uid){M.ver=g.ver;M.unida=g.unida;M.sub=g.sub}else throw new Fallo('fuera',401)}
for(let i=0;i<6;i++){let base=M.unida?leeL(KB0):null;const v=base?M.ver||0:0,[r]=await con('/rest/v1/gym_datos?select=version,datos'+(v?'&version=neq.'+v:''));sigue();
if(r){const bo=!!r.datos.borrado;let o=null;if(!bo){try{o=clean(copia(r.datos))}catch{throw new Fallo('malo')}}
if(bo){if(M.unida){vaciar();borraF(uid);ponL(KB0,{});tab='perfil';render(1)}}
else if(!M.unida&&S.p&&!ig(limT(S),limT(o))){Rn=o;throw new Fallo('elige')}
else if(ocupada())throw new Fallo('ocupada');
else{const antes=!S.p;if(!M.unida||!base&&!S.p||base&&ig(limT(S),limT(base)))ponS(o);else ponS(juntar(base?.p?base:null,S,o));base=limT(S);
// Si aquí había algo sin subir, la base es lo que vino de la cuenta.
if(M.unida){const z=S;try{load(copia(o));base=limT(S)}finally{S=z;VN++;tema();registrar()}}
ponL(KB0,base);if(antes)tab='hoy';render(antes)}
M.ver=r.version}else if(!v)M.ver=0;
M.unida=1;ponL(KC,M);base=leeL(KB0)||{};if(!S.p||base.p&&ig(limT(S),limT(base)))break;
const sube=copia(S);let q;try{q=M.ver?await con(`/rest/v1/gym_datos?select=version&user_id=eq.${uid}&version=eq.${M.ver}`,{m:'PATCH',b:{datos:sube},pr:'return=representation'}):await con('/rest/v1/gym_datos?select=version',{m:'POST',b:{user_id:uid,datos:sube},pr:'return=representation'})}catch(e){if(e.s==409){M.ver=0;continue}throw e}
sigue();if(!q?.length)continue;ponL(KB0,limT(sube));M.ver=q[0].version;ponL(KC,M);if(ig(limT(S),limT(sube)))break}
await puntos(uid);sigue()}
/* Puntos para competir: solo suben si agregaste a alguien, y solo esa persona los ve. */
async function puntos(uid){if(!S.p)return;const y=yoA(),f={user_id:uid,nombre:limpio(y.n,30)||'Sin nombre',semana:y.w,puntos:y.p,dias:y.d,entrenos:y.e,racha:y.r,nivel:y.l,amigos:S.red},t=tx(f);
if((S.red.length||M.sub)&&M.sub!=t){const{user_id,...g}=f,q=await con('/rest/v1/gym_amigos?select=user_id&user_id=eq.'+uid,{m:'PATCH',b:g,pr:'return=representation'});if(!q?.length)await con('/rest/v1/gym_amigos',{m:'POST',b:f,pr:'return=minimal'});M.sub=t;ponL(KC,M)}
const l=await con('/rest/v1/gym_amigos?select=user_id,nombre,semana,puntos,dias,entrenos,racha,nivel&user_id=neq.'+uid),n=(Array.isArray(l)?l:[]).filter(x=>UID.test(x.user_id)).map(x=>{const a=limA([x.nombre,x.semana,x.puntos,x.dias,x.entrenos,x.racha,x.nivel]);return a&&{...a,id:x.user_id}}).filter(Boolean);if(!ig(n,VIS)){VIS=n;if(tab=='ami'&&!ocupada())render()}}
const ESTN={sube:'Guardando en tu cuenta...',ok:'Guardado en tu cuenta.',espera:'Guardado aquí. Sube cuando termines de escribir.',red:'Sin internet. Se guarda aquí y sube después.',fuera:'Tu sesión venció. Vuelve a entrar.',elige:'Falta elegir qué datos usar.',malo:'Lo guardado en tu cuenta no se pudo leer. Actualiza la app.',falla:'No se pudo subir. Lo intento de nuevo en un rato.'};
const dice=e=>{est=e;OKW=M?'Guardado en este teléfono y en tu cuenta.':'Guardado solo en este teléfono.';if($('#estn'))$('#estn').textContent=ESTN[e]||''};
function sincro(){clearTimeout(nubeT);if(!M)return Promise.resolve();if(M.fin){dice('fuera');return Promise.resolve()}if(corre){otraV=true;return corre}dice('sube');
return corre=turno('sube',pasada).then(()=>dice('ok'),e=>{if(!M)return;if(e.c=='ocupada'){dice('espera');luego(4e3)}else if(e.c=='elige'){dice('elige');if(tab!='cuenta'){tab='cuenta';render(1)}else render()}else if(e.c=='fuera'||e.c=='malo')dice(e.c);else{dice(e.c=='red'?'red':'falla');luego(3e4)}}).finally(()=>{corre=null;if(otraV){otraV=false;luego(500)}})}
const luego=ms=>{clearTimeout(nubeT);if(M)nubeT=setTimeout(sincro,ms)};alGuardar=()=>luego(2500);
const MALC={invalid_credentials:'El correo o la contraseña no coinciden.',user_already_exists:'Ese correo ya tiene cuenta. Toca Entrar.',email_exists:'Ese correo ya tiene cuenta. Toca Entrar.',weak_password:'Esa contraseña es muy fácil. Prueba otra más larga.',red:'No hay internet. Prueba cuando tengas señal.',over_request_rate_limit:'Muchos intentos. Espera unos minutos.',email_address_invalid:'Revisa el correo.',validation_failed:'Revisa el correo.',otra:'Este teléfono tiene los datos de otra cuenta. Ciérrala primero.'};
async function entrarC(nueva){if(ocC)return;const c=$('#c-co').value.trim().toLowerCase(),k=$('#c-cl').value,mal=m=>{$('#c-er').textContent=m};if(!/^\S+@\S+\.\S+$/.test(c))return mal('Revisa el correo.');if(k.length<(nueva?8:1))return mal(nueva?'La contraseña necesita 8 caracteres o más.':'Escribe tu contraseña.');
ocC=true;mal('');$('#c-es').textContent=nueva?'Creando tu cuenta...':'Entrando...';
try{const r=await pide(nueva?'/auth/v1/signup':'/auth/v1/token?grant_type=password',{m:'POST',b:{email:c,password:k}});if(!r?.access_token||!UID.test(r.user?.id))throw new Fallo('invalid_credentials');if(M&&M.uid!=r.user.id)throw new Fallo('otra');
M={ver:0,...(M||{}),uid:r.user.id,co:c,...llaves(r)};delete M.fin;document.activeElement?.blur();ponL(KC,M);tab=S.p?'cuenta':'perfil';render(1);await sincro();if(est!='elige')render()}catch(e){if($('#c-es')){$('#c-es').textContent='';mal(MALC[e.c]||'No se pudo. Prueba otra vez en un momento.')}}finally{ocC=false}}
const fueraC=()=>{clearTimeout(nubeT);ponL(KC,null);ponL(KB0,null);M=null;VIS=[];Rn=null;armed='';dice('');vaciar();tab='perfil';render(1)};
async function salirC(){if(armed!='sal'){await sincro();await corre;if(M&&(est!='ok'||S.p&&!ig(limT(S),limT(leeL(KB0)||{})))){arm('sal');return}}if(Av.on)await apagaAv();const m=M;fueraC();if(m&&!m.fin)pide('/auth/v1/logout?scope=local',{m:'POST',acc:m.acc}).catch(()=>{})}
const resum=o=>`${esc(o.p.name)}. Sesiones: ${o.log.length}. Días con comidas: ${Object.keys(o.eat).length}. Pesajes: ${o.w.length}.`;
function vCuenta(){const v=volver('perfil',S.p?'Perfil':'Volver');if(M&&Rn&&S.p)return`${v}<h1 class="tt">¿Cuáles usamos?</h1><p>Tu cuenta y este teléfono tienen datos distintos. Elige con cuáles te quedas.</p><section class="card"><h3>Los de tu cuenta</h3><p>${resum(Rn)}</p><button class="p full" data-a="celige" data-v="nube">Usar los de mi cuenta</button></section><section class="card"><h3>Los de este teléfono</h3><p>${resum(S)}</p><button class="full" data-a="celige" data-v="aqui">${armed=='aqui'?'Toca otra vez: borra los de la cuenta':'Usar los de este teléfono'}</button></section><p class="note">Los que no elijas se pierden. Si dudas, primero descarga un respaldo de este teléfono.</p><div class="ch"><button data-a="bajar">Descargar respaldo</button><button data-a="cno">No unir y salir</button></div>`;
if(M&&!M.fin)return`${v}<h1 class="tt">Tu cuenta</h1><section class="card"><p><b class="cor">${esc(M.co)}</b></p><p id="estn" role="status">${ESTN[est]||''}</p><button class="full" data-a="csin">Sincronizar ahora</button></section><p class="m">Entra con la misma cuenta en otro equipo y verás lo mismo. Tu peso, comidas y medidas solo los ves tú.</p><button class="full" data-a="csal">${armed=='sal'?'Hay cambios sin subir. Toca otra vez y se pierden':'Cerrar sesión'}</button><p class="m">Al cerrar sesión, tus datos salen de este teléfono y se quedan en tu cuenta.</p>`;
return`${v}<h1 class="tt">${M?'Vuelve a entrar':'Entra o crea tu cuenta'}</h1><p>${M?'Tu sesión venció. Lo anotado sigue en este teléfono.':'Cada uno entra con su correo y ve solo sus datos, en cualquier equipo.'}</p><form id="fcu" class="card" autocomplete="on"><label class="f"><span>Correo</span><input id="c-co" type="email" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="120" value="${M?esc(M.co):''}"></label><label class="f"><span>Contraseña</span><input id="c-cl" type="password" autocomplete="current-password" maxlength="72"></label><button class="ver" type="button" data-a="cver">Mostrar contraseña</button><p id="c-er" class="err" role="alert"></p><p id="c-es" role="status"></p><button class="p full" type="submit">Entrar</button>${M?'':'<button class="full sep" type="button" data-a="ccre">Crear cuenta nueva</button>'}</form>${M?'<button class="full" data-a="csal">'+(armed=='sal'?'Hay cambios sin subir. Toca otra vez y se pierden':'Salir de esta cuenta')+'</button>':`<p class="m">Si ya usas CrediCero, entra con el mismo correo y contraseña. Tus datos de cada app no se mezclan.</p>${S.p?'<p class="m">Lo que ya anotaste en este teléfono pasa a tu cuenta.</p>':''}`}`}
const vFilaC=()=>`<button class="fila sola" data-a="tab" data-v="cuenta"><span class="ic">${ico('perfil')}</span><span class="tx"><b>${M?M.fin?'Vuelve a entrar':'Tu cuenta':S.p?'Guardar en mi cuenta':'Entrar o crear mi cuenta'}</b><small ${M?'id="estn"':''}>${M?ESTN[M.fin?'fuera':est]||'':'Con correo y contraseña. Es opcional.'}</small></span>${ico('ir')}</button>`;
const AN={
ccre:()=>entrarC(true),cver:(b,el)=>{const i=$('#c-cl'),v=i.type=='password';i.type=v?'text':'password';el.textContent=v?'Ocultar contraseña':'Mostrar contraseña'},csin:()=>sincro(),csal:()=>salirC(),
celige:async b=>{if(b.v=='nube'){const o=Rn;Rn=null;ponS(o);tab='hoy';render(1);sincro();return}if(!arm('aqui'))return;
// Los del teléfono mandan: se marca la cuenta como unida con esta versión y se sube encima.
try{const[r]=await con('/rest/v1/gym_datos?select=version');Rn=null;M.unida=1;M.ver=r?.version||0;ponL(KC,M);ponL(KB0,{x:1});tab='hoy';render(1);sincro()}catch(e){dice(e.c=='red'?'red':'falla');render()}},
cno:()=>{const m=M;ponL(KC,null);ponL(KB0,null);M=null;Rn=null;dice('');tab='perfil';save();render(1);pide('/auth/v1/logout?scope=local',{m:'POST',acc:m.acc}).catch(()=>{})},
redq:b=>{S.red=S.red.filter(x=>x!=b.v);save();render();luego(300)},reda:b=>{if(!S.red.includes(b.v)&&S.red.length<20)S.red.push(b.v);save();render();luego(300)}};
/* Borrar todo, con cuenta: también en la nube y en tus otros equipos. Sin internet no se hace a medias. */
async function borrarC(){if(M.fin){$('#wpm').textContent='Tu sesión venció. Entra de nuevo para borrar también tu cuenta.';return}try{clearTimeout(nubeT);await corre;await con('/rest/v1/gym_amigos?user_id=eq.'+M.uid,{m:'DELETE'});await con('/rest/v1/gym_datos?user_id=eq.'+M.uid,{m:'PATCH',b:{datos:{borrado:1}}});M.ver=0;M.unida=0;M.sub='';VIS=[];ponL(KB0,null);ponL(KC,M);vaciar();await borraF(M.uid);if(Av.on)await apagaAv();render(1)}catch(e){if($('#wpm'))$('#wpm').textContent=e.c=='red'?'Para borrar también tu cuenta necesitas internet.':'No se pudo borrar. Prueba otra vez.'}}
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id=='fcu')entrarC(false)});document.addEventListener('input',()=>{tecla=Date.now()});
addEventListener('online',()=>luego(500));document.addEventListener('visibilitychange',()=>{if(M)document.hidden?est!='ok'||sincro():sincro()});setInterval(()=>{if(M&&!document.hidden&&!corre)sincro()},9e4);
// Si en otra pestaña entró o salió alguien, esta se recarga para no mezclar cuentas.
addEventListener('storage',e=>{if(e.key==KC&&(leeL(KC)?.uid||'')!=(M?.uid||''))location.reload()});
