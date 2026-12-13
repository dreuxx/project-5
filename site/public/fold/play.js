"use strict";
let p,
  bits = [],
  taken = [],
  spawn = 0,
  aCtx,
  sound = true,
  noteTime = 0,
  run = 0,
  arrived = false,
  miss = 0;
const keys = { l: false, r: false, j: false },
  codes = { ArrowLeft: "l", KeyA: "l", ArrowRight: "r", KeyD: "r", ArrowUp: "j", KeyW: "j", Space: "j" };
let buffer = 0,
  coyote = 0;
function tone(seq, level = 0.035) {
  if (!sound || !aCtx || aCtx.state !== "running") return;
  seq.forEach((f, i) => {
    let o = aCtx.createOscillator(),
      g = aCtx.createGain(),
      start = aCtx.currentTime + 0.106 * i;
    o.type = "sine";
    o.frequency.value = f;
    g.gain.setValueAtTime(0, start);
    g.gain.linearRampToValueAtTime(level, start + 0.017);
    g.gain.exponentialRampToValueAtTime(0.0001, start + 0.64);
    o.connect(g).connect(aCtx.destination);
    o.start(start);
    o.stop(start + 0.67);
  });
}
function audio() {
  if (!sound) return;
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (Audio && !aCtx) aCtx = new Audio();
  if (aCtx) aCtx.resume();
}
function soundIcon() {
  $("sound").setAttribute("aria-label", sound ? say("Mute", "Silenciar") : say("Unmute", "Activar sonido"));
  $("sound").innerHTML =
    '<svg viewBox="0 0 24 24"><path d="M3 9H7L12 5V19L7 15H3Z M16 9' +
    (sound ? "Q19 12 16 15M19 6Q25 12 19 18" : "L22 15M22 9L16 15") +
    '"/></svg>';
}
soundIcon();
$("sound").onclick = () => {
  sound = !sound;
  audio();
  soundIcon();
  tone([440, 660]);
  $("sound").blur();
};
function dust(x, y, n, v, kind) {
  if (reduced) return;
  for (let i = 0; i < n; i++)
    bits.push({
      x,
      y,
      vx: (Math.random() - 0.5) * v,
      vy: -Math.random() * v * 0.77,
      r: Math.random() * 5 + 1.5,
      age: 0,
      life: 0.3 + Math.random() * 0.46,
      col: kind || ["#fff9cc", "#fb9a35", "#fff0a2", "#ea5426"][i % 4],
    });
}
function resetControls() {
  keys.l = keys.r = keys.j = false;
  buffer = 0;
  holds.clear();
  document.querySelectorAll(".down").forEach((el) => el.classList.remove("down"));
}
function place() {
  const [x, y, w] = roofs[spawn];
  p = { x: spawn ? x + min(w * 0.34, 70) : 155, y, vx: 0, vy: 0, land: spawn, plane: false, dir: 1, step: 0 };
  coyote = 0.11;
  buffer = 0;
  cam = targetCam();
}
function targetCam() {
  return clip(p.x - W * (W < 700 ? 0.29 : 0.32), 0, max(0, goal - W * 0.67));
}
function score() {
  return taken.filter(Boolean).length;
}
function tally() {
  $("count").textContent = score() + " / 3";
}
function message(heading, body, duration) {
  const a = $("writing");
  a.firstElementChild.textContent = heading;
  a.lastElementChild.textContent = body;
  a.style.opacity = "1";
  noteTime = duration;
}
function begin() {
  mode = "play";
  resetControls();
  spawn = 0;
  run = 0;
  miss = 0;
  bits = [];
  taken = [false, false, false];
  arrived = false;
  $("glass").hidden = true;
  $("game").hidden = false;
  $("game").classList.add("open");
  $("hud").inert = false;
  $("touch").inert = false;
  resize();
  place();
  tally();
  audio();
  tone([330, 494, 659, 740, 988]);
  chapter(0);
  hints();
  render();
}
function hints() {
  const el = $("hint"),
    mob = touch(),
    jump = mob ? say("Jump", "Saltar") : say("Space", "Espacio");
  let m = "";
  if (p.x < 390)
    m = mob
      ? say("Run right. Hold Jump to fly.", "Corre y mantén Saltar para volar.")
      : say("←  →  Run   ·   Hold Space to fly", "←  →   Correr   ·   Mantén Espacio para volar");
  else if (p.x < 1190) m = say("Hold " + jump + " to glide.", "Mantén " + jump + " para planear.");
  else if (p.x < 1840) m = say("Follow the rooftops to the lighthouse.", "Sigue los tejados hasta el faro.");
  else if (p.x < 2500 || (p.x > 3100 && p.x < 3810))
    m = say("Glide through the wind to rise.", "Planea sobre la corriente para subir.");
  else if (p.x > 4330) m = say("Reach the lighthouse!", "¡Llega a la luz del faro!");
  if (miss > 2 && p.land === spawn)
    m = say("Run to the edge and hold " + jump + ".", "Corre hasta el borde y mantén " + jump + ".");
  if (
    p.plane &&
    roofs.some(([x, y, w], i) => i !== spawn && p.x > x - 52 && p.x < x + w - 30 && p.y < y - 24)
  )
    m = say("Release " + jump + " to land.", "Suelta " + jump + " para aterrizar.");
  if (m !== el.textContent) el.textContent = m;
  el.style.opacity = m ? 1 : 0;
  $("writing").classList.toggle("night", cam > 2000);
}
function modal(win) {
  if (mode !== "play") return;
  mode = win ? "end" : "pause";
  resetControls();
  $("drawing").hidden = !win;
  if (win) seaside(score() === 3);
  $("hud").inert = true;
  $("touch").inert = true;
  page();
  if (win) tone([330, 494, 554, 659, 740, 988, 1318]);
}
function resume() {
  if (mode === "end" || mode === "book") {
    begin();
    return;
  }
  mode = "play";
  $("glass").hidden = true;
  $("hud").inert = false;
  $("touch").inert = false;
  audio();
}
function exitGame() {
  if (window.parent !== window) window.parent.postMessage("close-fold", location.origin);
  else location.assign("/#inicio");
}
$("back").onclick = exitGame;
$("pause").onclick = () => modal(false);
$("resume").onclick = resume;
function switchLanguage() {
  spanish = !spanish;
  translate();
  if (mode === "play") {
    $("writing").style.opacity = 0;
    $("language").blur();
  } else page();
}
$("switch").onclick = switchLanguage;
$("language").onclick = switchLanguage;
const holds = new Map();
function control(key, id, press) {
  if (mode !== "play") return;
  if (press) holds.set(id, key);
  else holds.delete(id);
  let was = keys.j;
  for (let a of ["l", "r", "j"]) keys[a] = [...holds.values()].includes(a);
  if (keys.j && !was) buffer = 0.145;
  if (was && !keys.j && p.vy < -260) p.vy = -260;
}
addEventListener("keydown", (e) => {
  if (e.code === "Escape" && !e.repeat) {
    e.preventDefault();
    if (mode === "pause") resume();
    else if (mode === "play") modal(false);
    else exitGame();
    return;
  }
  if (e.code === "Tab" && $("glass").hidden === false) {
    const buttons = [$("switch"), $("resume"), $("back")];
    const i = buttons.indexOf(document.activeElement);
    e.preventDefault();
    buttons[(i + (e.shiftKey ? 2 : 1)) % 3].focus();
    return;
  }
  if (
    !codes[e.code] ||
    mode !== "play" ||
    (e.code === "Space" && document.activeElement.tagName === "BUTTON")
  )
    return;
  e.preventDefault();
  if (!e.repeat) control(codes[e.code], e.code, true);
});
addEventListener("keyup", (e) => {
  if (codes[e.code]) control(codes[e.code], e.code, false);
});
for (let el of document.querySelectorAll("[data-control]")) {
  const key = el.dataset.control;
  el.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    el.setPointerCapture(e.pointerId);
    el.classList.add("down");
    control(key, e.pointerId, true);
  });
  for (const name of ["pointerup", "pointercancel", "lostpointercapture"])
    el.addEventListener(name, (e) => {
      control(key, e.pointerId, false);
      if (!keys[key]) el.classList.remove("down");
    });
  el.addEventListener("contextmenu", (e) => e.preventDefault());
}
addEventListener("blur", () => {
  if (mode === "play" && !arrived) modal(false);
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden && mode === "play" && !arrived) modal(false);
});

