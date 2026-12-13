"use strict";
let spanish = navigator.language.toLowerCase().startsWith("es");
const say = (en, es) => (spanish ? es : en);
const worlds = [
  ["The notebook", "El cuaderno"],
  ["Rooftops", "Los tejados"],
  ["Paper forest", "Bosque de papel"],
  ["Storm", "La tormenta"],
  ["The sea", "El mar"],
];
const worldName = (n) => say(...worlds[worldOf(n)]);
const storyTitle = () => say("Tomorrow, the Sea", "Mañana, el mar");
const chapters = [
  [
    "A torn corner",
    "Una esquina rota",
    "Lía drew me beside a math problem. I was a fox with one ear. She gave me the other one the day before she moved away.",
    "Lía me dibujó junto a un problema de matemáticas. Yo era un zorro de una oreja. Me puso la otra el día antes de mudarse.",
  ],
  [
    "The promise",
    "La promesa",
    "“Tomorrow I’ll draw you the sea.” Years later, the pencil marks had faded to silver. Then the cover opened.",
    "«Mañana te dibujo el mar». Con los años el lápiz se volvió plateado. Entonces se abrió la tapa.",
  ],
  [
    "Wet footprints",
    "Huellas mojadas",
    "A boat slid out of the binding. Little ink drops ran after it, leaving the same paw prints as mine.",
    "De la costura salió un barco. Lo seguían gotitas de tinta. Dejaban huellas iguales a las mías.",
  ],
  [
    "Blackberries",
    "Moras negras",
    "I knew that purple. Lía used to crush berries in a spoon when she ran out of blue.",
    "Conocía ese morado. Cuando se quedaba sin azul, Lía aplastaba moras en una cuchara.",
  ],
  [
    "Paper wings",
    "Alas de papel",
    "The wind folded my ears together. For one wonderful second, the whole notebook lay beneath me.",
    "El viento me juntó las orejas. Durante un segundo maravilloso, tuve el cuaderno entero debajo de mí.",
  ],
  [
    "The windowsill",
    "La ventana",
    "An address on the back cover. The street was the same. Our yellow house had turned red.",
    "Había una dirección en la contraportada. La calle seguía igual. Nuestra casa amarilla se había vuelto roja.",
  ],
  [
    "The old bakery",
    "La panadería",
    "Someone still left two warm rolls on the ledge every morning. One had a little bite taken out of it.",
    "Alguien aún dejaba dos panes calientes en el alféizar cada mañana. A uno le faltaba un mordisquito.",
  ],
  [
    "Laundry day",
    "Ropa al sol",
    "A striped sock sailed past. I remembered Lía pulling it over her hand and calling it a whale.",
    "Pasó volando un calcetín de rayas. Recordé a Lía poniéndoselo en la mano y llamándolo ballena.",
  ],
  [
    "Windmill mail",
    "Correo de viento",
    "The mill caught a boat in its sails. Inside was a ticket for two. Destination: North Pier.",
    "Las aspas del molino atraparon un barco. Dentro había un pasaje para dos. Destino: Muelle Norte.",
  ],
  [
    "Six o’clock",
    "Las seis",
    "I counted seven bells. The last one came from inside a moving box. A small, scared sound.",
    "Conté siete campanadas. La última venía de una caja de mudanza. Un sonido bajito, asustado.",
  ],
  [
    "A name",
    "Un nombre",
    "Under the lid was a drawing of a whale. “Smudge,” it said. “Please look after Fox.”",
    "Bajo la tapa había una ballena dibujada. «Borrón», decía. «Cuida al zorro, por favor».",
  ],
  [
    "The shortcut",
    "El atajo",
    "I followed a black ribbon past the last chimney. The ribbon became a river. The river ran uphill.",
    "Seguí una cinta negra hasta la última chimenea. La cinta se convirtió en río. El río subía una cuesta.",
  ],
  [
    "Twice in the air",
    "Dos veces en el aire",
    "The trees were folded letters. A second pair of paws appeared under mine just long enough to push me up.",
    "Los árboles eran cartas dobladas. Un segundo par de patas apareció bajo las mías, justo a tiempo para impulsarme.",
  ],
  [
    "Autumn",
    "Otoño",
    "Leaves fell as I touched them. Each had a date. Lía had tried to write to me every September.",
    "Las hojas caían al tocarlas. Cada una llevaba una fecha. Lía había intentado escribirme cada septiembre.",
  ],
  [
    "The first draft",
    "El primer intento",
    "“Dear Fox, I’ve never seen the sea either.” That was the first thing she had crossed out.",
    "«Querido zorro, yo tampoco he visto el mar». Eso fue lo primero que tachó.",
  ],
  [
    "Fireflies",
    "Luciérnagas",
    "A hundred tiny lights curled into an arrow. Behind it, two enormous eyes blinked in the dark.",
    "Cien lucecitas formaron una flecha. Detrás, dos ojos enormes parpadearon en la oscuridad.",
  ],
  [
    "An ink stain",
    "Una mancha",
    "Smudge! I called. He turned away. A drop came loose and erased a whole tree.",
    "¡Borrón!, grité. Me dio la espalda. Una gota se desprendió y borró un árbol entero.",
  ],
  [
    "The warning",
    "La advertencia",
    "He wrote on a leaf: “Water ruins paper.” I put the leaf under my ear and kept walking.",
    "Escribió en una hoja: «El agua estropea el papel». Me guardé la hoja bajo la oreja y seguí andando.",
  ],
  [
    "Through the crease",
    "Por el pliegue",
    "Smudge stretched a curtain of ink across the road. I turned sideways, thin as the edge of a page.",
    "Borrón tendió una cortina de tinta sobre el camino. Me puse de lado, fino como el canto de una página.",
  ],
  [
    "Rain on the roof",
    "Lluvia en el tejado",
    "Every drop sounded like a pencil tapping a desk. Three taps, then one. Our old signal.",
    "Cada gota sonaba como un lápiz sobre el pupitre. Tres golpes y luego uno. Nuestra vieja señal.",
  ],
  [
    "Answer me",
    "Contéstame",
    "I tapped back. The rain stopped for a breath. Far away, somebody laughed.",
    "Contesté con las patas. Por un instante dejó de llover. A lo lejos alguien se rio.",
  ],
  [
    "Across the gap",
    "Al otro lado",
    "A wave tore the letter down the middle. I held the pieces together with my tail.",
    "Una ola partió la carta en dos. Mantuve los trozos juntos con la cola.",
  ],
  [
    "No more blue",
    "Se acabó el azul",
    "Smudge had given up nearly all his ink to keep the letters dry. He was turning transparent.",
    "Borrón había gastado casi toda su tinta en proteger las cartas. Se estaba volviendo transparente.",
  ],
  [
    "The breakwater",
    "El rompeolas",
    "I finally understood. He wasn’t chasing the boats. He was trying to bring them home.",
    "Por fin entendí. No perseguía a los barcos. Intentaba llevarlos de vuelta a casa.",
  ],
  [
    "Salt",
    "Sal",
    "So this was the sea. It smelled of pennies, wet string and something I had no word for yet.",
    "Así que esto era el mar. Olía a monedas, a cuerda mojada y a algo que todavía no sabía nombrar.",
  ],
  [
    "A pair of shoes",
    "Un par de zapatos",
    "Two red shoes on the pier. Much too big for the girl I knew. The laces still had three knots.",
    "Dos zapatos rojos en el muelle. Demasiado grandes para la niña que conocí. Los cordones aún tenían tres nudos.",
  ],
  [
    "The keeper",
    "La farera",
    "A woman in the lighthouse was drawing boats. Each time she finished one, it slipped into the water.",
    "En el faro, una mujer dibujaba barcos. Cada vez que terminaba uno, se deslizaba al agua.",
  ],
  [
    "A blank page",
    "Una página en blanco",
    "She left a clean sheet under glass beside the bell. Just big enough for a fox and a whale.",
    "Dejó una hoja limpia bajo un cristal junto a la campana. Cabían justo un zorro y una ballena.",
  ],
  [
    "One last crossing",
    "La última travesía",
    "Smudge was curled around the lighthouse. If I could ring our signal, he might hear it through the storm.",
    "Borrón rodeaba el faro. Si tocaba nuestra señal, tal vez la oiría por encima de la tormenta.",
  ],
  [
    "Smudge",
    "Borrón",
    "The old tune has three verses. Ring the gold bells. Show him that there’s room for both of us on the last page.",
    "La vieja melodía tiene tres estrofas. Toca las campanas doradas. Muéstrale que en la última página cabemos los dos.",
  ],
];
function endingId(boats) {
  if (boats.length === finalPage) return 2;
  return worlds.every((_, i) => boats.some((n) => worldOf(n) === i)) ? 1 : 0;
}
function ending(id) {
  const ends = [
    [
      "The lighthouse",
      "El faro",
      "Smudge rested on the dry page. The woman drew a small fox next to him. She had forgotten one ear. I laughed. I knew who she was.",
      "Borrón descansó en la hoja seca. La mujer dibujó un zorrito a su lado. Le faltaba una oreja. Me reí. Ya sabía quién era.",
    ],
    [
      "A letter for two",
      "Una carta para dos",
      "The boats unfolded into a map of our journey. Lía drew my other ear. “Sorry I took so long.” Smudge dipped his tail in the ink and wrote: “We got here together.”",
      "Los barcos se abrieron formando un mapa de nuestro viaje. Lía dibujó mi otra oreja. «Perdón por tardar». Borrón mojó la cola en la tinta y escribió: «Llegamos juntos».",
    ],
    [
      "Today, the sea",
      "Hoy, el mar",
      "We stitched all 29 boats into a book. Lía’s daughter opened it. “Can you draw me a fox tomorrow?” Lía looked at me and smiled. “Let’s draw him today.”",
      "Cosimos los 29 barcos para hacer un libro. La hija de Lía lo abrió. «¿Mañana me dibujas un zorro?». Lía me miró y sonrió. «Vamos a dibujarlo hoy».",
    ],
  ];
  return ends[id];
}
function lesson(n) {
  const jump = touch() ? say("Jump", "Saltar") : say("Space", "Espacio");
  const dash = touch() ? "»" : "X";
  const basic = say(
    "Move right. Hold " + jump + " to glide; release to land.",
    "Avanza a la derecha. Mantén " + jump + " para planear y suelta para caer.",
  );
  const tips = [
    basic,
    say(
      "Look up! Jump straight up over the gold star for the boat.",
      "¡Mira arriba! Salta desde la estrella dorada para recoger el barco.",
    ),
    say(
      "Bounce on the ink drops from above, or glide over them.",
      "Rebota sobre las gotas de tinta o pasa por encima.",
    ),
    say(
      "Pink spikes hurt. Jump over them before you land.",
      "Las púas rosas hacen daño. Salta por encima antes de aterrizar.",
    ),
    say(
      "For a long jump, run to the edge and hold " + jump + ".",
      "Para saltar lejos, corre hasta el borde y mantén " + jump + ".",
    ),
    say(
      "A flag means a checkpoint. Reach the golden arch at the end.",
      "Cada bandera guarda tu avance. Llega al arco dorado del final.",
    ),
    say(
      "Hold " + jump + " in a rising current, then release over the next roof.",
      "Mantén " + jump + " en la corriente y suelta sobre el siguiente tejado.",
    ),
    say(
      "Watch the arrows. Aim for where the moving platform will be.",
      "Mira las flechas. Apunta adonde se mueve la plataforma.",
    ),
    say("Let the lifts carry you up before jumping.", "Deja que el ascensor te suba antes de saltar."),
    basic,
    say(
      "Slow down in the air by releasing the direction button.",
      "Suelta la dirección para frenar en el aire.",
    ),
    say(
      "Missed a boat? Replay any unlocked page from the map.",
      "¿Olvidaste un barco? Repite cualquier página desde el mapa.",
    ),
    say(
      "New skill: press " + jump + " again in midair for a second jump.",
      "Nueva habilidad: pulsa " + jump + " otra vez en el aire para saltar de nuevo.",
    ),
    say(
      "Green leaves fall. Jump again as soon as you touch one.",
      "Las hojas verdes caen. Vuelve a saltar al tocarlas.",
    ),
    say(
      "Jump twice from a star. The boats are higher in the forest.",
      "Salta dos veces desde una estrella. En el bosque los barcos están más altos.",
    ),
    say(
      "You can change direction during a second jump.",
      "Puedes cambiar de dirección durante el segundo salto.",
    ),
    say(
      "The wind only lifts a plane. Hold " + jump + " to unfold.",
      "El viento solo eleva al avión. Mantén " + jump + " para desplegarte.",
    ),
    say(
      "Save your second jump to recover from a late landing.",
      "Reserva tu segundo salto por si te quedas corto.",
    ),
    say(
      "New skill: press " + dash + " to dash through purple ink walls. Land to recharge.",
      "Nueva habilidad: pulsa " + dash + " para atravesar muros morados. Aterriza para recargar.",
    ),
    say(
      "A red stripe warns you before the dark ink falls.",
      "Una franja roja avisa antes de que caiga la tinta oscura.",
    ),
    say(
      "Face the wall, jump, then dash just before it.",
      "Mira hacia el muro, salta y usa el impulso justo antes de tocarlo.",
    ),
    say(
      "For the widest gaps, jump twice and dash in midair.",
      "Para cruzar los huecos más anchos, salta dos veces y usa el impulso.",
    ),
    say(
      "Use the lanterns to rest and plan the next crossing.",
      "Descansa bajo los faroles para planear tu siguiente salto.",
    ),
    say(
      "You can dash through a falling column of ink.",
      "Puedes atravesar la columna de tinta con un impulso.",
    ),
    say(
      "The tide lifts the boats. Wait for the high point.",
      "La marea levanta las barcas. Espera a que suban.",
    ),
    say("A dash also stops your fall for a moment.", "El impulso también detiene tu caída un instante."),
    say(
      "Hold " + jump + " after a dash to glide again.",
      "Mantén " + jump + " después del impulso para volver a planear.",
    ),
    say(
      "You can collect a missed boat and return to the map right away.",
      "Puedes recoger un barco pendiente y volver al mapa de inmediato.",
    ),
    say("One boat from each world reveals the letter.", "Un barco de cada mundo revela la carta."),
    say(
      "Follow the gold bell. Dodge falling ink and jump over waves. Three bells per verse.",
      "Sigue la campana dorada. Esquiva la tinta y salta las olas. Tres campanas por estrofa.",
    ),
  ];
  return tips[n];
}
