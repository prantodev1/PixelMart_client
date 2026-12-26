import assert from "node:assert/strict";
import test from "node:test";
import {
  buildAdminOrdersExportQueryString,
  buildAdminOrdersQueryString,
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
