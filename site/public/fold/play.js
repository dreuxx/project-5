"use strict";
let state = scene(book.current, book.checks[book.current], book.boats.includes(book.current), book.assist);
let selected = book.current,
  returnTo = "book",
  bits = [],
  noticeFor = 0,
  acc = 0,
  last = 0;
const controls = [...document.querySelectorAll("[data-key]")],
  held = new Map(),
  keys = {};
const codeKeys = {
  ArrowLeft: "left",
  KeyA: "left",
  ArrowRight: "right",
  KeyD: "right",
  Space: "jump",
  ArrowUp: "jump",
  KeyW: "jump",
  KeyX: "dash",
  ShiftLeft: "dash",
  ShiftRight: "dash",
};
const pageNum = (n) => say("Page ", "Página ") + (n + 1);
const storageText = () =>
  canSave
    ? say("Saved on this browser", "Guardado en este navegador")
    : say(
        "Storage unavailable. Progress lasts until you close the game.",
        "Sin almacenamiento. El progreso se pierde al cerrar el juego.",
      );
const standalone = window === window.parent;
const exitLabel = () => (standalone ? say("Book cover", "Portada") : say("Back to RNA", "Volver a RNA"));
function exit() {
  if (!standalone) window.parent.postMessage("close-fold", location.origin);
  else show("book");
}
function translate() {
  document.documentElement.lang = spanish ? "es" : "en";
  document.title = storyTitle();
  $("edition").textContent = say(
    "A paper adventure  /  Five worlds",
    "Una aventura de papel  /  Cinco mundos",
  );
  $("bookName").innerHTML = say("Tomorrow,<em>the Sea</em>", "Mañana,<em>el mar</em>");
  $("premise").textContent = say(
    "A girl promised to draw me the sea. Today, a paper boat slipped out of her notebook.",
    "Una niña me prometió dibujar el mar. Hoy se escapó un barquito de su cuaderno.",
  );
  $("language").textContent = spanish ? "EN" : "ES";
  $("language").setAttribute("aria-label", spanish ? "English" : "Español");
  $("switch").textContent = spanish ? "English" : "Español";
  $("switch").lang = spanish ? "en" : "es";
  $("sheet").setAttribute(
    "aria-label",
    say("Guide the fox to the golden arch.", "Guía al zorro al arco dorado."),
  );
  $("drawing").setAttribute("aria-label", say("A fox at the water’s edge", "El zorro en la orilla"));
  $("pause").setAttribute("aria-label", say("Pause", "Pausa"));
  $("sound").setAttribute(
    "aria-label",
    book.sound ? say("Mute", "Silenciar") : say("Unmute", "Activar sonido"),
  );
  $("sound").innerHTML =
    '<svg viewBox="0 0 24 24"><path d="M3 9H7L12 5V19L7 15H3Z M16 9' +
    (book.sound ? "Q19 12 16 15M19 6Q25 12 19 18" : "L22 15M22 9L16 15") +
    '"/></svg>';
  $("start").textContent =
    book.won && book.current === finalPage && !book.checks[finalPage]
      ? say("Read ending", "Ver final")
      : book.started
        ? say("Continue", "Continuar")
        : say("Start adventure", "Empezar");
  $("atlas").textContent = say("Map", "Mapa");
  $("leave").hidden = standalone;
  $("leave").textContent = exitLabel();
  $("progress").textContent = canSave
    ? book.started
      ? pageNum(book.current) + " / 30   ·   " + book.boats.length + say(" of 29 boats", " de 29 barcos")
      : ""
    : storageText();
  const labels = [
    say("Left", "Izquierda"),
    say("Right", "Derecha"),
    say("Dash", "Impulso"),
    say("Jump", "Saltar"),
  ];
  controls.forEach((b, i) => b.setAttribute("aria-label", labels[i]));
  controls[3].textContent = labels[3];
}
function button(label, fn, style = "outline", parent = $("choices")) {
  const b = document.createElement("button");
  b.textContent = label;
  b.className = style;
  b.onclick = fn;
  parent.append(b);
  return b;
}
function mapView() {
  const grid = $("index");
  grid.replaceChildren();
  for (let j = 0; j < 5; j++) {
    const row = document.createElement("section"),
      heading = document.createElement("h3"),
      items = document.createElement("div");
    heading.textContent = j + 1 + ". " + worldName(j * 6);
    row.append(heading, items);
    grid.append(row);
    for (let i = 0; i < 6; i++) {
      const n = j * 6 + i,
        done = n < book.open || book.won;
      const b = button(n + 1, () => inspect(n), n === book.current ? "chosen" : "", items);
      b.disabled = n > book.open;
      const tag = book.boats.includes(n) ? "★" : done ? "✓" : "";
      if (tag) {
        const icon = document.createElement("i");
        icon.textContent = tag;
        b.append(icon);
      }
      b.title = b.disabled ? say("Locked", "Bloqueada") : say(...chapters[n].slice(0, 2));
      b.setAttribute(
        "aria-label",
        pageNum(n) + " · " + b.title + (tag === "★" ? say(" · Boat collected", " · Barco recogido") : ""),
      );
    }
  }
}
function inspect(n) {
  selected = n;
  show("intro");
}
function openMap() {
  if (mode !== "intro" && mode !== "map") returnTo = mode;
  show("map");
}
function start(n, from = 0) {
  selected = n;
  book.current = n;
  book.started = true;
  book.checks[n] = from;
  save();
  state = scene(n, from, book.boats.includes(n), book.assist);
  bits = [];
  beat = 0;
  cam = camera(state);
  audio();
  show("play");
  chime([330, 494, 660]);
}
let endingPage = 0;
function show(next) {
  if (next === "end") endingPage = endingId(book.boats);
  clearInput();
  const wasCover = mode === "book";
  mode = next;
  if (wasCover !== (mode === "book")) resize();
  acc = 0;
  const playing = next === "play",
    home = next === "book",
    dialog = !playing && !home;
  $("cover").hidden = !home;
  $("glass").hidden = !dialog;
  $("tools").hidden = dialog;
  for (const id of ["badge", "touch", "pause", "hint"]) $(id).hidden = !playing;
  controls[2].hidden = state.world < 3;
  $("notice").textContent = "";
  noticeFor = 0;
  translate();
  if (home) {
    cam = 0;
    $("start").focus({ preventScroll: true });
  }
  if (playing) {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    cam = camera(state);
    hud();
    audio();
  }
  if (dialog) panel();
  render();
}
function panel() {
  const choices = $("choices"),
    card = $("card");
  card.classList.toggle("wide", mode === "map");
  $("index").hidden = mode !== "map";
  $("drawing").hidden = mode !== "end";
  choices.replaceChildren();
  let sub = "",
    title = "",
    text = "",
    tip = "",
    focus;
  const main = (label, fn) => (focus = button(label, fn, "primary"));
  const mapButton = () => button(say("Map", "Mapa"), openMap);
  const backButton = () => button(exitLabel(), exit, "quiet");
  const toggle = () => {
    book.assist = !book.assist;
    state.assist = book.assist;
    save();
    panel();
  };
  const assistButton = () =>
    button(say("Assist: ", "Ayuda: ") + (book.assist ? say("on", "sí") : say("off", "no")), toggle);
  switch (mode) {
    case "intro": {
      const n = selected,
        entry = chapters[n],
        check = book.checks[n] || 0;
      sub = worldName(n) + "  /  " + pageNum(n);
      title = say(entry[0], entry[1]);
      text = say(entry[2], entry[3]);
      tip = lesson(n);
      if (check) {
        main(say("Continue", "Continuar") + " · " + (check + 1) + "/" + (n === finalPage ? 3 : 4), () =>
          start(n, check),
        );
        button(say("Restart page", "Repetir página"), () => start(n));
      } else main(say("Play", "Jugar"), () => start(n));
      mapButton();
      backButton();
      break;
    }
    case "map":
      sub = storyTitle();
      title = say("Map of the journey", "Mapa del viaje");
      text =
        "★ " +
        book.boats.length +
        say(" / 29 boats", " / 29 barcos") +
        "    ·    ✓ " +
        say("Page complete", "Página superada");
      mapView();
      main(say("Back", "Volver"), () => show(returnTo));
      if (book.won) button(say("Read ending", "Ver final"), () => show("end"));
      assistButton();
      backButton();
      break;
    case "pause": {
      sub = worldName(state.n) + "  /  " + pageNum(state.n);
      title = say("Paused", "Pausa");
      text = state.boss
        ? lesson(finalPage)
        : (touch()
            ? say("Use the arrows. Hold Jump to glide.", "Usa las flechas. Mantén Saltar para planear.")
            : say(
                "Move with ← → or A/D. Hold Space to glide.",
                "Usa ← → o A/D. Mantén Espacio para planear.",
              )) +
          (state.world >= 2 ? say(" Jump again in the air.", " Salta otra vez en el aire.") : "") +
          (state.world >= 3 ? say(" Dash: ", " Impulso: ") + (touch() ? "»" : "X / Shift") + "." : "");
      tip = say(
        "Assist prevents ink damage and stops leaves from falling.",
        "La ayuda evita el daño de la tinta y que caigan las hojas.",
      );
      main(say("Resume", "Seguir"), () => show("play"));
      mapButton();
      assistButton();
      button(say("Restart page", "Repetir página"), () => start(state.n), "quiet");
      backButton();
      break;
    }
    case "end": {
      const id = endingPage,
        entry = ending(id);
      sub = say("Ending ", "Final ") + (id + 1) + " / 3";
      title = say(entry[0], entry[1]);
      text = say(entry[2], entry[3]);
      seaside(id);
      tip =
        id === 0
          ? say(
              "Collect one boat from each world to read the letter.",
              "Recoge un barco de cada mundo para leer la carta.",
            )
          : id === 1
            ? say(
                "Find all 29 boats for the final page.",
                "Encuentra los 29 barcos para leer la última página.",
              )
            : say("Every boat made it home.", "Todos los barcos volvieron a casa.");
      main(say("Map", "Mapa"), openMap);
      const available = endingId(book.boats);
      if (available > 0)
        button(say("Another ending", "Otro final"), () => {
          endingPage = (endingPage + 1) % (available + 1);
          panel();
        });
      button(say("Play from page 1", "Jugar desde la página 1"), () => start(0));
      backButton();
      break;
    }
  }
  $("sub").textContent = sub;
  $("title").textContent = title;
  $("story").textContent = text;
  $("tip").textContent = tip;
  $("saved").textContent = storageText() + (book.assist ? say("  ·  Assist on", "  ·  Ayuda activa") : "");
  card.scrollTop = 0;
  focus.focus({ preventScroll: true });
}
function notice(text, duration = 1.75) {
  $("notice").textContent = text;
  noticeFor = duration;
}
function hud() {
  const s = state,
    p = s.p,
    badge = $("where");
  const text = s.boss
    ? say("Smudge", "Borrón") + " " + (s.check + 1) + "/3"
    : worldName(s.n) + " · " + (s.n + 1);
  if (badge.textContent !== text) badge.textContent = text;
  const progress = s.boss ? s.lit : s.check + 1;
  const signature = s.boss + ":" + progress;
  if ($("track").dataset.phase !== signature) {
    $("track").dataset.phase = signature;
    $("track").replaceChildren();
    for (let i = 0; i < (s.boss ? 3 : 4); i++) {
      const span = document.createElement("span");
      if (i < progress) span.className = "on";
      $("track").append(span);
    }
  }
  const count = s.boss ? s.lit + "/3" : book.boats.length + "/29";
  if ($("count").textContent !== count) $("count").textContent = count;
  $("score").firstElementChild.style.display = s.boss ? "none" : "block";
  $("score").classList.toggle("found", s.got);
  controls[2].style.opacity = s.p.ready ? 1 : 0.44;
  let tip = "";
  if (s.boss) tip = say("Reach the gold bell · Jump the wave", "Toca la campana · Salta la ola");
  else if (!s.got && abs(p.x - s.map.boat.x) < 143)
    tip =
      s.world < 2
        ? say("Jump up for the boat", "Salta hacia el barco")
        : say("Jump twice for the boat", "Dos saltos para el barco");
  else if (
    s.map.obstacles.some(
      (a) => a.kind === "gate" && !s.shattered.has(a.tile.idx) && a.x - p.x > 0 && a.x - p.x < 310,
    )
  )
    tip = say("Dash through the wall: ", "Atraviesa el muro: ") + (touch() ? "»" : "X");
  else if (s.map.winds.some((a) => p.x > a.x - 202 && p.x < a.x + a.w))
    tip = say("Hold to ride the wind", "Mantén el salto para subir");
  else if (s.falls > 2 && s.time - s.spawnTime < 3.4)
    tip = say("Pause → Assist for an easier route", "Pausa → Ayuda para un recorrido más fácil");
  else if (s.n === 0 && p.x < 1300)
    tip = touch()
      ? say("Run right + hold Jump", "Derecha + mantén Saltar")
      : say("← → Run · Hold Space to glide", "← → Corre · Mantén Espacio para planear");
  else if (p.x > s.map.goal - 570) tip = say("Reach the golden arch", "Llega al arco dorado");
  if ($("hint").textContent !== tip) $("hint").textContent = tip;
  $("hint").hidden = !tip;
}
function clearInput() {
  held.clear();
  for (const k in keys) keys[k] = false;
  for (const b of controls) b.classList.remove("down");
}
function press(id, key, down) {
  if (mode !== "play") return;
  if (down) held.set(id, key);
  else held.delete(id);
  const now = [...held.values()].includes(key);
  if (!keys[key] && now) keys[key + "Pressed"] = true;
  keys[key] = now;
  controls.find((b) => b.dataset.key === key)?.classList.toggle("down", now);
}
for (const b of controls) {
  b.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    b.setPointerCapture(e.pointerId);
    press(e.pointerId, b.dataset.key, true);
  });
  for (const type of ["lostpointercapture", "pointercancel", "pointerup"]) {
    b.addEventListener(type, (e) => press(e.pointerId, b.dataset.key, false));
  }
  b.oncontextmenu = (e) => e.preventDefault();
}
function pause() {
  if (mode === "play") show("pause");
}
addEventListener("keydown", (e) => {
  if (e.code === "Escape") {
    e.preventDefault();
    if (e.repeat) return;
    if (mode === "pause") show("play");
    else if (mode === "play") pause();
    else if (mode === "map") show(returnTo);
    else exit();
    return;
  }
  if (e.code === "Tab" && !$("glass").hidden) {
    const btn = [...$("card").querySelectorAll("button:not(:disabled)")].filter((b) => b.offsetWidth > 0);
    e.preventDefault();
    const i = btn.indexOf(document.activeElement);
    btn[(i + (e.shiftKey ? btn.length - 1 : 1)) % btn.length].focus();
    return;
  }
  if (mode !== "play") return;
  if (e.code === "KeyP") {
    pause();
    return;
  }
  const key = codeKeys[e.code];
  if (!key || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.code === "Space" && document.activeElement.tagName === "BUTTON") return;
  e.preventDefault();
  if (!e.repeat) press(e.code, key, true);
});
addEventListener("keyup", (e) => {
  if (codeKeys[e.code]) press(e.code, codeKeys[e.code], false);
});
addEventListener("blur", pause);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) pause();
});
$("start").onclick = () => {
  if (book.won && book.current === finalPage && !book.checks[finalPage]) show("end");
  else inspect(book.current);
};
$("atlas").onclick = openMap;
$("leave").onclick = exit;
$("pause").onclick = pause;
$("sound").onclick = () => {
  book.sound = !book.sound;
  if (book.sound) {
    audio();
    chime([440, 660]);
  } else if (master) master.gain.value = 0;
  save();
  translate();
  $("sound").blur();
};
$("language").onclick = $("switch").onclick = () => {
  spanish = !spanish;
  save();
  translate();
  $("notice").textContent = "";
  if (!$("glass").hidden) panel();
  else $("language").blur();
};
addEventListener("resize", () => {
  cam = camera(state);
  if (mode === "intro") $("tip").textContent = lesson(selected);
  render();
});
function burst(x, y, n = 12) {
  if (reduced) return;
  for (let i = 0; i < n; i++) {
    bits.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 210,
      vy: -Math.random() * 154,
      r: 2 + Math.random() * 5,
      age: 0,
      life: 0.35 + Math.random() * 0.46,
      col: ["#fff5b0", "#ff8c2f", "#fff3df", "#e13618"][i % 4],
    });
  }
}
function events() {
  const s = state;
  for (const e of s.events) {
    if (["save", "boat", "finish"].includes(e.kind)) record(s, e);
    switch (e.kind) {
      case "double":
        note(740);
        burst(e.x, e.y, 8);
        break;
      case "jump":
        note(494, 0, 0.24, 0.016);
        burst(e.x, e.y, 5);
        break;
      case "dash":
        chime([587, 880]);
        burst(e.x, e.y);
        break;
      case "land":
        burst(e.x, e.y, 4);
        break;
      case "pop":
        burst(e.x, e.y, 18);
        chime([330, 440]);
        break;
      case "bell":
        burst(e.x, e.y, 26);
        chime([494, 659, 988]);
        break;
      case "boat":
        burst(e.x, e.y, 38);
        chime([554, 740, 880, 1108]);
        notice(say("Paper boat", "Barco de papel") + "  ·  " + book.boats.length + "/29");
        break;
      case "save":
        chime([440, 659]);
        burst(e.x, e.y);
        notice(
          s.boss
            ? say("Verse ", "Estrofa ") + (s.check + 1) + " / 3"
            : canSave
              ? say("Checkpoint saved", "Progreso guardado")
              : say("Checkpoint", "Punto de regreso"),
          1.3,
        );
        break;
      case "fall":
        chime([330, 220]);
        cam = camera(s);
        bits = [];
        burst(s.p.x, s.p.y);
        if (!s.boss && s.falls === 1)
          notice(say("Try again from the flag", "Vuelve a intentarlo desde la bandera"), 1.2);
        break;
      case "finish":
        chime([330, 494, 659, 740, 988, 1318]);
        returnTo = "book";
        if (s.boss) show("end");
        else inspect(s.n + 1);
        break;
    }
  }
  s.events.length = 0;
}
function tick(ms) {
  const dt = min(0.075, (ms - last) / 1000);
  last = ms;
  if (mode === "play") {
    acc += dt;
    while (acc >= DT && mode === "play") {
      acc -= DT;
      stepGame(state, keys);
      keys.jumpPressed = keys.dashPressed = false;
      if (state.events.length) events();
    }
    if (mode === "play") {
      t += dt;
      cam += (camera(state) - cam) * (1 - Math.exp(-10 * dt));
      for (const b of bits) {
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.vy += dt * 244;
        b.age += dt;
      }
      bits = bits.filter((b) => b.age < b.life);
      if (noticeFor > 0 && (noticeFor -= dt) <= 0) $("notice").textContent = "";
      hud();
      music(state);
      render();
    }
  } else if (mode === "book" && !reduced) {
    t += dt;
    render();
  }
  requestAnimationFrame(tick);
}
show("book");
requestAnimationFrame(tick);
