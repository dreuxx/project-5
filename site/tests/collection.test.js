import test from "node:test";
import assert from "node:assert/strict";
import { groupByStructure } from "../src/utils/groupByStructure.js";

test("deleting the newest view restores the previous saved chain and angle", () => {
  const first = { linkedStructure: { id: "1GRZ" }, chainId: "A", rotation: 0 };
  const other = {
    linkedStructure: { id: "1EHZ" },
    chainId: "A",
    rotation: -30,
  };
  const last = { ...first, chainId: "B", rotation: 90 };
  assert.deepEqual(groupByStructure([first, other, last]), [
    { code: "1EHZ", count: 1, latest: other },
    { code: "1GRZ", count: 2, latest: last },
  ]);
  assert.equal(groupByStructure([first, other])[1].latest, first);
});
