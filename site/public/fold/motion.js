"use strict";
const DT = 1 / 120;
const bellOrder = [
  [1, 2, 3],
  [4, 3, 1],
  [5, 1, 3],
];
const limit = (x, a, b) => Math.max(a, Math.min(x, b));
function spawnAt(s) {
  const a = s.map.lanterns[s.boss ? 0 : s.check];
  s.p = {
    x: s.boss ? 555 : a.x + 115,
    y: a.y,
    vx: 0,
    vy: 0,
    land: a.idx,
    face: 1,
    grace: 0.11,
    air: true,
    dash: 0,
    ready: true,
    step: 0,
    plane: false,
  };
  s.leaves = {};
  s.spawnTime = s.time;
  s.buffer = 0;
  s.drops = [];
  s.shock = null;
  s.nextDrop = s.time + 1.25;
  s.nextWave = s.time + 1.65;
  s.safe = 1.2;
}
function scene(n, check = 0, collected = false, assist = false) {
  const s = {
    map: buildPage(n),
    n,
    world: worldOf(n),
    boss: n === finalPage,
    check: limit(check, 0, n === finalPage ? 2 : 3),
    time: 0,
    got: collected,
    lit: 0,
    falls: 0,
    assist,
    finished: false,
    events: [],
    shattered: new Set(),
  };
  spawnAt(s);
  return s;
}
function signal(s, kind, x = s.p.x, y = s.p.y) {
  s.events.push({ kind, x, y });
}
function fall(s) {
  s.falls++;
  signal(s, "fall");
  spawnAt(s);
}
function strikes(p, x, y, w, h) {
  return p.x + 12 > x && p.x - 12 < x + w && p.y > y + 1 && p.y - 35 < y + h;
}
function hurt(s) {
  if (s.safe > 0 || s.p.dash > 0 || s.assist) return false;
  fall(s);
  return true;
}
function bell(s) {
  const idx = bellOrder[s.check][s.lit];
  const a = s.map.platforms[idx];
  return { x: a.x + a.w / 2, y: a.y - 40 };
}
function tempest(s) {
  const p = s.p;
  const target = bell(s);
  if (Math.hypot(p.x - target.x, p.y - 20 - target.y) < 39) {
    signal(s, "bell", target.x, target.y);
    s.lit++;
    if (s.lit === 3) {
      if (s.check === 2) {
        s.finished = true;
        signal(s, "finish");
        return;
      }
      s.check++;
      s.lit = 0;
      s.drops = [];
      s.shock = null;
      s.safe = 1.5;
      s.nextDrop = s.time + 0.85;
      s.nextWave = s.time + 0.75;
      signal(s, "save");
      return;
    }
  }
  if (s.time >= s.nextDrop) {
    const x = limit(p.x + limit(p.vx * (0.3 + s.check * 0.21), -170, 170), 38, 1082);
    s.drops.push({ x, start: s.time });
    if (s.check === 2) s.drops.push({ x: limit(p.x - p.face * 80, 40, 1080), start: s.time + 0.2 });
    s.nextDrop = s.time + [2.25, 1.9, 1.62][s.check];
  }
  s.drops = s.drops.filter((d) => s.time - d.start < 1.62);
  for (const d of s.drops) {
    const age = s.time - d.start;
    if (age >= 1.12 && strikes(p, d.x - 27, 100, 54, 352) && hurt(s)) return;
  }
  if (s.check > 0 && s.time > s.nextWave) {
    s.shock = { x: p.x < 560 ? 1120 : 0, v: p.x < 560 ? -250 : 250 };
    s.nextWave = s.time + 4.65;
  }
  if (s.shock) {
    s.shock.x += s.shock.v * DT;
    if (strikes(p, s.shock.x - 19, 301, 38, 148) && hurt(s)) return;
  }
}
function hazards(s, oldY) {
  const p = s.p;
  for (const a of s.map.obstacles) {
    if (Math.abs(p.x - a.x) > 155 || s.shattered.has(a.tile.idx)) continue;
    const o = hazardAt(a, s.time);
    if (a.kind === "ink" && strikes(p, o.x - 16, o.y - 16, 32, 32)) {
      if (p.dash > 0 || (oldY <= o.y - 12 && p.vy >= 0)) {
        s.shattered.add(a.tile.idx);
        if (!p.dash) {
          p.vy = -447;
          p.land = -1;
          p.air = p.ready = true;
          p.plane = false;
        }
        signal(s, "pop", o.x, o.y);
      } else if (hurt(s)) return;
    }
    if (a.kind === "pool" && strikes(p, o.x - 38, o.y - 18, 76, 18) && hurt(s)) return;
    if (a.kind === "storm" && o.active && strikes(p, o.x - 31, 42, 62, o.y - 42) && hurt(s)) return;
    if (a.kind === "gate" && strikes(p, o.x - 10, -200, 20, 760)) {
      if (p.dash > 0) {
        s.shattered.add(a.tile.idx);
        signal(s, "pop");
      } else if (hurt(s)) return;
    }
  }
}
function stepGame(s, k) {
  if (s.finished) return;
  const p = s.p,
    m = s.map,
    dt = DT;
  s.time += dt;
  s.safe -= dt;
  const dir = Number(!!k.right) - Number(!!k.left);
  const ground = p.land >= 0;
  if (ground) {
    const tile = m.platforms[p.land],
      now = tileAt(tile, s.time),
      before = tileAt(tile, s.time - dt);
    p.x += now.x - before.x;
    p.y = now.y;
    if ((s.leaves[p.land] ?? Infinity) < s.time - 0.83 && !s.assist) {
      p.land = -1;
    }
  }
  if (dir && p.dash <= 0) p.face = dir;
  p.grace = p.land >= 0 ? 0.115 : p.grace - dt;
  s.buffer = k.jumpPressed ? 0.14 : s.buffer - dt;
  if (k.dashPressed && s.world >= 3 && p.ready) {
    p.dash = 0.204;
    p.ready = false;
    p.vy = 0;
    p.plane = false;
    p.land = -1;
    p.grace = 0;
    signal(s, "dash");
  }
  if (p.dash > 0) {
    p.dash = Math.max(0, p.dash - dt);
    p.vx = p.face * 790;
  } else {
    const second = s.world >= 2 && p.air && p.grace <= 0;
    if (s.buffer > 0 && (p.grace > 0 || second)) {
      if (second) p.air = false;
      p.vy = -642;
      p.land = -1;
      p.plane = false;
      s.buffer = p.grace = 0;
      signal(s, second ? "double" : "jump");
    }
    if (!k.jump && p.vy < -295) p.vy = -295;
    p.plane = k.jump && p.land < 0 && (p.vy >= -60 || p.plane);
    const speed = p.plane ? 274 : 238;
    const a = dt * (p.land >= 0 ? 2500 : 1650);
    p.vx = limit(p.vx, -280, 280);
    p.vx += limit(dir * speed - p.vx, -a, a);
    const wind = m.winds.find((w) => p.x > w.x && p.x < w.x + w.w && p.y > w.top && p.y < 530);
    if (p.plane && wind) {
      p.vy += limit(-Math.min(232, (p.y - wind.top) * 5) - p.vy, -1800 * dt, 1800 * dt);
    } else p.vy = Math.min(p.plane ? 105 : 795, p.vy + dt * (p.plane ? 630 : 1540));
  }
  const oldY = p.y;
  p.x = limit(p.x + p.vx * dt, 24, m.width - 24);
  p.y += dt * p.vy;
  if (p.y < 60) {
    p.y = 60;
    p.vy = Math.max(0, p.vy);
  }
  const previous = p.land;
  p.land = -1;
  if (p.vy >= 0 && p.dash <= 0) {
    for (const a of m.platforms) {
      if (Math.abs(a.x - p.x) > a.w + 90) continue;
      if ((s.leaves[a.idx] ?? Infinity) < s.time - 0.83 && !s.assist) continue;
      const t = tileAt(a, s.time);
      if (p.x < t.x - 8 || p.x > t.x + t.w + 8) continue;
      if (oldY > tileAt(a, s.time - dt).y + 1.6 && previous !== a.idx) continue;
      if (p.y < t.y) continue;
      if (previous < 0 && p.vy > 80) signal(s, "land");
      p.land = a.idx;
      p.y = t.y;
      p.vy = 0;
      p.plane = false;
      p.air = p.ready = true;
      if (a.kind === "leaf") s.leaves[a.idx] ??= s.time;
      if (!s.boss && a.kind === "lamp" && a.section > s.check && a.section < 4) {
        s.check = a.section;
        signal(s, "save");
      }
      break;
    }
  }
  if (p.land >= 0) p.step += Math.abs(p.vx) * dt * 0.067;
  if (p.y > 548) {
    fall(s);
    return;
  }
  if (s.boss) {
    tempest(s);
    return;
  }
  hazards(s, oldY);
  const b = m.boat;
  if (!s.got && Math.hypot(p.x - b.x, p.y - 20 - b.y) < 40) {
    s.got = true;
    signal(s, "boat", b.x, b.y);
  }
  if (p.x >= m.goal && p.land === m.platforms.length - 1) {
    s.finished = true;
    signal(s, "finish");
  }
}
