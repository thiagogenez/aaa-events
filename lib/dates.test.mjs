import assert from "node:assert/strict";
import test from "node:test";
import { dateParts, isUpcoming } from "./dates.mjs";

test("exact dates split on today", () => {
  assert.equal(isUpcoming("2026-12-02", "2026-12-02"), true);
  assert.equal(isUpcoming("2026-12-01", "2026-12-02"), false);
});

test("month-only dates stay upcoming through their month", () => {
  assert.equal(isUpcoming("2026-12", "2026-12-31"), true);
  assert.equal(isUpcoming("2026-11", "2026-12-01"), false);
});

test("date parts", () => {
  assert.deepEqual(dateParts("2027-01-16"), { year: "2027", month: "Jan", monthNum: "01", day: "16", weekday: "Sat" });
  assert.equal(dateParts("2027-01").day, null);
});
