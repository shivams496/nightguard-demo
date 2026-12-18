import test from "node:test";
import assert from "node:assert/strict";
import { applyDiscount } from "../src/discount.js";

test("Applies percentage discount correctly", () => {
  assert.equal(applyDiscount(200, 10), 180);
});

test("Preserves price with zero discount", () => {
  assert.equal(applyDiscount(150, 0), 150);
});

test("Handles full discount", () => {
  assert.equal(applyDiscount(250, 100), 0);
});
