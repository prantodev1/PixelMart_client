import assert from "node:assert/strict";
import test from "node:test";
import {
  MAX_COMPARE_ITEMS,
  normalizeCompareIds,
  removeCompareId,
  toggleCompareId,
} from "../src/lib/compare.ts";

test("normalizeCompareIds trims, deduplicates, and caps the list", () => {
  assert.deepEqual(normalizeCompareIds(null), []);
  assert.deepEqual(normalizeCompareIds("not-an-array"), []);
  assert.deepEqual(
    normalizeCompareIds([" a ", "a", "", 42, "b", "c", "d", "e", "f"]),
    ["a", "b", "c", "d"]
  );
  assert.equal(normalizeCompareIds(["a", "b", "c", "d", "e"]).length, MAX_COMPARE_ITEMS);
});

test("toggleCompareId adds, removes, and enforces the comparison limit", () => {
  assert.deepEqual(toggleCompareId([], "p1"), {
    ids: ["p1"],
    added: true,
    limitReached: false,
  });

  assert.deepEqual(toggleCompareId(["p1", "p2"], "p2"), {
    ids: ["p1"],
    added: false,
    limitReached: false,
  });

  assert.deepEqual(toggleCompareId(["p1", "p2", "p3", "p4"], "p5"), {
    ids: ["p1", "p2", "p3", "p4"],
    added: false,
    limitReached: true,
  });

  assert.deepEqual(toggleCompareId(["p1"], "   "), {
    ids: ["p1"],
    added: false,
    limitReached: false,
  });
});

test("toggleCompareId can add an item once another is removed", () => {
  const full = ["p1", "p2", "p3", "p4"];
  const removed = removeCompareId(full, "p2");
  assert.deepEqual(removed, ["p1", "p3", "p4"]);

  const added = toggleCompareId(removed, "p5");
  assert.deepEqual(added, {
    ids: ["p1", "p3", "p4", "p5"],
    added: true,
    limitReached: false,
  });
});

test("removeCompareId ignores unknown or duplicate IDs", () => {
  assert.deepEqual(removeCompareId(["p1", "p1", "p2"], "p1"), ["p2"]);
  assert.deepEqual(removeCompareId(["p1"], "missing"), ["p1"]);
});
