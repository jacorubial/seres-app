/* Banco de ejercicios. Una línea por ejercicio, campos separados por |
   DANZA:   fase|nombre|estilos|edades|niveles|minutos|focos|música|descripción
     estilos: c clásico, j jazz, m contemporáneo, u urbano, f folklore, i iniciación, * todos
     edades: 0=3-5, 1=6-8, 2=9-12, 3=13-17, 4=adultos, 5=60+    niveles: 1 inicial, 2 intermedio, 3 avanzado
   PILATES: fase|nombre|elemento|edades|niveles|repeticiones|focos|cuidados|descripción
     elemento: m sin elementos, b banda, p pelota chica, a aro, r reformer
     edades: 0=8-12, 1=13-17, 2=adultos, 3=60+
     cuidados (se excluye si la persona tiene...): lum, cer, rod, mun, emb, ost */
const DANZA = `
0|Ronda de nombres con gesto|*|012|123|4|cre coo|Instrumental alegre|En ronda, cada uno dice su nombre con un movimiento y el grupo lo repite. Suma una regla por vuelta: más grande, en cámara lenta, sin sonido.
0|Saludo del espejo|*|01|123|4|coo cre|Tema suave|La profe hace un movimiento lento y el grupo lo copia como si fuera su reflejo. Después guía un alumno distinto cada vez.
0|Llegada y registro corporal|*|2345|123|4|tec|Ambient o piano|Caminan por el espacio, sienten el apoyo de los pies, sueltan hombros y mandíbula. Contales el objetivo de la clase en una frase.
0|Ronda de estado y objetivo|*|2345|123|3|cre|Sin música|Cada persona dice en una palabra cómo llega y qué quiere trabajar. Anotá molestias o lesiones para adaptar la clase.
0|La alfombra mágica|i*|0|123|4|cre mus|Música de cuento|Sentados en ronda "viajan" a un lugar que inventa el grupo. Al llegar, se levantan y saludan a los personajes del lugar.
1|Estatuas musicales|*|01|123|5|mus coo|Tema con pausas marcadas|Bailan libre; cuando para la música quedan en estatua. Pedí formas: alta, baja, con un solo apoyo, de a dos.
1|Animales en movimiento|i*|01|12|5|cre coo|Percusión|Gato que se estira, flamenco en una pierna, rana que salta, serpiente al piso. Trabajan niveles alto, medio y bajo sin nombrarlos.
1|Mariposa, ranita y puente|ci*|01|123|5|fle|Vals lento|Sentados con plantas juntas mueven las rodillas; siguen con piernas abiertas y terminan en un puente bajo. Sin rebotes ni empujar.
1|Movilidad articular de arriba hacia abajo|*|2345|123|6|coo|Groove medio, 4/4|Cabeza (sin círculos completos hacia atrás), hombros, codos, muñecas, columna, cadera, rodillas y tobillos. Ocho tiempos cada parte.
1|Activación cardiovascular en el lugar|jumf*|234|123|6|coo mus|100-115 BPM|Marcha, step touch, talones atrás, rodillas arriba y jumping jacks. Subí la intensidad cada 32 tiempos.
1|Marcha con brazos y cambios de frente|*|45|12|6|coo mus|90-100 BPM|Marcha suave en el lugar sumando brazos, después pasos laterales y cambios de frente cada 8. Sin saltos.
1|Roll down y saludo a la columna|cmj*|2345|123|5|fle tec|Piano, lento|De pie, enrollan vértebra por vértebra en 8 tiempos, cuelgan y suben en 8. Con rodillas flexionadas para quien sienta tirantez.
1|Aislaciones|ju|2345|123|6|coo tec|R&B, 90-100 BPM|Cabeza, hombros, pecho y cadera por separado: 8 tiempos, 4, 2 y 1. En nivel avanzado combinan dos partes a la vez.
1|Bounce y rock|u|2345|123|6|mus tec|Hip hop, 90 BPM|Encontrar el bounce hacia abajo con rodillas blandas; después rock adelante, atrás y a los lados. Que lo sostengan mientras caminan.
1|Contracción y expansión en el piso|m|2345|123|7|fle tec|Cello o ambient|Acostados, se cierran en posición fetal al exhalar y se abren en X al inhalar. Pasar por ambos costados y llegar a sentarse.
1|Calentamiento de pies en el piso|c|1234|123|6|tec|Vals suave|Sentados con piernas largas: flex, media punta y punta articulando dedos. Sumar rotación en dehors desde la cadera y no desde el pie.
1|Escobillado y marcha básica|f|12345|123|6|mus coo|Chacarera, 6/8|Marcar el pulso caminando, después paso básico y escobillado suave. Palmas con el acento para meter el ritmo en el cuerpo.
1|Sentados: hombros, columna y tobillos|*|5|12|6|fle coo|Bolero o jazz suave|En silla: círculos de hombros, rotación de columna, extensión de rodillas y tobillos. Sirve para entrar en calor a quien llega con rigidez.
2|Los pies hablan|ci|01|12|5|tec cre|Caja de música|Pies "enojados" en flex y "dormidos" en punta. Sentados y luego parados tomados de la barra o de la pared.
2|Primera y segunda posición como cuento|ci|01|1|6|tec|Vals lento|Talones "que se saludan" para la primera y "se alejan" para la segunda. La rotación que cada cuerpo permita, sin forzar rodillas.
2|Pliés|c|12345|123|6|tec fue|3/4, lento|Demi-pliés en primera, segunda y tercera o quinta según nivel; grand plié recién desde intermedio. Rodillas en línea con los dedos, talones pesados.
2|Battements tendus y jetés|c|12345|123|7|tec|2/4, ágil|En cruz, 4 en cada dirección. El pie barre el piso y pasa por media punta. Con nivel, cambio de peso y jetés a 25°.
2|Rond de jambe à terre|c|2345|23|6|tec coo|3/4, moderado|Cuatro en dehors y cuatro en dedans con cadera estable. Cierra con port de bras adelante y cambré.
2|Fondu y frappé|c|234|23|7|fue tec|2/4 o tango|Fondu coordinando la flexión de las dos piernas; frappé con acento afuera. Bajar altura si la cadera se va.
2|Adagio y développé|c|234|23|7|fue fle|3/4, lento|Retiré, développé en cruz y sostén de 4 tiempos. Priorizar alineación sobre altura. En inicial avanzado se hace con mano en la barra.
2|Grand battement en la barra|cj|234|23|5|fle fue|Marcha, 4/4|Cuatro en cada dirección con bajada controlada. Pierna de base estirada y espalda quieta.
2|Relevés y equilibrio|cjm*|12345|123|5|fue tec|3/4 o 4/4 lento|Subir en 2 tiempos y bajar en 4. Terminar sosteniendo en dos pies y, si pueden, en passé. Pared o barra cerca.
2|Port de bras en el centro|c|12345|123|5|tec mus|Adagio|Primera, segunda y quinta posición de brazos con mirada que acompaña. Sumar épaulement desde nivel intermedio.
2|Preparación para pirouettes|cj|234|123|7|tec coo|3/4 o 4/4|Cuarta posición, relevé en retiré y equilibrio; después cuarto, medio y giro entero. Practicar aparte la cabeza que marca el frente.
2|Aplomo y swing de piernas|jm|2345|123|6|tec fle|4/4 medio|Balanceos de pierna adelante y atrás con torso estable y brazos en oposición. Sentir el peso que cae y rebota.
2|Lunges y líneas de jazz|j|2345|123|6|fue tec|Funk, 105 BPM|Estocadas con cambios de frente y brazos en segunda, V alta y L. Cortar el brazo con energía y sostener la forma.
2|Contracción, flat back y table top|j|2345|123|6|tec fue|Jazz, 4/4|Contracción en 4, espalda plana en 4, table top en 4 y roll up en 4. Rodillas blandas si tiran los isquiotibiales.
2|Caída y recuperación|m|2345|123|7|tec|3/4 orgánico|Desde un balanceo de torso dejan caer el peso y lo recuperan con la respiración. Amplían hasta tocar el piso.
2|Espirales y transferencia al piso|m|234|123|8|tec coo|Electrónica suave|Desde parados, espiral que baja al piso y vuelve a subir sin usar manos bruscamente. Cada lado, primero muy lento.
2|Rolls y apoyos en el piso|m|1234|123|7|coo fue|Ambient con pulso|Rolar por los costados, por la espalda con piernas recogidas y pasar a cuadrupedia. Que ningún hueso golpee el suelo.
2|Peso compartido de a dos|m|2345|123|8|cre fue|Cuerdas|Espalda con espalda, dar y recibir peso; después contrapeso tomados de las manos. Acordar una palabra para frenar.
2|Grooves básicos: two step, party machine, running man|u|1234|123|8|mus tec|Hip hop, 95-105 BPM|Un paso cada 32 tiempos y después encadenarlos. Primero el groove y al final la forma de los brazos.
2|Hits, pop y control muscular|u|1234|123|7|tec mus|Funk, 100 BPM|Contraer y soltar brazos, pecho y piernas al golpe. Empezar por una sola zona y sumar dirección.
2|Waves y tutting|u|1234|123|7|coo tec|Electro medio|Onda de brazo articulando dedos, muñeca, codo y hombro. Después figuras en ángulo recto a 4 tiempos cada una.
2|Paso básico, zapateo y zarandeo|f|12345|123|8|tec mus|Chacarera, 6/8|Zapateo: mudanzas simples, primero con palmas y luego con los pies. Zarandeo: balanceo con traslación. Que todos aprendan los dos roles.
2|Mudanzas de zapateo|f|1234|23|8|fue mus|Malambo o chacarera|Combinar golpe de planta, taco y punta en frases de 8. Rodillas blandas; probar primero sin velocidad.
2|Trabajo con pañuelo|f|12345|123|6|coo cre|Zamba, 6/8|Floreos, arrestos y mirada con el pañuelo. De a dos, mantener el diálogo sin tocarse.
2|Equilibrios de estatua|i*|01|123|5|fue coo|Xilofón|Flamenco, avión y árbol: contar hasta 5 con cada pierna. Agarrados de una mano amiga si hace falta.
2|Formas con el cuerpo: rulo, línea y ángulo|i*|01|123|6|cre tec|Instrumental con cambios|Hacen formas redondas, largas y con puntas, solos y de a dos. Nombrar cada forma para que la recuerden.
2|Coordinación de brazos y piernas|*|2345|123|6|coo mus|4/4, 95 BPM|Una secuencia de 4 pasos; se suma un brazo por vez. Cuando sale, invertir el lado o empezar en el tiempo 5.
2|Fuerza de centro para bailar|*|234|123|6|fue|4/4, marcado|Plancha 20-40 segundos, dead bug y puente de glúteos. Dos vueltas con pausas cortas. Rodillas apoyadas como opción.
2|Cambios de peso y equilibrio con apoyo|*|5|123|6|tec coo|Tango lento|Con silla o barra: peso adelante, atrás y a los lados, y sostén breve en un pie. La mano se aliviana de a poco.
3|Caminatas de personajes|i*|01|123|5|cre mus|Música variada|Cruzan el salón como gigantes, hormigas, robots o nubes. Cada personaje cambia tamaño, velocidad y peso.
3|Galope, skip y chassé|ci*|012|123|6|coo mus|6/8 alegre|En diagonal de a dos. Primero galope con un lado, después el otro; skip con rodilla alta y brazos en oposición.
3|Camino de obstáculos bailado|i*|01|123|6|coo cre|Percusión rápida|Saltar aros, pasar por abajo de una soga y girar en un cono. Al final una pose propia.
3|Caminatas con musicalidad|*|2345|123|5|mus tec|4/4, 90 BPM|Cruzar caminando al pulso, a doble tiempo y a mitad de tiempo. Cuidar la mirada y la llegada del pie.
3|Chaînés y piqués|cj|1234|123|6|tec coo|2/4, ágil|En diagonal, a ambos lados. Un punto fijo para la cabeza. En inicial, medios giros caminados.
3|Glissade, assemblé y saltos chicos|c|1234|123|7|fue tec|2/4 vivo|Sautés en primera y segunda, después changement y glissade-assemblé según nivel. Aterrizar en plié, sin ruido.
3|Grand jeté en diagonal|cjm|1234|23|6|fue fle|3/4 amplio|Chassé, paso y grand jeté. Pensar en viajar hacia adelante antes que en subir.
3|Pas de bourrée, chassé y pivot|j|12345|123|6|coo tec|Pop, 110 BPM|Combinación corta en diagonal con brazos de jazz. Repetir empezando con la otra pierna.
3|Kicks y battements en diagonal|j|1234|123|6|fle fue|Pop, 115 BPM|Kick adelante, al costado y en abanico entre pasos. La espalda no se redondea para ganar altura.
3|Desplazamientos por el piso|m|1234|123|7|coo fue|Electrónica orgánica|Cruzar usando niveles: caminar, bajar, rolar y volver a caminar sin cortar el impulso.
3|Correr, frenar y caer suave|m|1234|123|6|coo cre|Percusión|Correr por el espacio, frenar a una señal, suspender y bajar al piso. Esquivar mirando los huecos.
3|Diagonal de grooves|u|12345|123|6|mus cre|House o hip hop|Cruzan de a dos con un groove a elección y a la vuelta copian el de la otra persona. En adultos mayores, sin saltos.
3|Diagonal con acento a elección|*|2345|123|6|mus coo|4/4, 90-110 BPM|Cruzan con una caminata del estilo y marcan un acento propio en el tiempo 8: brazo, mirada, giro o pausa.
3|Giros y vueltas de la danza|f|12345|123|6|coo tec|Gato o chacarera|Practicar avance y retroceso, giro y vuelta entera en parejas con el recorrido marcado en el piso.
3|Desplazamiento lateral y giro en 4 pasos|*|2345|12|6|coo|Son o cumbia, 95 BPM|Paso al costado con cierre, 4 a cada lado; después giro caminado en 4 pasos. Dar tiempo a quien se marea.
4|Coreografía-cuento|i*|01|123|8|cre mus|Canción con historia|Tres momentos: despertar, jugar y dormirse. Un gesto claro para cada uno y repetir siempre en el mismo orden.
4|Frase de 4 x 8 con repetición|*|12345|123|10|mus coo|La canción que elijas|Enseñar de a 8 tiempos: marcar, contar y con música. Sumar cada parte a la anterior. Grabar el final para la próxima clase.
4|Variación de centro|c|1234|23|10|tec mus|Pieza de repertorio|Frase con tendu, pas de bourrée, pirouette y salto. Dos grupos: uno baila y el otro observa una consigna puntual.
4|Enchaînement simple con port de bras|c|12345|12|9|tec mus|Vals|Balancé a los dos lados, caminata con brazos, relevé y pose final. Buscar que respiren juntos.
4|Coreografía de jazz por frentes|j|12345|123|10|coo mus|Pop o musical|Frase de 32 tiempos. Cuando está segura, dividir en grupos con distinto frente o entrada en canon.
4|Frase de piso a parado|m|12345|123|10|cre tec|Canción lenta con letra|Cuatro acciones: caer, rolar, suspender y mirar. Cada bailarín decide la velocidad de una de ellas. Con silla para quien no baja al piso.
4|Coreo urbana con acentos|u|12345|123|10|mus coo|Hip hop o reggaetón apto|Dos ochos de groove y dos de hits marcando la letra. Practicar la dinámica: suave, fuerte, congelado.
4|La danza completa en parejas|f|12345|123|10|mus coo|Chacarera, gato o zamba|Repasar la estructura hablada, caminarla sin música y bailarla entera. Cambiar de pareja en la segunda.
4|La canción con cuatro estaciones|i*|012|123|8|coo mus|Canción infantil o pop suave|Cuatro lugares del salón marcados con aros, un paso distinto en cada uno. Rotan con el estribillo hasta aprender los cuatro.
4|Pregunta y respuesta|*|12345|123|8|mus cre|Tema con estribillo claro|Dos grupos enfrentados: uno baila 8 tiempos y el otro responde. En el estribillo bailan juntos la frase aprendida.
4|Canon y formaciones|*|1234|23|8|coo mus|Tema ya trabajado|Sobre una frase conocida, entrar cada 4 tiempos y pasar de líneas a diagonal y a ronda sin parar.
5|Espejo de a dos|*|012345|123|5|cre coo|Piano o cuerdas|Una persona guía y la otra refleja; al tiempo cambian. Probar que nadie de afuera note quién guía.
5|Improvisación con consigna|*|12345|123|6|cre|Tema desconocido|Tres consignas breves: bailar solo con brazos, bailar sin despegar un pie, bailar un recuerdo. Cerrar comentando qué apareció.
5|Pintar el aire con telas|i*|01|123|6|cre mus|Vals|Con pañuelos o cintas dibujan círculos, olas y lluvia. Guardarlos forma parte de la danza.
5|Ronda de solos|uj*|12345|123|6|cre mus|Beat estable|En ronda, cada uno entra 8 tiempos y el grupo sostiene el pulso con palmas. Quien no quiera, entra de a dos.
5|Crear 8 tiempos en grupo|*|1234|123|8|cre coo|Tema de la clase|Grupos de 3 o 4 inventan un ocho con un salto, un giro y una pausa. Se muestran y se unen todos los ochos.
5|Crear una frase con tres gestos cotidianos|*|45|123|7|cre|Canción de su época|Elegir tres gestos (peinarse, servir un mate, saludar), agrandarlos y ponerles ritmo. Compartir de a dos.
6|La semilla que duerme|i*|01|123|4|cre fle|Canción de cuna|Se achican como semilla, respiran y se apagan de los pies a la cabeza. Se van levantando cuando la profe toca su hombro.
6|Estiramiento guiado en el piso|*|12345|123|6|fle|Ambient|Isquiotibiales, cuádriceps, aductores y espalda. 30 segundos por lado, sin rebotes. Con silla para quien no baja al piso.
6|Flexibilidad hacia el spagat|cjm|1234|23|7|fle|Piano|Estocada baja, media apertura y apertura con tacos o almohadones. 30-45 segundos, intensidad media, siempre con el cuerpo caliente.
6|Respiración y roll down final|*|2345|123|4|fle|Sin letra, suave|Inhalar abriendo brazos, exhalar bajando. Tres veces cada vez más lento. Cerrar en silencio unos segundos.
6|Reverencia y aplauso|*|012345|123|3|mus|Vals o el tema de la clase|Reverencia o saludo propio del estilo. Cada uno nombra algo que le salió mejor hoy.
6|Masaje de lluvia en ronda|*|012|123|4|cre|Sonido de lluvia|Sentados en ronda, dedos que llueven en los hombros de quien está adelante, solo si dice que sí. También se puede hacer sobre las propias piernas.
`;
const PILATES = `
0|Respiración costal con manos en las costillas|m|0123|123|8 respiraciones|postura|emb|Boca arriba, rodillas flexionadas. Inhalar llevando las costillas a los costados y exhalar cerrándolas, sin aplastar la zona lumbar.
0|Respiración sentada con alineación|m|0123|123|8 respiraciones|postura||Sentados sobre los isquiones o en silla. Crecer desde la coronilla, abrir costillas al inhalar y activar el centro al exhalar.
0|Pelvis neutra e imprint|m|123|12|8 repeticiones|postura centro|emb|Bascular la pelvis suave hasta encontrar el punto medio. Ese es el lugar que se cuida en toda la clase.
0|Alineación de pie contra la pared|m|0123|12|6 respiraciones|postura equilibrio||Talones a unos centímetros de la pared; apoyar pelvis y costillas. Deslizar los brazos hacia arriba sin que se despegue la espalda.
0|Respiración con banda en las costillas|b|123|123|8 respiraciones|postura||Banda alrededor de las costillas, cruzada al frente. Inhalar contra la banda y exhalar dejando que ayude a cerrar.
0|El globo en la panza|m|0|12|6 respiraciones|postura|emb|Boca arriba, inflan un globo imaginario en las costillas y lo desinflan haciendo "sss". Contar quién logra la exhalación más larga.
0|Footwork suave en reformer|r|123|12|10 por posición|postura piernas|emb|Resorte medio. Talones, arcos y puntas en paralelo. Empujar y volver sin que choque el carro, pelvis quieta.
1|Gato y vaca|m|0123|123|8 repeticiones|movilidad espalda|mun rod|En cuatro apoyos, redondear y extender articulando desde la pelvis. En osteoporosis, rango chico al redondear.
1|Articulación de puente|m|123|123|8 repeticiones|movilidad piernas|emb cer ost|Boca arriba, despegar la columna vértebra por vértebra y bajar igual. El peso queda en los omóplatos y no en el cuello.
1|Movilidad de hombros y escápulas|m|0123|123|8 por gesto|movilidad postura||Sentados o de pie: subir, bajar, juntar y separar escápulas; después círculos de brazos sin mover las costillas.
1|Rotación de columna sentada|m|0123|123|6 por lado|movilidad espalda||Brazos cruzados al pecho. Crecer al inhalar y girar al exhalar con la pelvis quieta. Rango cómodo y sin inclinarse.
1|Círculos de cadera de costado|m|0123|123|8 por sentido|movilidad piernas||Acostados de lado con la cabeza apoyada, círculos chicos con la pierna de arriba. La cintura no se hunde.
1|Knee folds|m|123|12|8 por pierna|centro movilidad|emb|Boca arriba, llevar una rodilla a 90° y volver sin que la pelvis se mueva. Alternar con la exhalación.
1|Marcha con brazos en oposición|m|0123|12|1 minuto|equilibrio movilidad||De pie, marchar creciendo en altura y con brazo contrario. Sumar pausa de 2 segundos en un pie.
1|Desperezo del gato y la cobra|m|0|12|6 repeticiones|movilidad espalda|mun rod|Pasan de gato enojado a cobra chiquita con sonido. Las manos empujan el piso y los hombros se alejan de las orejas.
1|Pases de banda por adelante|b|0123|123|10 repeticiones|movilidad postura||De pie o sentados, banda ancha entre las manos. Abrirla y subir los brazos hasta donde no se levanten las costillas.
2|The hundred|m|12|123|100 bombeos|centro|lum cer emb ost|Inhalar 5 bombeos y exhalar 5. Inicial: pies apoyados; intermedio: piernas a 90°; avanzado: piernas largas en diagonal.
2|Toe taps|m|0123|12|10 por pierna|centro|emb|Piernas a 90°, bajar una punta al piso y volver sin arquear la espalda. Si se arquea, acortar el recorrido.
2|Dead bug|m|0123|123|8 por lado|centro|emb|Brazo y pierna contrarios se alejan al exhalar. La zona lumbar mantiene siempre la misma distancia al piso.
2|Single leg stretch|m|12|23|10 por pierna|centro|lum cer emb ost|Cabeza y hombros elevados, alternar rodilla al pecho y pierna larga. Opción con cabeza apoyada.
2|Criss cross|m|12|23|8 por lado|centro|lum cer emb ost|Llevar la axila hacia la rodilla contraria, no el codo. Lento, con la pelvis pesada.
2|Roll up|m|12|23|6 repeticiones|centro movilidad|lum cer emb ost|De acostados a sentados articulando la columna. Con rodillas flexionadas o banda en los pies para aprenderlo.
2|Teaser|m|12|3|5 repeticiones|centro equilibrio|lum cer emb ost|Subir en V y bajar articulando. Progresión: primero una pierna apoyada, después las dos.
2|Rolling like a ball|m|012|12|8 repeticiones|centro equilibrio|lum cer emb ost|Hacerse bolita, rodar hasta los omóplatos y volver a equilibrio. No apoyar la cabeza ni tomar impulso con ella.
2|Pájaro y perro|m|0123|123|8 por lado|centro espalda|mun rod|En cuatro apoyos, alargar brazo y pierna contrarios. Imaginar un vaso de agua en la pelvis.
2|Plancha frontal|m|012|23|3 de 20-40 s|centro postura|mun lum emb|Hombros sobre muñecas y línea larga de cabeza a talones. Rodillas apoyadas como regresión.
2|Sentado: inclinación atrás con centro activo|m|0123|123|8 repeticiones|centro||Sentados con pies apoyados y espalda larga, inclinar el tronco apenas atrás desde la cadera y volver. Sin redondear.
2|Pallof press con banda|b|0123|123|10 por lado|centro postura||Banda fija a un costado a la altura del pecho. Estirar los brazos adelante sin dejar que el tronco gire.
2|Toe taps con pelota bajo el sacro|p|123|23|10 por pierna|centro|emb lum|Pelota a medio inflar bajo el sacro. Bajar una pierna por vez con la pelvis estable sobre la superficie móvil.
2|Apretar la pelota con rodillas y brazos largos|p|0123|123|10 repeticiones|centro piernas||Sentados en silla o colchoneta, pelota entre rodillas. Exhalar, apretar suave 3 segundos y crecer hacia arriba.
2|Hundred con aro entre tobillos|a|12|23|100 bombeos|centro piernas|lum cer emb ost|El aro entre tobillos con presión suave y constante. Bajar la cabeza si aparece tensión en el cuello.
2|Aro entre las manos, brazos al frente|a|0123|123|10 repeticiones|centro postura||De pie o sentados, exhalar presionando el aro a la altura del pecho. Hombros lejos de las orejas y costillas quietas.
2|Knee stretches en reformer|r|12|23|10 repeticiones|centro piernas|rod mun emb ost|De rodillas en el carro con las manos en la barra. Se mueven solo las piernas y el tronco queda quieto.
2|Coordinación con correas en reformer|r|12|23|8 repeticiones|centro|lum cer emb ost|Brazos bajan, piernas se alargan, abren y cierran; volver en orden inverso. Resorte liviano a medio.
3|Shoulder bridge|m|0123|123|10 repeticiones|piernas|emb cer|Subir la pelvis en bloque y sostener 2 segundos. En avanzado, extender una pierna sin perder el nivel.
3|Clams|m|0123|123|12 por lado|piernas||De costado con rodillas flexionadas, abrir la de arriba sin rotar la pelvis. Se siente en el costado del glúteo.
3|Side kick: adelante y atrás|m|0123|123|10 por lado|piernas centro||De costado, pierna larga adelante y atrás sin que se mueva el tronco. Primero chico, después amplio.
3|Elevaciones laterales de pierna|m|0123|123|12 por lado|piernas||De costado, pierna de arriba larga y apenas hacia atrás. Bajar en el doble de tiempo.
3|Sentadilla a la silla|m|0123|123|10 repeticiones|piernas equilibrio|rod|Llevar la cadera atrás hasta rozar la silla y subir empujando el piso. Rodillas en línea con los pies.
3|Side bend|m|12|3|5 por lado|piernas centro|mun emb lum|Desde sentados de lado, subir a plancha lateral con brazo en arco. Regresión sobre el antebrazo y rodillas.
3|Clams con banda|b|0123|123|12 por lado|piernas||Banda sobre las rodillas. Abrir contra la resistencia y cerrar lento, sin que la pelvis ruede atrás.
3|Pasos laterales con banda|b|012|123|10 por lado|piernas equilibrio|rod|Banda sobre las rodillas o tobillos. Semiflexión y pasos cortos, sin que los pies se junten del todo.
3|Extensión de pierna con banda, sentado|b|123|12|10 por pierna|piernas||Banda en la planta del pie. Empujar hasta estirar y volver lento con la espalda larga. Se puede hacer en silla.
3|Puente con pelota entre rodillas|p|0123|123|10 repeticiones|piernas centro|emb cer|Apretar suave la pelota mientras sube la pelvis. Los pies empujan parejo.
3|Aductores de costado con aro|a|0123|123|10 por lado|piernas||De costado con el aro entre los tobillos. Presionar 2 segundos y soltar sin perder el control.
3|Footwork en serie en reformer|r|0123|123|10 por posición|piernas|emb|Talones, arcos, puntas en V y segunda amplia. Resorte medio a fuerte según nivel; tres tiempos para volver.
3|Feet in straps: círculos|r|123|23|8 por sentido|piernas movilidad|emb|Pies en las correas, círculos amplios hasta donde el sacro no se despegue. Resorte liviano a medio.
3|Scooter en reformer|r|123|123|10 por pierna|piernas equilibrio|rod|De pie al costado, un pie contra la hombrera. Empujar el carro desde el glúteo con el tronco largo y quieto.
4|Swan preparatorio|m|0123|123|6 repeticiones|espalda postura|emb lum|Boca abajo, manos bajo los hombros. Alargar el esternón hacia adelante antes de subir; pubis pesado.
4|Swimming|m|012|23|3 de 20 s|espalda|emb lum cer|Boca abajo, alternar brazos y piernas largos. La mirada va al piso para cuidar el cuello.
4|Dart|m|0123|123|8 repeticiones|espalda postura|emb|Boca abajo, brazos al costado. Deslizar los hombros hacia los pies y despegar apenas el pecho.
4|Extensión de espalda en silla|m|0123|123|8 repeticiones|espalda postura||Sentados, manos detrás de la cabeza o en los hombros. Elevar el esternón hacia arriba y adelante sin colapsar la cintura.
4|Alas de pie contra la pared|m|0123|123|10 repeticiones|espalda postura||Antebrazos en la pared, deslizar arriba y despegarlos apenas. Costillas adentro.
4|Remo con banda|b|0123|123|12 repeticiones|espalda postura||Sentados o de pie, banda al frente. Llevar los codos atrás juntando escápulas y volver en 3 tiempos.
4|Extensión torácica con pelota|p|012|12|8 repeticiones|espalda movilidad|emb cer|Pelota bajo los omóplatos, manos sosteniendo la cabeza. Abrir el pecho sobre la pelota sin arquear la zona lumbar.
4|Swan con aro|a|12|23|6 repeticiones|espalda|emb lum|Boca abajo, manos sobre el aro. Presión suave hacia abajo mientras el pecho se alarga y sube.
4|Pulling straps en reformer|r|12|123|8 repeticiones|espalda postura|emb|Boca abajo sobre el box, llevar las correas hacia la cadera y despegar el pecho. Resorte liviano.
4|Remo sentado en reformer|r|123|123|10 repeticiones|espalda postura||Sentados en el carro mirando a las correas, o sobre el box. Codos atrás y espalda larga; volver sin perder altura.
5|Equilibrio en un pie|m|0123|123|3 de 20 s por lado|equilibrio||Dedos largos y mirada fija. Progresar: mover brazos, girar la cabeza o cerrar los ojos. Pared o silla cerca.
5|Relevés paralelos|m|0123|123|12 repeticiones|equilibrio piernas||Subir en 2 y bajar en 4, con el peso entre el primer y segundo dedo. Con apoyo de manos si hace falta.
5|Estocada con rotación|m|012|23|8 por lado|equilibrio piernas|rod|Paso atrás, bajar y girar el tronco hacia la pierna de adelante. Estable antes de sumar la rotación.
5|Leg pull front|m|12|3|5 por pierna|centro equilibrio|mun lum emb|En plancha, elevar una pierna sin mover la pelvis. Alternar con una respiración por pierna.
5|Caminata talón-punta|m|0123|12|4 largos|equilibrio||Caminar sobre una línea imaginaria juntando talón con punta. Mirada al frente y brazos libres.
5|Flujo de pie con banda|b|0123|123|8 por lado|equilibrio postura||Abrir la banda al frente mientras una pierna se va atrás en puntas. Volver y alternar; el tronco no se inclina.
5|Semiflexión en la pared con pelota|p|0123|123|10 repeticiones|equilibrio piernas|rod|Pelota entre la espalda baja y la pared. Bajar y subir rodando, con las rodillas en línea con los pies.
5|Circuito en equipos|m|0|123|3 estaciones de 40 s|equilibrio centro|mun rod|Tres estaciones: flamenco, plancha con rodillas y cangrejo. Se cuentan los segundos bien hechos.
5|Relevé con aro entre las manos|a|0123|123|10 repeticiones|equilibrio postura||Presionar el aro a la altura del pecho mientras suben a media punta. Sostener 2 segundos arriba.
5|Splits de pie en reformer|r|12|3|6 repeticiones|equilibrio piernas|rod emb|De pie sobre plataforma y carro, abrir y cerrar controlando el resorte. La profe siempre al lado.
6|Spine stretch|m|012|123|5 repeticiones|movilidad|ost lum|Sentados con piernas abiertas, redondear hacia adelante "por encima de una pelota" y volver apilando vértebras.
6|Sirena|m|0123|123|4 por lado|movilidad||Sentados de lado o en silla, un brazo sube y el tronco se inclina. Los dos isquiones pesados en silla.
6|Posición de descanso|m|0123|123|6 respiraciones|movilidad|rod ost|Cadera hacia los talones, brazos largos, respirar en la espalda. Rodillas separadas si hay panza.
6|Estiramiento de flexores de cadera|m|0123|123|30 s por lado|movilidad piernas|rod|Una rodilla apoyada sobre almohadón. Llevar la pelvis apenas adelante sin arquear la cintura.
6|Isquiotibiales con banda|b|0123|123|30 s por lado|movilidad piernas|emb|Boca arriba con la banda en el pie. Alargar la pierna sin levantar la cadera contraria.
6|Apertura de pecho de pie|m|0123|123|30 s por lado|movilidad postura||Antebrazo en el marco de una puerta o la pared, girar el cuerpo hacia el lado contrario. Hombro bajo.
6|Relajación final con escaneo corporal|m|0123|123|2 minutos|postura||Posición cómoda: boca arriba, o de costado en embarazo. Recorrer el cuerpo de pies a cabeza soltando el peso.
6|Sirena en reformer|r|123|123|4 por lado|movilidad|rod|Sentados de costado con la mano en la barra. Empujar el carro alargando el lateral y volver con control.
0|Respiración sentada sobre el box|r|0123|123|8 respiraciones, sin resorte|postura||Sentada alta sobre el box, manos en las costillas. Inhalar hacia los costados y la espalda; exhalar cerrando costillas sin hundir el pecho.
0|Pelvis neutra con pies en la barra|r|0123|123|8 respiraciones, resorte medio|postura centro|emb|Boca arriba con los pies en la barra y el carro cerrado. Bascular chico hasta encontrar la pelvis neutra y sostenerla al respirar.
0|Conexión de escápulas con correas|r|0123|123|8 repeticiones, resorte liviano|postura||Sentada en el carro o el box mirando a las poleas, brazos largos. Deslizar las escápulas atrás y volver, sin doblar los codos.
1|Running: pedaleo de talones|r|0123|123|20 alternados, resorte medio a fuerte|movilidad piernas|emb|Puntas en la barra y piernas largas. Baja un talón mientras la otra rodilla se flexiona, con la pelvis quieta.
1|Rotación de columna sobre el box|r|0123|123|6 por lado, sin resorte|movilidad||Sentada en el box con pies apoyados y brazos cruzados. Crecer al inhalar y girar al exhalar con la pelvis quieta.
1|Puente articulado con pies en la barra|r|123|123|6 repeticiones, resorte fuerte|movilidad piernas|emb cer ost|Subir vértebra por vértebra con el carro quieto y bajar igual. Apoyacabezas bajo antes de empezar.
1|Gato arrodillado en el carro|r|12|123|6 repeticiones, resorte liviano a medio|movilidad espalda|rod mun ost|Rodillas contra las hombreras y manos en la barra. Redondear al llevar el carro atrás y alargar la columna al volver.
1|Brazos circulares con correas|r|0123|123|6 por sentido, resorte liviano|movilidad centro|emb|Boca arriba, piernas a 90° o pies en la barra. Círculos de brazos sin que las costillas se abran.
2|Hundred con correas|r|12|123|100 bombeos, resorte medio|centro|lum cer emb ost|Brazos largos presionando las correas. Inicial con cabeza apoyada y piernas a 90°; avanzado con piernas largas.
2|Rotación sentada con una correa|r|0123|123|8 por lado, resorte liviano|centro postura||Sentada de costado a las poleas, manos juntas en la correa frente al pecho. Girar desde las costillas y volver con freno.
2|Abrazo al árbol sentada|r|0123|123|10 repeticiones, resorte liviano|centro postura||De espaldas a las poleas, brazos abiertos con codos blandos. Cerrar como abrazando y resistir la vuelta sin arquear.
2|Dead bug con correas|r|123|123|8 por lado, resorte liviano|centro|emb|Boca arriba, brazos firmes en las correas y piernas a 90°. Alargar una pierna por vez sin mover la zona lumbar.
2|Short box: espalda plana|r|12|123|8 repeticiones, sin carga en el carro|centro|lum emb|Sentada en el box con los pies en la correa de seguridad. Inclinar el tronco atrás en bloque hasta donde se controle.
2|Short box: espalda redonda|r|12|23|8 repeticiones, sin carga en el carro|centro|lum emb ost|Pies en la correa de seguridad. Redondear desde la pelvis, bajar un poco y volver apilando la columna.
2|Elefante|r|123|123|10 repeticiones, resorte medio|centro piernas|mun ost|Manos en la barra, talones contra las hombreras. Llevar el carro atrás con las piernas y traerlo con el centro, sin mover los hombros.
2|Long stretch: plancha en el carro|r|12|23|8 repeticiones, resorte medio|centro postura|mun lum emb|Plancha con manos en la barra y pies en las hombreras. El cuerpo viaja en bloque; la cadera no cae al volver.
2|Stomach massage|r|12|23|10 repeticiones, resorte medio a fuerte|centro piernas|lum emb ost|Sentada cerca de la barra, pies en V y tronco redondo. Estirar piernas, bajar talones y volver con control.
2|Short spine|r|12|3|5 repeticiones, resorte medio|centro movilidad|lum cer emb ost|Pies en las correas, llevar las piernas y enrollar hasta los omóplatos; bajar articulando. Apoyacabezas bajo y sin mirar a los lados.
3|Footwork a una pierna|r|12|23|8 por pierna, resorte medio|piernas centro|emb|Un pie en la barra y la otra pierna a 90° o larga. Que la pelvis no gire al empujar.
3|Footwork de costado|r|0123|123|10 por lado, resorte liviano a medio|piernas||Acostada de lado con la cabeza apoyada y el pie de arriba en la barra. Empujar desde el glúteo y volver en 3 tiempos.
3|Frog con pies en correas|r|0123|123|10 repeticiones, resorte medio|piernas|emb|Talones juntos y rodillas abiertas al ancho de hombros. Estirar en diagonal sin despegar el sacro.
3|Puente con extensión del carro|r|12|23|8 repeticiones, resorte medio a fuerte|piernas|emb cer|Pelvis elevada, alejar el carro apenas y traerlo con isquiotibiales. Bajar la altura si aparece calambre.
3|Skating|r|12|23|10 por lado, resorte liviano a medio|piernas equilibrio|rod|De pie, un pie en la plataforma y otro en el carro, en semiflexión. Empujar al costado sin que suban las caderas. La profe al lado.
3|Estocada con pie en la hombrera|r|12|123|8 por lado, resorte liviano a medio|piernas equilibrio|rod|Un pie en el piso y el otro contra la hombrera, manos en la barra. Alejar el carro manteniendo el tronco largo.
4|Expansión de pecho sentada|r|0123|123|10 repeticiones, resorte liviano|espalda postura||Mirando a las poleas, brazos largos al frente. Llevarlos hacia la cadera, sostener una respiración y volver lento.
4|Expansión de pecho de rodillas|r|12|23|8 repeticiones, resorte liviano a medio|espalda equilibrio|rod|De rodillas mirando a las poleas. Brazos hacia atrás y cabeza que mira a cada lado; las costillas no se abren.
4|Swan sobre el long box|r|12|23|6 repeticiones, resorte medio|espalda|emb lum|Boca abajo en el box con las manos en la barra. Alargar y elevar el pecho repartiendo la curva en toda la espalda.
4|Bíceps y remo alto sentada|r|0123|123|10 repeticiones, resorte liviano|espalda postura||Mirando a las poleas, flexionar codos sin adelantar los hombros. Después codos altos al costado para la espalda alta.
4|T en correas|r|12|23|8 repeticiones, resorte liviano|espalda postura|emb|Boca abajo en el box, brazos abiertos en T. Llevarlos hacia la cadera alargando la coronilla hacia adelante.
5|Flujo de brazos sentada|r|0123|123|6 vueltas, resorte liviano|equilibrio postura||Enlazar ofrecer, abrir y bajar los brazos con la respiración. Un movimiento por exhalación, sin cortar.
5|De pie con apoyo en la barra: relevé y passé|r|0123|123|10 por lado, carro cerrado|equilibrio piernas||De pie en el piso junto al reformer, una mano en la barra. Relevé, subir una rodilla y bajar lento.
5|Brazos de costado arrodillada|r|12|23|8 por lado, resorte liviano|equilibrio centro|rod|De rodillas de perfil a las poleas. Cruzar la correa frente al cuerpo sin que la pelvis se desplace.
5|Up stretch|r|12|3|6 repeticiones, resorte medio|equilibrio centro|mun lum emb ost|De V invertida a plancha y volver, con el carro controlado en todo el recorrido.
5|Serie de coordinación: brazos y piernas|r|012|123|8 repeticiones, resorte liviano|equilibrio centro|emb|Boca arriba, abrir brazos y piernas en tiempos distintos y cerrarlos juntos. Empezar solo con brazos.
6|Isquiotibiales con pies en correas|r|0123|123|30 s por pierna, resorte medio|movilidad piernas|emb|Pies en las correas, dejar que el resorte acerque las piernas sin que el sacro se despegue.
6|Flexores de cadera en el carro|r|12|123|30 s por lado, resorte liviano|movilidad piernas|rod|Pie adelante en el piso, rodilla de atrás en el carro contra la hombrera. Alejar el carro despacio con la pelvis neutra.
6|Inclinación lateral sobre el box|r|0123|123|4 por lado, sin resorte|movilidad||Sentada en el box, un brazo sube y alarga el costado. Los dos isquiones quedan apoyados.
6|Cierre sentada: roll de hombros y respiración|r|0123|123|6 respiraciones, sin resorte|postura movilidad||Sentada en el box, círculos lentos de hombros y mirada a los lados. Terminar con tres exhalaciones largas.
`;
const BANCO = {
  danza: {
    fases: ['Bienvenida','Entrada en calor','Técnica','Desplazamientos','Coreografía','Creación','Vuelta a la calma'],
    edades: ['3 a 5','6 a 8','9 a 12','13 a 16','Adultos','60 o más'],
    estilos: {m:'Contemporáneo',c:'Clásica',x:'Mixta'},
    focos: {tec:'Técnica',coo:'Coordinación',fle:'Flexibilidad',mus:'Musicalidad',cre:'Creatividad',fue:'Fuerza'},
    reparto: e => e<1 ? [10,20,18,18,14,12,8] : e<2 ? [7,18,24,17,18,8,8] : [5,18,30,15,20,4,8],
    lista: DANZA.trim().split('\n').map(l=>{const [fase,n,e,ed,nv,m,fo,mu,d]=l.split('|');return{fase:+fase,n,e,ed,nv,m:+m,fo:fo.split(' '),mu,d,x:[]}})
  },
  pilates: {
    fases: ['Respiración','Movilidad','Centro','Piernas y glúteos','Espalda','Equilibrio e integración','Estiramiento'],
    edades: ['8 a 12','13 a 17','Adultos','60 o más'],
    estilos: {r:'Reformer',m:'Colchoneta',b:'Banda',p:'Pelota chica',a:'Aro'},
    focos: {centro:'Centro',espalda:'Espalda',movilidad:'Movilidad',piernas:'Piernas y glúteos',equilibrio:'Equilibrio',postura:'Postura'},
    cuidados: {lum:'Zona lumbar',cer:'Cuello',rod:'Rodillas',mun:'Muñecas',emb:'Embarazo',ost:'Osteoporosis'},
    reparto: () => [7,13,24,20,14,11,11],
    lista: PILATES.trim().split('\n').map(l=>{const [fase,n,e,ed,nv,mu,fo,x,d]=l.split('|');return{fase:+fase,n,e,ed,nv,m:3,fo:fo.split(' '),mu,d,x:x?x.split(' '):[]}})
  }
};
const NIVELES = ['','Inicial','Intermedio','Avanzado'];

