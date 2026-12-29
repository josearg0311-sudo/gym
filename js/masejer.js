/* ---------- Más ejercicios: con tu peso, liga, balón, saltos, estiramientos y variantes ---------- */
// id|equipo|molestias|nombre|consejo|s si va en segundos|qué estira
// Equipo: C con tu peso, F barra para dominadas, M mancuernas, X barra, D disco, R pesa rusa, P polea, Z Smith, L liga, B balón, S saltos, E estiramientos, U funcional
const MASE=`co30|C|e|Abdominales completos|Sube con el abdomen, sin jalar el cuello. Baja lento.
co31|C||Elevación de cadera, rodillas dobladas|Lleva las rodillas al pecho y despega la cadera.
co32|C|h|Plancha subiendo la cadera|Desde la plancha en antebrazos, sube y baja la cadera.
co33|C|e|Abdominal completo desde estirado|Estírate del todo y junta rodillas con pecho.
co34|C|e|Crunch con brazos estirados|Brazos junto a las orejas. Despega solo los hombros.
co35|B||Crunch con piernas en balón|Pantorrillas sobre el balón. Sube solo los hombros.
co36|C|e|Crunch oblicuo en banca declinada|Pies sujetos. Gira el hombro hacia la rodilla contraria.
co37|C|e|Encogimiento de piernas en banca|Sujétate de la banca. Lleva las rodillas al pecho.
co38|C||Abdominal rana|Plantas de los pies juntas y rodillas abiertas. Sube corto.
co39|F|he|Crunch colgado de la barra|Colgado, enrolla la cadera hacia el pecho sin balancearte.
co40|C|e|Rodillas al pecho echado|Estira las piernas sin tocar el piso y recógelas.
co41|C|e|Crunch oblicuo con pies en banca|Pantorrillas en la banca. Lleva un codo a la rodilla contraria.
co42|C|e|Crunch oblicuo en el piso|De costado, sube el torso con el lado del abdomen.
co43|C|e|Tijeras en el piso|Zona lumbar pegada al piso. Alterna las piernas estiradas.
co44|C|e|Abdominal lateral en V|De costado, junta el codo con la pierna de arriba.
co45|C|h|Plancha araña|Desde plancha, lleva la rodilla hacia el codo del mismo lado.
co46|C||Vacío abdominal|Bota el aire y mete el ombligo. Aguanta sin contener el aire de más.|s
co47|C|e|Tocar las puntas de los pies|Piernas arriba. Estira las manos hacia los pies.
co48|C|e|Crunch con piernas en el aire|Rodillas dobladas arriba. Sube solo los hombros.
co49|F|he|Rodillas alternas colgado|Colgado de la barra, sube una rodilla y luego la otra.
ca30|C|e|Extensión lumbar en el piso|Echado boca abajo, despega el pecho. Movimiento corto.
tr30|C|h|Flexión de antebrazos a manos|Desde antebrazos, empuja hasta estirar los codos. Cuerpo recto.
tr31|C|h|Extensión de tríceps en barra con tu peso|Manos en una barra baja. Dobla los codos y empuja.
tr32|C|h|Flexión cerrada sobre mancuerna|Manos juntas sobre la mancuerna y codos cerca del cuerpo.
ho30|C|h|Flexiones parado de manos|Pies apoyados en la pared. Es difícil: baja muy poco al inicio.
pe30|C|h|Flexiones con manos en la barra|Mientras más alta la barra, más fácil. Cuerpo recto.
pe31|C|h|Flexiones en la barra, agarre abierto|Manos más anchas que los hombros. Pecho a la barra.
pe32|B|h|Flexiones con pies en balón|Abdomen firme para que el balón no se mueva.
pe33|C|h|Flexión con plancha lateral|Al subir, gira y levanta un brazo. Alterna los lados.
pe34|C|h|Flexiones cambiando las manos|Una con manos juntas y otra con manos abiertas.
pe35|C|h|Flexiones explosivas|Empuja fuerte y despega un poco las manos del piso.
pe36|C|h|Flexiones a un brazo|Pies abiertos y cuerpo firme. Muy difícil: prueba antes en una banca.
pe37|C||Apretar las palmas al frente|Junta las palmas y aprieta fuerte. Respira normal.|s
fe30|C|r|Curl nórdico|Pies sujetos. Baja lento con el cuerpo recto y ayúdate con las manos.
za30|C|r|Zancada estática sin peso|Pies separados y quietos. Baja recto. Repite en cada pierna.
za31|C|r|Subida al banco con rodilla arriba|Sube y lleva la otra rodilla al pecho. Repite en cada pierna.
cu30|C|r|Sentadilla corta con brazos cruzados|Pecho arriba y talones en el piso. Baja hasta donde controles.
gl30|C||Pierna recta atrás en cuatro apoyos|Sube la pierna estirada sin arquear la espalda.
gl31|C||Elevación lateral de pierna de pie|Agárrate de una silla. Sube la pierna sin inclinarte.
gl32|C||Círculos de cadera en cuatro apoyos|Rodilla doblada. Dibuja círculos lentos en cada lado.
ja30|F|h|Dominadas, agarre mixto|Una palma hacia ti y la otra al frente. Cambia en cada serie.
ja31|F|h|Dominadas de lado a lado|Arriba, lleva el pecho hacia una mano y luego a la otra.
ja32|F|h|Muscle up|Jala fuerte y pasa el pecho sobre la barra. Muy difícil.
ja33|C|h|Subir la soga|Ayúdate con los pies. Baja con control, sin resbalar.
tz30|F|h|Dominadas escapulares|Brazos rectos. Solo sube y baja los hombros.
tr33|F|h|Fondos en anillas|Anillas pegadas al cuerpo. Primero domina las paralelas.
pe38|C|h|Flexiones en anillas o TRX|Cuerpo recto. Mientras más bajo, más difícil.
co50|C|h|Rodillas al pecho en TRX|Pies en las cintas. Recoge las rodillas sin bajar la cadera.
za32|C|r|Zancada con pie en TRX|El pie de atrás va en la cinta. Baja recto.
co51|C|he|Rodar al frente en TRX|Cuerpo recto. Avanza solo hasta donde no arquees la espalda.
re30|C||Remo invertido con cintas|Cuerpo recto. Lleva el pecho hacia las manos.
po30|L||Aperturas hacia atrás con liga|Abre los brazos rectos y junta las escápulas.
ca31|L|e|Buenos días con liga|Cadera atrás y espalda recta. Sube apretando glúteos.
ca32|L|e|Jalón de cadera con liga|La liga pasa entre las piernas. Empuja la cadera adelante.
ad30|L||Aductores con liga|Liga en el tobillo. Lleva la pierna hacia adentro con control.
tr34|L|h|Press francés con liga|Echado, codos quietos. Estira los brazos contra la liga.
pe39|L|h|Press de pecho con liga|Echado, empuja la liga hacia arriba y baja lento.
pa30|L||Pantorrillas con liga|Pisa la liga y sube a la punta de los pies.
fl30|L|h|Cruce de brazos con liga|Junta las manos al frente con los codos algo flexionados.
mr30|L||Rotación externa con liga|Codo pegado al cuerpo. Abre la mano hacia afuera.
mr31|L||Rotación interna con liga|Codo pegado al cuerpo. Lleva la mano hacia el abdomen.
gl33|L||Pierna atrás con liga|Liga en el tobillo. No arquees la espalda.
co52|L||Rodilla arriba con liga|Liga en el tobillo. Sube la rodilla hasta la cadera.
gl34|L||Puente de glúteo con liga|La liga va sobre la cadera. Sube y aprieta 1 segundo.
la30|L|h|Elevaciones laterales con liga|Pisa la liga. Sube hasta la altura de los hombros.
ho31|L|h|Press de hombros con liga|Pisa la liga y empuja hacia arriba sin arquearte.
tz31|L|h|Remo al mentón con liga|Pisa la liga. Sube los codos solo hasta los hombros.
cu31|L|r|Sentadilla con liga|Pisa la liga y llévala a los hombros. Talones en el piso.
tr35|L|h|Tríceps con liga sobre la cabeza|Codos quietos apuntando al frente. Estira los brazos.
gl35|L||Caminata lateral con liga|Liga en los tobillos y rodillas algo dobladas. Pasos cortos.
fe31|L||Curl femoral sentado con liga|Liga en los tobillos. Lleva los talones hacia ti.
pe40|B|h|Lanzar balón de rodillas|Empuja el balón desde el pecho y cae sobre las manos.
pe41|B||Pase de pecho con balón|Con un compañero o contra la pared. Empuja rápido.
ho32|B|eh|Lanzar balón hacia arriba|Baja con el balón y lánzalo usando las piernas.
ho33|B|h|Lanzar balón sobre la cabeza|Un pie adelante. Lanza con todo el cuerpo.
co53|B|eh|Azotar balón a un brazo|Lleva el balón arriba y tíralo fuerte al piso.
co54|B|eh|Azotar balón al piso|Sube el balón sobre la cabeza y tíralo con el abdomen.
pe42|B|h|Lanzar balón echado|Echado, empuja el balón hacia arriba y atrápalo.
co55|B|e|Abdominal lanzando balón|Sube el torso mientras lanzas el balón con las dos manos.
ca33|B|e|Extensión de espalda en balón|Abdomen en el balón. Sube solo hasta quedar en línea.
co56|B||Flexión lateral en balón|De costado en el balón. Sube con el lado del abdomen.
co57|B|h|Rodillas al pecho en balón|Pies en el balón. Recoge las rodillas sin bajar la cadera.
sa10|S|r|Saltos en diagonal|Salta de una pierna a la otra hacia adelante y al lado.
sa11|S|r|Saltos repetidos al cajón|Sube con los dos pies y baja suave. Empieza con cajón bajo.
sa12|S|r|Salto con talones atrás|Salta y lleva los talones hacia los glúteos.
sa13|S|r|Skipping rápido|Rodillas arriba y pasos cortos en el sitio o avanzando.
sa14|S|r|Sentadilla con salto|Baja a media sentadilla, salta y cae suave.
sa15|S|r|Saltos de rana|Desde abajo, salta hacia adelante. Cae con rodillas dobladas.
sa16|S|r|Salto al cajón|Cae suave con todo el pie. Baja caminando.
sa17|S|r|Saltos sobre conos|Salta con los dos pies, poco tiempo en el piso.
sa18|S||Carioca, pasos cruzados|Avanza de lado cruzando los pies. Bueno para el fútbol.
sa19|S|r|Salto con rodillas al pecho|Salta y recoge las rodillas. Cae suave.
sa20|S|r|Salto lateral de patinador|Empuja de lado y cae en una pierna con control.
sa21|S|r|Saltos laterales con conos|Salta de lado sobre los conos, rápido y suave.
sa22|S|r|Salto lateral al cajón|Sube de costado con los dos pies. Cajón bajo.
sa23|S|r|Salto vertical|Baja un poco y salta lo más alto que puedas.
sa24|S|r|Saltar soga|Saltos bajos y muñecas sueltas. Mantén el ritmo.|s
sa25|S|r|Salto en tijera|Cambia de pierna en el aire y cae con control.
sa26|S|r|Saltos a una pierna|Avanza saltando con la misma pierna. Repite en la otra.
sa27|S|r|Saltos laterales a una pierna|Salta de lado con una pierna. Cae suave.
sa28|S|r|Zancada con salto|Baja en zancada, salta y cambia de pierna.
sa29|S|r|Salto largo sin carrera|Balancea los brazos y salta hacia adelante.
sa30|S|r|Salto largo de costado|Empuja de lado con las dos piernas y cae suave.
sa31|S|r|Salto estrella|Salta abriendo brazos y piernas. Cae con rodillas dobladas.
sa32|S|r|Paso lateral rápido en cajón|Cambia de pie sobre el cajón, de lado a lado.
sa33|S||Carrera contra la pared|Manos en la pared, cuerpo inclinado. Sube las rodillas rápido.|s
sa34|S|r|Salto a una pierna, talón atrás|Salta con una pierna y lleva el talón al glúteo.
sa35|S|r|Impulso a una pierna en cajón|Un pie en el cajón. Empuja fuerte y vuelve a caer igual.
es10|E||Femoral echado, estirando la rodilla|Sujeta el muslo y estira la pierna hacia arriba.|s|Femorales
es11|E||Femoral echado con banda|Pasa una banda por el pie y sube la pierna recta.|s|Femorales
es12|E||Femoral echado, pierna arriba|Acerca la pierna estirada, sin rebotar.|s|Femorales
es13|E||Femoral sentado en silla|Estira una pierna y lleva el pecho adelante.|s|Femorales
es14|E||Femoral sentado en el piso|Una pierna estirada. Inclínate desde la cadera.|s|Femorales
es15|E||Estiramiento del corredor|Pie adelante y manos al piso. Estira la rodilla de adelante.|s|Femorales
es16|E|e|Tocar los pies de pie|Rodillas sueltas. Baja despacio hasta donde llegues.|s|Femorales
es17|E||Piernas abiertas en el piso|Espalda recta. Camina con las manos hacia adelante.|s|Femorales
es18|E||Balanceo de pierna adelante y atrás|Apóyate y balancea la pierna, cada vez un poco más.|s|Femorales
es19|E|r|Cuádriceps en cuatro apoyos|Lleva el talón al glúteo con la mano.|s|Cuádriceps
es20|E|r|Cuádriceps echado de costado|Rodillas juntas. Acerca el talón al glúteo.|s|Cuádriceps
es21|E|r|Cuádriceps con pie en banca|Pie de atrás en alto. Aprieta el glúteo y baja un poco.|s|Cuádriceps
es22|E|r|Cuádriceps de rodillas|Apoya las manos atrás y empuja la cadera adelante.|s|Cuádriceps
es23|E|r|Flexor de cadera de rodillas|Una rodilla al piso. Lleva la cadera hacia adelante.|s|Cuádriceps
es24|E||Flexor de cadera de pie|Paso largo. Lleva la cadera adelante con la espalda recta.|s|Cuádriceps
es25|E||Glúteo, tobillo sobre la rodilla|Echado, cruza el tobillo y acerca la pierna al pecho.|s|Glúteos
es26|E||Glúteo, rodilla cruzada|Lleva la rodilla hacia el lado contrario, hombros en el piso.|s|Glúteos
es27|E||Una rodilla al pecho|Echado, abraza una rodilla. Cambia de lado.|s|Glúteos
es28|E||Las dos rodillas al pecho|Echado, abraza las rodillas y suelta la espalda.|s|Espalda
es29|E|e|Giro de espalda sentado|Cruza una pierna y gira el torso despacio.|s|Espalda
es30|E||Espalda de gato|En cuatro apoyos, redondea la espalda y suelta.|s|Espalda
es31|E||Postura del niño|Siéntate en los talones y estira los brazos adelante.|s|Espalda
es32|E||Inclinación pélvica echado|Pega la zona lumbar al piso y sube un poco la cadera.|s|Espalda
es33|E||Aductores, plantas juntas|Sentado, junta las plantas y baja las rodillas suave.|s|Aductores
es34|E||Aductores echado de costado|Sube la pierna de arriba y sujétala.|s|Aductores
es35|E||Paso largo desde plancha|Lleva un pie junto a la mano. Alterna los lados.|s|Aductores
es36|E||Zancada con codo al piso|Paso largo y baja el codo junto al pie. Suelta toda la cadera.|s|Femorales
es37|E||Gusano, caminar con las manos|Desde los pies, camina con las manos hasta plancha y vuelve.|s|Femorales
es38|E||Pantorrilla, codos en la pared|Talón de atrás en el piso y cuerpo inclinado.|s|Pantorrillas
es39|E||Pantorrilla, manos en la pared|Pierna de atrás recta y talón en el piso.|s|Pantorrillas
es40|E||Pantorrilla sentado|Jala la punta del pie hacia ti.|s|Pantorrillas
es41|E||Pantorrilla en un escalón|Apoya la punta del pie en alto e inclínate.|s|Pantorrillas
es42|E||Sóleo de pie|Dobla un poco las dos rodillas con los talones en el piso.|s|Pantorrillas
es43|E|h|Pecho y hombros con palo|Agarre ancho. Lleva el palo arriba y atrás despacio.|s|Pecho
es44|E|h|Pecho en balón|Antebrazo en el balón. Baja el pecho despacio.|s|Pecho
es45|E||Codos atrás|Manos en la cadera. Lleva los codos hacia atrás.|s|Pecho
es46|E||Abrir y cerrar los brazos|Movimiento suave al frente. Sirve para calentar.|s|Pecho
es47|E|h|Subir y bajar los brazos|Movimiento amplio y suave. Sirve para calentar.|s|Espalda
es48|E||Círculos de brazos|Brazos a los lados. Círculos chicos y luego grandes.|s|Hombros
es49|E||Círculos de codos|Manos en los hombros. Dibuja círculos con los codos.|s|Hombros
es50|E||Círculos de hombros|Lleva los hombros arriba, atrás y abajo.|s|Hombros
es51|E||Hombro cruzado al pecho|Acerca el brazo con la otra mano. Hombro abajo.|s|Hombros
es52|E|h|Hombros por detrás con palo|Sujeta el palo detrás y gíralo despacio.|s|Hombros
es53|E|h|Tríceps detrás de la cabeza|Empuja el codo hacia atrás con la otra mano.|s|Tríceps
es54|E||Tríceps por el costado|Cruza el brazo y jala desde el codo.|s|Tríceps
es55|E|h|Bíceps con manos atrás|Entrelaza las manos atrás y sube un poco los brazos.|s|Bíceps
es56|E||Antebrazos de rodillas|Palmas al piso con los dedos hacia ti. Siéntate atrás.|s|Antebrazos
es57|E||Círculos de muñeca|Gira las muñecas hacia los dos lados.|s|Antebrazos
es58|E|h|Dorsal en la pared|Apoya el antebrazo en la pared e inclínate.|s|Espalda
es59|E||Dorsal echado de costado|Estira el brazo de arriba hacia adelante.|s|Espalda
es60|E||Costado sentado en silla|Inclínate a un lado con el brazo arriba.|s|Espalda
es61|E||Costado de pie|Un brazo arriba. Inclínate sin girar.|s|Core
es62|E||Espalda sentado en silla|Baja el pecho hacia los muslos y suelta el cuello.|s|Hombros
es63|E|e|Giro de columna en silla|Manos atrás de la cabeza. Gira hacia un lado.|s|Espalda
es64|E||Espalda alta sentado|Inclínate, sujeta las piernas y redondea la espalda.|s|Femorales
es65|E||Espalda alta de pie|Manos juntas al frente. Empuja y redondea la espalda.|s|Espalda
es66|E||Giro de torso de pie|Manos en la cintura. Gira el torso despacio.|s|Espalda
es67|E||Giro de torso con balón|Balón al frente. Gira de un lado al otro.|s|Core
es68|E|h|Estirarse hacia arriba|Entrelaza las manos y empuja hacia el techo.|s|Hombros
es69|E||Cuello al frente|Lleva el mentón al pecho, sin forzar.|s|Trapecios
es70|E||Cuello al costado|Lleva la oreja al hombro con ayuda suave de la mano.|s|Trapecios
es71|E|e|Pierna recta cruzada en el piso|Echado, sube la pierna y crúzala hacia el otro lado.|s|Glúteos
es72|E|h|Colgarse de la barra|Suelta el cuerpo y respira. Usa un apoyo si te cuesta.|s|Espalda
es73|E||Rodillo en aductores|Boca abajo con el rodillo en la parte interna. Rueda lento.|s|Aductores
es74|E||Rodillo en pantorrillas|Pantorrilla sobre el rodillo. Avanza y vuelve lento.|s|Pantorrillas
es75|E||Rodillo en femorales|Rueda entre la rodilla y el glúteo, sin apuro.|s|Femorales
es76|E||Rodillo en el costado del muslo|De costado, rueda entre la cadera y la rodilla.|s|Glúteos
es77|E|h|Rodillo en dorsales|De costado, rodillo bajo la axila. Rueda corto.|s|Espalda
es78|E||Rodillo en glúteos|Siéntate sobre el rodillo y carga un lado.|s|Glúteos
es79|E||Rodillo en cuádriceps|Boca abajo, rueda entre la cadera y la rodilla.|s|Cuádriceps
es80|E||Rodillo en espalda alta|Brazos cruzados. No ruedes sobre la zona lumbar.|s|Espalda
an30|M|e|Caminata del granjero|Camina derecho con peso en cada mano. Pasos cortos.|s
ho34|U|h|Cuerdas de batalla|Rodillas dobladas. Mueve los brazos rápido y parejo.|s
cu32|U|r|Empujar el trineo|Cuerpo inclinado y espalda recta. Empuja con las piernas.|s
ca34|U|eh|Voltear la llanta|Empuja con las piernas, espalda recta. Aprende con una liviana.
co58|U|eh|Golpear la llanta con comba|Gira el torso y cambia de lado. Deja espacio libre.
fl31|M|h|Círculos con mancuernas echado|Peso muy liviano. Lleva los brazos en arco hasta la cabeza.
mr32|M|h|Press cubano|Peso liviano. Sube los codos, gira y empuja.
fl32|M|h|Aperturas inclinadas con giro|Al subir, gira las muñecas para juntar las mancuernas.
la31|M|h|Elevación lateral echado en banca|De costado en la banca. Peso liviano y lento.
po31|M||Aperturas posteriores echado|Boca abajo en la banca. Abre los brazos sin impulso.
ho35|M|he|Press alterno inclinando el torso|Empuja un brazo y luego el otro con el abdomen firme.
tr36|M|h|Tríceps echado con mancuernas|Codos quietos. Baja las mancuernas hacia los hombros.
bi30|M||Curl abierto con mancuernas|Codos pegados y manos hacia afuera.
ja34|M|h|Pullover con brazos rectos|Echado en banca. Baja hasta donde no moleste el hombro.
tr37|M|h|Press Tate|Echado, codos abiertos. Baja las mancuernas al pecho.
bi31|M||Curl predicador con dos mancuernas|Brazos en el apoyo. No estires de golpe.
cu33|X|re|Sentadilla profunda con barra|Baja solo hasta donde la espalda siga recta.
co59|X|e|Flexión lateral con barra|Barra liviana en los hombros. Dobla al lado, sin girar.
ca35|X|e|Peso muerto sobre un disco|Pies en alto: más recorrido. Domina antes el normal.
cu34|X|reh|Sentadilla frontal, agarre de cargada|Codos altos y torso recto. Usa los seguros.
tr38|X|h|Press JM|Mezcla de press cerrado y francés. Baja hacia el cuello con control.
co60|X|e|Giro con barra en el piso|Una punta fija en el suelo. Lleva la barra de lado a lado.
ho36|X|h|Press al frente con barra en el piso|Una punta fija. Empuja con las dos manos.
ho37|X|he|Press de hombros con impulso|Dobla un poco las rodillas y empuja con las piernas.
cu35|X|reh|Sentadilla con barra arriba|Barra sobre la cabeza. Empieza solo con un palo.
ca36|X|e|Buenos días sentado|Muy poco peso. Inclínate con la espalda recta.
ca37|X|e|Peso muerto con barra hexagonal|Párate dentro de la barra. Espalda recta y empuja el piso.
an31|X||Curl de dedos con barra|Deja rodar la barra a los dedos y ciérralos.
ja35|F|h|Dominadas con peso|Cuelga el peso del cinturón. Solo si ya haces más de 10.
ca38|R|eh|Cargada desde el piso con pesa rusa|La pesa sale del piso y termina en el hombro.
cu36|R|r|Sentadilla a una pierna con pesa rusa|Muy difícil. Siéntate a un banco si recién empiezas.
ca39|R|eh|Arranque a un brazo con pesa rusa|La fuerza sale de la cadera. Aprende antes el balanceo.
cu37|R|reh|Sentadilla con pesa rusa arriba|Brazo estirado y abdomen firme. Usa una liviana.
ho38|R|he|Press con impulso y pesa rusa|Dobla un poco las rodillas y empuja con las piernas.
co61|R|eh|Molino con dos pesas rusas|Una arriba y otra abajo. Mira la de arriba.
ca40|R|eh|Cargada con dos pesas rusas|Sube las dos hasta los hombros con la cadera.
co62|R|eh|Molino con pesa rusa abajo|Una mano arriba y la otra baja la pesa por la pierna.
fr30|M|h|Elevación frontal y lateral alterna|Una subida al frente y la siguiente al costado. Peso liviano.
ca41|R|eh|Cargada alterna con dos pesas rusas|Sube una pesa mientras la otra baja. La cadera manda.
re31|R|e|Remo alterno con pesas rusas|Torso inclinado y quieto. Jala una pesa y luego la otra.
co63|X|he|Rodar la barra de pie|Muy difícil. Avanza poco y no hundas la espalda.
bi32|X||Curl con barra apoyado en banca inclinada|Pecho en la banca. Así no te balanceas.
co64|X|he|Rodar la barra desde banca|Rodillas en la banca. Avanza hasta donde aguante el abdomen.
pe43|X|h|Press de banca, estilo potencia|Escápulas juntas y pies firmes. Pide ayuda con peso alto.
pe44|X|h|Press de banca con cadenas|Pesa más arriba que abajo. Es para avanzados.
re32|X|e|Remo con barra en el piso a dos manos|Una punta fija en el suelo. Espalda recta y jala al pecho.
ho39|R|eh|Press inclinado de lado con pesa rusa|Inclina el torso mientras estiras el brazo. Usa una liviana.
co65|P|e|Crunch en polea sobre balón, con giro|Espalda en el balón. Sube girando hacia un lado.
an32|R|h|Cargada con pesa rusa al revés|La base mira arriba. Aprieta fuerte el mango.
cu38|X|re|Sentadilla al cajón con barra y ligas|Las ligas jalan hacia abajo. Siéntate atrás y sube fuerte.
ho40|M|h|Press de hombros en semicírculo sentado|Sube y pasa de un lado al otro sin bajar los codos.
co66|P|e|Giro con cuerda en polea|Rota el torso con el abdomen, pies firmes.
pa31|M||Pantorrillas sobre mancuernas|Puntas en alto y talones abajo. Sujétate de algo.
fr31|D|h|Volante con disco|Brazos al frente. Gira el disco de lado a lado.
ca42|X|e|Peso muerto con agarre de cargada|Cadera más baja que en el normal. Barra pegada a las piernas.
ca43|X|eh|Jalón de cargada con barra|Sube la barra rápido, sin llegar a recibirla.
tz32|X|h|Encogimiento explosivo con barra|Estira la cadera y sube los hombros con fuerza.
bi33|X||Curl con barra Z, agarre cerrado|Manos juntas en la parte de adentro. Codos quietos.
ca44|X|e|Peso muerto con barra y ligas|Las ligas suman peso arriba. Es para avanzados.
ca45|X|e|Peso muerto con barra y cadenas|Las cadenas suman peso arriba. Es para avanzados.
tr39|X|h|Press cerrado y francés en banca declinada|Un press cerrado y luego baja la barra a la frente.
ho41|R|he|Empuje con dos pesas rusas|Dobla un poco las rodillas y empuja las dos pesas.
ca46|R|eh|Arranque con dos pesas rusas|Muy técnico. Aprende antes el balanceo.
fr32|M|h|Subida de hombros en banca inclinada con mancuernas|Brazos rectos. Empuja solo con los hombros.
po32|M|h|Hombro posterior echado a un brazo|Boca abajo en la banca. Abre un brazo a la vez.
an33|M||Girar la palma hacia abajo con mancuerna|Antebrazo apoyado. Gira lento, peso muy liviano.
an34|M||Girar la palma hacia arriba con mancuerna|Antebrazo apoyado. Gira lento, peso muy liviano.
tz33|M|h|Subir mancuernas pegadas al cuerpo|Codos atrás. Sube las mancuernas por los costados.
tr40|M|h|Tríceps echado con mancuernas, palmas al frente|Codos quietos. Baja a los lados de la cabeza.
za33|X|re|Zancada atrás desde una altura con barra|Parado en un escalón. Da el paso atrás y baja recto.
pe45|R|h|Press de piso con pesa rusa, giro amplio|Echado y con el cuerpo de costado. Empuja y gira.
bi34|M||Curl sentado girando la muñeca|Empieza con la palma hacia adentro y gira al subir.
cu39|X|r|Sentadilla con barra al frente sin manos|La barra descansa en los hombros. Brazos al frente y torso recto.
cu40|X|r|Sentadilla frontal al banco con barra|Codos altos. Toca el banco suave y sube.
fr33|X|h|Elevación frontal y pullover con disco|Echado, lleva la barra de los muslos hasta atrás.
ca47|X|e|Buenos días desde los seguros|La barra parte apoyada. Espalda recta y poco peso.
ca48|X|eh|Cargada colgante desde las rodillas|La barra parte bajo la rodilla. Cadera rápida y codos altos.
ca49|X|eh|Arranque colgante con barra|La barra parte sobre la rodilla. Aprende con un palo.
ca50|X|e|Buenos días con barra colgada|La barra cuelga de cadenas. Cadera atrás y espalda recta.
pi30|M|h|Press inclinado con mancuernas, palmas de frente entre sí|Codos cerca del cuerpo. Baja lento.
bi35|M||Curl abierto sentado con mancuernas|Manos hacia afuera y codos pegados.
la32|M|hr|Sentadilla con brazos en cruz|Mancuernas a los lados y luego al frente mientras bajas.
ho42|X|h|Equilibrio con barra arriba, paso adelante|Barra sobre la cabeza y un pie adelante. Muy poco peso.
cu41|X|r|Media bajada con barra al frente|Baja solo un poco con el torso recto. Prepara el empuje.
ca51|R|eh|Cargada colgante con pesa rusa|La pesa no toca el piso entre repeticiones.
la33|R|h|Balanceo de lado a lado con pesa rusa|Brazos sueltos. Lleva la pesa como un barco pirata.
sa36|X|re|Salto desde rodillas con barra|Muy difícil. Primero hazlo sin peso y sobre colchoneta.
gl36|X|re|Sentadilla de rodillas con barra|Siéntate en los talones y sube apretando glúteos.
sa37|X|r|Zancada rápida cambiando de pie|Barra liviana. Cambia de pierna con ritmo.
tr41|X|h|Press francés con barra detrás de la cabeza|Codos quietos. Baja más atrás de la frente.
bi36|X||Curl con barra echado en banca alta|Boca abajo, brazos colgando. Sube sin mover el hombro.
bi37|M|h|Curl echado boca arriba con mancuernas|Brazos colgando a los lados de la banca. Peso liviano.
ca52|X|eh|Arranque de fuerza con barra|Sube la barra sobre la cabeza sin meterte abajo. Muy técnico.
cu42|X|re|Sentadilla con pies juntos y barra|Pies a la altura de la cadera. Trabaja más cuádriceps.
cu43|X|re|Sentadilla olímpica con barra|Barra alta y torso recto. Baja profundo con control.
ho43|R|he|Envión a un brazo con pesa rusa|Dobla, empuja y vuelve a doblar para recibir la pesa.
ho44|R|h|Press abierto a un brazo con pesa rusa|El codo baja hacia el costado, no al frente.
ho45|R|hr|Envión en tijera con pesa rusa|Recibe la pesa con un pie adelante y otro atrás.
ca53|R|ehr|Arranque en tijera con pesa rusa|Sube la pesa de una vez y abre los pies en zancada.
re33|X|e|Remo a un brazo con barra en el piso|Una punta fija en el suelo. Codo pegado al cuerpo.
an35|R|h|Cargada con palma abierta y pesa rusa|Recibe la pesa con la palma abierta. Usa una liviana.
ca54|X|er|Peso muerto de costado a un brazo|Barra al lado del cuerpo. No te inclines.
pe46|X|h|Press de piso a un brazo con barra|Echado. Sujeta la barra por el centro y mantén el equilibrio.
tr42|M|h|Tríceps echado a un brazo, palma al frente|El codo no se mueve. Baja cruzando el pecho.
tr43|M|h|Tríceps echado a un brazo, palma hacia ti|El codo no se mueve. Baja lento.
an36|X||Curl de muñeca con barra sobre la banca|Antebrazos en la banca, palmas arriba.
tr44|X|h|Press cerrado desde los seguros|La barra parte apoyada cerca del pecho. Empuja sin rebote.
ca55|X|eh|Cargada de potencia con barra|Del piso a los hombros. Aprende con un palo.
ca56|X|eh|Cargada desde bloques con barra|La barra parte en alto. Más fácil de aprender.
ho46|X|he|Envión de potencia con barra|Dobla, empuja y recibe con rodillas un poco dobladas.
ca57|X|eh|Arranque de potencia con barra|Del piso a arriba de la cabeza. Muy técnico.
ca58|X|eh|Arranque desde bloques con barra|La barra parte en alto. Usa muy poco peso.
co67|X|eh|Abdominal con press de barra|En declinada, sube el torso y empuja la barra liviana.
ho47|X|h|Recibir la barra en los hombros|Practica los codos rápidos y altos con barra vacía.
ca59|X|e|Peso muerto desde los seguros con ligas|Recorrido corto y ligas en la barra. Para avanzados.
pe47|X|h|Press de banca con ayuda de ligas|Las ligas cuelgan del rack y ayudan abajo.
ca60|X|e|Peso muerto con ayuda de ligas|Las ligas cuelgan del rack y ayudan al inicio.
cu44|X|re|Sentadilla con ayuda de ligas|Las ligas cuelgan del rack y ayudan abajo.
po33|M|h|Aperturas posteriores con giro|Pecho en banca inclinada. Abre y gira los pulgares arriba.
ca61|X|e|Peso muerto rumano sobre un disco|Pies en alto para bajar más. Espalda recta.
tr45|M|e|Patada de tríceps sentado a un brazo|Torso inclinado y codo alto. Estira atrás.
tr46|M|e|Patada de tríceps sentado con dos mancuernas|Torso inclinado y codos altos. Estira los dos brazos.
bi38|X||Curl concentrado con barra|Sentado e inclinado, codos contra los muslos.
an37|M||Extensión de muñeca sentado con mancuernas|Palmas abajo, antebrazos en los muslos.
ho48|M|h|Press de hombros abierto sentado con mancuernas|Baja hasta la altura de las orejas.
an38|M||Extensión de muñeca a un brazo|Palma abajo y antebrazo en el muslo.
an39|M||Curl de muñeca a un brazo|Palma arriba y antebrazo en el muslo.
an40|X||Extensión de muñeca sentado con barra|Palmas abajo. Movimiento corto y lento.
fr34|M|h|Subir una mancuerna con las dos manos|Brazos casi rectos. Sube hasta los ojos.
pe48|Z|h|Press declinado en Smith, agarre medio|Baja a la parte baja del pecho.
ca62|Z|eh|Cargada colgante en Smith|Cadera rápida y codos arriba. Usa poco peso.
co68|Z||Empuje de pies en Smith para abdomen|Echado, sube la barra con los pies despegando la cadera.
cu45|Z|re|Prensa echado en Smith|Echado bajo la barra. Pon los seguros antes de empezar.
tz34|Z|h|Remo al mentón a un brazo en Smith|Sube el codo solo hasta el hombro.
cu46|Z|r|Sentadilla a una pierna en Smith|La otra pierna va estirada al frente. Baja poco al inicio.
ca63|X|eh|Jalón de arranque con barra|Agarre muy abierto. Sube la barra sin recibirla.
tz35|X|h|Encogimiento con agarre abierto|Agarre muy abierto. Sube los hombros con fuerza.
cu47|X|re|Sentadilla rápida con barra|Peso liviano. Baja con control y sube veloz.
ca64|X|ehr|Cargada en tijera con barra|Recibe la barra con un pie adelante y otro atrás.
ho49|X|hr|Envión en tijera con barra|Empuja la barra y abre los pies. Aprende con un palo.
ca65|X|ehr|Arranque en tijera con barra|Barra arriba y pies en tijera. Muy técnico.
cu48|X|re|Sentadilla con barra y ligas|Las ligas jalan hacia abajo. Para avanzados.
cu49|X|re|Sentadilla con barra y cadenas|Las cadenas suman peso arriba. Para avanzados.
cu50|D|r|Sentadilla pasando discos|Baja y mueve los discos con el torso firme.
tr47|M|e|Patada de tríceps de pie a un brazo|Torso inclinado y codo alto. Solo se mueve el antebrazo.
bi39|M|e|Curl concentrado de pie|Torso inclinado y brazo colgando. Sube sin balancear.
fr35|M|h|Elevación frontal hasta arriba con mancuernas|Brazos rectos de los muslos hasta sobre la cabeza.
fr36|X|h|Elevación frontal hasta arriba con barra|Barra liviana y abdomen firme.
bi40|M||Curl de pie apoyado en banca inclinada|El brazo descansa en el respaldo. Repite en cada lado.
ho50|M|he|Press de pie a un brazo, palma hacia adentro|Abdomen firme y sin inclinarte.
ho51|M|he|Press de pie con palmas enfrentadas|Codos al frente. Más cómodo para el hombro.
an41|X||Curl de muñeca con barra por detrás|Barra detrás del cuerpo. Solo se mueve la muñeca.
ca66|X|e|Buenos días con piernas rectas|Rodillas casi rectas, espalda recta y muy poco peso.
re34|X|e|Remo con barra parado en banca|Parado en la banca, bajas más. Espalda recta.
fr37|M|h|Subidas rectas en banca inclinada|Pecho en la banca. Brazos rectos hacia adelante.
ca67|X|er|Peso muerto sumo con ligas|Pies abiertos. Las ligas suman peso arriba.
ca68|X|er|Peso muerto sumo con cadenas|Pies abiertos. Las cadenas suman peso arriba.
ho52|R|he|Envión con dos pesas rusas|Dobla, empuja y vuelve a doblar para recibirlas.
cu51|D|r|Sentadilla sissy con disco|Sujétate y lleva las rodillas adelante. Muy exigente para la rodilla.
pe49|X|h|Press declinado con barra, agarre abierto|Pies sujetos y manos anchas. Pide ayuda.
ja36|X|h|Pullover declinado con barra|Brazos casi rectos. Baja hasta donde no moleste el hombro.
fe32|X|e|Peso muerto con pies abiertos y piernas rectas|Siente el estiramiento atrás. Espalda recta.
an42|X||Girar muñecas con barra de pie|Barra liviana. Gira las muñecas con control.
bi41|M||Curl predicador Zottman|Sube con palmas arriba y baja con palmas abajo.`;
const TP={},ESM={},NUE=new Set(),VT={},VTB={},EQM={F:'fij',M:'man',X:'bar',D:'bar',R:'man',P:'pol',Z:'smi'},TPM={R:5,D:6,L:7,B:8,S:9,E:10,U:11};
for(const l of MASE.split('\n')){const[k,q,z,n,t,s,m]=l.split('|');E[k]=[n,'',t,z];FOTO.push(k);NUE.add(k);EQ[k]=EQM[q]||'';if(TPM[q])TP[k]=TPM[q];if(s)SEG.push(k);if(m)ESM[k]=m}
/* Variantes: el mismo ejercicio hecho de otra forma. Usan la foto del ejercicio base y guardan sus propios pesos.
   Solo salen en el buscador y en la ficha, no en tu rutina ni en las listas para elegir. */
