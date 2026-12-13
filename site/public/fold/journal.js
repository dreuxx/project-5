"use strict";
const saveName = "paperfox.sea.v2";
let canSave = true;
function readBook() {
  const first = {
    open: 0,
    current: 0,
    checks: {},
    boats: [],
    won: false,
    started: false,
    assist: false,
    sound: true,
    spanish,
  };
  let raw;
  try {
    raw = localStorage.getItem(saveName);
  } catch {
    canSave = false;
    return first;
  }
  if (!raw) return first;
  try {
    const data = JSON.parse(raw);
    const unlocked = Number.isInteger(data.open) ? limit(data.open, 0, finalPage) : 0;
    first.open = unlocked;
    first.current = Number.isInteger(data.current) ? limit(data.current, 0, unlocked) : 0;
    if (Array.isArray(data.boats))
      first.boats = [
        ...new Set(
          data.boats.filter((i) => Number.isInteger(i) && i >= 0 && i <= unlocked && i < finalPage),
        ),
      ];
    for (let n = 0; n <= unlocked; n++) {
      const check = data.checks?.[n];
      if (Number.isInteger(check)) first.checks[n] = limit(check, 0, n === finalPage ? 2 : 3);
    }
    for (const k of ["won", "started", "assist", "sound", "spanish"])
      if (typeof data[k] === "boolean") first[k] = data[k];
    if (first.open !== finalPage) first.won = false;
    first.started = first.started || unlocked > 0;
    return first;
  } catch {
    return first;
  }
}
const book = readBook();
spanish = book.spanish;
function save() {
  book.spanish = spanish;
  try {
    localStorage.setItem(saveName, JSON.stringify(book));
    canSave = true;
  } catch {
    canSave = false;
  }
}
function record(s, e) {
  if (e.kind === "boat" && !book.boats.includes(s.n)) book.boats.push(s.n);
  if (e.kind === "save") book.checks[s.n] = s.check;
  if (e.kind === "finish") {
    book.checks[s.n] = 0;
    book.current = Math.min(s.n + 1, finalPage);
    book.open = Math.max(book.open, book.current);
    if (s.boss) {
      book.won = true;
      book.current = finalPage;
    }
  }
  save();
}
