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
function citySky() {
  const dusk = clip((cam - 900) / 7700, 0, 1);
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
  const sun = W * 0.7 - cam * 0.009,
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
  c.globalAlpha = 1;
  town(0, 0.21, 365, "#ca7d70", "#ba6864", 43);
  for (const x of [114, 888, 1400, 1920, 2360, 3050, 3740, 4330, 5090]) {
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
  whale(184, 45, 0.34, 3);
  if (secret === 2) {
    fox(46, 78, 0.54, 1, 0, false, false, 0, 0);
    lighthouse(321, 57, 0.28);
    for (let i = 0; i < 10; i++) star(135 + rand(i) * 212, 11 + rand(i + 4) * 29, 3, "#fff9ce");
  }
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
function ridge(y, amp, speed, fill) {
  const pts = [-5, H];
  for (let x = -5; x < W + 36; x += 32) {
    const i = x + cam * speed;
    pts.push(x, y + amp * (sin(i * 0.012) + 0.45 * cos(i * 0.026) + 0.61 * cos(i * 0.007)));
  }
  poly(fill, ...pts, W + 40, H);
}
function crane(x, y, s, color = "#fff5d7") {
  at(x, y, s);
  poly(color, -22, -8, -7, -3, 0, -15, 5, 0, 29, -21, 12, 0, 7, 4, 0, 2, -3, 12, -5, 0, -12, -5);
  poly("#ac574181", 0, 2, 5, 0, 29, -21, 7, 4);
  poly("#bd7964a6", -7, -3, 0, -15, -1, 0);
  pop();
}
function flock(color) {
  for (let i = 0; i < 8; i++) {
    const u = reduced ? 0 : t * 9;
    crane(
      ((i * 73 + W * 0.64 + u - cam * 0.13 + 8400) % (W + 320)) - 100,
      87 + rand(i + 63) * 125 + sin(t + i) * 4,
      0.36 + rand(i) * 0.32,
      color,
    );
  }
}
function notebook() {
  box(grad(-shift, 497, "#fce2ae", "#ffedc6", "#f9d7a8"), 0, -shift, W, H);
  for (let y = -shift + 33; y < 590 + shift; y += 29) box("#6d859833", 0, y, W, 1.1);
  for (let x = 44 - ((cam * 0.28) % 810); x < W; x += 810) {
    box("#cc625849", x, -shift, 2, H);
    for (let i = -shift + 46; i < 590 + shift; i += 90) {
      oval("#a367553c", x - 25, i, 9, 10);
      oval("#86584649", x - 24, i - 1, 8, 9);
    }
  }
  const x = W * 0.7 - 30 * sin(cam * 0.002);
  for (let i = 0; i < 18; i++) {
    const a = (tau * i) / 18;
    line("#f4a43f", 2.5, x + 85 * cos(a), 166 + 85 * sin(a), x + 102 * cos(a), 166 + 102 * sin(a));
  }
  oval("#ffac4d", x, 166, 69);
  oval("#ffd057", x + 2, 163, 66);
  for (let i = 0; i < 6; i++)
    clouds(
      ((i * 387 - cam * 0.07 + 3900) % (W + 290)) - 139,
      112 + rand(i + 33) * 181,
      rand(i) * 0.8 + 0.43,
      "#fffdf0cc",
    );
  for (let i = 0; i < 3; i++) {
    const width = 280 + i * 51;
    for (let j = -1; j < W / width + 2; j++) {
      const x = j * width - ((cam * (0.09 + 0.055 * i)) % width),
        y = 269 + i * 55 + sin(j + floor((cam * (0.09 + 0.055 * i)) / width)) * 34;
      const k = width * 0.55;
      poly(["#8bc2b7", "#63a29b", "#54848b"][i], x - k, 520, x, y, x + k * 1.55, 520);
      poly("#35597d44", x, y, x + k * 1.55, 520, x + k * 0.33, 520);
      poly(
        "#fffcdd",
        x - k * 0.21,
        y + (520 - y) * 0.21,
        x,
        y,
        x + k * 0.37,
        y + (520 - y) * 0.24,
        x + k * 0.12,
        y + 26,
        x + k * 0.07,
        y + 47,
        x - 7,
        y + 23,
      );
    }
  }
  ridge(453, 23, 0.44, "#436071");
  ridge(489, 22, 0.57, "#303956");
  flock("#c34926");
}
function pine(x, y, s, ink) {
  at(x, y, s);
  box(ink, -4, -207, 8, 209);
  for (let i = 0; i < 4; i++) {
    const k = 31 + 12 * i,
      y = -243 + i * 42;
    poly(ink, 0, y, -k, y + 96, 0, y + 77, k, y + 96);
    poly("#14264729", 0, y, 0, y + 77, k, y + 96);
  }
  pop();
}
function forest() {
  box(grad(-shift, 557, "#143655", "#317581", "#8ec4a8", "#edd586"), 0, -shift, W, H);
  const x = W * 0.52;
  glow(x, 200, 256, "#fff59a8a");
  oval("#fff7c4", x, 200, 69);
  for (let j = 0; j < 3; j++) {
    const d = cam * (0.11 + 0.1 * j),
      ink = ["#386b73", "#245162", "#163945"][j];
    for (let i = floor(d / 105) - 1; i < (d + W) / 105 + 1; i++)
      pine(i * 105 - d, 510 + 28 * j, 0.9 + rand(i + 33 * j) * 0.82, ink);
    ridge(388 + j * 52, 32, 0.11 + j * 0.1, ink);
  }
  for (let i = 0; i < 9; i++) {
    const x = ((i * 304 - cam * 0.18 + 3600) % (W + 560)) - 190;
    poly("#fff9d310", x, -shift, x + 58, -shift, x - 130, 560 + shift, x - 280, 560 + shift);
  }
  for (let i = floor((cam * 0.47) / 370); i * 370 - cam * 0.47 < W + 130; i++) {
    const x = i * 370 - cam * 0.47 + 78;
    at(x, 0);
    poly(
      "#153144",
      -14,
      -shift - 10,
      21,
      -shift - 10,
      6,
      156,
      60,
      105,
      114,
      97,
      56,
      125,
      12,
      191,
      36,
      530,
      -33,
      530,
      -6,
      283,
      -30,
      208,
      -93,
      176,
      -39,
      187,
      -8,
      235,
    );
    for (let j = 0; j < 10; j++) {
      const X = rand(i + j * 37) * 290 - 145,
        y = rand(40 * i + j) * 80;
      poly(
        j % 2 ? "#20535c" : "#204454",
        X - 83,
        -shift,
        X + 76,
        -shift,
        X + 53,
        y + 68,
        X - 9,
        y + 80,
        X - 57,
        y + 49,
      );
    }
    const y = 146 + rand(i + 67) * 81;
    line("#20304b", 1.4, 71, 110, 71, y);
    glow(71, y, 54, "#ffcb53a8");
    poly("#ffb134", 71, y - 15, 81, y, 71, y + 17, 61, y);
    poly("#fff3b8", 71, y - 15, 81, y, 71, y + 17);
    pop();
  }
  for (let i = 0; i < 54; i++) {
    const x = (rand(i) * W * 2 + cam * 0.1 + t * 4) % W,
      y = rand(i + 99) * 450 + 14 * sin(t + i);
    oval("#ffe69c", x, y, 1 + rand(i + 92) * 1.7);
  }
}
function tempestSky() {
  box(grad(-shift, 568, "#172244", "#494075", "#bb79a5", "#ffbf92"), 0, -shift, W, H);
  for (let i = 0; i < 14; i++) {
    clouds(
      ((i * 389 + 4400 - cam * 0.14 + t * 7) % (W + 400)) - 160,
      34 + rand(i + 33) * 215,
      0.55 + rand(i) * 1.2,
      i % 2 ? "#30285685" : "#b282b046",
    );
  }
  ridge(311, 40, 0.11, "#675183");
  ridge(352, 35, 0.23, "#443762");
  town(4, 0.28, 396, "#342953", "#493765", 80);
  for (let i = 0; i < 6; i++) {
    let x = ((i * 414 + 6100 - cam * 0.32) % (W + 480)) - 140,
      y = 149 + rand(i + 78) * 145;
    box("#2b264d", x, y, 46, 430);
    poly("#2b264d", x - 15, y, x + 23, y - 97, x + 60, y);
    for (let j = 0; j < 6; j++) box("#ffa777", x + 18, y + 13 + j * 36, 9, 19);
    line("#ef999a9e", 1.4, x + 23, y - 111, x + 23, y - 40);
  }
  ridge(470, 21, 0.45, "#211e42");
  if (!reduced)
    for (let i = 0; i < 125; i++) {
      const x = rand(i) * W,
        y = ((rand(i + 1) * H + t * 398) % (H + 60)) - shift;
      line("#eef1ff4d", 1.3, x, y, x - 9, y + 23);
    }
}
function seaSky(cover = false) {
  box(grad(-shift, 443, "#25678b", "#80c6c4", "#ffe8b5", "#ff9b69"), 0, -shift, W, H);
  const x = W * (cover ? 0.77 : 0.64),
    y = cover ? 239 : 222;
  glow(x, y, 247, "#fff392bf");
  oval("#fff5bf", x, y, cover ? 110 : 79);
  for (let i = 0; i < 9; i++) {
    clouds(
      ((i * 410 + 4800 - cam * 0.088 + t * 3) % (W + 420)) - 200,
      72 + rand(i + 33) * 145,
      0.46 + rand(i) * 1.21,
      "#fff4d899",
    );
  }
  ridge(355, 35, 0.1, "#55838c");
  ridge(390, 32, 0.22, "#3e6179");
  const horizon = 404;
  box(grad(horizon, 595 + shift, "#83c2ba", "#286782", "#112546"), 0, horizon, W, H);
  for (let i = 0; i < 165; i++) {
    const xx = ((rand(i) * W * 2 + t * 6 + W * 16 - cam * 0.29) % (W + 50)) - 40,
      yy = horizon + rand(i + 163) * (200 + shift);
    box(abs(xx - x) < 81 ? "#ffecadbc" : "#caeee955", xx, yy, rand(200 + i) * 57 + 5, 1.7);
  }
  const lx = cover ? W * 0.82 : W * 0.78 - 120 * sin(cam * 0.002);
  if (!state.boss || cover) {
    poly(
      "#2b4356",
      lx - 153,
      426,
      lx - 80,
      391,
      lx - 32,
      358,
      lx + 28,
      359,
      lx + 50,
      380,
      lx + 121,
      408,
      lx + 194,
      429,
    );
    lighthouse(lx, 360, cover ? 1.21 : 0.87);
  }
  for (let i = 0; i < 3; i++) {
    const xx = ((rand(i + 28) * W + W * 24 - cam * 0.41 + t * 9) % (W + 136)) - 65;
    boat(xx, 423 + rand(i + 4) * 75, 0.85 + rand(i) * 0.7, 0.09 * sin(t + i));
  }
  flock("#36465a");
}
function whale(x, y, scale, phase = 0) {
  at(x, y, scale, sin(t * 1.8) * 0.045);
  for (let i = 0; i < 7; i++) {
    const k = (t * 0.65 + rand(i + 2)) % 1;
    oval("#241d43bb", 124 - i * 30, 15 + k * 67, 4 - 3 * k, 9 - 7 * k);
  }
  const ink = "#211d40";
  path(
    ink,
    "M-97 -5 C-93 -54 -45 -66 26 -39 Q108 -4 124 -57 Q138 -81 168 -73 Q165 -53 141 -43 Q172 -52 181 -24 Q151 -14 131 -35 C107 15 61 51 -25 42 Q-96 36 -97 -5",
  );
  path("#413361", "M-85 -23 Q-47 -74 47 -26 Q-21 -45 -85 -23");
  path("#302852", "M-25 14 Q11 11 19 62 Q-12 53 -25 14");
  line("#796080", 2.1, -95, 4, -72, 11, -39, 10);
  for (let i = 0; i < 6; i++) line("#796080", 1.45, -77 + i * 6, 12, -61 + i * 7, 27 + i * 2);
  const tone = phase === 2 ? "#ff946c" : "#ffcf75";
  glow(-41, -9, 22, tone + "99");
  oval(tone, -41, -9, 7);
  oval(ink, -40, -9, 2, 6);
  for (let i = 0; i < 3; i++) star(9 + i * 22, 0, 7, i < phase ? "#fff09b" : "#756391");
  for (let i = 0; i < 6; i++) oval(ink, 77 + 21 * i, -11 + 13 * sin(5 * t + i * 2), 4, 3);
  pop();
}
function deck(a, s) {
  const b = tileAt(a, s.time),
    x = b.x - cam,
    w = b.w,
    y = b.y,
    i = a.idx,
    kind = a.kind;
  if (x < -w - 28 || x > W + 28) return;
  const age = s.time - (s.leaves[i] ?? Infinity);
  if (age > 0.83 && !s.assist) return;
  at(x, y + (age > 0 && !s.assist ? sin(t * 43) * 3 : 0));
  const moving = ["raft", "lift", "tide"].includes(kind);
  if (kind === "leaf") {
    poly("#197d63", -9, 1, w * 0.68, -4, w + 6, 0, w * 0.56, 32, 35, 29);
    poly("#a3bc54", 0, 0, w, 0, w * 0.48, 17);
    line("#ffe894", 3, 0, 0, w * 0.58, 10, w, 0);
  } else if (moving || (s.boss && i > 0)) {
    poly("#263655", -4, 0, w + 6, 0, w - 19, 34, 20, 34);
    poly("#db7752", 0, 0, w * 0.55, 30, w, 0);
    poly("#ffe4a0", w * 0.55, 30, w, 0, w - 18, 30);
    if (moving) {
      at(w / 2, 14, 0.92, kind === "raft" ? 0 : PI / 2);
      line("#22304a", 3, -13, 0, 13, 0);
      line("#22304a", 3, -8, -5, -14, 0, -8, 5);
      line("#22304a", 3, 8, -5, 14, 0, 8, 5);
      pop();
    }
  } else {
    const color = ["#314470", "#392e4a", "#142f37", "#241e41", "#20324c"][s.world];
    const bottom = H + 30;
    box(grad(0, 230, color, "#101e32"), 0, 0, w, bottom);
    poly("#000b243f", w * 0.72, 0, w, 0, w, bottom, w * 0.72, bottom);
    if (s.world === 0) {
      for (let y = 30; y < bottom; y += 39) box("#aec5de33", 0, y, w, 1.5);
      box("#ec898a55", 26, 0, 1.4, bottom);
      for (let j = 0; j < 7; j++) oval("#101b33", 13, 22 + 38 * j, 5);
      if (i % 3 === 1) crane(w * 0.58, 63, 1.1, "#ffce86");
    } else if (s.world === 1 || s.world === 3) {
      for (let j = 15; j < w - 32; j += 51)
        for (let k = 39; k < 298; k += 60) {
          box("#141933", j - 4, k - 4, 31, 43);
          box(rand(i + j + k) > 0.45 ? "#ffbd6d" : "#364458", j, k, 23, 35);
          box("#241e3b", j + 10, k, 3, 35);
          box("#211d3a", j, k + 15, 23, 2);
        }
    } else {
      for (let j = 0; j < w - 16; j += 18) {
        poly(s.world === 2 ? "#337059" : "#487795", j, 0, j + 21, 0, j + 11, rand(i + j) * 55 + 8);
        line("#719a8c33", 2, j + 2, 20, j + 6, 114, j + 1, 181);
      }
    }
  }
  box("#202033", -5, 0, w + 10, 8);
  box(kind === "leaf" ? "#c6ef85" : "#ffe7ae", -4, -3, w + 8, 5);
  box(moving ? "#6cf0ed" : "#df7041", -4, 2, w + 8, 3);
  if (kind === "perch") star(w / 2, 17, 9, "#ffd34c");
  if (!s.boss && (kind === "lamp" || i === 0)) {
    const end = a.section === 4,
      lit = a.section <= s.check;
    const px = end ? w - 165 : 65;
    if (end) {
      line("#152f48", 8, px - 38, 0, px - 38, -97, px + 38, -97, px + 38, 0);
      poly("#ffb544", px - 48, -93, px, -126, px + 48, -93);
      box(grad(-97, 0, "#fffbabbc", "#ffd58a19"), px - 34, -92, 68, 91);
      line("#fff4ba", 4, px - 12, -68, px + 6, -49, px - 12, -30);
    } else {
      line("#343350", 4, px, -3, px, -71);
      glow(px, -76, lit ? 58 : 26, lit ? "#ffcc48c7" : "#fffbd660");
      poly("#30314d", px, -103, px + 18, -82, px, -58, px - 18, -82);
      poly(lit ? "#ffdb61" : "#fff9df", px, -98, px + 13, -82, px, -64, px - 13, -82);
      pennant(px, -59, 0.65, lit ? "#d34925" : "#2e7881");
    }
  }
  pop();
}
function column(x, y, on) {
  box(on ? "#251736ed" : "#ff744d55", x - 30, 36, 60, y - 36);
  for (let u of [-1, 1]) line(on ? "#ff557e" : "#f15530", 3, x + u * 28, 36, x + u * 28, y);
  for (let i = 0; i < 6; i++) {
    const v = 41 + ((i * 61 + t * 165) % (y - 65));
    line("#fff4ba", 3, x - 7, v, x, v + 8, x + 7, v);
  }
}
function dangers(s) {
  for (const a of s.map.obstacles) {
    const o = hazardAt(a, s.time),
      x = o.x - cam,
      y = o.y;
    if (x < -100 || x > W + 100 || s.shattered.has(a.tile.idx)) continue;
    if (a.kind === "gate") {
      box("#16132e", x - 11, -shift, 22, H);
      for (let j = -shift; j < H; j += 23)
        poly("#834985", x - 11, j, x + 11, j - 12, x + 11, j, x - 11, j + 12);
      oval("#111730", x, 285, 24);
      for (let i = 0; i < 2; i++)
        line("#ffcc64", 4, x - 11 + i * 10, 276, x - 3 + i * 10, 285, x - 11 + i * 10, 294);
    } else if (a.kind === "pool") {
      oval("#221a39", x, y - 2, 44, 7);
      for (let i = 0; i < 5; i++) {
        const h = x - 40 + i * 16;
        poly("#32183c", h, y, h + 8, y - 27, h + 16, y);
        poly("#ff6876", h + 4, y - 13, h + 8, y - 27, h + 12, y - 13);
      }
    } else if (a.kind === "ink") {
      for (let j = 0; j < 4; j++) oval("#21172f", x - 15 + j * 10, y + 13 + 2 * sin(t * 13 + j), 6, 4);
      oval("#21172f", x, y, 20, 18);
      poly("#21172f", x - 20, y - 1, x + 9, y - 31 + 3 * sin(t * 6), x + 14, y - 4);
      for (let u of [-1, 1]) oval("#ffe999", x + u * 7, y - 2, 3, 5);
    } else if (o.active || o.warning) column(x, y, o.active);
  }
  if (!s.boss && s.map.boat && !s.got) {
    const x = s.map.boat.x - cam,
      y = s.map.boat.y + 4 * sin(2.6 * t);
    if (x > -48 && x < W + 48) {
      glow(x, y, 62, "#fff78cea");
      oval("#a63823", x, y, 25);
      boat(x, y, 1, 0.1 * sin(t * 2));
      for (let j = 0; j < 3; j++) star(x + 35 * cos(t + 2.1 * j), y + 35 * sin(t + 2.1 * j), 5, "#fffaac");
    }
  }
  if (!s.boss) return;
  const whaleX = clip(550 - cam, 130, W - 150);
  whale(whaleX, 115 + 6 * sin(t * 2), 0.94, s.check);
  for (const d of s.drops) if (s.time >= d.start) column(d.x - cam, 451, s.time - d.start >= 1.12);
  if (s.shock) {
    const x = s.shock.x - cam;
    for (let i = 0; i < 8; i++) oval("#26183c", x + sin(t * 9 + i) * 7, 317 + i * 17, 18, 21);
    line("#ff7190", 3, x - 12, 317, x, 299, x + 12, 317);
  }
  if (s.finished) return;
  const b = bell(s),
    x = b.x - cam,
    y = b.y;
  if (x < 24 || x > W - 24) {
    at(clip(x, 30, W - 30), y, 1, x < 24 ? PI : 0);
    oval("#252744", 0, 0, 24);
    line("#ffdd67", 4, -5, -11, 7, 0, -5, 11);
    pop();
  } else {
    glow(x, y, 63, "#fff098d9");
    oval("#77412c", x, y + 10, 8);
    at(x, y, 1, 0.16 * sin(t * 5));
    path("#ed7924", "M-21 12L-15 5V-5A15 15 0 1 1 15 -5V5L21 12Z");
    poly("#ffe768", -21, 10, -15, 3, -12, -11, 2, -20, 4, 9);
    box("#ffea7d", -20, 9, 40, 4);
    star(12, -18, 9, "#fffdc6");
    pop();
  }
}
function camera(s) {
  return clip(s.p.x - W * (s.boss ? 0.47 : W < 755 ? 0.245 : 0.34), 0, max(0, s.map.width - W));
}
function render() {
  c = ctx;
  at(0, shift);
  const s = state,
    p = s.p;
  if (mode === "book") {
    seaSky(true);
    const xx = W * (W < 690 ? 0.54 : 0.72);
    poly(
      "#182f47",
      xx - 158,
      590 + shift,
      xx - 105,
      451,
      xx - 51,
      405,
      xx + 70,
      405,
      xx + 118,
      430,
      W,
      410,
      W,
      590 + shift,
    );
    poly("#335364", xx - 108, 451, xx - 51, 405, xx + 70, 405, xx + 18, 425);
    for (let i = 0; i < 8; i++)
      line("#204252", 3, xx + 93 + i * 5, 431, xx + 84 + i * 7, 401 - rand(i) * 37);
    fox(xx, 405, 1.95, 1, 0, false, false, 0, 0);
  } else {
    [notebook, citySky, forest, tempestSky, seaSky][s.world]();
    for (const a of s.map.winds) breeze(a.x - cam, a.w, a.top);
    for (const a of s.map.platforms) deck(a, s);
    dangers(s);
    if (p.land >= 0) oval("#13172e80", p.x - cam, p.y + 1, 23, 3);
    for (const a of bits) {
      at(a.x - cam, a.y, a.r, a.age * 4 + a.vx);
      c.globalAlpha = max(0, 1 - a.age / a.life);
      poly(a.col, -1, -0.2, 0.6, -0.5, 1, 0.45, -0.7, 0.1);
      pop();
    }
    if (p.dash > 0)
      for (let j = 1; j <= 6; j++)
        line("#ffea94", 3, p.x - cam, p.y - j * 5, p.x - cam - p.face * (120 - rand(j) * 46), p.y - j * 5);
    fox(
      p.x - cam,
      p.y,
      1.04,
      p.face,
      p.vx,
      p.land < 0,
      p.plane || p.dash > 0,
      clip(p.vy * 0.00042, -0.28, 0.23),
      p.step,
    );
  }
  pop();
}