const VTT={P:['con pausa','Aguanta 2 segundos en el punto más difícil.'],L:['vuelta lenta','Vuelve contando 4 segundos, sin soltar.'],M:['una y media','Haz el recorrido completo, vuelve hasta la mitad y completa otra vez. Eso es 1 repetición.'],B:['a un brazo','Un brazo a la vez. Empieza por el más débil y repite igual en el otro.'],N:['a una pierna','Una pierna a la vez. Empieza por la más débil y repite igual en la otra.']};
const VTX=/carga(da)|arranque|envion|balanceo|salto|explosi|lanzar|azotar|golpear|cuerdas|trineo|voltear|caminata|caminando|figura|turco|paus|lent|plancha|vacio|apretar|apretando|volante|equilibrio|recibir|rapida|cadenas|ligas|media bajada|rodillo|pinza|pase|impulso|empuje|jalon de|muscle|soga|dead bug|escaladores|bicicleta|tijeras|alternas|molino|isometric|pasando|barco|lado a lado|tocar|cambiando/;
// En estas la variante a un lado tiene sentido y todavía no existe con otro nombre.
const VT1={B:'pe1 pe4 pe5 pi1 fl1 ja6 re1 ja5 po3 po5 po6 fl3 fl8 pea hod ho2 la1 la4 re6 tz4 bi5 pe3 pi3 fl4 ho8 tri bid an3 rea ja3 ja2 tr2 trb tre bi7 bib tz1 bis bin',N:'cu2 cu5 fe3 pa5 pac ex1 gl3 ca5 cu4 ca3 pa7 cab glb gl8 fee glf cul'};
{const ya=new Set(Object.values(E).map(e=>e[0].toLowerCase())),v1={};for(const m in VT1)for(const k of VT1[m].split(' '))v1[k]=m;
for(const k of Object.keys(E)){const e=E[k],n=sinT(e[0]),g=k.slice(0,2),pon=m=>{const[a,t]=VTT[m],nom=e[0]+', '+a,v=k+m;if(ya.has(nom.toLowerCase()))return;ya.add(nom.toLowerCase());
E[v]=[nom,'',t+(sinP(k)||m=='B'||m=='N'?'':' Usa menos peso.'),e[3],e[4]];REF[v]=[fot(k),''];if(EQ[k]!=null)EQ[v]=EQ[k];TP[v]=tipE(k);VT[v]=k;(VTB[k]=VTB[k]||[]).push(v)};
if(k.includes('_')||SEG.includes(k)||g=='es'||g=='sa'||VTX.test(n))continue;
if(v1[k]&&!/(un|una) (brazo|pierna)/.test(n))pon(v1[k]);pon('P');pon('L');if('fl la po tr bi ex fe pa gl pe cu'.includes(g)&&tipE(k)<4&&!/peso muerto|sissy|arriba/.test(n))pon('M')}}
// Ejercicios por grupo, ya separados, para no recorrer los 2000 cada vez.
const GIDX={};for(const k of Object.keys(E))if(!k.includes('_')){const q=GIDX[k.slice(0,2)]??=[[],[],[]];q[2].push(k);if(!VT[k]){q[1].push(k);if(!NUE.has(k))q[0].push(k)}}
const deV=id=>VT[id]||id,varB=id=>{const b=deV(id),L=[b,...(VTB[b]||[])].filter(k=>k!=id);return L.length?`<details class="vrs"><summary>${L.length==1?'1 variante':L.length+' variantes'}</summary>${L.map(k=>`<button class="fila" data-a="verE" data-v="${k}"><span class="tx"><b>${k==b?E[b][0]:mayu(VTT[k.slice(-1)][0])}</b>${k==b?'<small>Forma normal</small>':''}</span>${ico('ir')}</button>`).join('')}</details>`:''};
