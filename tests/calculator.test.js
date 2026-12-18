import test from "node:test";
import assert from "node:assert/strict";
import { calculateTotal } from "../src/calculator.js";

test("Calculates total purchase price", () => {
  assert.equal(calculateTotal(10, 3), 30);
});

test("Handles zero quantity", () => {
  assert.equal(calculateTotal(10, 0), 0);
});
