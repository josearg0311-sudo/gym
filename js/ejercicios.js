/* ---------- Datos: ejercicios ---------- */
// id: [nombre, carpeta de foto, tip, molestias que lo excluyen, 1 si las fotos van al revés]
const E={
pe1:['Press de pecho en máquina','Machine_Bench_Press','Agarres a la altura del pecho medio. No despegues la espalda.',''],
pe2:['Press de pecho en Smith','Smith_Machine_Bench_Press','Baja hasta rozar el pecho, con los hombros atrás.','h'],
pe3:['Press de pecho con mancuernas','Dumbbell_Bench_Press','Codos a unos 45 grados del cuerpo.','h'],
pi1:['Press inclinado en máquina','Leverage_Incline_Chest_Press','Empuja en diagonal hacia arriba, con los hombros abajo.','h'],
pi2:['Press inclinado en Smith','Smith_Machine_Incline_Bench_Press','Banca a unos 30 grados.','h'],
pi3:['Press inclinado con mancuernas','Incline_Dumbbell_Press','Banca a unos 30 grados. Baja controlado.','h'],
fl1:['Pec deck','Butterfly','Junta los brazos con los codos algo flexionados.','h',1],
fl2:['Cruce de poleas','Cable_Crossover','Junta las manos delante del pecho, sin impulso.','h'],
re1:['Remo con apoyo de pecho','Lying_T-Bar_Row','Pecho pegado al apoyo. Lleva los codos atrás.',''],
re2:['Remo en polea','Seated_Cable_Rows','Jala hacia el ombligo, sin balancearte.',''],
re3:['Remo con mancuerna a un brazo','One-Arm_Dumbbell_Row','Espalda recta. Repite igual en cada lado.','e'],
ja1:['Jalón al pecho','Wide-Grip_Lat_Pulldown','Baja la barra a la parte alta del pecho, nunca tras la nuca.',''],
ja2:['Jalón con agarre supino','Underhand_Cable_Pulldowns','Palmas hacia ti, codos pegados al cuerpo.',''],
ja3:['Jalón con agarre cerrado','V-Bar_Pulldown','Pecho arriba y codos hacia abajo.','',1],
ho1:['Press de hombros en máquina','Machine_Shoulder_Military_Press','Sube sin arquear la zona lumbar.','h'],
ho2:['Press de hombros con mancuernas','Dumbbell_Shoulder_Press','Espalda apoyada. Baja hasta la altura de las orejas.','h'],
la1:['Elevaciones laterales','Side_Lateral_Raise','Sube hasta la altura de los hombros, sin impulso.','h'],
la2:['Elevaciones laterales en polea','Cable_Seated_Lateral_Raise','Movimiento lento, codos algo flexionados.','he'],
po1:['Pec deck inverso','Reverse_Machine_Flyes','Siéntate mirando a la máquina y abre los brazos.',''],
po2:['Face pull','Face_Pull','Jala la cuerda hacia la cara, con los codos altos.',''],
tr1:['Tríceps en polea','Triceps_Pushdown','Codos pegados al cuerpo. Solo se mueve el antebrazo.',''],
tr2:['Tríceps con cuerda','Triceps_Pushdown_-_Rope_Attachment','Abre la cuerda al final del recorrido.',''],
tr3:['Tríceps en máquina','Machine_Triceps_Extension','Codos fijos en el apoyo. Vuelve lento.',''],
bi1:['Curl de bíceps en polea','Standing_Biceps_Cable_Curl','Codos quietos a los costados. Baja lento.',''],
bi2:['Curl de bíceps en máquina','Machine_Bicep_Curl','Brazos apoyados durante todo el recorrido.',''],
bi3:['Curl con mancuernas','Dumbbell_Bicep_Curl','Sin balancear el cuerpo.',''],
cu1:['Prensa','Leg_Press','Baja hasta donde la cadera no se despegue del asiento.',''],
cu2:['Hack squat','Hack_Squat','Espalda pegada al respaldo, pies firmes.','r'],
cu3:['Sentadilla goblet','Goblet_Squat','Pesa pegada al pecho, talones en el piso.','re'],
ex1:['Extensión de cuádriceps','Leg_Extensions','Sube, pausa 1 segundo y baja lento.','r'],
ca1:['Peso muerto rumano con mancuernas','Stiff-Legged_Dumbbell_Deadlift','Rodillas algo flexionadas, cadera atrás, espalda recta. Guarda siempre 1 o 2 repeticiones.','e'],
ca2:['Hip thrust','Barbell_Hip_Thrust','Aprieta glúteos arriba, sin arquear la espalda.',''],
fe1:['Curl femoral sentado','Seated_Leg_Curl','Alinea la rodilla con el eje de la máquina.',''],
fe2:['Curl femoral echado','Lying_Leg_Curls','Cadera pegada a la banca.',''],
pa1:['Pantorrillas de pie en máquina','Standing_Calf_Raises','Estira bien abajo y pausa arriba.',''],
pa2:['Pantorrillas sentado','Seated_Calf_Raise','Recorrido completo y lento.',''],
pa3:['Pantorrillas en prensa','Calf_Press_On_The_Leg_Press_Machine','Empuja solo con la punta de los pies.',''],
za1:['Zancadas con mancuernas','Dumbbell_Lunges','Paso largo, torso recto. Repite igual en cada pierna.','r'],
co1:['Plancha','Plank','Cuerpo en línea recta, abdomen y glúteos apretados.','h'],
co2:['Crunch en polea','Cable_Crunch','Enrolla el abdomen, sin jalar con los brazos.','e'],
co3:['Press Pallof','Pallof_Press','Estira los brazos sin dejar que la polea te gire. Repite en cada lado.',''],
co4:['Dead bug','Dead_Bug','Zona lumbar pegada al piso. Alterna brazo y pierna contrarios.',''],
pe4:['Press de pecho convergente','Leverage_Chest_Press','Ajusta el asiento: agarres a mitad del pecho. Empuja sin despegar la espalda.',''],
pe5:['Press declinado en máquina','Leverage_Decline_Chest_Press','Empuja hacia abajo y adelante, con los hombros atrás.',''],
fl3:['Cruce de poleas desde abajo','Low_Cable_Crossover','Sube las manos hasta la altura del pecho, con los codos algo flexionados.','h'],
re4:['Remo en máquina, un brazo o dos','Leverage_Iso_Row','Pecho al apoyo. Lleva el codo atrás y pausa 1 segundo.',''],
re5:['Remo en polea a un brazo','Seated_One-arm_Cable_Pulley_Rows','Torso quieto. Repite igual en cada lado.',''],
ja4:['Jalón a un brazo','One_Arm_Lat_Pulldown','Lleva el codo hacia la cadera. Repite igual en cada lado.',''],
ja5:['Pulldown con brazos rectos','Rope_Straight-Arm_Pulldown','Brazos casi rectos. Baja la cuerda hasta los muslos.',''],
ja6:['Remo alto en máquina','Leverage_High_Row','Jala desde arriba hacia el pecho, sin balancearte.',''],
ho3:['Press de hombros convergente','Leverage_Shoulder_Press','Espalda apoyada. Sube sin encoger los hombros.','h'],
ho4:['Press de hombros en Smith','Smith_Machine_Overhead_Shoulder_Press','Baja la barra por delante de la cara, hasta la barbilla.','h'],
la3:['Elevación lateral en polea baja','Standing_Low-Pulley_Deltoid_Raise','Sube el brazo hasta el hombro y baja lento. Repite en cada lado.','h'],
po3:['Hombro posterior en polea','Cable_Rear_Delt_Fly','Abre los brazos cruzando los cables, sin impulso.',''],
tr4:['Tríceps con cuerda sobre la cabeza','Triceps_Overhead_Extension_with_Rope','Codos apuntando adelante. Estira sin arquear la espalda.','h'],
tr5:['Fondos en máquina','Dip_Machine','Empuja hacia abajo con los codos cerca del cuerpo.','h'],
bi4:['Curl predicador en máquina','Machine_Preacher_Curls','Brazos pegados al apoyo. Baja casi hasta estirar.',''],
bi5:['Curl martillo con cuerda','Cable_Hammer_Curls_-_Rope_Attachment','Palmas enfrentadas y codos quietos.',''],
cu4:['Sentadilla en Smith','Smith_Machine_Squat','Pies un poco adelante, espalda recta. Baja hasta donde controles.','re',1],
cu5:['Sentadilla echado en máquina','Lying_Machine_Squat','Espalda pegada al respaldo. Empuja con todo el pie.','r'],
cu6:['Prensa con pies juntos','Narrow_Stance_Leg_Press','Pies al ancho de la cadera. No bloquees las rodillas arriba.','r'],
ex2:['Extensión de cuádriceps a una pierna','Single-Leg_Leg_Extension','Usa menos peso. Repite igual en cada pierna.','r'],
ca3:['Peso muerto rumano en Smith','Smith_Machine_Stiff-Legged_Deadlift','Cadera atrás, barra pegada a las piernas y espalda recta.','e',1],
ca4:['Jalón de cadera en polea','Pull_Through','De espaldas a la polea, lleva la cadera atrás y sube apretando glúteos.','e'],
ca5:['Extensión de espalda en banco','Hyperextensions_Back_Extensions','Sube solo hasta quedar en línea recta.','e',1],
fe3:['Curl femoral de pie','Standing_Leg_Curl','Cadera quieta. Repite igual en cada pierna.',''],
pa4:['Pantorrillas en Smith','Smith_Machine_Calf_Raise','Punta de los pies en un escalón. Baja bien y pausa arriba.',''],
za2:['Zancada en Smith','Smith_Single-Leg_Split_Squat','Baja recto y empuja con el talón de adelante.','r'],
gl1:['Abductores en máquina','Thigh_Abductor','Abre las piernas, pausa 1 segundo y vuelve lento.',''],
gl2:['Patada de glúteo en polea','One-Legged_Cable_Kickback','Lleva la pierna atrás sin arquear la espalda.',''],
ad1:['Aductores en máquina','Thigh_Adductor','Cierra las piernas sin rebotar y vuelve lento.',''],
co5:['Abdominales en máquina','Ab_Crunch_Machine','Enrolla el torso, sin jalar con los brazos.','e'],
co6:['Plancha lateral','Side_Bridge','Cuerpo en línea recta, cadera arriba. Repite en cada lado.','h']};
// Se miden en segundos, no en kilos
const SEG=['co1','co6'];
// Ejercicios con foto: ejer/id.webp (inicio y final) y ejer/id-m.webp (miniatura). Lo nuevo también va en sw.js.
const FOTO=['pe1','pe2','pe3','pi1','pi2','pi3','fl1','fl2','re1','re2','re3','ja1','ja2','ja3','ho1','ho2','la1','la2','po1','po2','tr1','tr2','tr3','bi1','bi2','bi3','cu1','cu2','cu3','ex1','ca1','ca2','fe1','fe2','pa1','pa2','pa3','za1','co1','co2','co3','co4','pe4','pe5','fl3','re4','re5','ja4','ja5','ja6','ho3','ho4','la3','po3','tr4','tr5','bi4','bi5','cu4','cu5','cu6','ex2','ca3','ca4','ca5','fe3','pa4','za2','gl1','gl2','ad1','co5','co6','cinta','elip','bici','remo','escal','trot','kbr','kbp','kbh','kbs','recu'];

