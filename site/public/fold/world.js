"use strict";
function clouds(x, y, s, ink) {
  at(x, y, s);
  path(
    ink,
    "M-171 4 Q-112 0 -95 -5 Q-75 -20 -49 -14 Q-35 -53 -11 -44 Q12 -42 22 -22 Q54 -28 75 -11 Q91 -12 100 -5 L157 3L95 4L27 1L-11 7L-40 4L-67 5Z",
  );
  poly(ink, -56, 10, 97, 10, 154, 15, 53, 14);
  pop();
}
function pennant(x, y, s, col) {
  at(x, y, s);
  line("#493948", 2, 0, 58, 0, -8);
  oval("#e89b4c", 0, -9, 3);
  const b = sin(t * 4 + x) * 4;
  poly(col, 0, -5, 20, -4 + b, 48, -10 + b, 37, 1 + b, 51, 6 + b, 25, 11 + b, 0, 10);
  poly("#fff2bb", 5, -4, 9, -3, 9, 10, 5, 10);
  pop();
}
function mill(x, y, s, rot) {
  at(x, y, s);
  const m = "#915365",
    k = "#a95350";
  poly(m, -35, 149, -18, 5, 19, 5, 32, 149);
  poly("#d68465", -33, 149, -17, 3, 1, 4, 7, 149);
  for (let a = 43; a < 145; a += 38) box("#7e4754", -9, a, 7, 14);
  poly(k, -28, 8, -24, -2, -10, -14, -1, -24, 19, -9, 27, 8);
  at(0, 4, 1, rot);
  for (let i = 0; i < 4; i++) {
    c.rotate(PI / 2);
    line(m, 3, 0, -4, 0, -118);
    poly("#b75d4f", -1, -29, 15, -31, 26, -114, -1, -118);
    poly("#f5ad75", 3, -34, 13, -35, 23, -111, 4, -114);
    for (let n = 46; n < 112; n += 14) line("#cb735d", 1.5, 0, -n, 10 + n * 0.13, -n);
  }
  oval("#744259", 0, 0, 10);
  oval("#f4a468", -1, -2, 5);
  pop();
  pop();
}
function lighthouse(x, y, s) {
  at(x, y, s);
  const beam = c.createLinearGradient(0, 0, -430, 0);
  beam.addColorStop(0, "#fffcd7bf");
  beam.addColorStop(1, "#fffdd100");
  poly(beam, 0, -136, -440, -168 + 18 * sin(t), -440, -100 + 18 * sin(t));
  poly("#f9e1af", -27, 10, -15, -114, 15, -114, 26, 10);
  poly("#be7a6c", 6, -112, 15, -114, 26, 10, 10, 10);
  poly("#be4f39", -18, -85, 17, -85, 20, -58, -21, -58);
  box("#3f3546", -5, -27, 9, 26);
  box("#3f3546", -3, -104, 6, 12);
  box("#3f3546", -23, -120, 46, 8);
  box("#55394c", -16, -151, 32, 31);
  box("#fff49f", -12, -150, 24, 26);
  box("#ae583b", -1, -150, 2, 26);
  glow(0, -138, 63, "#fff7aabe");
  poly("#ad483a", -24, -150, -20, -155, -3, -171, 0, -185, 4, -169, 20, -155, 25, -150);
  for (let i = -22; i <= 22; i += 11) box("#664353", i, -130, 1, 11);
  box("#664353", -23, -131, 46, 1);
  pop();
}
function town(depth, speed, base, ink, roof, unit) {
  const d = cam * speed;
  for (let i = floor(d / unit) - 2; i < (d + W) / unit + 1; i++) {
    const p = i + depth * 71,
      x = i * unit - d,
      h = rand(p) * 65,
      y = base - h,
      w = unit + 6;
    box(ink, x, y, w, 560);
    const r = rand(83 + p);
    if (r < 0.36) poly(roof, x - 4, y + 1, x + w * 0.52, y - 10 - r * 97, x + w + 4, y + 1);
    else poly(roof, x - 3, y, x + 9, y - 14, x + w - 11, y - 14, x + w + 4, y);
    if (r > 0.45) box(ink, x + w * 0.6, y - 24, w * 0.11, 24);
    if (r < 0.09) {
      box(roof, x + 11, y - 55, 15, 50);
      poly(ink, x + 8, y - 53, x + 18, y - 91, x + 30, y - 53);
      line(ink, 1, x + 18, y - 105, x + 18, y - 82);
    }
    for (let n = 0; n < 3; n++)
      if (rand(p * 3 + n) > 0.36) box("#ffe49b78", x + 8 + n * w * 0.25, y + 7, w * 0.08, w * 0.16);
  }
}
function sky() {
  const dusk = clip((cam - 1220) / 2150, 0, 1);
  box(grad(-shift, 482, "#e17a6b", "#ffb578", "#ffe5ab", "#fee9c3"), 0, -shift, W, H + 3);
  c.save();
  c.globalAlpha = dusk;
  box(grad(-shift, 470, "#1f3055", "#675283", "#d57c83", "#ffbd83"), 0, -shift, W, H + 1);
  for (let i = 0; i < 85; i++) {
    const x = (rand(i) * W * 2 - cam * 0.05 + W) % W,
      y = rand(281 + i) * (260 + shift) - shift;
    star(x, y, 1.4 + rand(i + 17) * 1.2, "#fff6d6");
  }
  c.restore();
  const sun = W * 0.7 - cam * 0.022,
    y = 212 - shift * 0.18;
  glow(sun, y, 220, "#fffeae9a");
  oval("#fff8c9", sun, y, 78 - 32 * dusk);
  for (let i = -2; i < 9; i++) {
    let x = ((((i * 258 - cam * 0.064 - (reduced ? 0 : t * 3)) % (W + 550)) + W + 550) % (W + 550)) - 250;
    clouds(
      x,
      45 - shift * 0.27 + rand(i + 3) * 215,
      0.4 + rand(i + 63) * 0.8,
      i % 2 ? "#fff4cd78" : "#ffde9e87",
    );
  }
  for (let j = 0; j < 3; j++) {
    const d = cam * (0.075 + j * 0.053),
      a = 243 + j * 45;
    let pp = [-2, H];
    for (let x = -2; x <= W + 35; x += 29) {
      let i = x + d;
      pp.push(x, a - 22 * sin(i * 0.018 + j) - 36 * cos(i * 0.009 + j * 3) + 11 * cos(i * 0.03));
    }
    pp.push(W + 40, H);
    poly(["#f2ab7c94", "#d9847099", "#b9757499"][j], ...pp);
  }
  for (let i = 0; i < 9; i++) {
    const bx =
        ((W * 0.58 + rand(i + 22) * 235 + cam * -0.11 + W * 9 + (reduced ? 0 : t * 9)) % (W + 380)) - 130,
      by = 177 + sin(i * 4.11) * 33 + 8 * sin(0.7 * t + i);
    const u = 4 + rand(i) * 5,
      v = sin(t * 3 + i) * u * 0.52;
    line(
      "#5d4350b8",
      1.5,
      bx - u,
      by - v,
      bx - u * 0.44,
      by - 1,
      bx,
      by + 2,
      bx + u * 0.4,
      by - 1,
      bx + u,
      by - v,
    );
  }
  c.save();
  c.globalAlpha = clip((4620 - cam) / 940, 0, 1);
  town(0, 0.21, 365, "#ca7d70", "#ba6864", 43);
  for (const x of [114, 888, 1400, 1920, 2360]) {
    const xx = x - 0.36 * cam;
    if (xx < -210 || xx > W + 210) continue;
    mill(xx, 246 + sin(x) * 30, x === 888 ? 1 : 0.79, 0.4 + x + (reduced ? 0 : t * 0.16));
  }
  town(1, 0.39, 429, "#965768", "#844c60", 67);
  const off = (cam * 0.48) % 184;
  for (let x = -off; x < W + 180; x += 184) {
    box("#724861", x, 421, 24, 170);
    at(x, 421);
    path("#724861", "M0 92V-7H184V90C175 -5 37 -6 22 92Z");
    pop();
  }
  box("#804757", 0, 407, W, 7);
  for (let i = 0; i < W + 18; i += 15) box("#805059", i - (off % 15), 396, 2, 14);
  box("#8b4f5b", 0, 396, W, 1.6);
  c.restore();
  const sea = 492;
  box(grad(sea, 680 + shift, "#efab83", "#a55f72", "#493c5d", "#1b293d"), 0, sea, W, H);
  for (let i = 0; i < 100; i++) {
    const y = sea + rand(i + 6) * 155,
      x = ((i * 107.3 + t * 5 - cam * 0.45 + 11000) % (W + 100)) - 80;
    box(abs(sun - x) < 130 ? "#ffebacac" : "#ffd9af61", x, y, 8 + rand(i) * 63, 1 + rand(i + 3) * 2);
  }
  for (let i = 0; i < 4; i++) {
    const xx = 500 + i * 950 - cam * 0.67;
    if (xx > -80 && xx < W + 80) {
      at(xx, 503 + rand(i) * 33, 0.54 + rand(i) * 0.28, 0.04 * sin(t + i));
      poly("#784357", -48, -5, 46, -6, 31, 8, -34, 8);
      line("#804251", 2, 0, -93, 0, -6);
      poly("#fff1bd", -4, -87, -4, -14, -44, -14);
      poly("#fcc780", 5, -78, 37, -15, 5, -15);
      pop();
    }
  }
}

