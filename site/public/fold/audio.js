"use strict";
let audioCtx,
  master,
  nextBeat = 0,
  beat = 0;
function audio() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio || !book.sound) return;
  if (!audioCtx) {
    audioCtx = new Audio();
    master = audioCtx.createGain();
    master.connect(audioCtx.destination);
  }
  if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
  master.gain.value = 0.7;
}
function note(hz, delay = 0, length = 0.46, vol = 0.04, wave = "sine") {
  if (!book.sound || !audioCtx || audioCtx.state !== "running") return;
  const at = audioCtx.currentTime + delay;
  const osc = audioCtx.createOscillator(),
    env = audioCtx.createGain();
  osc.type = wave;
  osc.frequency.value = hz;
  env.gain.setValueAtTime(0, at);
  env.gain.linearRampToValueAtTime(vol, at + 0.025);
  env.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(env).connect(master);
  osc.start(at);
  osc.stop(at + length + 0.02);
}
function chime(seq) {
  seq.forEach((v, i) => note(v, i * 0.102, 0.69, 0.048));
}
const tunes = [
  [0, 7, 12, 16, 14, 7, 4, 2],
  [0, 4, 7, 9, 12, 7, 16, 14],
  [0, 3, 7, 10, 14, 7, 12, 5],
  [0, 7, 3, 12, 10, 7, 2, 3],
  [0, 7, 14, 16, 19, 12, 9, 7],
];
function music(s) {
  if (!audioCtx || !book.sound || mode !== "play" || audioCtx.currentTime < nextBeat) return;
  const beatTime = s.boss ? 0.24 : [0.44, 0.34, 0.48, 0.31, 0.45][s.world];
  nextBeat = audioCtx.currentTime + beatTime;
  const chord = Math.floor(beat / 8) % 4,
    root = [147, 165, 131, 147, 175][s.world] * 2 ** ([0, -5, -2, -5][chord] / 12);
  if (beat % 4 === 0) note(root, 0, beatTime * 7, 0.048);
  if (beat % 2 === 0 || s.boss || beat % 7 === 0) {
    const step = tunes[s.world][(beat + chord) % 8];
    note(root * 2 * 2 ** (step / 12), 0, beatTime * 3.5, 0.022, "triangle");
  }
  beat = (beat + 1) % 32;
}