/* ---------- Cardio al final del gym: lo pones tú ---------- */
// máquina: [nombre, gasto en MET suave, normal y fuerte]
const CAR={cinta:['Caminadora, caminando',[2.8,3.8,5.3]],trot:['Caminadora, trotando',[6,7.5,9.3]],elip:['Elíptica',[4,5,7]],bici:['Bicicleta',[4,6.8,8]],remo:['Remo',[5,7,8.5]],escal:['Escaladora',[6,7.5,9]],otro:['Otra',[4,6,8]]};

/* ---------- Rutinas ----------
   slot: grupo, tipo, variante, prioridad (1 se queda siempre, 5 es lo primero que sale si falta tiempo), objetivos (vacío = todos).
   Tipos: c principal pesado, m compuesto medio, a aislado, z aislado ligero, t core.
   La variante por defecto es máquina o polea. */
const slot=(g,t,i,p,ob='')=>({g,t,i,p,ob});
const T={
torso:['Torso A',[slot('pe','c',1,1),slot('re','c',1,1),slot('ho','m',1,2),slot('ja','m',1,2),slot('la','z',1,3),slot('tr','a',1,3),slot('bi','a',1,3),slot('co','t',1,5)]],
pierna:['Pierna A',[slot('cu','c',1,1),slot('ca','m',3,1),slot('ex','a',1,3),slot('fe','a',1,2),slot('pa','z',1,3),slot('gl','z',1,4,'gain recomp lose'),slot('co','t',5,4)]],
torsoB:['Torso B',[slot('ja','c',3,1),slot('pi','c',1,1),slot('re','m',4,2),slot('fl','a',1,2),slot('po','z',1,3),slot('bi','a',5,3),slot('tr','a',2,3),slot('la','z',3,4),slot('co','t',3,5)]],
pierna2:['Pierna B',[slot('ca','c',2,1),slot('cu','m',2,1),slot('fe','a',2,2),slot('za','m',2,3,'keep gain recomp'),slot('ex','a',1,3,'lose gain'),slot('pa','z',2,3),slot('ad','z',1,4),slot('co','t',4,4)]],
empuje:['Empuje: pecho, hombros y tríceps',[slot('pi','c',1,1),slot('ho','m',1,1),slot('fl','a',1,2),slot('la','z',3,2),slot('tr','a',2,2),slot('pe','m',4,4),slot('co','t',2,5)]],
tiron:['Tirón: espalda y bíceps',[slot('ja','c',3,1),slot('re','m',4,1),slot('po','z',1,2),slot('bi','a',4,2),slot('ja','a',5,4,'gain recomp'),slot('bi','a',5,4),slot('co','t',3,4)]],
empuje2:['Empuje B',[slot('pe','c',1,1),slot('ho','m',3,1),slot('pi','m',2,3),slot('la','z',1,2),slot('tr','a',4,2),slot('fl','a',2,4),slot('co','t',5,5)]],
tiron2:['Tirón B',[slot('re','c',1,1),slot('ja','m',1,1),slot('po','z',3,2),slot('bi','a',1,2),slot('re','a',5,4,'gain'),slot('co','t',4,4)]],
fullA:['Cuerpo completo A',[slot('cu','c',1,1),slot('pe','c',1,1),slot('re','c',1,1),slot('fe','a',1,2),slot('la','z',1,3),slot('tr','a',1,3),slot('pa','z',1,4),slot('co','t',1,4)]],
fullB:['Cuerpo completo B',[slot('ca','c',3,1),slot('ja','c',1,1),slot('pi','m',1,1),slot('ex','a',1,2),slot('po','z',1,3),slot('bi','a',1,3),slot('gl','z',1,4),slot('co','t',5,4)]],
fullC:['Cuerpo completo C',[slot('cu','m',2,1),slot('re','m',4,1),slot('ho','m',1,1),slot('fl','a',1,2),slot('ca','m',2,2),slot('bi','a',5,3),slot('tr','a',2,3),slot('pa','z',2,4),slot('co','t',3,5)]],
arriba:['Torso ligero y core',[]]};
// Qué días hay según cuántos entrenas: cada músculo se trabaja al menos 2 veces por semana.
const SEMANA={2:['fullA','fullB'],3:['fullA','fullB','fullC'],4:['torso','pierna','torsoB','pierna2'],5:['torso','pierna','empuje','tiron','pierna2'],6:['empuje','tiron','pierna','empuje2','tiron2','pierna2']};
const DEPIERNA=['pierna','pierna2'];
/* Cada objetivo cambia series, repeticiones, descansos y qué ejercicios entran.
   s: series por tipo; r: repeticiones por tipo; d: descanso en segundos [principal, medio, aislado]. */
