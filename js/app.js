/* ---------- Render y acciones ---------- */
const PADRE={bib:'rutina',lib:'rutina',sem:'hoy',hist:'avance',cron:'rutina',gyms:'rutina',obj:'hoy',rug:'rutina',coc:'comidas',pesos:'rutina',platos:'comidas',ejer:'rutina',pesa:'hoy',act:'hoy',anota:'comidas',part:'hoy',rec:'avance',med:'hoy',ami:'perfil',recs:'perfil',guia:'perfil',cuenta:'perfil'};
function render(top){if(!S.p&&tab!='cuenta')tab='perfil';MEM={};try{pantalla(top)}finally{MEM=null}bar();chart();if(!S.kb.cur||S.kb.cur.p)despierta(!!S.cur&&tab=='hoy'||!!Cr.on)}
const quieto=matchMedia('(prefers-reduced-motion:reduce)');
function pantalla(top){$('#nav').hidden=!S.p;cambia($('#nav div'),[['hoy','Hoy'],['rutina','Gym'],['comidas','Comidas'],['avance','Avance'],['perfil','Perfil']].map(([k,l])=>`<button data-a="tab" data-v="${k}" ${k==(PADRE[tab]||tab)?'aria-current="page"':''}>${ico(k=='rutina'?'gym':k)}${l}</button>`).join(''));
$('.hero').hidden=tab=='cuenta'||!!S.p&&(tab!='hoy'||!!S.cur);if(S.p){$('#ttl').textContent=`${saludo()}, ${S.p.name}`;cambia($('#sub'),nice(day0()).replace(/^./,c=>c.toUpperCase())+`, <b class="hora">${horaT(minA())}</b>`)}else{$('#ttl').textContent='Modo Bestia';$('#sub').textContent='Tu plan de gym y comidas. Llena tus datos y sale tu rutina con fotos y tus platos con cantidades.'}
cambia($('#hm'),$('.hero').hidden?'':cabeza());document.body.dataset.tab=S.p?S.cur&&tab=='hoy'?'ses':tab:'nuevo';if(top)verCom=false;
const open=[...document.querySelectorAll('#v details')].map(d=>d.open),y=scrollY;const html={hoy:vHoy,rutina:vRut,comidas:vCom,avance:vAva,perfil:vPerfil,platos:vPlatos,ejer:vEjer,pesa:vPesa,act:vAct,anota:vAnota,part:vPart,rec:vRec,med:vMed,ami:vAmi,recs:vRecs,guia:vGuia,cuenta:vCuenta,pesos:vPesos,obj:vObj,rug:vRug,coc:vCoc,gyms:vGyms,cron:vCron,hist:vHist,sem:vSem,lib:vLib,bib:vBib}[tab]();if(top){const v=$('#v');v.innerHTML=html;scrollTo(0,0);if(!quieto.matches)v.animate?.([{opacity:.4,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:140,easing:'ease-out'});return}
cambia($('#v'),html);document.querySelectorAll('#v details').forEach((d,i)=>{if(i in open&&d.open!=open[i])d.open=open[i]});if(scrollY!=y)scrollTo(0,y)}
/* Cambia solo lo distinto, para no volver a cargar fotos ni parpadear. Los campos quedan como si fueran nuevos. */
function cambia(a,html){const t=document.createElement('template');t.innerHTML=html;iguala(a,t.content);for(const e of a.querySelectorAll('input,textarea')){if(e.type=='checkbox')e.checked=e.defaultChecked;else if(e.type=='file')e.value='';else if(e.value!=e.defaultValue)e.value=e.defaultValue}for(const e of a.querySelectorAll('select'))e.selectedIndex=Math.max(0,[...e.options].findIndex(o=>o.defaultSelected))}
function iguala(a,b){let x=a.firstChild,y=b.firstChild;while(y){const sy=y.nextSibling;if(!x){a.append(y);y=sy;continue}const sx=x.nextSibling;if(x.nodeType!=y.nodeType||x.nodeName!=y.nodeName||x.id!=y.id)x.replaceWith(y);else if(x.nodeType!=1){if(x.data!=y.data)x.data=y.data}else{for(const{name}of[...x.attributes])if(!y.hasAttribute(name))x.removeAttribute(name);for(const{name,value}of y.attributes)if(x.getAttribute(name)!=value)x.setAttribute(name,value);iguala(x,y)}x=sx;y=sy}while(x){const s=x.nextSibling;x.remove();x=s}}
let end=0,tick=0;const rest=s=>{end=Date.now()+s*1e3;clearInterval(tick);const f=()=>{const r=Math.ceil((end-Date.now())/1e3);if(r<=0){clearInterval(tick);$('#rt').textContent='Siguiente serie';try{navigator.vibrate?.(300)}catch{}setTimeout(()=>{if(Date.now()>=end)$('#rest').hidden=true},4000);return}$('#rt').textContent=`Descanso ${Math.floor(r/60)}:${String(r%60).padStart(2,'0')}`};$('#rest').hidden=false;f();tick=setInterval(f,500)};
const arm=k=>{if(armed==k){armed='';return true}armed=k;render();setTimeout(()=>{if(armed==k){armed='';render()}},4000);return false};
function make(){const d=S.d,m=[],r=(k,a,b)=>{const x=pt(d[k]);return x>=a&&x<=b};for(const k in Q)if(d[k]==null)m.push(Q[k][0].toLowerCase());if(!String(d.name||'').trim())m.unshift('nombre');if(!r('age',14,90))m.push('edad (14 a 90)');if(!r('cm',130,220))m.push('talla en cm (130 a 220)');if(!S.p&&!r('kg',35,250))m.push('peso en kg (35 a 250)');
if(m.length)return'Falta o hay que revisar: '+m.join(', ')+'.';const kg=S.p?weightNow():pt(d.kg),g=pt(d.gkg);if(g){const b=g/(d.cm=pt(d.cm),d.cm/100)**2;if(b<18.5||b>45||g<35)return'Ese peso meta no es saludable para tu talla. Pon otro o déjalo vacío.'}
const p=JSON.parse(JSON.stringify(d));p.name=p.name.trim();p.age=pt(d.age);p.cm=pt(d.cm);p.kg=kg;p.gkg=g||'';for(const k of['days','sport','job','lvl','mins','meals'])p[k]=+d[k];if(S.p&&S.p.days!=p.days){S.next=0;S.ade=[];S.fz=''}
// Con otra cantidad de comidas, lo ya anotado hoy queda como extra.
if(S.p&&S.p.meals!=p.meals){S.pick={};S.pag={};for(const[k,x]of Object.entries(S.eat[day0()]||{})){delete x.m;if(/^\d$/.test(k)){S.eat[day0()]['x'+(+k+1)]={...x,o:1};delete S.eat[day0()][k]}}}if(S.p&&(S.p.goal!=p.goal)){S.adj=0;S.adjAt=day0()}const first=!S.p;S.p=p;S.cur=null;if(first){S.w=[[day0(),kg]];navigator.storage?.persist?.().catch(()=>{})}tab='hoy';save();render(1)}
/* Un respaldo solo reemplaza lo que hay si la persona lo confirma. */
function poner(o){desF=null;Fw={};$('#des').hidden=true;load(o);if(S.kb.cur&&!S.kb.cur.p)S.kb.cur.p=S.kb.cur.v;kbCorre();day=null;abre=null;tab='hoy';A.norest();save();render(1)}
function recibir(x){let o;try{o=clean(JSON.parse(x))}catch{$('#bkm').textContent='Ese texto o archivo no es un respaldo válido.';return}if(!S.p){poner(o);return}porRec=o;render();$('#conf').scrollIntoView({block:'center'})}
/* Series vacías con el peso que te toca hoy. */
const vacias=x=>{const l=S.last[x.id]?.s,c=consejo(x);return Array.from({length:x.sets},(_,j)=>[x.sec||!l?'':String((c.sube||c.igual&&c.kg||c.kg&&c.kg<Math.max(...l.map(s=>s[0]))?c.kg:(l[j]||l[l.length-1])[0])||''),'',0])};
const quitaC=k=>{const d=day,x=S.eat[d]?.[k];if(!x)return;delete S.eat[d][k];deshacer('Comida quitada',()=>{(S.eat[d]=S.eat[d]||{})[S.eat[d][k]?'x'+Date.now():k]=x})};
const A={...AP,...AK,...AC,...APa,...AM,...AN,...AO,...AR,...AH,...AS,...AT,...AB,...AD,
one:b=>{S.d[b.k]=b.v;save();render()},multi:b=>{const a=S.d[b.k],i=a.indexOf(b.v);i<0?a.push(b.v):a.splice(i,1);save();render()},
make:()=>{const e=make();if(e)$('#err').textContent=e},tab:b=>{tab=b.v;porRec=null;Fm=null;Fa=null;Fc=null;Fw={};elige='';verG='';filC='';cocV=6;abre=null;if(b.v=='hoy')day=null;render(1)},day:b=>{day=b.v;abre=null;render()},
abre:b=>{abre=+b.v;render();$('#m-'+b.v)?.scrollIntoView({block:'start'})},vercom:b=>{day=day0();abre=+b.v;tab='comidas';render(1);$('#m-'+b.v)?.scrollIntoView({block:'start'})},
elige:b=>{elige=elige==b.k?'':b.k;render()},carc:b=>{S.cur.car.c=S.cur.car.c==b.v?'':b.v;save();render()},cari:b=>{S.cur.car.i=+b.v;save();render()},
start:b=>{const pl=plan(),d=pl[b.v??toca(pl).i];S.cur={k:d.k,d:day0(),t0:Date.now(),s:armaSes(d,modoS),...(modoS?{mo:modoS}:{})};modoS='';save();render(1)},
set:b=>{const x=curD().xs.find(q=>q.key==b.k),s=S.cur.s[b.k],c=s[b.j];c[2]=c[2]?0:1;if(c[2]){if(!pt(c[1]))c[1]=String(S.cur.mo=='c'?x.a:metaR(x)?.[b.j]??x.a);const n=s[+b.j+1];if(n&&!n[0])n[0]=c[0];rest(x.rest)}save();render();const q=$('#ex-'+CSS.escape(b.k));if(c[2]&&s.every(z=>z[2])&&q.getBoundingClientRect().top<0)q.scrollIntoView({block:'start'})},
sent:b=>{const f=isObj(S.cur.f)?S.cur.f:S.cur.f={};f[b.k]=f[b.k]===+b.v?undefined:+b.v;save();render()},
pwok:()=>{const L=Object.entries(Fw).filter(([,w])=>String(w.k||'').trim()||String(w.r||'').trim()),xs=plan().flatMap(d=>d.xs);if(!L.length){$('#pwe').textContent='Escribe los kilos de al menos un ejercicio.';return}for(const[id,w]of L){const k=n1(pt(w.k)),r=Math.round(pt(w.r));if(k<=0||k>500||String(w.r||'').trim()&&(r<1||r>100)){$('#pwe').textContent=`Revisa ${E[id][0]}: kilos de 1 a 500 y repeticiones de 1 a 100.`;return}}
for(const[id,w]of L){const x=xs.find(q=>q.id==id);if(x)S.last[id]={d:day0(),s:Array.from({length:x.sets},()=>[n1(pt(w.k)),Math.round(pt(w.r))||x.a])}}Fw={};save();render(1)},
norest:()=>{end=0;clearInterval(tick);$('#rest').hidden=true},
alt:b=>{const x=plan().flatMap(d=>d.xs).find(q=>q.key==b.k);S.alt[altK(b.k)]=b.v;elige='';if(S.cur?.f)delete S.cur.f[b.k];if(S.cur?.s[b.k])S.cur.s[b.k]=vacias({...x,id:b.v,sec:SEG.includes(b.v)}).slice(0,S.cur.s[b.k].length);save();render();$('#ex-'+CSS.escape(b.k))?.scrollIntoView({block:'nearest'})},
fin:()=>{const c=S.cur,d=curD(),x=d.xs.map(q=>[q.id,c.s[q.key].filter(s=>s[2]).map(s=>[pt(s[0]),pt(s[1])])]).filter(q=>q[1].length);if(!x.length){if(arm('quit')){S.cur=null;save();render(1)}return}
for(const[id,s]of x){// Una sesión suave no borra lo que ya lograste.
if(c.mo=='c'&&S.last[id]){S.last[id].d=c.d;continue}S.last[id]={d:c.d,s};const f=c.f?.[d.xs.find(q=>q.id==id).key];if([0,1,2].includes(f))S.last[id].f=f}const q=c.car,cm=q&&CAR[q.c]?Math.min(300,Math.round(pt(q.m))):0,l={d:c.d,k:d.k,x};if(cm>0){l.car={c:q.c,m:cm,i:q.i};S.card={c:q.c,m:cm,i:q.i}}S.log.push(l);
// Minutos de pesas: los del reloj si son creíbles; si no, un estimado por series hechas.
const n=x.reduce((a,q)=>a+q[1].length,0),tot=d.xs.reduce((a,q)=>a+q.sets,0),est=Math.max(5,Math.round(d.min*Math.min(1,n/tot))),real=Math.round((Date.now()-(c.t0||0))/6e4)-cm,m=c.t0&&real>=est*.6&&real<=est*1.8?real:est,g=d.pier?1.2:1;
l.m=m;if(c.k=='libre'&&limpio(c.n,30))l.n=limpio(c.n,30);agregaAct(c.d,{a:'gym',n:limpio('Gym: '+d.n.split(':')[0],30),m,i:1,k:Math.round(kcalMet(ACT.gym[1][1],m)*g/5)*5});if(cm>0)agregaAct(c.d,{a:'gym',n:'Cardio: '+CAR[q.c][0].replace('Caminadora, ',''),m:cm,i:q.i,k:kcalMet(CAR[q.c][1][q.i],cm)});
if(c.k!='libre')avanza(d.k);S.cur=null;A.norest();save();render(1)},
quit:()=>{if(arm('quit')){const c=S.cur;deshacer('Sesión descartada',()=>{if(!S.cur){S.cur=c;arreglarSesion();tab='hoy'}});S.cur=null;A.norest();save();render(1)}},setnext:b=>{S.next=+b.v;S.ade=[];S.fz=plan()[b.v].k;S.cur=null;tab='hoy';save();render(1)},
swap:b=>{S.pag[b.k]=(S.pag[b.k]||0)+1;save();render()},pick:b=>{S.pick[b.k]=/^\d+$/.test(b.v)?+b.v:b.v;save();render();$('#m-'+b.m)?.scrollIntoView({block:'start'})},
eat:b=>{const e=S.eat[day]||(S.eat[day]={});if(e[b.m]){quitaC(b.m)}else{const m=menu(dow(day),meta(day),e)[b.m];e[b.m]={n:m.d.n,k:m.k,P:m.P,C:m.C,G:m.G};abre=null}save();render();if(e[b.m])scrollTo(0,0)},
ayer:()=>{if(!hayAyer())return;const d=day,e=S.eat[d]={};for(const[k,x]of Object.entries(S.eat[addD(d,-1)])){const z={...x};if(z.m>=S.p.meals)delete z.m;if(/^\d$/.test(k)&&+k>=S.p.meals){e['x9'+k]={...z,o:1}}else e[k]=z}const ks=Object.keys(e);abre=null;save();render();deshacer('Copié lo de ayer',()=>{for(const k of ks)delete S.eat[d]?.[k]})},evo:b=>evo(b.v),desh:()=>{const f=desF;desF=null;$('#des').hidden=true;if(f){f();save();render()}},mas30:()=>rest(Math.max(0,(end-Date.now())/1e3)+30),
del:b=>{quitaC(b.k);save();render()},
weigh:()=>{const k=pt($('#w-k').value),d=$('#w-d').value;if(k<35||k>250||!d||d>day0()){$('#wm').textContent='Revisa el peso y la fecha.';return}S.w=S.w.filter(x=>x[0]!=d);S.w.push([d,n1(k)]);S.w.sort((a,b)=>a[0]<b[0]?-1:1);save();render()},
wdel:b=>{const z=S.w.find(x=>x[0]==b.v);if(z&&S.w.length>1){S.w=S.w.filter(x=>x!=z);deshacer('Peso borrado',()=>{if(!S.w.some(x=>x[0]==z[0]))S.w=[...S.w,z].sort((a,b)=>a[0]<b[0]?-1:1)})}save();render()},adj:b=>{S.adj+=+b.v;S.adjAt=day0();save();render()},
copy:async(b,el)=>{const x=JSON.stringify(S);try{await navigator.clipboard.writeText(x);el.textContent='Copiado'}catch{$('#bk').value=x;$('#bk').closest('details').open=true;$('#bkm').textContent='Mantén presionado el texto para copiarlo.'}},
bajar:async(b,el)=>{S.bk=day0();save();const x=JSON.stringify(S),n=`respaldo-plan-gym-${day0()}.json`,f=new File([x],n,{type:'application/json'});
// En la app instalada de iPhone, el menú Compartir es la forma segura de guardar en Archivos.
if(esIOS()&&instalada()&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]})}catch(e){if(e.name!='AbortError')el.textContent='No se pudo. Usa Copiar respaldo.'}return}
const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);el.textContent='Descargado'},
restore:()=>recibir($('#bk').value),siRec:()=>{const o=porRec;porRec=null;poner(o)},noRec:()=>{porRec=null;render()},
instalar:async()=>{const p=pedir;pedir=null;if(p)try{await p.prompt();await p.userChoice}catch{}avisar()},
actualizar:async()=>{const g=await navigator.serviceWorker.getRegistration();if(g?.waiting){cambiando=true;g.waiting.postMessage('actualizar')}else location.reload()},
wipe:()=>{if(arm('wipe')){desF=null;$('#des').hidden=true;if(M){borrarC();return}S=blank();VN++;tema();registrar();kbCorre();A.norest();save();render(1)}}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b){const k=b.id;const a=S.p&&juego(),lg=S.log.length;if($('#dg').open&&$('#dg').contains(b)&&['comir'].includes(b.dataset.a))$('#dg').close();A[b.dataset.a]({...b.dataset},b);if(a&&S.p&&!['siRec','wipe','make','restore','celige','csal'].includes(b.dataset.a))celebra(a,juego(),S.log.length>lg?['¡Sesión completa!']:[])}});
document.addEventListener('change',e=>{const t=e.target;if(t.id=='ef'&&t.files[0]){leerFoto(t.files[0]);return}if(t.id=='ms'&&t.value){Fm.x.push([t.value,'']);Fm.av='';render();return}const f=e.target.id=='bf'&&e.target.files[0];if(!f)return;if(f.size>2e7){$('#bkm').textContent='Ese archivo es muy grande para ser un respaldo.';return}f.text().then(recibir,()=>{$('#bkm').textContent='No se pudo leer el archivo.'})});
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;if(d.pw){(Fw[d.id]=Fw[d.id]||{})[d.pw]=t.value}else if(d.m&&Fm){Fm[d.m]=t.value;cambioM()}else if(d.mg&&Fm){Fm.x[d.mg][1]=t.value;cambioM();$('#mt').textContent=totalM()}else if(d.d){S.d[d.d]=t.type=='checkbox'?t.checked:t.value;save()}else if(d.s&&S.cur){S.cur.s[d.s][d.j][d.f]=t.value;save()}else if(d.fa){Fa[d.fa]=t.value;if(d.fa=='d'){if(isDate(t.value)&&t.value<=day0())render();return}$('#fa-k').innerHTML=txtAct()}else if(d.fc){Fc[d.fc]=t.value;if(d.fc=='h')Fc.ht=1;if('nkPCGh'.includes(d.fc))pintaJ();if(d.fc=='q')$('#fc-r').innerHTML=vRes();else if(d.fc=='tx'&&Fc.l)Fc.l=null}else if(d.car&&S.cur){S.cur.car[d.car]=t.value;save()}else if(d.rc){const x=recD().find(q=>q[0]==d.rc);S.cfg.rec[d.rc]=[+t.checked,x[2]];save()}else if(d.rh){if(!/^\d\d:\d\d$/.test(t.value))return;const x=recD().find(q=>q[0]==d.rh);S.cfg.rec[d.rh]=[x[3],t.value];save()}else if(d.pm){S.cfg.pm=Math.max(0,Math.min(9999,pt(t.value)));save()}else if(d.pr){const v=pt(t.value);if(v>=0&&v<=999)S.pre[d.pr]=v;save()}else if(t.id=='pd'){Fp.d=t.value}else if(d.shop){S.shop[d.shop]=t.checked?monday():'';save()}});
let anchoV=0;new ResizeObserver(()=>{if(innerWidth!=anchoV){anchoV=innerWidth;bar();chart()}}).observe(document.body);
// Si lo guardado estuviera dañado, se aparta una copia en vez de pisarlo.
let raw=null;try{raw=localStorage.getItem(KEY);const o=JSON.parse(raw);if(o)load(o.p?clean(o):o)}catch{S=blank();try{if(raw)localStorage.setItem(KEY+'-dañado',raw)}catch{}}
// Si la app se cerró a mitad de una sesión de pesa rusa, vuelve en pausa.
if(S.kb.cur&&!S.kb.cur.p)S.kb.cur.p=S.kb.cur.v;
render(1);
// La app abierta en dos ventanas: manda lo último que se guardó.
addEventListener('storage',e=>{if(e.key!=KEY||!e.newValue)return;try{const o=JSON.parse(e.newValue);if(o.t>S.t){load(o.p?clean(o):o);render()}}catch{}});
if(M){dice('');sincro()}
/* ---------- Instalar, usar sin internet y avisar de versión nueva ---------- */
addEventListener('beforeinstallprompt',e=>{pedir=e;avisar()});
addEventListener('appinstalled',()=>{pedir=null;avisar()});
if('serviceWorker'in navigator){const sw=navigator.serviceWorker,aviso=()=>{$('#nueva').hidden=false};
sw.addEventListener('message',e=>{if(e.data=='completa'){sinNet=true;avisar()}});
// Las fotos se guardan unos segundos después, para no quitarle internet a lo que estás viendo.
sw.ready.then(g=>setTimeout(()=>g.active?.postMessage('fotos'),4000));
sw.addEventListener('controllerchange',()=>{if(cambiando)location.reload()});
// Primero abre la app; guardar todo para usarla sin internet va después.
(document.readyState=='complete'?Promise.resolve():new Promise(r=>addEventListener('load',r))).then(()=>sw.register('sw.js',{updateViaCache:'none'})).then(g=>{if(g.waiting&&sw.controller)aviso();
g.addEventListener('updatefound',()=>{const n=g.installing;n?.addEventListener('statechange',()=>{if(n.state=='installed'&&sw.controller)aviso()})});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)g.update().catch(()=>{})})}).catch(()=>{})}
