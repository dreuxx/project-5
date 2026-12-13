import test from "node:test";
import assert from "node:assert/strict";
import { fetchRnaModel } from "../src/services/rnaModel.js";

test("the three included entries open without RCSB and have distinct folds", async (t) => {
  t.mock.method(globalThis, "fetch", () =>
    assert.fail("unexpected network call"),
  );
  const models = await Promise.all(
    ["1EHZ", "1TRA", "1GRZ"].map((id) => fetchRnaModel(id)),
  );
  assert.deepEqual(
    models.map((model) => model.chains.map((c) => c.points.length)),
    [[76], [76], [247, 247]],
  );
  assert.notDeepEqual(
    models[0].chains[0].points[0].position,
    models[1].chains[0].points[0].position,
  );
  assert.deepEqual(
    models[2].chains.map((c) => c.id),
    ["A", "B"],
  );
});