const OBJ={
lose:{s:{c:3,m:3,a:3,z:2,t:2},r:{c:[6,10],m:[8,12],a:[10,15],z:[12,20]},d:[150,105,60],q:'Cuidar tu músculo mientras bajas grasa',x:'Pesos altos en lo principal y lo demás con descansos cortos. En déficit, mantener tus kilos ya es avanzar.'},
recomp:{s:{c:3,m:3,a:3,z:3,t:2},r:{c:[6,10],m:[8,12],a:[10,15],z:[12,20]},d:[150,120,75],q:'Ganar músculo mientras bajas grasa',x:'Volumen medio y sumar peso poco a poco. Aquí la proteína del día pesa tanto como la rutina.'},
gain:{s:{c:4,m:3,a:3,z:4,t:3},r:{c:[6,10],m:[8,12],a:[8,12],z:[12,20]},d:[180,150,90],q:'Ganar músculo',x:'Más series por músculo y descansos largos para rendir en cada una.'},
keep:{s:{c:4,m:3,a:2,z:2,t:3},r:{c:[4,6],m:[6,10],a:[8,12],z:[12,15]},d:[180,120,75],q:'Rendir mejor y mantenerte',x:'Fuerza con pocas repeticiones, trabajo a una pierna y core. Menos series para llegar fresco a tu deporte.'}};
// Cuánto cuenta una serie de cada grupo para cada músculo (1 directo, 0.5 ayuda)
const MU={pe:{Pecho:1,Tríceps:.5,Hombros:.5},pi:{Pecho:1,Hombros:.5,Tríceps:.5},fl:{Pecho:1},re:{Espalda:1,Bíceps:.5},ja:{Espalda:1,Bíceps:.5},ho:{Hombros:1,Tríceps:.5},la:{Hombros:1},po:{Hombros:1},tr:{Tríceps:1},bi:{Bíceps:1},cu:{Cuádriceps:1,Glúteos:.5},ex:{Cuádriceps:1},ca:{Glúteos:1,Femorales:.5},fe:{Femorales:1},pa:{Pantorrillas:1},za:{Cuádriceps:1,Glúteos:1},gl:{Glúteos:1},ad:{Aductores:1},co:{Core:1}};