const roofs = [
  [-480, 435, 840],
  [466, 379, 199],
  [807, 425, 208],
  [1348, 443, 245],
  [1695, 384, 175],
  [1994, 324, 165],
  [2590, 260, 241],
  [3010, 370, 146],
  [3310, 427, 170],
  [3910, 302, 178],
  [4230, 365, 159],
  [4690, 422, 2600],
];
const boats = [
    [556, 324],
    [2377, 148],
    [4030, 224],
  ],
  gusts = [
    [2258, 248, 107],
    [3608, 218, 129],
  ],
  goal = 4972;
function treetop(x, y, s, n) {
  at(x, y, s);
  line("#1d283c", 3, 0, 6, 1, -15, 7, -37);
  line("#172940", 2, 1, -12, -9, -29);
  for (let i = 0; i < 12; i++) {
    const a = i * 2.4 + n;
    oval(i % 2 ? "#29384a" : "#344153", cos(a) * 13, min(0, sin(a) * 22) - 16, 12 + rand(i + n) * 7, 6, -a);
  }
  pop();
}
function roof(x, y, w, i) {
  const light = ["#423449", "#382e43", "#493349"][i % 3],
    dark = "#172339",
    edge = "#111c2d",
    base = i === 11;
  if (x > W + 65 || x + w < -65) return;
  at(x, y);
  if (base) {
    lighthouse(goal - 4690, 1, 1.36);
    pennant(65, -56, 1, "#c64824");
  }
  if (i === 0 || i === 3 || i === 6 || i === 9) {
    const px = i === 0 ? w - 302 : 31;
    if (i !== 0) pennant(px, -50, 0.91, "#cb4521");
    else {
      pennant(px, -82, 1.45, "#bc4125");
      treetop(px - 63, -3, 1.6, i);
    }
  }
  if (i === 1 || i === 4 || i === 7 || i === 10) {
    const px = w - 31;
    box("#2b273b", px, -29, 17, 32);
    box("#453147", px - 3, -33, 23, 5);
    for (let j = 0; j < 3; j++) {
      let a = (t * 0.45 + j * 0.33) % 1;
      oval("#fff1c04f", px + 8 + a * 30, -39 - a * 40, 1 + a * 12, 3 + a * 5);
    }
  }
  const wide = min(w, W + 130);
  box(grad(0, 242, light, "#172439", "#101c30"), 0, 2, w, H + 250);
  box("#121f32", w * 0.73, 0, w * 0.27, H + 260);
  for (let dx = max(9, floor(-x / 84) * 84 - 40); dx < w - 33 && dx < W - x; dx += 84) {
    for (let j = 0; j < 4; j++) {
      const top = 88 + 100 * j,
        left = dx + 11;
      const on = rand(dx * 3.12 + j * 32 + i) > 0.49;
      box("#101e32", left - 5, top - 5, 34, 51);
      if (on) box(grad(top, top + 40, "#ffce7a", "#ac4f45"), left, top, 24, 40);
      else box("#24314a", left, top, 24, 40);
      box(dark, left + 10, top, 3, 40);
      box(dark, left, top + 12, 24, 3);
      box("#4c394b", left - 7, top + 41, 38, 3);
      if (on) glow(left + 10, top + 23, 35, "#ff97391f");
    }
  }
  poly("#1d263c", -6, 2, w + 6, 2, w + 15, 60, -16, 60);
  for (let r = 0; r < 4; r++) {
    for (let a = max(0, floor((-x - 30) / 26)); a < ceil(w / 26) && a * 26 < W - x + 24; a++) {
      let pos = a * 26 - 3 * r,
        b = (a + 1) * 26 - 3 * r,
        h = r * 13 + 2;
      if (a === ceil(w / 26) - 1) b = w + r * 3 + 4;
      const tone = rand(i * 109 + a * 55 + r * 4);
      poly(
        tone < 0.18 ? "#753c48" : tone < 0.52 ? "#543347" : "#432e44",
        pos,
        h,
        b,
        h,
        b - 3,
        h + 11,
        pos + 6,
        h + 14,
        pos - 3,
        h + 10,
      );
      line("#a55d505c", 1.7, pos + 2, h + 9, pos + 9, h + 11, b - 5, h + 9);
    }
  }
  box(edge, -10, 53, w + 22, 10);
  for (let a = 4; a < w && a < 3000; a += 32) box(edge, a, 59, 6, 9);
  box("#151e2f", -5, 1, w + 10, 8);
  box("#fbc771", -5, -2, w + 10, 4);
  box("#af5941", -7, 2, w + 14, 3);
  for (let a = 0; a < 14; a++) {
    let p = a < 7 ? a * 4 : w - (a - 6) * 4,
      m = rand(a + i * 5);
    poly(a % 2 ? "#723b44" : "#303042", p, 0, p - 1 - m * 7, -5 - m * 12, p + 3, 1);
    if (m > 0.71) oval("#ffbf56", p - m * 7, -5 - m * 12, 2);
  }
  pop();
}
function breeze(sx, b, top) {
  if (sx > W + 80 || sx + b < -100) return;
  const gg = grad(top, 489, "#fffdce00", "#ffffd09c", "#fffec938");
  box(gg, sx, top, b, 498 - top);
  for (let i = 0; i < 18; i++) {
    const h = 475 - top,
      k = (i * 29 + t * 85) % h,
      y = 475 - k,
      x = sx + rand(i) * b + 13 * sin(y / 35 + i);
    c.globalAlpha = 0.9 * sin((PI * k) / h);
    line("#fffde6", 1.6, x, y, x + sin(t + i) * 5, y + 16, x + 6 * sin(t + i), y + 30);
    if (i % 2 === 0) line("#fffde5", 2, x - 6, y + 8, x, y, x + 6, y + 8);
    else poly("#ffefc0", x, y, x + 10, y - 4, x + 18, y, x + 8, y + 7);
    c.globalAlpha = 1;
  }
}
function extras() {
  for (let i = 0; i < 60; i++) {
    const xx = ((rand(i + 31) * 6000 + 6000 - cam * 0.71 + (reduced ? 0 : t * 17)) % 6000) - 80;
    if (xx > W + 5) continue;
    const y = 185 + rand(44 + i) * 319 + 12 * sin(t + xx);
    oval("#fff2a9c7", xx, y, 2 + rand(i), 1, xx);
  }
  for (let j = 0; j < 3; j++) {
    let [x, y] = boats[j];
    x -= cam;
    y += sin(t * 2.7 + j) * 5;
    if (x > W + 90 || x < -90 || taken[j]) continue;
    glow(x, y, 49, "#fff4aaee");
    at(x, y);
    c.strokeStyle = "#9d563dc4";
    c.lineWidth = 1;
    c.beginPath();
    c.arc(0, 0, 27, 0, tau);
    c.stroke();
    oval("#cb653dcc", 0, 0, 23);
    boat(0, 2, 0.96, 0.06 * sin(t * 3));
    for (let k = 0; k < 3; k++)
      star(31 * cos(t * 0.7 + k * 2), 31 * sin(t * 0.7 + k * 2), 4 + sin(t * 3 + k), "#fffddd");
    pop();
  }
}
function render() {
  c = ctx;
  at(0, shift);
  sky();
  for (const [x, w, y] of gusts) breeze(x - cam, w, y);
  roofs.forEach(([x, y, w], i) => roof(x - cam, y, w, i));
  extras();
  if (p.land >= 0) oval("#13172e80", p.x - cam, p.y + 2, 23, 3);
  for (let a of bits) {
    at(a.x - cam, a.y, a.r, a.age * 4 + a.vx);
    c.globalAlpha = max(0, 1 - a.age / a.life);
    poly(a.col, -1, -0.2, 0.6, -0.5, 1, 0.45, -0.7, 0.1);
    pop();
  }
  fox(
    p.x - cam,
    p.y,
    1.09,
    p.dir,
    p.vx,
    p.land < 0,
    p.plane,
    p.plane ? clip(p.vy * 0.00095, -0.31, 0.11) : clip(p.vy * 0.00027, -0.13, 0.16),
    p.step,
  );
  pop();
}

