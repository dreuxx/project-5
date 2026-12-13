"use strict";
const $ = (id) => document.getElementById(id),
  sheet = $("sheet"),
  ctx = sheet.getContext("2d");
let c = ctx,
  W,
  H,
  K,
  shift,
  cam = 0,
  t = 0,
  mode = "book";
const { sin, cos, PI, abs, max, min, floor, ceil } = Math,
  tau = PI * 2,
  clip = (v, a, b) => max(a, min(v, b));
const reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
const touch = () => matchMedia("(pointer: coarse), (max-width: 780px)").matches;
function resize() {
  const s = min(devicePixelRatio || 1, 2, 2200 / innerWidth),
    w = innerWidth,
    h = innerHeight;
  K = min(w / (mode === "book" ? 505 : 665), h / 590);
  W = w / K;
  H = h / K;
  shift = (H - 590) * 0.49;
  if (mode === "book" && w < 741 && h > w) shift = max(shift, H * 0.85 - 405);
  sheet.width = Math.round(w * s);
  sheet.height = Math.round(h * s);
  ctx.setTransform(s * K, 0, 0, s * K, 0, 0);
}
resize();
addEventListener("resize", resize);
function rand(n) {
  let v = sin(n * 17.173 + 1.51) * 48581.529;
  return v - floor(v);
}
function box(col, x, y, w, h) {
  c.fillStyle = col;
  c.fillRect(x, y, w, h);
}
function poly(col, ...p) {
  c.beginPath();
  c.moveTo(p[0], p[1]);
  for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
  c.closePath();
  c.fillStyle = col;
  c.fill();
}
function line(col, w, ...p) {
  c.beginPath();
  c.moveTo(p[0], p[1]);
  for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
  c.strokeStyle = col;
  c.lineWidth = w;
  c.stroke();
}
function oval(col, x, y, rx, ry = rx, rot = 0) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, tau);
  c.fillStyle = col;
  c.fill();
}
function path(col, d) {
  c.fillStyle = col;
  c.fill(new Path2D(d));
}
function grad(y, h, ...colors) {
  let g = c.createLinearGradient(0, y, 0, h);
  colors.forEach((a, i) => g.addColorStop(i / (colors.length - 1), a));
  return g;
}
function glow(x, y, r, a) {
  let g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, a);
  g.addColorStop(1, a.slice(0, 7) + "00");
  box(g, x - r, y - r, r * 2, r * 2);
}
function at(x, y, s = 1, r = 0) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  if (r) c.rotate(r);
}
function pop() {
  c.restore();
}
function star(x, y, r, color) {
  poly(
    color,
    x,
    y - r,
    x + r * 0.22,
    y - r * 0.22,
    x + r * 0.68,
    y,
    x + r * 0.22,
    y + r * 0.19,
    x,
    y + r,
    x - r * 0.22,
    y + r * 0.19,
    x - r * 0.68,
    y,
    x - r * 0.22,
    y - r * 0.22,
  );
}
function boat(x, y, s, rot) {
  at(x, y, s, rot);
  poly("#c7643c", -21, -5, -5, 4, 22, -6, 12, 8, -11, 8);
  poly("#fff9db", -21, -5, 10, 2, -11, 8);
  poly("#f7ca83", -11, 8, 22, -6, 12, 8);
  poly("#fff9df", -8, -2, 4, -15, 10, -2, 0, 1);
  poly("#f1ad54", 4, -15, 10, -2, 2, 0);
  pop();
}
function fox(x, y, scale, dir, vel, hop, plane, angle, step) {
  at(x, y, scale);
  c.scale(dir, 1);
  c.rotate(angle);
  const move = sin(step),
    idle = sin(3 * t),
    walk = !hop && abs(vel) > 15,
    up = walk ? -abs(move) * 2 : idle * 0.75;
  if (plane) {
    at(0, -13, 1, 0.035 * sin(t * 6));
    poly("#af361e", -18, -3, -19, 9, 39, -7);
    poly("#ffbd59", -39, -11, 39, -7, -12, 0);
    poly("#f4671c", -27, 6, -12, 0, 39, -7);
    poly("#ff8c25", -19, 9, -12, 0, 39, -7, -5, 4);
    poly("#fff4d5", -39, -11, -23, -10, -15, -1);
    poly("#fdf1d9", -27, 6, -13, 3, -10, 13);
    poly("#ff7020", -27, 6, 39, -7, -10, 13);
    poly("#fff2ca", -27, 6, -14, 3, -6, 12, -10, 13);
    poly("#fff9de", 39, -7, 3, -5, -7, -2);
    pop();
    pop();
    return;
  }
  c.translate(0, up);
  at(-9, -10, 1, (walk ? 0.12 * move : idle * 0.1) + (hop ? -0.35 : 0));
  poly("#c3401d", 1, 3, -15, 5, -30, -4, -40, -26, -18, -19, -5, -9);
  poly("#ff7d1d", -40, -26, -18, -19, -5, -9, 0, 1, -23, -8);
  poly("#f05a19", -30, -4, -23, -8, 0, 1, -16, 4);
  poly("#fff4d1", -40, -26, -23, -20, -22, -10, -30, -4);
  poly("#ffd587", -40, -26, -22, -10, -30, -4);
  pop();
  for (let i = 0; i < 4; i++) {
    let x0 = i % 2 ? 9 : -8,
      rot = walk ? move * (i < 2 ? 0.74 : -0.74) * (i % 2 ? 1 : -1) : hop ? (i % 2 ? -0.66 : 0.84) : 0;
    at(x0, i % 2 ? -12 : -11, 1, rot);
    poly(i < 2 ? "#8b2c22" : "#e95018", -5, -3, 5, -3, 2, 12, -3, 12);
    poly("#3c2830", -3, 7, 2, 8, 4, 12, -3, 12);
    pop();
  }
  poly("#fa6514", -17, -8, -10, -23, 12, -27, 16, -17, 8, -5, -4, -5);
  poly("#d23c16", -17, -8, 1, -16, -3, -5);
  poly("#ff9d30", -10, -23, 12, -27, 1, -16, -17, -8);
  poly("#fff0c5", 4, -22, 18, -21, 9, -6);
  at(11, -26, 1, walk ? 0.055 * move : 0.025 * idle);
  poly("#c83f13", 1, -5, 11, -21, 13, -2);
  poly("#ff7f1d", -10, -7, 4, -12, 12, -7, 19, 3, 10, 9, -2, 9, -11, 4);
  poly("#f35918", -10, -6, -13, -22, 1, -9, -7, 1);
  poly("#652934", -10, -16, -3, -9, -9, -6);
  poly("#ff9a26", -7, -5, 4, -12, 11, -5, 19, 3, 1, 2);
  poly("#fff8d7", -10, 1, -1, 0, 7, 4, 18, 1, 19, 4, 7, 11, -2, 9);
  poly("#ffd490", -2, 9, 7, 4, 7, 11);
  poly("#332638", 15, 1, 21, 1, 18, 5);
  if (t % 4.6 < 0.11) line("#39252b", 1.5, 6, -2, 10, -2);
  else oval("#1f1c2a", 8, -2.9, 1.8, 2.5);
  pop();
  pop();
}
const grain = document.createElement("canvas");
grain.width = grain.height = 170;
const sand = grain.getContext("2d"),
  noise = sand.createImageData(170, 170);
for (let i = 0; i < noise.data.length; i += 4) {
  noise.data[i + 3] = 255 * rand(i);
}
sand.putImageData(noise, 0, 0);
$("grain").style.backgroundImage = "url(" + grain.toDataURL() + ")";
