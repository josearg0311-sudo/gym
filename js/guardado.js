/* ---------- Estado y guardado ---------- */
const KEY='plan-gym-v1',$=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const blank=()=>({t:0,p:null,d:{pain:[],al:[],no:[],meals:'4',mins:'60'},alt:{},next:0,cur:null,last:{},log:[],pick:{},eat:{},w:[],adj:0,adjAt:'',shop:{},mf:{},md:[],me:{},act:{},pag:{},card:null,par:{sem:{},f:{},no:[]},ade:[],fz:'',agua:{},sue:{},fut:{},hist:{},cin:[],ami:[],red:[],pre:{},pas:{},mds:{},ref:[],dia:{},gyms:null,gy:0,dg:[],elg:null,sel:null,fij:{},bk:'',nt:{},cod:{},mr:[],br:20,cfg:{tema:'auto',tono:'d',foco:'',pm:0,rec:{}},kb:{kg:'',min:15,cur:null,log:[]}});
let alGuardar=null;
const VER=32; // igual que VERSION en sw.js
let verT='',S=blank(),tab='hoy',day=null,OKW='Guardado solo en este teléfono.',where=OKW,armed='',porRec=null,pedir=null,sinNet=false,cambiando=false;
const mayu=s=>s[0].toUpperCase()+s.slice(1),day0=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,toD=s=>{const[a,b,c]=s.split('-');return new Date(a,b-1,c)},addD=(s,n)=>{const d=toD(s);d.setDate(d.getDate()+n);return day0(d)},monday=(s=day0())=>addD(s,-((toD(s).getDay()+6)%7)),nice=s=>toD(s).toLocaleDateString('es-PE',{weekday:'long',day:'numeric',month:'long'}),dow=s=>(toD(s).getDay()+6)%7;
const load=o=>{S=Object.assign(blank(),o);S.d=Object.assign(blank().d,S.d);edadV(S);S.kb=Object.assign(blank().kb,S.kb);S.par=Object.assign(blank().par,S.par);S.cfg=Object.assign(blank().cfg,S.cfg);VN++;tema();registrar();arreglarSesion()};
// Una sesión a medias que ya no calza con la rutina se descarta, para que la pantalla no falle.
const arreglarSesion=()=>{if(S.cur){const c=S.p&&curD();if(!c||!isObj(S.cur.s)||S.cur.k!='libre'&&!c.xs.some(x=>S.cur.s[x.key]?.length)){S.cur=null;return}for(const x of c.xs)if(!Array.isArray(S.cur.s[x.key]))S.cur.s[x.key]=[]}};
const save=()=>{S.t=Date.now();VN++;S.log=S.log.slice(-2000);S.kb.log=S.kb.log.slice(-1500);const lim=addD(day0(),-60);for(const k in S.eat)if(k<lim){S.hist[k]=sello(k);delete S.eat[k]}const lp=addD(day0(),-7);for(const k in S.par.f)if(k<lp)delete S.par.f[k];S.par.no=S.par.no.filter(d=>d>=lp);const la=addD(day0(),-3650);for(const k in S.act)if(k<la)delete S.act[k];try{localStorage.setItem(KEY,JSON.stringify(S));where=OKW;alGuardar?.();return true}catch{where='No se pudo guardar en este teléfono. Copia tu respaldo antes de salir.';return false}};
/* Revisa un respaldo antes de usarlo: bota lo dañado y falla si no hay un perfil completo. */
const isDate=x=>typeof x=='string'&&/^\d{4}-\d\d-\d\d$/.test(x)&&day0(toD(x))==x,isObj=x=>!!x&&typeof x=='object'&&!Array.isArray(x),isN=(x,a,b)=>typeof x=='number'&&x>=a&&x<=b;
const limpio=(s,n)=>String(s??'').replace(/[<>&"'`|\\]/g,'').replace(/\s+/g,' ').trim().slice(0,n);
function cleanPropios(o){const obj=x=>isObj(x)?x:{},mf={},me={},md=[];
// Si un ingrediente llega sin su lista de alergias, se asume que las lleva todas.
for(const[k,f]of Object.entries(obj(o.mf)))if(/^x[a-z0-9]{3,20}$/.test(k)&&isObj(f)&&limpio(f.n,40)&&Array.isArray(f.m)&&f.m.length==4&&f.m.every(v=>isN(v,0,900)))mf[k]={n:limpio(f.n,40),m:f.m,al:Array.isArray(f.al)&&f.al.every(a=>Object.hasOwn(AL,a))?[...f.al]:Object.keys(AL)};
const hay=f=>Object.hasOwn(mf,f)||(f[0]!='x'&&Object.hasOwn(F,f));
for(const z of Array.isArray(o.md)?o.md:[])if(isObj(z)&&/^m[a-z0-9]{3,20}$/.test(z.id)&&limpio(z.n,50)&&'dasc'.includes(z.t)&&z.t.length==1&&Array.isArray(z.x)&&z.x.length&&z.x.every(q=>Array.isArray(q)&&typeof q[0]=='string'&&hay(q[0])&&isN(q[1],1,1500)))md.push({id:z.id,t:z.t,n:limpio(z.n,50),x:z.x.map(q=>[q[0],q[1]])});
for(const[k,e]of Object.entries(obj(o.me)))if(/^[a-z]{2}_[a-z0-9]{3,20}$/.test(k)&&Object.hasOwn(GRUPOS,k.slice(0,2))&&isObj(e)&&limpio(e.n,50)){me[k]={n:limpio(e.n,50),tip:limpio(e.tip,140),dz:typeof e.dz=='string'&&/^[rhe]*$/.test(e.dz)?e.dz:'rhe',foto:/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(e.foto)?e.foto:''};if(e.del)me[k].del=1}
const b=obj(o.kb),kb=blank().kb,c=b.cur,xs=x=>Array.isArray(x)&&x.length&&x.every(k=>Object.hasOwn(KB,k));if(KKG.includes(b.kg))kb.kg=b.kg;if(KMIN[b.min])kb.min=+b.min;if(Object.hasOwn(KBR,b.rut))kb.rut=b.rut;if([30,40,45].includes(b.rit))kb.rit=b.rit;if(b.son===0)kb.son=0;
if(Array.isArray(b.log))kb.log=b.log.filter(l=>isObj(l)&&isDate(l.d)&&isN(l.kg,1,100)&&isN(l.min,1,60)&&xs(l.x));
if(isObj(c)&&isDate(c.d)&&KKG.includes(c.kg)&&KMIN[c.min]&&xs(c.x)&&isN(c.t0,1,9e15)&&isN(c.v,1,9e15))kb.cur={d:c.d,kg:c.kg,min:+c.min,lvl:c.lvl?1:0,x:[...c.x],t0:c.t0,v:c.v,p:+c.p||0,...([30,40,45].includes(c.tr)?{tr:c.tr}:{}),...(Object.hasOwn(KBR,c.rut)?{rut:c.rut}:{})};
return{mf,md,me,kb}}
// Cardio de una sesión: máquina, minutos e intensidad
const limpiaCar=x=>isObj(x)&&Object.hasOwn(CAR,x.c)&&[0,1,2].includes(x.i)?{c:x.c,m:isN(+x.m,0,300)?x.m:'',i:x.i}:null;
function clean(o){if(!isObj(o)||!isObj(o.p)||!Array.isArray(o.w)||!Array.isArray(o.log))throw Error('no es un respaldo');
const mio=cleanPropios(o),FF={...F};for(const k in FF)if(k[0]=='x')delete FF[k];Object.assign(FF,mio.mf);if(Array.isArray(o.p.no))o.p.no=o.p.no.filter(k=>typeof k!='string'||k[0]!='x'||Object.hasOwn(FF,k));
const p={...o.p},obj=x=>isObj(x)?x:{},only=(a,m)=>Array.isArray(a)?a.filter(x=>Object.hasOwn(m,x)):[];
for(const k in Q){if(!Object.hasOwn(Q[k][1],p[k]))throw Error('perfil incompleto: '+k)}
// Sin estas listas no se sabe qué evitar: mejor rechazar que perder una alergia.
for(const[k,m]of[['al',AL],['pain',PAIN],['no',FF]])if(!Array.isArray(p[k])||p[k].some(x=>!Object.hasOwn(m,x)))throw Error('lista dañada: '+k);
for(const[k,a,b]of[['age',14,90],['cm',130,220],['kg',35,250]]){p[k]=+p[k];if(!isN(p[k],a,b))throw Error('dato fuera de rango: '+k)}
p.name=String(p.name||'').slice(0,30);if('med'in p)p.med=!!p.med;p.gkg=+p.gkg||'';if(p.gkg){const b=p.gkg/(p.cm/100)**2;if(b<18.5||b>45||p.gkg<35)p.gkg=''}
for(const k of['days','sport','job','lvl','mins','meals'])p[k]=+p[k];
const sets=a=>Array.isArray(a)?a.filter(s=>Array.isArray(s)&&isN(s[0],0,2000)&&isN(s[1],0,5000)).map(s=>[s[0],s[1]]):[];
const d=Object.assign(blank().d,obj(o.d));for(const[k,m]of[['al',AL],['pain',PAIN],['no',FF]])d[k]=only(d[k],m);
const w=o.w.filter(x=>Array.isArray(x)&&isDate(x[0])&&isN(x[1],35,250)).map(x=>[x[0],x[1]]).sort((a,b)=>a[0]<b[0]?-1:1);
const log=o.log.filter(l=>isObj(l)&&isDate(l.d)&&Array.isArray(l.x)).map(l=>({...l,x:l.x.filter(Array.isArray).map(([id,s])=>[String(id),sets(s)]).filter(q=>q[1].length)}));
const last={};for(const[k,l]of Object.entries(obj(o.last))){const s=sets(l?.s);if(s.length){last[k]={d:isDate(l.d)?l.d:'',s};if([0,1,2].includes(l.f))last[k].f=l.f}}
const eat={};for(const[k,e]of Object.entries(obj(o.eat)))if(isDate(k)){eat[k]={};for(const[m,x]of Object.entries(obj(e)))if(isObj(x)&&/^(\d|x\d+)$/.test(m)&&isN(x.k,0,5000)&&isN(x.P,0,400)){const z=eat[k][m]={...x,n:String(x.n||'').slice(0,80)};for(const c of['C','G'])if(c in z&&!isN(z[c],0,900))delete z[c];if('m'in z&&!(Number.isInteger(z.m)&&z.m>=0&&z.m<6))delete z.m;if('h'in z&&!(Number.isInteger(z.h)&&z.h>=0&&z.h<1440))delete z.h;if(('q'in z||'u'in z)&&!(isN(z.q,.01,3000)&&['p','g','l','u'].includes(z.u))){delete z.q;delete z.u}}}
const act={};for(const[k,l]of Object.entries(obj(o.act)))if(isDate(k)&&Array.isArray(l)){const v=l.filter(x=>isObj(x)&&Object.hasOwn(ACT,x.a)&&isN(x.m,1,600)&&[0,1,2].includes(x.i)&&isN(x.k,0,6000)).map(x=>({a:x.a,m:x.m,i:x.i,k:x.k,...(x.n?{n:limpio(x.n,30)}:{}),...(typeof x.s=='string'?{s:limpio(x.s,20)}:{}),...(isN(x.id,1,9e15)?{id:x.id}:{})}));if(v.length)act[k]=v}
const card=limpiaCar(o.card);
const op=obj(o.par),sano=(x,f)=>Object.fromEntries(Object.entries(obj(x)).filter(([k,a])=>f(k)&&DEP.includes(a))),par={sem:sano(op.sem,k=>/^[0-6]$/.test(k)),f:sano(op.f,isDate),no:(Array.isArray(op.no)?op.no:[]).filter(isDate)};
const cur=isObj(o.cur)&&isDate(o.cur.d)&&isObj(o.cur.s)&&Object.values(o.cur.s).every(a=>Array.isArray(a)&&a.every(Array.isArray))?o.cur:null;
return{...o,...mio,t:+o.t||0,p,d,w:w.length?w:[[day0(),p.kg]],log:log.map(l=>{const c=limpiaCar(l.car),{car,...r}=l;return limpiaL(c?{...r,car:c}:r)}),last,eat,act,card,par,...(({mus,...z})=>{const m=limpiaMot(o);if(mus)m.cfg.mus=mus;return{...m,...z}})(limpiaObj(o)),...limpiaDia(o),...limpiaPro(o),cod:limpiaCod(o),dg:Array.isArray(o.dg)?[...new Set(o.dg)].filter(i=>Number.isInteger(i)&&i>=0&&i<7).sort():[],elg:limpiaE(o.elg),sel:limpiaSel(o.sel),fij:limpiaFij(o.fij),bk:isDate(o.bk)?o.bk:'',ade:(Array.isArray(o.ade)?o.ade:[]).filter(k=>Object.hasOwn(T,k)),fz:Object.hasOwn(T,o.fz)?o.fz:'',cur:cur&&{...cur,...('car'in cur?{car:limpiaCar(cur.car)||{c:'',m:'',i:1}}:{})},pag:Object.fromEntries(Object.entries(obj(o.pag)).filter(([k,n])=>/^\d-\d$/.test(k)&&Number.isInteger(n)&&n>=0)),alt:obj(o.alt),pick:obj(o.pick),shop:obj(o.shop),next:Number.isInteger(o.next)&&o.next>=0?o.next:0,adj:isN(o.adj,-1000,1000)?o.adj:0,adjAt:isDate(o.adjAt)?o.adjAt:''}}
