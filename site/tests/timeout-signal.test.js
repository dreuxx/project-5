import test from "node:test";
import assert from "node:assert/strict";
import { setTimeout as wait } from "node:timers/promises";
import { timeoutSignal } from "../src/utils/timeoutSignal.js";

test("the signal aborts when the time runs out", async () => {
  const limit = timeoutSignal(20);
  assert.equal(limit.signal.aborted, false);
  await wait(40);
  assert.equal(limit.signal.aborted, true);
  assert.equal(limit.timedOut(), true);
  limit.done();
});

test("cancelling the request aborts it without counting as a timeout", () => {
  const caller = new AbortController();
  const limit = timeoutSignal(1000, caller.signal);
  caller.abort();
  assert.equal(limit.signal.aborted, true);
  assert.equal(limit.timedOut(), false);
  limit.done();
});

test("an already cancelled request starts aborted", () => {
  const caller = new AbortController();
  caller.abort();
  const limit = timeoutSignal(1000, caller.signal);
  assert.equal(limit.signal.aborted, true);
  limit.done();
});

test("done() stops the timer once the answer has arrived", async () => {
  const limit = timeoutSignal(20);
  limit.done();
  await wait(40);
  assert.equal(limit.signal.aborted, false);
});
