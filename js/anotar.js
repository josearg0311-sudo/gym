/* ---------- Tu plato: junta todo lo que comiste y lo anota de una vez ---------- */
/* Hora típica de cada momento, para abrir en el que toca. Muy lejos de todos es un extra. */
const HMOM={Desayuno:480,'Media mañana':630,Almuerzo:810,'Media tarde':990,Cena:1200,'Antes de dormir':1350};
function momA(d=day||day0()){const ms=MEALS[S.p.meals],e=S.eat[d]||{};if(d!=diaMad()){const i=ms.findIndex((_,i)=>!Object.entries(e).some(([k,x])=>k==i||x.m===i));return i<0?'x':String(i)}
const t=minA()<240?minA()+1440:minA(),h=i=>HMOM[ms[i][1]],i=ms.reduce((a,_,j)=>Math.abs(h(j)-t)<Math.abs(h(a)-t)?j:a,0);return Math.abs(h(i)-t)>(i==ms.length-1&&t>h(i)?240:150)?'x':String(i)}
const nomMo=m=>m=='x'?'Extra':MEALS[S.p.meals][m][1];
/* Cada cosa del plato: m son sus valores por unidad de medida; q, cuánto; u: p porción, g gramos, l mililitros, u unidad. */
const G0={aceite:5,sillao:10,palta:50,mani:30,leche:250,leched:250,queso:40,avena:40,lechuga:50,yogur:200},PASO={p:.5,u:.5};
const pasoI=x=>PASO[x.u]||(x.q<=20?5:x.q<=60?10:25);
const mitad=q=>{const t=Math.floor(q);return q%1==.5?(t||'')+'½':String(n1(q))};
const txtQ=x=>!x.u||!x.q?'':x.u=='g'?n1(x.q)+' g':x.u=='l'?n1(x.q)+' ml':`${mitad(x.q)} ${x.u=='u'?x.q<=1?'unidad':'unidades':x.q<=1?'porción':'porciones'}`;
const valI=x=>{const v=i=>x.m[i]==null?null:Math.round(x.m[i]*x.q);return{k:v(0)||0,P:v(1),C:v(2),G:v(3)}};
/* De un alimento suelto, de la lista o de algo ya anotado. */
const deF=f=>{const u=F[f][3],g=G0[f]||(F[f][2].includes('carne')?150:/^(arroz|papa|camote|quinua|fideo|yuca|lenteja|frejol|garbanzo|pallar)$/.test(f)?160:100);return{n:F[f][0],f,m:F[f][1].map(v=>v/100*(u?u[0]:1)),q:u?1:g,u:u?'u':/^leche/.test(f)?'l':'g'}};
const deX=x=>{const q=x.u&&x.q>0?x.q:1;return{n:x.n,m:[x.k,x.P,x.C,x.G].map(v=>v==null?null:v/q),q,u:x.u||'p'}};
const itemB=x=>x.f?deF(x.f):x.gr?{n:x.n,m:x.gr.map(v=>v/100),q:x.s||100,u:'g'}:deX({n:x.n,k:x.k,P:x.P,C:x.C,G:x.G});
/* Alergias: por los datos del alimento o, si no hay, por el nombre. */
const alI=x=>S.p.al.filter(a=>x.f?F[x.f][2].split(' ').includes(a):PALN[a]&&tiene(sinT(x.n),PALN[a]));
const sumP=()=>Fc.t.reduce((a,x)=>{const v=valI(x);return{n:a.n?a.n+', '+x.n:x.n,k:a.k+v.k,P:a.P+(v.P||0),C:v.C==null||a.C==null?null:a.C+v.C,G:v.G==null||a.G==null?null:a.G+v.G}},{n:'',k:0,P:0,C:0,G:0});
/* Lo que más repites en ese momento va primero. */
function frecM(m){const c={};for(const[d,e]of Object.entries(S.eat))for(const[k,x]of Object.entries(e))if(x.k&&!x.z&&x.n){const q=sinT(x.n),mi=/^\d$/.test(k)?+k:x.m,z=c[q]=c[q]||{x,d,p:0};z.p+=String(mi??'x')==m?3:1;if(d>=z.d){z.x=x;z.d=d}}
const ya=Fc.t.map(x=>x.n);return Object.values(c).filter(z=>!ya.includes(z.x.n)).sort((a,b)=>b.p-a.p||(a.d<b.d?1:-1)).slice(0,8).map(z=>z.x)}
/* Platos completos de otros días, para repetirlos de un toque. */
function platosM(m){const o=[],v=new Set;for(const d of Object.keys(S.eat).sort().reverse()){const l=Object.entries(S.eat[d]).filter(([k,x])=>x.k&&!x.z&&String((/^\d$/.test(k)?+k:x.m)??'x')==m).map(([,x])=>x);if(l.length<2)continue;const q=l.map(x=>sinT(x.n)).sort().join('|');if(v.has(q))continue;v.add(q);o.push(l);if(o.length>2)break}return o}
const filaP=(x,i,de)=>{const it=itemB(x.u?{}:x),z=x.u?deX(x):it,v=valI(z),al=alI(z);return`<button class="fila" data-a="pla" data-i="${i}" data-de="${de}"><span class="tx"><b>${esc(x.n)}</b><small>${txtQ(z)}${x.g?', '+esc(x.g):''}${v.P?`, ${v.P} g de proteína`:''}</small>${al.length?`<small class="mal">${z.f?'Lleva':'Puede llevar'} ${al.map(a=>AL[a].toLowerCase()).join(' y ')}</small>`:''}</span><span class="nu">${mil(v.k)}<small>kcal</small></span><span class="mas">${ico('mas')}</span></button>`};
const vRes=()=>{const q=Fc.q.trim(),r=busca(q);return q.length<2?'':(r.length?r.map((x,i)=>filaP(x,i,'b')).join(''):`<p class="m">No encuentro "${esc(q)}".</p>`)+`<button class="full" data-a="plmano">Anotar "${esc(q)}" a mano</button>`};
const txtPl=()=>{const s=sumP(),t=meta(Fc.d),c=comido(Fc.d);return`<p><b class="big">${mil(s.k)}</b> kcal y ${s.P} g de proteína</p><p class="m">Con esto llevas ${mil(c.k+s.k)} de ${mil(t.k)} kcal y ${c.P+s.P} de ${t.P} g de proteína${Fc.d==day0()?' hoy':''}.</p>`};
const paso=(a,i,x)=>`<div class="pasoq"><button data-a="${a}" data-i="${i}" data-v="-1" aria-label="Menos ${esc(x.n)}">−</button><input ${num} data-pl="${i}" value="${n1(x.q)}" aria-label="Cuánto de ${esc(x.n)}"><button data-a="${a}" data-i="${i}" data-v="1" aria-label="Más ${esc(x.n)}">+</button><span class="m">${{g:'gramos',l:'ml',u:'unid.',p:'porción'}[x.u]}</span></div>`;
const kcalI=x=>`${txtQ(x)}, ${mil(valI(x).k)} kcal`;
const vPlatoC=()=>Fc.t.length?`<section class="card plt"><h3>Tu ${Fc.m=='x'?'extra':nomMo(Fc.m).toLowerCase()}</h3>${Fc.t.map((x,i)=>{const al=alI(x);return`<div class="pli"><div class="fila"><span class="tx"><b>${esc(x.n)}</b><small id="plk-${i}">${kcalI(x)}</small>${al.length?`<small class="mal">${x.f?'Lleva':'Puede llevar'} ${al.map(a=>AL[a].toLowerCase()).join(' y ')}. Lo marcaste en tu perfil.</small>`:''}</span><button class="x" data-a="plx" data-i="${i}" aria-label="Quitar ${esc(x.n)}">${ico('x')}</button></div>${paso('plq',i,x)}</div>`}).join('')}<div id="pl-s">${txtPl()}</div><div class="fila hrp"><label for="fc-h">¿A qué hora?</label><input type="time" id="fc-h" data-fc="h" value="${esc(Fc.h)}"></div><div id="fc-j">${vJuz()}</div><p id="om" class="err" role="alert"></p></section>`:'';
function vBusca(){const q=Fc.q.trim().length>1,fr=q?[]:frecM(Fc.m),pl=q||Fc.t.length?[]:platosM(Fc.m),mo=Fc.m=='x'?'extra':nomMo(Fc.m).toLowerCase();
return`<section class="card"><label class="f"><span>${Fc.t.length?'¿Qué más comiste?':'¿Qué comiste?'}</span><input id="fc-q" data-fc="q" type="search" autocomplete="off" value="${esc(Fc.q)}" placeholder="Arroz, pollo, ceviche, plátano..."></label><div id="fc-r">${vRes()}</div></section>${vPlatoC()}
<div id="fc-f">${pl.length?`<h2>Repite un ${mo}</h2><section class="card">${pl.map((l,i)=>`<button class="fila" data-a="pla" data-i="${i}" data-de="c"><span class="tx"><b>${l.map(x=>esc(x.n)).join(', ')}</b><small>${l.length} cosas, ${l.reduce((a,x)=>a+(x.P||0),0)} g de proteína</small></span><span class="nu">${mil(l.reduce((a,x)=>a+x.k,0))}<small>kcal</small></span><span class="mas">${ico('mas')}</span></button>`).join('')}</section>`:''}${fr.length?`<h2>Lo que comes seguido</h2><section class="card">${fr.map((x,i)=>filaP(x,i,'f')).join('')}</section>`:''}</div>${filaE(Fc.m)}<p class="m">Valores aproximados. La lista no garantiza que algo esté libre de lo que te da alergia: pregunta siempre.</p>${Fc.t.length?`<div class="plb"><button class="p full" data-a="plok">Guardar ${mo}, ${mil(sumP().k)} kcal</button></div>`:''}`}
/* Refresca números mientras escribes, sin mover el cursor. */
function pintaPl(i){const x=Fc.t[i];$('#plk-'+i).textContent=kcalI(x);$('#pl-s').innerHTML=txtPl();const b=$('[data-a=plok]');if(b)b.textContent=`Guardar ${Fc.m=='x'?'extra':nomMo(Fc.m).toLowerCase()}, ${mil(sumP().k)} kcal`;pintaJ()}
let Bo=null; // plato a medias, si saliste sin guardar
const guardaBo=()=>{if(Fc?.t?.length)Bo={d:Fc.d,m:Fc.m,t:Fc.t}};
/* ---------- Corregir algo ya anotado ---------- */
let Ed=null;
const edV=()=>{const v=valI(Ed.x);return`<b class="big">${mil(v.k)}</b> kcal${v.P!=null?` y ${v.P} g de proteína`:''}`};
function vEd(){const x=S.eat[day]?.[Ed.k];if(!x)return;abreD(esc(x.n),`${Ed.x?`<p class="m">¿Cuánto comiste? ${Ed.x.u=='g'?'En gramos.':Ed.x.u=='l'?'En mililitros.':Ed.x.u=='u'?'En unidades.':'En porciones: 1 es lo que anotaste.'}</p>${paso('edq','e',Ed.x)}<p id="ed-k">${edV()}</p>`:''}<fieldset class="ch"><legend>¿En qué momento?</legend>${MEALS[S.p.meals].map((m,i)=>[String(i),m[1]]).concat([['x','Extra']]).map(([v,l])=>`<button data-a="edm" data-v="${v}" aria-pressed="${Ed.m==v}">${l}</button>`).join('')}</fieldset><div class="fila hrp"><label for="ed-h">¿A qué hora?</label><input type="time" id="ed-h" data-ed="h" value="${esc(Ed.h)}"></div><p id="ed-e" class="err" role="alert"></p><button class="p full" data-a="edok">Guardar cambios</button><button class="full" data-a="edx">Quitar</button>`)}
const filaEat=(k,x)=>`<div class="fila"><button class="edc" data-a="edc" data-k="${k}" aria-label="Corregir ${esc(x.n)}"><span class="tx"><b>${esc(x.n)}</b><small>${[x.h!=null?horaT(x.h):'',txtQ(x),x.P?x.P+' g de proteína':'Sin proteína anotada'].filter(Boolean).join(', ')}</small></span><span class="nu">${mil(x.k)}<small>kcal</small></span></button><button class="x" data-a="${x.o?'del':'eat'}" data-m="${k}" data-k="${k}" aria-label="Quitar ${esc(x.n)}">${ico('x')}</button></div>`;
const APL={
pla:b=>{const i=+b.i,L=b.de=='c'?platosM(Fc.m)[i]:[(b.de=='b'?busca(Fc.q):frecM(Fc.m))[i]];if(!L?.[0]||Fc.t.length+L.length>20)return;const foco=b.de=='b';for(const x of L)Fc.t.push(x.u||b.de!='b'?deX(x):itemB(x));Fc.q='';render();if(foco)$('.plt')?.scrollIntoView({block:'nearest'})},
plq:b=>{const x=Fc.t[b.i],p=pasoI(x),q=n1(b.v>0?x.q+p:x.q-(x.u=='p'||x.u=='u'?p:pasoI({...x,q:x.q-1})));if(q<=0)return;x.q=Math.min(q,x.u=='p'||x.u=='u'?20:3000);render()},
plx:b=>{Fc.t.splice(+b.i,1);render()},
plmano:()=>{const n=Fc.q.trim();Object.assign(Fc,{modo:'rap',n:n.slice(0,60).replace(/^./,c=>c.toUpperCase()),q:''});render(1);$('#o-k')?.focus()},
plnose:b=>{Fc.k=b.v;Fc.P=String(Math.round(b.v*.05));if(!Fc.n.trim())Fc.n='Comida a ojo';render()},
plok:()=>{const mal=Fc.t.find(x=>!(x.q>0)||valI(x).k>5000);if(mal){$('#om').textContent=`Revisa cuánto comiste de ${mal.n}.`;return}for(const x of Fc.t)anotar(Fc.d,Fc.m,{n:x.n,...valI(x),h:deHm(Fc.h),q:x.q,u:x.u});day=Fc.d;abre=Fc.m=='x'?-1:+Fc.m;const m=Fc.m,n=Fc.t.length;Fc=null;Bo=null;save();tab='comidas';render(1);$('#m-'+m)?.scrollIntoView({block:'center'})},
edc:b=>{const x=S.eat[day]?.[b.k];if(!x)return;Ed={k:b.k,x:x.z||!x.k?null:deX(x),m:String((/^\d$/.test(b.k)?+b.k:x.m)??'x'),h:x.h!=null?hm(x.h):''};vEd()},
edq:b=>{const x=Ed.x,p=pasoI(x),q=n1(b.v>0?x.q+p:x.q-(x.u=='p'||x.u=='u'?p:pasoI({...x,q:x.q-1})));if(q<=0)return;x.q=Math.min(q,x.u=='p'||x.u=='u'?20:3000);$('[data-pl=e]').value=n1(x.q);$('#ed-k').innerHTML=edV()},
edm:b=>{Ed.m=b.v;document.querySelectorAll('[data-a=edm]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.v==b.v))},
edok:()=>{const e=S.eat[day],x=e?.[Ed.k];if(!x)return;const v=Ed.x&&valI(Ed.x);if(Ed.x&&(!(Ed.x.q>0)||v.k>5000)){$('#ed-e').textContent='Revisa cuánto comiste.';return}const z={...x};if(v){z.k=v.k;z.P=v.P||0;for(const c of['C','G'])if(v[c]==null)delete z[c];else z[c]=v[c];if(Ed.x.q!=1||x.u){z.q=Ed.x.q;z.u=Ed.x.u}}
const h=deHm(Ed.h);if(h==null)delete z.h;else z.h=h;const d=/^\d$/.test(Ed.k),a=String((d?+Ed.k:x.m)??'x');let k=Ed.k;if(Ed.m!=a){if(Ed.m=='x')delete z.m;else z.m=+Ed.m;if(d){delete e[k];z.o=1;let i=Date.now();while(e['x'+i])i++;k='x'+i}}e[k]=z;$('#dg').close();Ed=null;save();render()},
edx:()=>{const k=Ed.k;Ed=null;$('#dg').close();quitaC(k);save();render()}};
document.addEventListener('input',ev=>{const t=ev.target,i=t.dataset?.pl;if(t.dataset?.ed=='h'&&Ed){Ed.h=t.value;return}if(i==null)return;const x=i=='e'?Ed?.x:Fc?.t?.[i];if(!x)return;const q=pt(t.value);x.q=q>0?Math.min(q,x.u=='p'||x.u=='u'?20:3000):0;if(i=='e')$('#ed-k').innerHTML=edV();else pintaPl(i)});
