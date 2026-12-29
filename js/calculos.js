/* ---------- Cálculos ---------- */
const n1=x=>Math.round(x*10)/10,weightNow=()=>S.w.length?S.w[S.w.length-1][1]:+S.p.kg;
/* Mientras se arma una pantalla los datos no cambian: cada cálculo se hace una sola vez. */
let MEM=null;
const una=(k,f)=>MEM?k in MEM?MEM[k]:MEM[k]=f():f();
function target(p,kg,adj){return p?metaDe(p,kg??weightNow(),adj??S.adj):una('t',()=>metaDe(S.p,weightNow(),S.adj))}
function metaDe(p,kg,adj){const m=p.cm/100,bmi=kg/m/m,age=+p.age,bmr=repK(p,kg);
let goal=p.goal,why='';if(age<18){goal='keep';why='Tienes menos de 18: la app no te pone déficit. Para cambiar de peso, ve con un nutricionista.'}else if(p.med){goal='keep';why='Marcaste una condición, medicación o embarazo: la app usa calorías de mantenimiento. Pide a tu médico o nutricionista que ajuste el plan.'}else if((goal=='lose'||goal=='recomp')&&bmi<20.5){goal='keep';why='Con tu peso y talla actuales no conviene un déficit, así que el plan es de mantenimiento.'}
const noDef=age<18||!!p.med||bmi<20.5;
const rep=bmr*[0,1.28,1.38,1.52][p.job],tdee=rep+ejerK(p,kg,goal).dia,f={lose:.8,recomp:.87,gain:1.08,keep:1}[goal],base25=25*m*m,ref=kg>base25?base25+.4*(kg-base25):kg;
let k=tdee*f+(goal=='keep'&&p.goal!='keep'?0:adj);k=Math.max(k,bmr*1.05,p.sex=='m'?1500:1200,noDef?tdee:0);k=Math.round(k/10)*10;const P=Math.round(ref*(goal=='keep'?1.6:1.9)),G=Math.round(Math.max(ref*.8,k*.22/9)),C=Math.max(0,Math.round((k-P*4-G*9)/4));return{k,P,G,C,goal,why,noDef,rep,ej:tdee-rep,tdee:Math.round(tdee/10)*10,min:Math.max(bmr*1.05,p.sex=='m'?1500:1200,noDef?tdee:0)}}
// Lo nuevo se elige a mano (todo=1). Las variantes (todo=2) solo desde el buscador.
const pool=(g,todo=0)=>[...(GIDX[g]?.[todo]||[]),...Object.keys(S.me).filter(k=>k.startsWith(g)&&E[k])].filter(k=>hayEq(k)&&!E[k][5]?.del&&!S.p.pain.some(x=>E[k][3].includes(x)));
/* Semana suave: después de 5 semanas seguidas entrenando casi completo, la sexta lleva menos series. */
function semanasSeguidas(){let n=0,w=addD(monday(),-7);const ds=new Set(S.log.map(l=>l.d+'|'+l.k)),c={};for(const x of ds){const m=monday(x.split('|')[0]);c[m]=(c[m]||0)+1}while((c[w]||0)>=Math.max(2,S.p.days-1)){n++;w=addD(w,-7)}return n}
const semanaSuave=()=>una('ss',semanaS),semanaS=()=>{const n=semanasSeguidas();return n>0&&n%6==5};
// Tiempo aproximado: 5 min de calentar, 35 s por serie, descansos y 1 min para cambiar de máquina.
/* Forma de entrenar: series y repeticiones fijas, o '' para que las decida el objetivo. */
const SERS={'':'Según mi objetivo',3:'3',4:'4',5:'5'},REPS={'':'Según mi objetivo','8-12':'8 a 12','12-15':'12 a 15',mix:'Fuerza al inicio, 12 a 15 después'};
const serC=()=>S.cfg.ser??(S.p.med||S.p.age<18?'':'4'),repC=()=>S.cfg.rep??(S.p.med||S.p.age<18?'':'12-15');
const minEj=x=>(x.sets*(x.sec?40:x.fijo?45:35)+(x.sets-1)*x.rest)/60+1,minDia=xs=>Math.round(5+xs.reduce((a,x)=>a+minEj(x),0));
/* Arma la semana según objetivo, días, tiempo, experiencia, deporte y molestias. */
const plan=()=>una('pl',armaPlan);
/* División: por músculos si ya entrenas y vas 3 días o más; si no, cuerpo completo o torso y pierna. S.cfg.div manda.
   Con molestia de hombro no alcanza para un día solo de empujes: va el reparto mezclado. */
