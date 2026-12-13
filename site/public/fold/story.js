"use strict";
let spanish = navigator.language.toLowerCase().startsWith("es");
const say = (en, es) => (spanish ? es : en);
const storyTitle = () => say("Tomorrow, the Sea", "Mañana, el mar");
const intro = () =>
  say(
    "Lía drew me in the margin of her notebook. “Tomorrow I’ll draw you the sea,” she wrote.\nShe grew up. The notebook stayed shut. Today a little boat slipped out.",
    "Lía me dibujó en el margen de su cuaderno. «Mañana te dibujo el mar», escribió.\nElla creció. El cuaderno se quedó cerrado. Hoy se escapó un barquito.",
  );
function chapter(index) {
  const lines = [
    [storyTitle(), say("I squeezed through a tear in the paper.", "Salí por una esquina rota del papel.")],
    [
      say("The windmills", "Los molinos"),
      say(
        "A scrap of her handwriting. The wind knew the way.",
        "Un trocito de su letra. El viento conocía el camino.",
      ),
    ],
    [
      say("The blue hour", "La hora azul"),
      say(
        "The bells rang. I knew that sound from her windowsill.",
        "Sonaron las campanas. Las oía desde su ventana.",
      ),
    ],
    [
      say("One last fold", "Un último pliegue"),
      say(
        "That light… she used to draw it in yellow pencil.",
        "Esa luz… Lía la pintaba con un lápiz amarillo.",
      ),
    ],
  ];
  message(...lines[index], index ? 3.9 : 7);
}
function ending(full) {
  return full
    ? say(
        "I unfolded the boats. Three pieces of one drawing. At the water’s edge, a grown-up Lía had written: “Sorry I took so long.”\nI drew a tiny fox beside her.",
        "Desdoblé los barcos. Eran tres partes de un mismo dibujo. En la orilla, una Lía ya adulta había escrito: «Perdón por tardar».\nDibujé un zorrito a su lado.",
      )
    : say(
        "From the lighthouse I finally saw the sea. A scrap of paper washed ashore, covered in yellow pencil. Who left it here?\nFind all three boats to unfold the letter.",
        "Desde el faro vi el mar por primera vez. Llegó a la orilla un trocito de papel pintado de amarillo. ¿Quién lo dejaría aquí?\nReúne los tres barcos para leer la carta.",
      );
}
function directions() {
  if (touch())
    return say(
      "Run right. Hold Jump to glide and release it to land.",
      "Corre a la derecha. Mantén Saltar para planear y suelta para aterrizar.",
    );
  return say(
    "Move with ← → or A/D. Hold Space to glide. Release to land.",
    "Muévete con ← → o A/D. Mantén Espacio para planear. Suelta para aterrizar.",
  );
}
function translate() {
  document.documentElement.lang = spanish ? "es" : "en";
  document.title = storyTitle();
  $("switch").lang = spanish ? "en" : "es";
  $("switch").textContent = spanish ? "English" : "Español";
  $("language").textContent = spanish ? "EN" : "ES";
  $("language").setAttribute("aria-label", spanish ? "Switch to English" : "Cambiar a español");
  $("back").textContent = say("Back to notebook", "Volver al cuaderno");
  $("pause").setAttribute("aria-label", say("Pause", "Pausa"));
  $("sheet").setAttribute(
    "aria-label",
    say("Help the fox reach the lighthouse.", "Guía al zorro hasta el faro."),
  );
  $("drawing").setAttribute("aria-label", say("The fox on the shore", "El zorro en la orilla"));
  const [left, right, jump] = document.querySelectorAll("[data-control]");
  left.setAttribute("aria-label", say("Left", "Izquierda"));
  right.setAttribute("aria-label", say("Right", "Derecha"));
  jump.setAttribute("aria-label", say("Jump and glide", "Saltar y planear"));
  jump.textContent = say("Jump", "Saltar");
  soundIcon();
}
function page() {
  const start = mode === "book",
    win = mode === "end";
  $("sub").textContent = win
    ? score() + say(" of 3 paper boats", " de 3 barcos de papel")
    : start
      ? say("In the margin", "En el margen")
      : storyTitle();
  $("title").textContent = start
    ? storyTitle()
    : win
      ? score() === 3
        ? say("The last page", "La última página")
        : say("The lighthouse", "El faro")
      : say("Paused", "Pausa");
  $("story").textContent = start
    ? intro() + "\n\n" + directions()
    : win
      ? ending(score() === 3)
      : say(
          "Reach the lighthouse. Find three boats for the secret ending. ",
          "Llega al faro. Busca tres barcos para ver el final secreto. ",
        ) + directions();
  $("resume").textContent = start
    ? say("Follow the boat", "Seguir al barco")
    : win
      ? say("Play again", "Jugar de nuevo")
      : say("Continue", "Continuar");
  $("glass").hidden = false;
  $("resume").focus({ preventScroll: true });
}
