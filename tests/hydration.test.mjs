import assert from "node:assert/strict";
import test from "node:test";
import { hydrationForWeight } from "../src/lib/hydration.ts";
test("reference Holliday-Segar estimates and 250 mL glasses", () => {
  assert.deepEqual(hydrationForWeight(15), { ml: 1250, glasses: 5 });
  assert.deepEqual(hydrationForWeight(70), { ml: 2500, glasses: 10 });
  assert.deepEqual(hydrationForWeight(10), { ml: 1000, glasses: 4 });
  assert.deepEqual(hydrationForWeight(20), { ml: 1500, glasses: 6 });
  assert.deepEqual(hydrationForWeight(0), null);
  assert.deepEqual(hydrationForWeight(201), null);
  assert.deepEqual(hydrationForWeight(NaN), null);
});