// Molestias que se pueden marcar
const PAIN={r:'Rodilla',h:'Hombro',e:'Espalda baja'};
/* ---------- Datos: pesa rusa ---------- */
// id: [nombre, tip, molestias que lo excluyen, 1 si pide experiencia, zona, foto]
const KB={
k1:['Sentadilla goblet','Pesa pegada al pecho, talones en el piso y espalda recta.','re',0,'pierna','cu3'],
k2:['Pantorrillas de pie con pesa','Sube a la punta de los pies, pausa y baja lento. Apóyate en la pared si hace falta.','',0,'pierna'],
k3:['Peso muerto con pesa','Pesa entre los pies. Lleva la cadera atrás con la espalda recta y sube apretando glúteos.','e',0,'cadera'],
k4:['Puente de glúteos con pesa','Echado, con la pesa sobre la cadera. Sube apretando glúteos, sin arquear la espalda.','',0,'cadera'],
k5:['Balanceo a dos manos','La fuerza sale de la cadera, no de los brazos. Espalda recta y pesa hasta el pecho. Deja espacio libre delante. En la foto se hace a una mano.','eh',1,'cadera','kbs'],
k6:['Remo a un brazo','Apoya la otra mano en una silla firme. Codo pegado al cuerpo. Cambia de brazo a la mitad.','e',0,'jalar','kbr'],
k7:['Curl a dos manos','Sujeta el asa con las dos manos. Codos quietos a los costados y baja lento.','',0,'jalar'],
k8:['Press de piso a un brazo','Echado boca arriba, empuja la pesa hacia el techo. Cambia de brazo a la mitad.','h',0,'empuje','kbp'],
k9:['Press de hombro a un brazo','De pie, abdomen apretado. Sube sin arquear la espalda. Cambia de brazo a la mitad.','he',1,'empuje','kbh'],
k10:['Dead bug, sin pesa','Zona lumbar pegada al piso. Alterna brazo y pierna contrarios.','',0,'core','co4'],
k11:['Plancha, sin pesa','Cuerpo en línea recta, abdomen y glúteos apretados.','h',0,'core','co1'],
k12:['Marcha con pesa a un lado','Camina en el sitio sin inclinarte hacia la pesa. Cambia de mano a la mitad.','e',0,'core']};
