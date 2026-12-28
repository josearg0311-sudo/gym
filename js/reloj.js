/* ---------- Relojes: hora real, cronómetro, avisos con sonido y si un alimento va bien a esta hora ---------- */
const horaT=m=>{const h=Math.floor(m/60);return`${h%12||12}:${String(m%60).padStart(2,'0')} ${h<12?'a. m.':'p. m.'}`};
const minA=(d=new Date())=>d.getHours()*60+d.getMinutes(),hm=m=>`${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;
const deHm=s=>/^\d\d:\d\d$/.test(s)?+s.slice(0,2)*60+ +s.slice(3):null;
const largo=s=>{s=Math.max(0,Math.floor(s));const h=Math.floor(s/3600);return h?`${h}:${String(Math.floor(s/60)%60).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`:`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
/* ---------- Sonido ---------- */
let AX=null;const conSon=()=>S.kb.son!==0;
function pita(largoP){if(!conSon())return;try{AX=AX||new(window.AudioContext||window.webkitAudioContext)();if(AX.state=='suspended')AX.resume();const o=AX.createOscillator(),g=AX.createGain(),t=AX.currentTime,d=largoP?.45:.12;o.frequency.value=largoP?1175:784;g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AX.destination);o.start(t);o.stop(t+d)}catch{}}
const vibra=x=>{try{navigator.vibrate?.(x)}catch{}};
const vSon=()=>`<button class="full" data-a="son" aria-pressed="${conSon()}">Sonido: ${conSon()?'encendido':'apagado'}</button>`;
/* ---------- Cronómetro: normal, cuenta atrás e intervalos ---------- */
const KCR='plan-gym-cro',CR0=()=>({m:'cro',on:0,ac:0,lp:[],s:60,tr:30,de:15,v:8});
let Cr=(()=>{try{const x=JSON.parse(sessionStorage.getItem(KCR)),b=CR0();if(!x||!['cro','tem','int'].includes(x.m))return b;for(const k of['on','ac','s','tr','de','v'])if(Number.isFinite(x[k])&&x[k]>=0)b[k]=x[k];b.m=x.m;b.lp=Array.isArray(x.lp)?x.lp.filter(Number.isFinite).slice(0,50):[];b.s=b.s||60;b.tr=b.tr||30;b.v=b.v||8;return b}catch{return CR0()}})(),crF='';
const crG=()=>{try{sessionStorage.setItem(KCR,JSON.stringify(Cr))}catch{}};
const crS=()=>(Cr.ac+(Cr.on?Date.now()-Cr.on:0))/1e3;
/* Qué se ve ahora: [número, título, detalle, clave de fase, segundos que faltan]. */
function crVe(){const s=crS();if(Cr.m=='cro')return[largo(s),Cr.on?'Corriendo':s?'En pausa':'Listo','','',null];
if(Cr.m=='tem'){const q=Cr.s-s;return q<=0?['0:00','Se acabó el tiempo','','fin',0]:[reloj(q),Cr.on?'Falta':s?'En pausa':'Listo','','t',q]}
const c=Cr.tr+Cr.de,tot=c*Cr.v-Cr.de;if(s>=tot)return['0:00','Terminaste',`${Cr.v} rondas`,'fin',0];if(!s&&!Cr.on)return[reloj(Cr.tr),'Listo',`${Cr.v} rondas, ${largo(tot)} en total`,'',null];
const r=Math.floor(s/c),z=s-r*c,tra=z<Cr.tr,q=tra?Cr.tr-z:c-z;return[reloj(q),tra?'Trabaja':'Descansa',`Ronda ${r+1} de ${Cr.v}`,r+(tra?'t':'d'),q]}
const numC=(k,l,L,u)=>`<fieldset class="ch"><legend>${l}</legend>${L.map(n=>`<button data-a="crn" data-k="${k}" data-v="${n}" aria-pressed="${Cr[k]==n}">${u?u(n):n}</button>`).join('')}</fieldset>`,segT=n=>n<60?n+' s':n%60?`${Math.floor(n/60)} min ${n%60} s`:n/60+' min';
function vCron(){const v=crVe(),s=crS(),par=!Cr.on&&!s;return`${volver(S.cur?'hoy':'rutina',S.cur?'Mi sesión':'Gym')}<h1 class="tt">Cronómetro</h1><div class="seg" role="group" aria-label="Tipo de reloj">${[['cro','Cronómetro'],['tem','Cuenta atrás'],['int','Intervalos']].map(([k,l])=>`<button data-a="crm" data-v="${k}" aria-pressed="${Cr.m==k}">${l}</button>`).join('')}</div>
<div class="kbr cro ${v[1]=='Trabaja'?'on':''}"><p id="cre">${v[1]}</p><b id="crt" role="timer">${v[0]}</b><p id="crd">${v[2]}</p></div>
<div class="dos unod">${v[3]=='fin'?'':`<button class="p" data-a="crva">${Cr.on?'Pausa':s?'Seguir':'Empezar'}</button>`}${Cr.m=='cro'&&Cr.on?'<button data-a="crlap">Marcar vuelta</button>':s?'<button data-a="crcero">Volver a cero</button>':''}</div>
${Cr.lp.length&&Cr.m=='cro'?`<section class="card"><h3>Vueltas</h3>${Cr.lp.map((t,i)=>`<div class="fila"><span class="tx"><b>Vuelta ${i+1}</b><small>${largo(t)} en total</small></span><span class="nu">${largo(t-(Cr.lp[i-1]||0))}</span></div>`).reverse().join('')}</section>`:''}
${par&&Cr.m=='tem'?`<section class="card">${numC('s','Tiempo',[30,45,60,90,120,180,300,600],segT)}</section>`:''}${par&&Cr.m=='int'?`<section class="card">${numC('tr','Trabajo',[20,30,40,45,60],segT)}${numC('de','Descanso',[0,10,15,20,30,60],n=>n?segT(n):'Nada')}${numC('v','Rondas',[4,6,8,10,12,15])}</section>`:''}${vSon()}<p class="m">Sigue contando aunque cambies de pantalla. Para que suene, deja la app abierta.</p>`}
/* ---------- Un solo pulso para todos los relojes ---------- */
let seA=-1;
function pulso(){if(document.hidden)return;const t=(q,x)=>{const e=$(q);if(e&&e.textContent!=x)e.textContent=x},n=horaT(minA());if(!S.p)return;document.querySelectorAll('.hora').forEach(e=>{if(e.textContent!=n)e.textContent=n});if(S.cur)t('#seT',largo((Date.now()-S.cur.t0)/1e3));
// La hora de la comida sigue al reloj hasta que tú la cambies.
if(tab=='anota'&&Fc&&Fc.d==day0()&&!Fc.ht){const h=hm(minA());if(Fc.h!=h){Fc.h=h;if($('#fc-h')&&document.activeElement!=$('#fc-h'))$('#fc-h').value=h;pintaJ()}}
if(!Cr.on)return;const v=crVe(),q=v[4]==null?null:Math.ceil(v[4]);t('#crt',v[0]);t('#cre',v[1]);t('#crd',v[2]);
if(v[3]!=crF){const a=crF;crF=v[3];if(v[3]&&a){pita(1);vibra(v[3]=='fin'?[300,100,300]:300)}if(v[3]=='fin'){Cr.ac=(Cr.m=='tem'?Cr.s:(Cr.tr+Cr.de)*Cr.v-Cr.de)*1e3;Cr.on=0;crG();despierta(false)}if(tab=='cron')render()}else if(q&&q<4&&q!=seA)pita();seA=q}
setInterval(pulso,250);document.addEventListener('visibilitychange',()=>{if(!document.hidden)pulso()});
/* ---------- ¿Va bien a esta hora? ----------
   Reglas generales de alimentación deportiva. La hora ajusta; lo que más cuenta es el total del día. */
