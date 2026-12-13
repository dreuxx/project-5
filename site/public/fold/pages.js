"use strict";
// Each group ends at a lantern. Read the symbols from left to right.
const routes = [
  // Notebook
  "aaaba ababa ababa bbaaa",
  "abcba acacb bcacb babca",
  "abaea cebca aebae eceba",
  "acibc aiaba biaie icibe",
  "abkac eckib bakie eikba",
  "caiekb abekia kicike bekiak",
  // Rooftops
  "acawb abwba wbiwa awcwa",
  "ambma imcma abmke ewmbi",
  "awjba wcjic bwjwk kjawb",
  "mwimc jmcia bjime mkjwi",
  "akwrb emrwa wimrb bjrwe",
  "jmwiak irjmbw kmrwje wimjkr",
  // Forest
  "abhac ahbhi ehmha chwhb",
  "afacb hfahi mifae fbfwa",
  "ahuba hucha wuhmi hfukb",
  "bmrhf eufhj fhijr muhrk",
  "fjuwb uehfm urmji hrwuf",
  "hrufjm kfuwhe mruhjk fhmuji",
  // Storm
  "abgab aigbh wgmkb hgjga",
  "aidba mdega afhdi dudwk",
  "gdrmh hmgdr wudfi dmjgk",
  "gmvha fwvdu urgvm hdmvg",
  "fvdgw djgui vmfgh ujrdv",
  "uvfmig jdfurv gmuhrd fdgviu",
  // Sea
  "aqmbh iqjqb qdufi gqwqu",
  "qvghu wqdur uifqg hfvqj",
  "qrjgq mgqvd qfuhr hqmvi",
  "fqgvj uvdrq hdmfg iqvgu",
  "hqgdvf ujmfqr dvugqj fqhgvu",
  "boss",
];
const finalPage = routes.length - 1;
const worldOf = (n) => Math.floor(n / 6);


// Height, width, gap, special feature
const tiles = {
  a: [408, 206, 100],
  b: [350, 178, 125],
  c: [390, 155, 176],
  e: [407, 245, 108, "ink"],
  i: [377, 225, 118, "pool"],
  k: [365, 166, 268],
  w: [328, 175, 376, "wind"],
  m: [363, 165, 154, "raft"],
  j: [390, 140, 220, "lift"],
  r: [362, 134, 245, "raft"],
  h: [245, 163, 136],
  u: [290, 148, 316],
  f: [367, 156, 171, "leaf"],
  g: [374, 180, 209, "gate"],
  d: [400, 216, 155, "storm"],
  v: [347, 156, 406, "rift"],
  q: [372, 166, 185, "tide"],
};
function buildPage(n) {
  const platforms = [],
    lanterns = [],
    obstacles = [],
    winds = [];
  if (n === finalPage) return makeArena();
  let x = 0;
  function add(y, w, gap = 0, kind = "", section = 0) {
    x += gap;
    const tile = { x, y, w, kind, section, idx: platforms.length };
    platforms.push(tile);
    if (kind === "wind") winds.push({ x: x - gap + 30, w: gap - 58, top: 182 });
    if (["pool", "ink", "gate", "storm"].includes(kind))
      obstacles.push({ x: kind === "gate" ? x - 88 : x + w / 2, y, kind, tile });
    x += w;
    return tile;
  }
  lanterns.push(add(408, 396));
  const groups = routes[n].split(" ");
  let boatSpot;
  for (let s = 0; s < groups.length; s++) {
    const chars = groups[s];
    for (const code of chars) {
      const [y, w, gap, kind] = tiles[code];
      add(y, w, gap, kind, s);
    }
    if (s === (n * 3 + 1) % 4) {
      const perch = add(380, 208, 122, "perch", s);
      boatSpot = { x: perch.x + 104, y: perch.y - (n < 12 ? 149 : 237), section: s };
    }
    lanterns.push(add(408, 346, 120, "lamp", s + 1));
  }
  return { platforms, lanterns, obstacles, winds, boat: boatSpot, width: x, goal: x - 165 };
}
function makeArena() {
  const platforms = [
    [0, 448, 1120],
    [110, 338, 185],
    [467, 345, 185],
    [825, 338, 185],
    [295, 228, 155],
    [672, 228, 155],
  ].map(([x, y, w], idx) => ({ x, y, w, idx, kind: "" }));
  return { platforms, lanterns: [platforms[0]], winds: [], obstacles: [], width: 1120, goal: 1020 };
}
function tileAt(a, time) {
  const wave = Math.sin(time * 1.7 + a.idx * 1.9);
  let dx = 0,
    dy = 0;
  if (a.kind === "raft") dx = wave * 55;
  if (a.kind === "lift") dy = wave * 60;
  if (a.kind === "tide") dy = 55 * Math.sin(time * 2.45 + a.idx);
  return { x: a.x + dx, y: a.y + dy, w: a.w };
}
function hazardAt(a, time) {
  const { kind, x, y, tile } = a,
    cycle = (time + tile.idx * 0.31) % 3;
  if (kind === "ink") return { x: x + Math.sin(time * 1.85 + tile.idx) * 53, y: y - 15, r: 17 };
  if (kind === "storm")
    return { x, y: y - 18, r: 32, warning: cycle < 0.86, active: cycle >= 0.86 && cycle < 1.34 };
  return { x, y };
}
