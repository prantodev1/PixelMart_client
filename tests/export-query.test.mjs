import assert from "node:assert/strict";
import test from "node:test";
import {
  buildAdminOrdersExportQueryString,
  buildAdminOrdersQueryString,
  getPaginationRange,
} from "../src/lib/pagination.ts";

test("buildAdminOrdersExportQueryString keeps only trimmed search and concrete status", () => {
  assert.equal(
    buildAdminOrdersExportQueryString({ search: "  buyer@example.com ", status: "paid" }),
    "search=buyer%40example.com&status=paid"
  );
  assert.equal(
    buildAdminOrdersExportQueryString({ search: "   ", status: "all" }),
    ""
  );
  assert.equal(
    buildAdminOrdersExportQueryString({ status: "pending" }),
    "status=pending"
  );
});

test("buildAdminOrdersExportQueryString omits pagination while list query includes it", () => {
  const exportQs = buildAdminOrdersExportQueryString({
    search: "order",
    status: "failed",
  });
  assert.equal(exportQs.includes("page="), false);
  assert.equal(exportQs.includes("limit="), false);

  const listQs = buildAdminOrdersQueryString({
    search: "order",
    status: "failed",
    page: 3,
    limit: 20,
  });
  assert.equal(listQs.includes("page=3"), true);
  assert.equal(listQs.includes("limit=20"), true);
  assert.equal(listQs.includes("status=failed"), true);
});

test("getPaginationRange keeps small totals complete and compacts large totals", () => {
  assert.deepEqual(getPaginationRange(1, 0), []);
  assert.deepEqual(getPaginationRange(1, 1), [1]);
  assert.deepEqual(getPaginationRange(3, 5), [1, 2, 3, 4, 5]);

  assert.deepEqual(getPaginationRange(1, 20), [1, 2, "ellipsis", 20]);
  assert.deepEqual(getPaginationRange(10, 20), [1, "ellipsis", 9, 10, 11, "ellipsis", 20]);
  assert.deepEqual(getPaginationRange(20, 20), [1, "ellipsis", 19, 20]);
  assert.deepEqual(getPaginationRange(10, 20, 2), [1, "ellipsis", 8, 9, 10, 11, 12, "ellipsis", 20]);
});

test("getPaginationRange clamps invalid pages and sibling counts", () => {
  assert.deepEqual(getPaginationRange(999, 12), [1, "ellipsis", 11, 12]);
  assert.deepEqual(getPaginationRange(-5, 12), [1, 2, "ellipsis", 12]);
  assert.deepEqual(getPaginationRange(Number.NaN, 12), [1, 2, "ellipsis", 12]);
  assert.deepEqual(getPaginationRange(5, 12, -2), [1, "ellipsis", 4, 5, 6, "ellipsis", 12]);
  assert.deepEqual(getPaginationRange(5, Number.NaN), []);
});