function update(dt) {
  t += dt;
  run += dt;
  noteTime -= dt;
  if (noteTime <= 0 || (run > 3.5 && p.x > 383 && spawn < 3)) $("writing").style.opacity = "0";
  if (!arrived) {
    const dir = Number(keys.r) - Number(keys.l);
    if (dir) p.dir = dir;
    // A short grace period after leaving a roof.
    coyote = p.land >= 0 ? 0.115 : coyote - dt;
    if (buffer > 0 && coyote > 0) {
      p.vy = -589;
      p.land = -1;
      p.plane = false;
      buffer = coyote = 0;
      dust(p.x, p.y, 8, 87, "#fff3b7");
      tone([494, 740], 0.024);
    }
    buffer -= dt;
    const before = p.plane;
    p.plane = keys.j && p.land < 0 && (p.vy >= -64 || p.plane);
    if (p.plane && !before) {
      dust(p.x, p.y - 20, 10, 110);
      tone([988], 0.016);
    }
    let aim = dir * (p.plane ? 311 : 278),
      a = dt * (p.land >= 0 ? 2480 : p.plane ? 1170 : 1330);
    p.vx += clip(aim - p.vx, -a, a);
    let wind = gusts.find((g) => p.x >= g[0] && p.x <= g[0] + g[1] && p.y > g[2] && p.y < 520);
    if (p.plane && wind) {
      const vy = -min(232, (p.y - wind[2]) * 4);
      p.vy += clip(vy - p.vy, -1450 * dt, 1450 * dt);
    } else p.vy = min(p.plane ? 83 : 790, p.vy + dt * (p.plane ? 560 : 1580));
    const old = p.y,
      ground = p.land;
    p.x = clip(p.x + p.vx * dt, 36, goal);
    p.y += p.vy * dt;
    p.land = -1;
    // Land only when crossing a roof from above.
    if (p.vy >= 0)
      for (let j = 0; j < roofs.length; j++) {
        let [x, y, w] = roofs[j];
        if (p.x > x - 9 && p.x < x + w + 9 && old <= y && p.y >= y) {
          p.y = y;
          p.land = j;
          p.plane = false;
          if (ground < 0 && p.vy > 65) {
            dust(p.x, p.y, 5, 68, "#ffe8ac");
            tone([247], 0.011);
          }
          p.vy = 0;
          if (j !== spawn) {
            spawn = j;
            miss = 0;
            if (j === 3) chapter(1);
            if (j === 6) chapter(2);
            if (j === 10) chapter(3);
          }
          break;
        }
      }
    if (p.land >= 0) p.step += abs(p.vx) * dt * 0.063;
    if (p.plane && Math.random() < dt * 26) dust(p.x - p.dir * 24, p.y - 9, 1, 27, "#fff8d3");
    for (let j = 0; j < boats.length; j++) {
      let [x, y] = boats[j];
      if (taken[j] || Math.hypot(x - p.x, y - p.y + 20) > 47) continue;
      taken[j] = true;
      tally();
      dust(x, y, 31, 177);
      tone([660, 830, 988, 1318]);
    }
    if (p.y > 546) {
      miss++;
      place();
      bits = [];
      dust(p.x, p.y - 12, 17, 123);
      tone([392, 294], 0.035);
    }
    cam += (targetCam() - cam) * (1 - Math.exp(-9.5 * dt));
    if (p.x >= goal - 3 && p.land === 11) {
      arrived = true;
      clock = 0.9;
      dust(p.x, p.y - 30, 70, 300);
      $("hint").style.opacity = 0;
    }
  } else {
    clock -= dt;
    if (clock <= 0) modal(true);
  }
  for (const a of bits) {
    a.age += dt;
    a.x += a.vx * dt;
    a.y += a.vy * dt;
    a.vy += 151 * dt;
  }
  bits = bits.filter((a) => a.age < a.life);
}
let last = 0,
  acc = 0;
function tick(ms) {
  const dt = min(0.07, (ms - last) / 1000);
  last = ms;
  if (mode === "book") {
    t += dt;
    render();
  } else if (mode === "play") {
    acc += dt;
    while (acc >= 1 / 120 && mode === "play") {
      update(1 / 120);
      acc -= 1 / 120;
    }
    if (!arrived) hints();
    render();
  }
  requestAnimationFrame(tick);
}
function init() {
  $("game").hidden = false;
  $("hud").inert = true;
  $("touch").inert = true;
  $("writing").style.opacity = 0;
  $("hint").style.opacity = 0;
  resize();
  place();
  translate();
  page();
  render();
  requestAnimationFrame(tick);
}
addEventListener("resize", () => {
  if (mode !== "play") {
    render();
    if (mode === "end") seaside(score() === 3);
  }
});
init();