/* ¿Sirve este ejercicio para lo elegido? f = {estilo|elem[], edad, nivel, foco[], cuid[]} */
function sirve(tipo, x, f){
  if(x.ed && !x.ed.includes(f.edad)) return false;
  if(x.nv && !x.nv.includes(f.nivel)) return false;
  if(tipo==='danza') return x.propio ? true : x.e.includes('*') || (f.estilo==='x' ? /[cm]/.test(x.e) : x.e.includes(f.estilo));
  return (x.propio || f.elem.includes(x.e)) && !x.x.some(c=>f.cuid.includes(c));
}
function peso(tipo, x, f){
  let p = Math.random() + x.fo.filter(o=>f.foco.includes(o)).length*.8;
  if(tipo==='danza') p += (f.estilo==='x' ? /[cm]/.test(x.e||'') : x.e?.includes(f.estilo)) ? .7 : 0;
  else p += x.e==='r' ? .5 : x.e==='m' ? 0 : .35;
  if(f.evitar?.includes(x.n)) p -= 1.6; /* ya se hizo en las últimas clases del grupo */
  return p + (x.propio ? .4 : 0);
}
function opciones(tipo, fase, f, propios=[], usados=[]){
  const o = buscar(tipo,fase,f,propios,usados);
  /* Si el equipo elegido no alcanza para esta parte, completa con colchoneta */
  return o.length>1 || tipo==='danza' || f.elem.includes('m') ? o : o.concat(buscar(tipo,fase,{...f,elem:['m']},[],usados));
}
function buscar(tipo, fase, f, propios, usados){
  return BANCO[tipo].lista.concat(propios.filter(p=>p.tipo===tipo))
    .filter(x=>x.fase===fase && sirve(tipo,x,f) && !usados.includes(x.n))
    .map(x=>[peso(tipo,x,f),x]).sort((a,b)=>b[0]-a[0]).map(a=>a[1]);
}
const pasar = (tipo,x,m) => ({n:x.n,d:x.d,mu:x.mu||'',fase:x.fase,m:m||x.m,...(tipo==='pilates'&&x.e?{e:x.e}:{})});
function armar(tipo, f, propios){
  const rep = BANCO[tipo].reparto(+f.edad), dur = +f.dur, out = [];
  rep.forEach((r,fase)=>{
    const min = dur*r/100, ops = opciones(tipo,fase,f,propios);
    if(!ops.length || min<1.4 && fase===5) return;
    const largo = tipo==='danza' ? (dur>=75?8:6.5) : 3.4;
    const n = Math.min(ops.length, Math.max(1, Math.round(min/largo)));
    ops.slice(0,n).forEach(x=>out.push(pasar(tipo,x,Math.min(tipo==='danza'?12:6, Math.max(2,Math.round(min/n))))));
  });
  /* Ajuste fino: la suma da exactamente la duración pedida */
  let dif = dur - out.reduce((s,i)=>s+i.m,0), v=0;
  while(dif && v++<400){
    const c = out.filter(i=>dif>0 || i.m>2); if(!c.length) break;
    c.sort((a,b)=>dif>0 ? a.m-b.m : b.m-a.m)[0].m += dif>0?1:-1; dif += dif>0?-1:1;
  }
  return out;
}
if(typeof module!=='undefined') module.exports={BANCO,armar,opciones};