const PAL={lacteo:'leche|quesos?|yogur\\w*|mantequilla|helados?|crema|capuchino|latte|manjar|lasagna|lasana|pizza|huancaina',gluten:'pan|panes|fideos?|tallarin\\w*|pastas?|trigo|galletas?|tortas?|keke|pizza|empanadas?|cerveza|avena|cebada|hamburguesas?|sandwich|tostadas?|wantan\\w*|lasagna|lasana|milanesa|sillao|saltado|chaufa',huevo:'huevos?|tortilla|mayonesa|omelet\\w*|keke|tortas?|causa|milanesa|merengue|chaufa',pescado:'pescados?|atun|ceviche|cebiche|mariscos?|camaron\\w*|langostinos?|pulpo|conchas?|jurel|bonito|salmon|trucha|calamar\\w*|choritos|parihuela|jalea|tiradito|sushi|makis?',soya:'soya|soja|sillao|tofu|chaufa|saltado|wantan\\w*|sushi|makis?',mani:'mani|carapulcra|ocopa|chocolates?|turron',carne:'carnes?|pollo|res|cerdo|chancho|lomo|pavo|jamon|chorizo|salchicha\\w*|salchipapas?|hamburguesas?|higado|anticuchos?|chicharron\\w*|bistec|tocino|pescados?|atun|ceviche|cebiche|mariscos?|camaron\\w*|langostinos?|pulpo|jurel|bonito|salmon|trucha|conchas?|calamar\\w*|parihuela|jalea|tiradito|sushi|milanesa'};
const tiene=(n,re)=>new RegExp(`(^|[^a-z0-9])(${re})([^a-z0-9]|$)`).test(n);
const CAFE='cafe|cafes|cafecito|espresso|expreso|capuchino|latte|energizantes?|red bull|monster|volt|te negro|te verde|mate|coca cola|pepsi|pre entreno',TRAGO='cervezas?|pisco|vino|vinos|ron|whisky|vodka|tragos?|chilcanos?|cusquena|pilsen|tequila|gin|sangria|cocteles|coctel',FRITO='frit[oa]s?|broaster|chicharron\\w*|salchipapas?|pizza|snacks?|papitas|jalea|milanesa',DULCE='gaseosas?|tortas?|galletas?|helados?|chocolates?|donas?|dulces?|picarones|keke|inca kola|coca cola|pepsi|caramelos?|suspiro|turron|mazamorra|alfajor\\w*';
/* Devuelve {v: 0 buena, 1 con un ajuste, 2 mejor en otro momento, t, m:[motivos]} */
function juzga(x,min,d=day0()){const n=sinT(x.n||''),k=+x.k||0,P=x.P==null||x.P===''?null:+x.P,C=x.C==null||x.C===''?null:+x.C,G=x.G==null||x.G===''?null:+x.G,m=[],hoyE=d==day0();if(!n.trim()&&!k)return null;let v=0;const pon=(a,t)=>{v=Math.max(v,a);m.push(t)};
const al=S.p.al.filter(a=>PAL[a]&&tiene(n,PAL[a]));if(al.length)return{v:3,t:'Ojo con lo que no comes',m:[`Puede llevar ${al.map(a=>AL[a].toLowerCase()).join(' y ')}, y lo marcaste en tu perfil. Revisa bien antes de comerlo.`]};
const noche=min>=21*60||min<240,man=min>=240&&min<660,ya=hoyE&&nSes(d)>0,va=hoyE&&!ya&&!noche&&(!!S.cur||diaH().some(q=>q=='gym'||q=='futbol'||q=='rusa')||!!partido(d)),pes=k>=700||G>=30||tiene(n,FRITO),menor=S.p.age<18;
if(tiene(n,TRAGO)&&!tiene(n,'sin alcohol'))pon(2,menor?'El alcohol no va a tu edad.':va?'El alcohol te quita rendimiento y te deshidrata. Hoy tienes que entrenar.':'El alcohol empeora tu sueño y tu recuperación. Si tomas, que sea poco, con comida y agua.');
if(tiene(n,CAFE)&&!/descafeinad|sin cafeina/.test(n)&&(min>=900||min<240))pon(2,'La cafeína dura varias horas y a esta hora te puede quitar el sueño. Mejor antes de las 3 de la tarde.');
if(noche&&pes)pon(2,'Es pesado para tan tarde. Si te acuestas pronto, duermes peor. Come una porción chica o espera 2 horas antes de dormir.');
if(va&&pes)pon(2,'Es pesado para antes de entrenar. Déjalo para después, o espera unas 3 horas.');
const t=target(),r=t.k-comido(d).k;if(k&&!t.noDef&&!esLibre(d)&&k>r+t.k*.1)pon(1,r>0?`Te quedan ${mil(r)} kcal hoy. Con media porción entras mejor.`:'Ya llegaste a tus calorías de hoy. Si tienes hambre, come; que sea algo ligero.');
if(!v){if(tiene(n,DULCE)||(C>=40&&P!=null&&P<8&&G!=null&&!va)&&k>=200)pon(1,va&&!(G>=15)?'Te da energía rápida para entrenar. Que no sea lo único del día.':'Da energía rápida y llena poco. Acompáñalo con algo de proteína, como yogur, huevo o pollo, si los comes.');
else if(G>=40)pon(1,'Tiene bastante grasa. Baja las papas o la crema y ponle ensalada.');
else if(va&&C>=25)pon(0,'Tiene carbohidratos y es ligero. Bueno antes de entrenar, 1 a 2 horas antes.');
else if(ya&&P>=20)pon(0,'Ya entrenaste, y esta proteína ayuda a recuperar tu músculo.');
else if(noche&&P>=15&&k<=450)pon(0,'Ligero y con proteína: va bien para cerrar el día.');
else if(man&&P>=15)pon(0,'Buena proteína para empezar el día. Te mantiene lleno más rato.');
else if(P!=null&&k>=300&&P*4<k*.15)pon(1,'Va bien de hora, pero tiene poca proteína. Súmale una porción.');
else pon(0,P==null&&k?'Va bien a esta hora. Si pones la proteína, te digo mejor.':noche?k>450?'Va bien, pero no es tan ligero. Deja pasar 1 o 2 horas antes de dormir.':'Es ligero, así que va bien a esta hora.':'Va bien a esta hora.')}
return{v,t:['Buena opción ahora','Va, con un ajuste','Mejor en otro momento'][v],m:m.slice(0,2)}}
const horaTip=m=>m<240?'Es de madrugada. Si tienes hambre, algo ligero y agua.':m<660?'Mañana: busca proteína y algo de carbohidrato, como huevo con pan o avena.':m<720?'Media mañana: fruta o yogur bastan si tienes hambre.':m<930?'Almuerzo: es buen momento para tu plato más grande.':m<1080?'Tarde: algo ligero con proteína. Desde ahora, mejor sin café.':m<1260?'Cena: proteína, verdura y una porción medida de arroz o papa.':'Ya es tarde: ligero y con proteína, para dormir bien.';
const vJuz=()=>{const m=deHm(Fc.h);if(m==null)return'';const j=juzga(Fc,m,Fc.d);return j?`<div class="juz j${j.v}" role="status"><b>${ico(j.v?j.v==1?'sube':'reloj':'ok')}${j.t}</b>${j.m.map(x=>`<p>${x}</p>`).join('')}</div>`:`<div class="juz"><p>${horaTip(m)}</p></div>`};
const pintaJ=()=>{const e=$('#fc-j');if(e)cambia(e,vJuz())};
const vHoraC=()=>`<section class="card hoy0"><div class="ahr"><span><small>${Fc.d==day0()?'Son las':nice(Fc.d)}</small>${Fc.d==day0()?`<b class="hora">${horaT(minA())}</b>`:''}</span><label class="f"><span>¿A qué hora comes?</span><input type="time" id="fc-h" data-fc="h" value="${esc(Fc.h)}"></label></div><div id="fc-j">${vJuz()}</div><p class="m">La hora ajusta, pero lo que más cuenta es el total del día.</p></section>`;
const AR={
son:()=>{S.kb.son=conSon()?0:1;save();if(S.kb.son)pita(1);render()},
crm:b=>{if(Cr.m==b.v)return;Object.assign(Cr,{m:b.v,on:0,ac:0,lp:[]});crF='';crG();render()},
crn:b=>{Cr[b.k]=+b.v;crG();render()},
crva:()=>{if(Cr.on){Cr.ac+=Date.now()-Cr.on;Cr.on=0}else{Cr.on=Date.now();crF=crVe()[3];pita(1)}despierta(!!Cr.on);crG();render()},
crlap:()=>{if(Cr.lp.length<50)Cr.lp.push(crS());crG();render()},
crcero:()=>{Object.assign(Cr,{on:0,ac:0,lp:[]});crF='';despierta(false);crG();render()}};
