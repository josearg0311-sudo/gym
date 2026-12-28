/* ---------- Datos: alimentos (por 100 g, ya listos para comer) ---------- */
// nombre,[kcal,prot,carb,grasa],marcas,[g por unidad,singular,plural],factor crudo,nombre en compras
const F={pollo:['Pollo sin piel',[165,31,0,3.6],'carne',0,1.35],pavo:['Pavita',[150,29,0,3.5],'carne',0,1.35],res:['Res magra',[200,29,0,9],'carne',0,1.4],
pescado:['Pescado a la plancha',[165,26,0,6],'carne pescado',0,1.3],atun:['Atún en agua, escurrido',[116,26,0,1],'carne pescado soya'],huevo:['Huevo',[143,12.6,.7,9.5],'huevo',[50,'unidad','unidades']],
queso:['Queso fresco',[250,17,3,19],'lacteo'],yogur:['Yogur natural sin azúcar',[65,4.5,5.5,2.8],'lacteo'],leche:['Leche semidescremada',[47,3.4,4.8,1.7],'lacteo'],
lenteja:['Lentejas cocidas',[116,9,20,.4],'',0,.4],frejol:['Frejoles cocidos',[127,8.7,22.8,.5],'',0,.4],
arroz:['Arroz cocido',[130,2.7,28,.3],'',0,.36],papa:['Papa sancochada',[87,1.9,20,.1],''],camote:['Camote sancochado',[90,2,20.7,.2],''],quinua:['Quinua cocida',[120,4.4,21.3,1.9],'',0,.35],
fideo:['Fideos cocidos',[158,5.8,31,.9],'gluten',0,.42],pan:['Pan francés',[275,9,55,2],'gluten soya',[30,'unidad','unidades']],avena:['Avena en hojuelas',[380,13,67,7],'gluten'],choclo:['Choclo desgranado',[96,3.4,21,1.5],''],yuca:['Yuca sancochada',[160,1.4,38,.3],''],
palta:['Palta',[160,2,8.5,14.7],''],aceite:['Aceite',[884,0,0,100],''],mani:['Maní sin sal',[567,26,16,49],'mani'],sillao:['Sillao',[55,8,5,.5],'gluten soya'],
platano:['Plátano',[89,1.1,23,.3],'',[110,'unidad','unidades']],manzana:['Manzana',[52,.3,14,.2],'',[150,'unidad','unidades']],mandarina:['Mandarina',[53,.8,13,.3],'',[80,'unidad','unidades']],papaya:['Papaya',[43,.5,11,.3],''],
tomate:['Tomate',[18,.9,3.9,.2],''],pepino:['Pepino',[15,.7,3.6,.1],''],lechuga:['Lechuga',[15,1.4,2.9,.2],''],brocoli:['Brócoli',[35,2.4,7,.4],''],zanahoria:['Zanahoria',[41,.9,9.6,.2],''],cebolla:['Cebolla',[40,1.1,9.3,.1],''],espinaca:['Espinaca',[23,2.9,3.6,.4],''],zapallo:['Zapallo',[26,1,6.5,.1],''],
blanco:['Pescado blanco cocido',[115,24,0,1.9],'carne pescado',0,1.3],
cerdo:['Lomo de cerdo cocido',[185,28,0,7.5],'carne',0,1.35],
higado:['Hígado de res cocido',[175,27,4.5,5],'carne',0,1.35],
sangrecita:['Sangrecita cocida',[100,19.5,1,1.5],'carne'],
marisco:['Mariscos cocidos',[105,20,2.5,1.5],'carne pescado',0,1.4],
camaron:['Camarones cocidos',[99,22,.2,1.1],'carne pescado',0,1.3],
leched:['Leche descremada',[35,3.4,5,.2],'lacteo'],
mango:['Mango',[60,.8,15,.4],''],
fresa:['Fresas',[32,.7,7.7,.3],''],
pina:['Piña',[50,.5,13,.1],''],
naranja:['Naranja',[47,.9,11.8,.1],'',[160,'unidad','unidades']],
pera:['Pera',[57,.4,15,.1],'',[170,'unidad','unidades']],
uva:['Uvas',[69,.7,18,.2],''],
sandia:['Sandía',[30,.6,7.6,.2],''],
garbanzo:['Garbanzos cocidos',[164,8.9,27.4,2.6],'',0,.4],
pallar:['Pallares cocidos',[115,7.8,20.9,.4],'',0,.4],
haba:['Habas sancochadas',[110,7.6,19.6,.4],''],
cancha:['Maíz para canchita',[380,12,74,4.5],''],
gelatina:['Gelatina sin azúcar',[7,1.6,.1,0],'carne'],
verdura:['Verduras cocidas',[35,2,7,.3],''],
champinon:['Champiñones',[26,3.3,4,.3],''],
papafrita:['Papas fritas',[290,3.5,38,14],'']};
// Fruta que se puede servir por mitades
const MITAD=['platano','manzana','naranja','pera'];
// momento | plato | alimento:gramos:rol (p proteína, c carbohidrato, f fijo)
const leer=(x,i0)=>x.split('\n').map((l,i)=>{const[t,n,x,f,r]=l.split('|');return{i:i0+i,t,n,f,r,x:x.split(' ').map(y=>{const[f,g,r]=y.split(':');return[f,+g,r]})}});
const D=leer(`d|Pan con huevo y tomate|huevo:100:p pan:60:c tomate:80:f aceite:5:f
d|Avena con leche y plátano|avena:50:c leche:250:p platano:110:f
d|Pan con pollo y palta|pollo:70:p pan:60:c palta:40:f tomate:50:f
d|Tortilla de espinaca con pan|huevo:100:p espinaca:60:f pan:60:c aceite:5:f
d|Pan con queso fresco y papaya|queso:50:p pan:60:c papaya:200:f
d|Yogur con avena y manzana|yogur:250:p avena:40:c manzana:150:f
d|Camote con huevo|camote:180:c huevo:100:p mandarina:80:f
d|Pan con atún y tomate|atun:80:p pan:60:c tomate:60:f palta:30:f
a|Pollo a la plancha con arroz y ensalada|pollo:150:p arroz:180:c tomate:80:f pepino:80:f aceite:7:f
a|Lentejas con arroz y huevo|lenteja:200:c arroz:100:c huevo:100:p tomate:80:f cebolla:30:f aceite:5:f
a|Lomo saltado casero, con papa sancochada|res:140:p papa:150:c arroz:80:c cebolla:70:f tomate:70:f sillao:10:f aceite:8:f
a|Pescado con yuca y ensalada criolla|pescado:160:p yuca:160:c cebolla:50:f tomate:80:f aceite:5:f
a|Arroz con pollo|pollo:150:p arroz:190:c zanahoria:50:f espinaca:30:f aceite:7:f
a|Seco de res con frejoles|res:130:p frejol:150:c arroz:80:c zanahoria:50:f aceite:5:f
a|Ají de gallina ligero|pollo:140:p papa:150:c arroz:70:c leche:80:f queso:15:f aceite:5:f
a|Tallarines con pollo|pollo:140:p fideo:180:c tomate:100:f zanahoria:40:f aceite:7:f
a|Estofado de pavita con papa|pavo:150:p papa:180:c arroz:70:c zanahoria:60:f tomate:60:f aceite:6:f
a|Quinua guisada con queso y huevo|quinua:200:c queso:40:p huevo:50:p papa:80:c tomate:60:f
a|Causa de atún|atun:120:p papa:280:c palta:40:f tomate:60:f aceite:6:f
a|Frejoles con arroz y huevo|frejol:190:c arroz:100:c huevo:100:p cebolla:40:f tomate:60:f aceite:4:f
c|Pollo con camote y ensalada|pollo:140:p camote:170:c lechuga:50:f tomate:80:f aceite:6:f
c|Tortilla de verduras con papa|huevo:150:p papa:150:c espinaca:60:f cebolla:30:f aceite:4:f
c|Ensalada de atún con choclo|atun:120:p choclo:120:c tomate:80:f lechuga:50:f palta:40:f
c|Saltado de pollo con verduras y arroz|pollo:140:p arroz:130:c brocoli:60:f zanahoria:50:f sillao:10:f aceite:7:f
c|Pescado con papa y pepino|pescado:150:p papa:170:c pepino:100:f tomate:60:f aceite:4:f
c|Pan con pollo y ensalada|pollo:120:p pan:60:c lechuga:40:f tomate:80:f palta:30:f
c|Quinua con pollo y tomate|pollo:130:p quinua:160:c tomate:100:f pepino:60:f aceite:5:f
c|Lentejas con queso fresco|lenteja:220:c queso:50:p tomate:100:f pepino:60:f
c|Puré de zapallo y papa con pavita|pavo:140:p papa:150:c zapallo:150:f aceite:5:f
s|Yogur con plátano|yogur:200:p platano:110:c
s|Huevo sancochado y mandarina|huevo:50:p mandarina:80:c
s|Pan con queso fresco|queso:30:p pan:30:c
s|Manzana con maní|manzana:150:c mani:20:p
s|Papaya con yogur|yogur:150:p papaya:250:c
s|Pan con pollo|pollo:50:p pan:30:c tomate:40:f
s|Pan con atún|atun:60:p pan:30:c tomate:40:f
s|Choclo con queso|choclo:120:c queso:30:p
s|Camote con huevo|huevo:50:p camote:120:c`,0);
// Platos de respaldo: solo salen cuando las alergias o gustos dejan un momento sin platos.
const DR=leer(`d|Pollo con camote y mandarina|pollo:90:p camote:180:c mandarina:80:f
d|Quinua con leche y plátano|quinua:180:c leche:250:p platano:110:f
d|Camote con queso fresco y papaya|camote:180:c queso:50:p papaya:200:f
d|Tacu tacu ligero de frejoles|frejol:180:p arroz:100:c cebolla:30:f aceite:5:f
d|Quinua con lentejas y palta|quinua:150:c lenteja:150:p palta:40:f tomate:50:f
a|Frejoles con arroz y ensalada|frejol:250:p arroz:130:c tomate:80:f lechuga:50:f aceite:6:f
a|Lentejas con papa y verduras|lenteja:260:p papa:150:c zanahoria:60:f brocoli:60:f aceite:6:f
a|Quinua guisada con frejoles|frejol:200:p quinua:180:c tomate:80:f cebolla:30:f aceite:6:f
c|Lentejas guisadas con quinua|lenteja:220:p quinua:130:c espinaca:60:f tomate:60:f aceite:5:f
c|Ensalada de frejoles con camote|frejol:200:p camote:150:c lechuga:50:f tomate:80:f aceite:5:f
s|Pollo con choclo|pollo:50:p choclo:100:c
s|Choclo con frejoles|frejol:80:p choclo:100:c
s|Camote con lentejas|lenteja:90:p camote:100:c`,1000);
const MEALS={2:[['a','Almuerzo',.55],['c','Cena',.45]],3:[['d','Desayuno',.28],['a','Almuerzo',.4],['c','Cena',.32]],4:[['d','Desayuno',.25],['a','Almuerzo',.36],['s','Media tarde',.12],['c','Cena',.27]],5:[['d','Desayuno',.22],['s','Media mañana',.11],['a','Almuerzo',.33],['s','Media tarde',.11],['c','Cena',.23]],6:[['d','Desayuno',.2],['s','Media mañana',.1],['a','Almuerzo',.3],['s','Media tarde',.1],['c','Cena',.2],['s','Antes de dormir',.1]]};
// Alergias o grupos que se excluyen
const AL={lacteo:'Lácteos',gluten:'Gluten',huevo:'Huevo',pescado:'Pescado o mariscos',soya:'Soya',mani:'Maní',carne:'Carnes y pescado (vegetariano)'};
