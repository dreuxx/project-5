import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";

function load(language = "es", storage = {}) {
  const env = vm.createContext({ navigator: { language }, localStorage: storage });
  for (const file of ["pages", "motion", "story", "journal"]) {
    const path = new URL("../public/fold/" + file + ".js", import.meta.url);
    vm.runInContext(readFileSync(path, "utf8"), env, { filename: file });
  }
  return vm.runInContext("({scene,stepGame,endingId,book,record,chapters,canSave})", env);
}

test("the map has a complete story and safe starts at all checkpoints", () => {
  const { scene, stepGame, chapters } = load();
  assert.equal(chapters.length, 30);
  for (let n = 0; n < 29; n++) {
    assert.ok(chapters[n].every((line) => line.trim()));
    for (let c = 0; c < 4; c++) {
      const s = scene(n, c);
      assert.ok(Number.isFinite(s.map.boat.x));
      for (let i = 0; i < 300; i++) stepGame(s, {});
      assert.equal(s.p.land, s.map.lanterns[c].idx);
      assert.equal(s.falls, 0);
    }
  }
});

test("a fall returns to the lantern and keeps the boat across a reload", () => {
  const storage = {
    getItem(key) {
      return this[key];
    },
    setItem(key, v) {
      this[key] = v;
    },
  };
  const { scene, stepGame, record } = load("es", storage);
  const s = scene(0, 2, true);
  record(s, { kind: "save" });
  record(s, { kind: "boat" });
  for (let step = 0; step < 300 && !s.falls; step++) stepGame(s, { right: true });
  assert.equal(s.falls, 1);
  assert.equal(s.p.land, s.map.lanterns[2].idx);
  const { book } = load("en", storage);
  assert.equal(book.checks[0], 2);
  assert.equal(book.boats.join(","), "0");
  assert.equal(book.spanish, true);
  assert.equal(
    load("en", {
      getItem() {
        throw Error("blocked");
      },
    }).canSave,
    false,
  );
});

test("the letter needs every world, not simply five boats", () => {
  const { endingId } = load();
  assert.equal(endingId([0, 1, 2, 3, 4]), 0);
  assert.equal(endingId([0, 6, 12, 18, 24]), 1);
  assert.equal(endingId(Array.from({ length: 29 }, (_, i) => i)), 2);
});

test("dash unlocks in the storm and a double jump starts in the forest", () => {
  const { scene, stepGame } = load();
  for (const n of [11, 12, 17, 18]) {
    const s = scene(n);
    stepGame(s, { jump: true, jumpPressed: true });
    for (let i = 0; i < 50; i++) stepGame(s, { jump: true });
    stepGame(s, {});
    stepGame(s, { jump: true, jumpPressed: true });
    assert.equal(s.p.vy < -500, n >= 12);
    stepGame(s, { dashPressed: true });
    assert.equal(s.p.dash > 0, n >= 18);
  }
});