const DIVS={mus:'Por músculos',tp:'Torso y pierna'},divC=()=>S.p.days<3||S.p.days==6||S.p.pain.includes('h')?'':S.cfg.div||(S.p.lvl?'mus':'tp');
function diasR(){const a=SEMANA[S.p.days],b=divC()=='mus'?SEMMUS[S.p.days]:a,o=b==a?SEMMUS[S.p.days]||a:a,k=S.cur?.k;
// Una sesión abierta termina con la división con la que empezó.
return k&&!b.includes(k)&&o.includes(k)?o:b}
function armaPlan(){const p=S.p,o=OBJ[p.goal],G=p.goal,nuevo=p.lvl==0,cuida=nuevo||p.age<18||p.age>64||p.med,suave=semanaSuave(),fs=+serC()||0,mix=repC()=='mix',fr=repC()?(mix?[12,15]:repC().split('-').map(Number)):null,foc=musC(),DS=DESG[goalE()];let nf=0;const MK={};
return brazos(diasR().map(k=>{const[n,sl]=T[k],pier=DEPIERNA.includes(k),used=new Set;
const mk=(key,g,t,id,pr,nn)=>{const sec=SEG.includes(id);let sets=o.s[t]??o.s.a,[a,b]=t=='t'?[10,15]:o.r[t],rest=t=='t'?60:o.d[t=='c'?0:t=='m'?1:2];
if(nuevo)sets=Math.max(2,sets-1);
// Recién empiezas, eres menor o tienes una condición: nada de pesos máximos.
if(cuida&&(t=='c'||t=='m')){a=8;b=12;rest=Math.min(rest,120)}
if(pier&&p.sport>=2&&t!='t')sets=Math.max(2,sets-1);
const fijo=fr&&!(mix&&t=='c');if(fijo){[a,b]=fr;rest=DS[b>12?0:1][t=='c'?0:t=='m'?1:2];if(cuida&&t!='c')rest=Math.max(rest,60)}if(fs)sets=fs;
if(sec){a=20;b=45}if(p.mins==45)rest=Math.min(rest,t=='c'?120:75);return{key,id,g,t,pr,sets,a,b,sec,rest,n:nn,...(fijo?{fijo:1}:{})}};
MK[k]=mk;let xs=sl.map((s,si)=>{if(s.ob&&!s.ob.split(' ').includes(G))return null;const sin=g=>pool(g).filter(z=>!used.has(z)),gr=gymI()&&!sin(s.g).length?(PARE[s.g]||[]).find(g=>sin(g).length)||s.g:s.g,op=pool(gr);if(!op.length)return null;const key=k+si;let id=S.alt[altK(key)];if(!op.includes(id))id=op.includes(gr+s.i)?gr+s.i:op.find(z=>!used.has(z))||op[0];if(used.has(id))id=op.find(z=>!used.has(z))||null;if(!id)return null;used.add(id);return mk(key,gr,s.t,id,s.p,op.length)}).filter(Boolean);
for(const g of/^empuje/.test(k)?['pe','ho','tr','la','pi','fl','co','re','ja','bi','gl','ca','cu']:/^tiron/.test(k)?['ja','re','bi','po','tz','an','co','gl','ca','cu']:gymI()?pier?['cu','za','ca','gl','fe','pa','pe','re','co']:['pe','re','ja','ho','la','po','bi','tr','gl','ca','cu','co']:['re','po','bi','fe','cu','ja','tr','gl','ca']){if(xs.length>=5)break;if(xs.some(x=>x.g==g))continue;const op=pool(g).filter(z=>!used.has(z));if(!op.length)continue;const key=k+'+'+g,id=op.includes(S.alt[altK(key)])?S.alt[altK(key)]:op[0];used.add(id);xs.push(mk(key,g,'a',id,3,op.length))}
// Músculo prioritario: pasa adelante y suma un ejercicio distinto, máximo 2 días.
if(foc.length){for(const x of xs)if(foc.includes(x.g))x.pr=1;if(nf<2&&xs.some(x=>foc.includes(x.g))){const ya=xs.filter(x=>foc.includes(x.g)).map(x=>x.g),g=[...foc].sort((a,b)=>ya.includes(a)-ya.includes(b)).find(g=>pool(g).some(z=>!used.has(z)));if(g){const op=pool(g),key=k+'*'+g,id=op.includes(S.alt[altK(key)])&&!used.has(S.alt[altK(key)])?S.alt[altK(key)]:op.find(z=>!used.has(z));used.add(id);nf++;const u=xs.map(x=>foc.includes(x.g)).lastIndexOf(true);xs.splice(u+1,0,mk(key,g,'a',id,1,op.length))}}}
// Ajusta al tiempo: primero quita series de lo aislado, luego ejercicios menos importantes.
const lim=p.mins-carMin(),todas=xs.reduce((a,x)=>a+x.sets,0),baja=(f,m)=>{for(let i=xs.length;i--&&minDia(xs)>lim;)if(f(xs[i])&&xs[i].sets>m)xs[i].sets--};
const mn=fs?4:5,brz=/^empuje/.test(k)?'tr':/^tiron/.test(k)?'bi':'',saca=(m,ok=()=>true)=>{while(minDia(xs)>lim&&xs.length>mn){const q=xs.reduce((a,x)=>x.pr>=m&&ok(x)&&!(x.g==brz&&xs.filter(z=>z.g==brz).length<2)&&(!a||x.pr>=a.pr)?x:a,null);if(!q)break;xs=xs.filter(x=>x!=q)}};
// Con series fijas no se quitan series: se dejan los ejercicios más importantes.
if(fs){saca(5);saca(4);saca(3);saca(2);if(brz)saca(1,x=>x.t!='c'&&foc.includes(x.g));if(minDia(xs)>lim)for(const x of xs)x.rest=Math.min(x.rest,60)}else{baja(x=>x.pr>=4,2);baja(x=>x.t=='c',3);saca(5);baja(x=>x.t!='c'&&x.t!='m',2);saca(4);baja(x=>x.t=='m',2);saca(3);baja(x=>x.t=='c',2)}
const faltan=todas-xs.reduce((a,x)=>a+x.sets,0);if(suave)for(const x of xs)x.sets=Math.max(1,Math.ceil(x.sets*.6));
// El nombre dice lo que lleva: si por una molestia o tu equipo entran otros músculos, cambia.
const ms=TODM.filter(m=>xs.some(x=>MU[x.g][m]==1)),otro=brz&&(brz=='tr'?['Pecho','Hombros','Tríceps']:['Espalda','Bíceps']).some(m=>!ms.includes(m))|ms.some(m=>!(brz=='tr'?['Pecho','Hombros','Tríceps']:['Espalda','Bíceps','Hombros']).includes(m));
return{k,n:otro&&ms.length?nomMs(ms):n,xs,min:minDia(xs),faltan,suave,pier}}),MK,foc)}
/* Reparte mejor: si a un brazo le tocan pocas series y a otro músculo de torso le sobran, cambia un ejercicio secundario por uno de brazo. */
function brazos(pl,MK,foc){if(pl.length<3)return pl;for(const[g,m]of[['tr','Tríceps'],['bi','Bíceps']]){const v=volumen(pl),op=pool(g);if(!op.length||v[m]>=9)continue;let c=null;for(const d of pl)if(!d.pier&&!(g=='tr'?/^tiron/:/^empuje/).test(d.k)&&!d.xs.some(x=>x.g==g))for(const x of d.xs){const M=Object.keys(MU[x.g])[0];
if(x.t=='c'||foc.includes(x.g)||!['Hombros','Espalda','Pecho'].includes(M)||v[M]-x.sets<9||d.xs.some(z=>z.g=='bi'||z.g=='tr')||x.g=='pi'||x.g=='po')continue;const p=v[M]*10+(x.t=='m'?0:3);if(!c||p>c.p)c={d,x,p}}
if(c){const key=c.d.k+'~'+g,id=op.includes(S.alt[altK(key)])?S.alt[altK(key)]:op[0],n=MK[c.d.k](key,g,'a',id,3,op.length);n.sets=Math.min(n.sets,c.x.sets);c.d.xs=c.d.xs.filter(x=>x!=c.x).concat(n);c.d.min=minDia(c.d.xs)}}return pl}
/* Series por músculo a la semana: directas valen 1 y las que ayudan, media. */
function volumen(pl=plan()){const v={};for(const d of pl)for(const x of d.xs)for(const[m,f]of Object.entries(MU[x.g]))v[m]=(v[m]||0)+x.sets*f;return v}
/* Qué toca hoy con ese ejercicio según tus últimas veces. */
const e1=s=>Math.max(...s.map(q=>q[0]*(1+Math.min(q[1],15)/30)));
/* Progresión: primero completas las repeticiones, después sube el peso. l.f es cómo se sintió: 0 fácil, 1 bien, 2 muy pesado. */
const salto=(x,kg)=>['cu','ca','ex','fe','pa','za','gl','ad'].includes(x.g)?kg>=40?5:2.5:kg>=12.5?2.5:1;
const masBajo=(x,kg)=>{const p=salto(x,kg);return n1(Math.max(1,Math.min(kg-p,Math.round(kg*.9/p)*p)))};
/* Máquina asistida: ahí los kilos son ayuda, así que avanzar es bajarlos. */
const AY=id=>id=='ja9'||id=='jai',sinP=id=>!id.includes('_')&&([4,7,9,10].includes(tipE(id))||['red','rem','poc','cor','coz','co13','glf','fea','jak','jal','coy'].includes(id)||!!VT[id]&&sinP(VT[id]));
const e1k=(s,id)=>AY(id)?e1(s.map(q=>[Math.max(1,weightNow()-q[0]),q[1]])):e1(s);
function consejoA(x,l){const mx=Math.max(...l.s.map(s=>s[0])),to=n=>l.s.length>=Math.min(x.sets,3)&&l.s.every(s=>s[1]>=n),k=n1(Math.max(0,mx-5));if(!mx)return{m:to(x.b)?'Ya lo haces sin ayuda. <b>Baja en 3 segundos</b> o pasa a dominadas.':'Ya lo haces sin ayuda. Busca una repetición más.',kg:0};
if(to(x.b)&&l.f!=2)return{m:k?`<b>Hoy baja la ayuda a ${k} kg</b> y vuelve a ${x.a} repeticiones.`:'<b>Hoy prueba sin ayuda.</b>',kg:k,sube:1,igual:1};
if(l.f==2&&l.s.filter(s=>s[1]<x.a).length*2>=l.s.length)return{m:`Estuvo muy pesado. Hoy ponle ${n1(mx+5)} kg de ayuda y complétalas.`,kg:n1(mx+5),baja:1,igual:1};
return{m:'Misma ayuda y busca una repetición más. En esta máquina, menos kilos es más difícil.',kg:mx}}
/* Primera vez en una variante: parte de lo que ya levantas en el ejercicio base. A un brazo o pierna, un poco menos de la mitad. */
function parte(x){const b=x.id=='ex2'?'ex1':VARI[x.id]?.[0],l=b&&S.last[b];if(!l||AY(b))return null;const mx=Math.max(...l.s.map(s=>s[0])),p=salto(x,mx/2),k=Math.floor(mx*(/a una? (brazo|pierna)/.test(E[x.id][0])?.45:.9)/p)*p;return k>0?{kg:n1(k),mx,b}:null}
function consejo(x){const l=S.last[x.id];if(!l){if(x.sec)return{m:'Primera vez: aguanta con buena postura.'};if(AY(x.id))return{m:`Primera vez: pon ayuda hasta que te salgan ${x.a}. En esta máquina, menos kilos es más difícil.`};if(sinP(x.id))return{m:'Primera vez: hazlo con tu propio peso y deja 2 o 3 repeticiones en reserva.'};const p=parte(x);return p?{m:`Primera vez. En ${E[p.b][0].toLowerCase()} usas ${n1(p.mx)} kg: <b>prueba con ${p.kg} kg</b> y ajusta.`,kg:p.kg}:{m:'Primera vez: busca un peso que te deje 2 o 3 repeticiones en reserva.'}}
if(AY(x.id))return consejoA(x,l);
const mx=Math.max(...l.s.map(s=>s[0])),bien=l.s.filter(s=>s[1]>=x.a).map(s=>s[0]),kg=bien.length?Math.max(...bien):mx,cuida=cuidaP(),todas=n=>l.s.length>=Math.min(x.sets,3)&&l.s.every(s=>s[1]>=n);
const dias=isDate(l.d)?Math.round((toD(day0())-toD(l.d))/864e5):0;
if(dias>21&&kg>1)return{m:`Vuelves después de ${dias} días. Hoy baja a ${masBajo(x,kg)} kg y retoma con calma.`,kg:masBajo(x,kg),baja:1};
if(semanaSuave())return{m:'Semana suave: mismo peso, menos series. Llegas fresco a la próxima.',kg:mx};
if(todas(x.b)){if(x.sec)return{m:'Aguanta un poco más hoy.'};if(!mx)return{m:EQ[x.id]===''||x.id=='ja8'?'<b>Hoy hazlo más lento:</b> baja en 3 segundos, o suma 2 repeticiones.':'<b>Hoy ponle peso.</b>'};
if(l.f==2)return{m:`Llegaste a todas, pero te pesó. Repite ${n1(mx)} kg una vez más y después subimos.`,kg:mx,igual:1};
return{m:`<b>Hoy sube a ${n1(mx+salto(x,mx))} kg</b> o la placa que sigue, y vuelve a ${x.a} repeticiones.`,kg:n1(mx+salto(x,mx)),sube:1}}
if(l.f===0&&!cuida&&!x.sec&&mx&&todas(Math.ceil((x.a+x.b)/2)))return{m:`Te salió fácil. <b>Hoy sube a ${n1(mx+salto(x,mx))} kg</b> o la placa que sigue, desde ${x.a} repeticiones.`,kg:n1(mx+salto(x,mx)),sube:1};
const h=x.sec?[]:S.log.flatMap(q=>q.x.filter(z=>z[0]==x.id).map(z=>z[1])).slice(-4);
if(h.length==4&&mx&&Math.max(...h.slice(1).map(e1))<=e1(h[0])*1.005)return target().goal=='lose'||target().goal=='recomp'?{m:'Mantienes tu fuerza mientras bajas: vas bien. Si te sobran ganas, busca una repetición más.',kg:mx}:{m:`Llevas 3 sesiones sin avanzar. Baja a ${masBajo(x,mx)} kg, hazlo perfecto y vuelve a subir, o cambia de ejercicio.`,kg:masBajo(x,mx),baja:1};
if(!x.sec&&mx&&l.f==2&&l.s.filter(s=>s[1]<x.a).length*2>=l.s.length&&masBajo(x,mx)<mx)return{m:`Estuvo muy pesado. Hoy baja a ${masBajo(x,mx)} kg y complétalas con buena técnica.`,kg:masBajo(x,mx),baja:1};
// Probaste varios pesos: se toma el más alto que completaste.
if(!x.sec&&kg&&l.s.some(s=>s[0]!=kg))return{m:`Usa ${n1(kg)} kg en todas las series. Cuando las completes, subimos.`,kg,igual:1,mix:1};
if(l.s.some(s=>s[1]<x.a)&&!x.sec)return{m:`Quédate en ese peso hasta llegar a ${x.a} en todas.`,kg};
return{m:l.f==2?'Te pesó: repite lo mismo hoy. Si sale mejor, suma una repetición.':'Busca una repetición más con el mismo peso.',kg}}
/* Repeticiones que te tocan hoy en cada serie. Sin historia, no hay meta. */
function metaR(x){const l=S.last[x.id];if(!l)return null;const c=consejo(x),paso=x.sec?5:1;return Array.from({length:x.sets},(_,j)=>{const r=(l.s[j]||l.s[l.s.length-1])[1];return c.sube||c.baja||c.mix?x.a:Math.max(Math.min(r,x.a),Math.min(x.b,l.f==2?r:r+paso))})}
/* Cuánto falta para subir de peso: repeticiones que te separan del tope en todas las series. */
function camino(x){const l=S.last[x.id],c=consejo(x);if(!l)return null;if(AY(x.id)){const k=Math.max(...l.s.map(s=>s[0])),f=Array.from({length:x.sets},(_,j)=>Math.max(0,x.b-(l.s[j]?.[1]||0))).reduce((a,b)=>a+b,0);return{kg:k,c,sig:n1(Math.max(0,k-5)),fal:f,f:c.sube?1:Math.max(0,1-f/(x.sets*(x.b-x.a)))}}const mx=c.mix?c.kg:Math.max(...l.s.map(s=>s[0])),tot=x.sets*(x.b-x.a),va=Array.from({length:x.sets},(_,j)=>{const s=l.s[j];return s&&s[0]>=mx?Math.max(0,Math.min(x.b,s[1])-x.a):0}).reduce((a,b)=>a+b,0),fal=Array.from({length:x.sets},(_,j)=>{const s=l.s[j];return Math.max(0,x.b-(s&&s[0]>=mx?s[1]:0))}).reduce((a,b)=>a+b,0);return{kg:mx,c,sig:n1(mx+salto(x,mx)),fal,f:c.sube?1:Math.min(1,va/tot)}}
// Lo que no te gusta también saca sus versiones parecidas.
const PRIMOS={leched:'leche',blanco:'pescado',papafrita:'papa'};
const okDish=d=>d.x.every(([f])=>!S.p.no.includes(f)&&!S.p.no.includes(PRIMOS[f])&&!F[f][2].split(' ').some(t=>t&&S.p.al.includes(t)));
// x: 1 cuando el día quedó lejos de la meta y hay que abrir más el rango de cantidades.
function portion(d,k,P,x){const mac=(f,g)=>F[f][1].map(v=>v*g/100);const rnd=(f,g)=>{const u=F[f][3];if(u){const h=MITAD.includes(f)?.5:1;return Math.max(h,Math.round(g/u[0]/h)*h)*u[0]}const q=g<20?5:10;return Math.max(q,Math.round(g/q)*q)};
let fix=[0,0],pr=[0,0],cb=[0,0];for(const[f,g,r]of d.x){const m=mac(f,g),b=r=='p'?pr:r=='c'?cb:fix;b[0]+=m[0];b[1]+=m[1]}
let c=1,q=1;for(let i=0;i<12;i++){q=pr[1]?Math.min(x?3:2.2,Math.max(.6,(P-fix[1]-cb[1]*c)/pr[1])):1;c=cb[0]?Math.min(x?3.5:2.6,Math.max(x?.2:.35,(k-fix[0]-pr[0]*q)/cb[0])):1}
let z=1;if(x&&fix[0]+pr[0]*q+cb[0]*c>k){if(pr[0])q=Math.min(q,Math.max(.4,(k-fix[0]-cb[0]*c)/pr[0]));if(fix[0])z=Math.min(1,Math.max(.5,(k-pr[0]*q-cb[0]*c)/fix[0]))}
const it=d.x.map(([f,g,r])=>[f,rnd(f,g*(r=='p'?q:r=='c'?c:z))]),s=[0,0,0,0],put=(f,g)=>mac(f,g).forEach((v,i)=>s[i]+=v);for(const[f,g]of it)put(f,g);let ad=0;for(const[f,g]of[['platano',110],['palta',60],['pan',60],['papaya',250],['manzana',150],['camote',150]]){if(ad>(x?4:2)||k-s[0]<Math.max(90,k*.06))break;if(it.some(z=>z[0]==f)||!okDish({x:[[f]]}))continue;it.push([f,g]);put(f,g);ad++}return{it,k:Math.round(s[0]/5)*5,P:Math.round(s[1]),C:Math.round(s[2]),G:Math.round(s[3])}}
/* Sugerencias de un momento: orden fijo por día y momento, para que no salten cuando cambia tu meta. */
const PROT=Object.keys({pollo:1,pavo:1,res:1,cerdo:1,higado:1,sangrecita:1,marisco:1,camaron:1,pescado:1,blanco:1,atun:1,huevo:1,queso:1,yogur:1,lenteja:1,frejol:1,garbanzo:1,pallar:1});
const prota=d=>d.x.find(q=>PROT.includes(q[0]))?.[0]||'';
function opciones(ty,k,P,w,mi){const ok=x=>x.filter(d=>d.t==ty&&okDish(d)),rota=(l,s)=>{const a=l.length?(w*s+mi*7)%l.length:0;return l.slice(a).concat(l.slice(0,a)).map(d=>({d,q:portion(d,k,P)}))},cerca=x=>Math.abs(x.q.k-k)<=k*.16;
const nue=rota(ok(D.filter(d=>d.f||typeof d.i=='string')),5),b=nue.filter(cerca);let use=porObj(b.filter(x=>x.q.P>=P*.8)).concat(b.filter(x=>x.q.P<P*.8));
if(use.length<5)use=use.concat(rota(ok(D.filter(d=>!d.f&&typeof d.i!='string')),2).filter(cerca));if(use.length<5)use=use.concat(rota(ok(DR),1).filter(cerca));
if(!use.length)use=rota(ok(D.concat(DR)),1).sort((a,b)=>Math.abs(a.q.k-k)-Math.abs(b.q.k-k)).slice(0,5);
// Que las 5 no sean todas de lo mismo: máximo 2 con la misma proteína por tanda.
const o=[],r=[...use];while(r.length){const t=o.length%5?o.slice(-(o.length%5)):[],i=r.findIndex(x=>t.filter(y=>prota(y.d)==prota(x.d)).length<2);o.push(r.splice(Math.max(0,i),1)[0])}return o}
/* Menú de un día. e = lo que ya comiste: lo que falta se reparte entre las comidas que quedan. */
const hecha=(e,mi)=>!!e[mi]||Object.values(e).some(x=>x.m===mi);
function menu(w,t=target(),e={}){const ms=MEALS[S.p.meals],es=Object.values(e);let lunch=[],fk=1,fp=1;
if(es.length){const q=ms.reduce((a,m,i)=>a+(hecha(e,i)?0:m[2]),0),lim=(x,a,b)=>Math.min(b,Math.max(a,x));if(q){fk=(t.k-es.reduce((a,x)=>a+x.k,0))/(t.k*q);fp=(t.P-es.reduce((a,x)=>a+x.P,0))/(t.P*q);fk=Math.abs(fk-1)<.08?1:lim(fk,.7,1.3);fp=Math.abs(fp-1)<.08?1:lim(fp,.7,1.4)}}
return ajustar(t,ms.map(([ty,n,fr],mi)=>{const h=hecha(e,mi),k=t.k*fr*(h?1:fk),P=t.P*fr*(h?1:fp),use=opciones(ty,k,P,w,mi),key=w+'-'+mi;if(!use.length)return{n,mi,key,k,none:1};
const sv=use.find(x=>x.d.i===S.pick[key]),df=(ty=='c'&&use.slice(0,5).find(z=>!z.d.x.some(q=>q[2]!='f'&&lunch.includes(q[0]))))||use[0],x=sv||df;if(ty=='a')lunch=df.d.x.filter(q=>q[2]!='f').map(q=>q[0]);return{n,key,mi,use,h,mk:k,mP:P,d:x.d,...x.q}}))}
// Si lo que falta del día se aleja más de 6% de la meta o le falta proteína, recalcula las cantidades de los mismos platos.
function ajustar(t,m){const v=m.filter(x=>!x.none&&!x.h);if(!v.length||m.some(x=>x.none))return m;const K=v.reduce((a,x)=>a+x.mk,0),PP=v.reduce((a,x)=>a+x.mP,0),sum=(l,c)=>l.reduce((a,x)=>a+(x.none||x.h?0:x[c]),0),err=l=>Math.abs(sum(l,'k')-K)/K+Math.max(0,.92-sum(l,'P')/PP)*.6;
let f=1,g=1,best=m,e0=err(m);for(let i=0;i<9&&(Math.abs(sum(m,'k')-K)>K*.06||sum(m,'P')<PP*.92);i++){m=m.map(x=>x.none||x.h?x:{...x,...portion(x.d,x.mk*f,x.mP*g,1)});const e=err(m);if(e<e0){e0=e;best=m}f=Math.min(1.8,Math.max(.5,f*K/sum(m,'k')));g=Math.min(1.8,Math.max(1,g*PP/sum(m,'P')))}return best}
const qty=(f,g)=>{const u=F[f][3];if(u){const c=g/u[0],t=Math.floor(c),z=c%1?'½':'';return`${(t||'')+z} ${c<=1?u[1]:u[2]}`}if(f=='aceite'||f=='sillao')return`${g/5} cdta`;if(['arroz','quinua','fideo','lenteja','frejol'].includes(f)){const t=Math.round(g/160*4)/4,s={0:'',.25:'¼',.5:'½',.75:'¾'};return`${g} g (${(Math.floor(t)||'')+s[t%1]} taza${t>1?'s':''})`}return`${g} ${f=='leche'?'ml':'g'}`};
function trend(){const w=S.w,l=w[w.length-1];if(!l)return null;const st=addD(l[0],-28),r=w.filter(x=>x[0]>=st&&x[0]>=(S.adjAt||'')),n=r.length;if(n<3)return null;const x=r.map(q=>Math.round((toD(q[0])-toD(r[0][0]))/864e5)),y=r.map(q=>q[1]);if(x[n-1]<13)return null;const mx=x.reduce((a,b)=>a+b)/n,my=y.reduce((a,b)=>a+b)/n;let a=0,b=0;x.forEach((v,i)=>{a+=(v-mx)*(y[i]-my);b+=(v-mx)**2});return a/b*7}
function advice(){const s=trend(),t=target(),kg=weightNow();if(s==null)return{m:'Pésate 2 o 3 veces por semana, en ayunas. Con dos semanas de datos la app te dirá si conviene ajustar tus calorías.'};const pc=s/kg*100,txt=Math.abs(s)<.05?'Tu peso está parejo. ':`${s>0?'Subes':'Bajas'} ${n1(Math.abs(s))} kg por semana. `;const lose=t.goal=='lose',rec=t.goal=='recomp',lo=lose?-1:rec?-.8:t.goal=='gain'?.05:-.3,hi=lose?-.3:rec?-.1:t.goal=='gain'?.45:.3;
if(pc>hi&&(t.k-100<t.min||t.why))return{m:txt+'No conviene bajar más las calorías. Revisa porciones y extras, o consulta a un nutricionista.'};if(pc>hi)return{m:txt+'Es más de lo que buscas.',b:-100};if(pc<lo)return{m:txt+'Es menos de lo que buscas; subir un poco las calorías cuida tu músculo y tu energía.',b:t.why?0:100};return{m:txt+'Buen ritmo: no cambies nada.'}}