function seaside(secret) {
  c = $("drawing").getContext("2d");
  c.clearRect(0, 0, 760, 228);
  at(0, 0, 2);
  const ink = secret ? "#31596b" : "#6f6170";
  c.beginPath();
  c.moveTo(4, 33);
  c.lineTo(40, 5);
  c.lineTo(315, 2);
  c.lineTo(376, 12);
  c.lineTo(366, 106);
  c.lineTo(35, 114);
  c.lineTo(10, 94);
  c.clip();
  box(grad(0, 64, "#f7bf8d", "#ffedbb"), 0, 0, 380, 70);
  oval("#ef7346", 259, 47, 32);
  for (let i = 0; i < 4; i++) {
    const x = i * 23 + 123,
      y = 17 + rand(i + 7) * 23;
    line(ink, 1.4, x - 7, y - 3, x, y + 1, x + 6, y - 3);
  }
  box(grad(54, 114, secret ? "#74aaac" : "#bc9c94", ink), 0, 54, 380, 64);
  for (let j = 0; j < 86; j++) {
    let x = rand(j + 67) * 380,
      y = 55 + rand(j) * 60;
    box(abs(x - 254) < 36 ? "#ffeb9c" : "#fff7df88", x, y, 7 + rand(j) * 24, 1.4);
  }
  poly("#293950", 0, 70, 69, 80, 114, 82, 158, 101, 186, 117, 0, 117);
  fox(89, 82, 1.08, 1, 0, false, false, 0, 0);
  if (secret) {
    boat(201, 85, 0.64, 0.02);
    boat(260, 67, 0.45, -0.08);
    boat(322, 92, 0.87, 0.15);
    for (let x of [123, 247]) {
      poly("#64322412", x - 9, 115, x, 0, x + 10, 115);
      line("#fff6d8bf", 1.6, x, 0, x + 1, 115);
    }
  }
  pop();
  c = ctx;
}
