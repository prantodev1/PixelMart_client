import assert from "node:assert/strict";
import test from "node:test";
import {
  DEFAULT_AUDIT_LOGS_PAGE_SIZE,
  buildAuditLogsQueryString,
  formatAuditAction,
  formatAuditMetadata,
  getAuditCategory,
} from "../src/lib/audit.ts";

test("formatAuditAction maps known actions and humanizes future action keys", () => {
  assert.equal(formatAuditAction("user.role_changed"), "User role changed");
  assert.equal(formatAuditAction("orders.exported"), "Orders exported");
  assert.equal(formatAuditAction("future.feature_enabled"), "Future feature enabled");
  assert.equal(formatAuditAction(""), "Admin action");
});

test("getAuditCategory derives categories from action or target type", () => {
  assert.equal(getAuditCategory("seller_application.approved"), "seller");
  assert.equal(getAuditCategory("product.deleted", "product"), "product");
  assert.equal(getAuditCategory("review.removed"), "review");
  assert.equal(getAuditCategory("orders.exported", "order"), "order");
  assert.equal(getAuditCategory("unknown.action", "product"), "product");
  assert.equal(getAuditCategory("mystery"), "other");
});

test("formatAuditMetadata flattens values and omits empty entries", () => {
  const rows = formatAuditMetadata({
    previousRole: "buyer",
    newRole: "seller",
    empty: "",
    nothing: null,
    nested: { a: 1 },
    enabled: false,
  });
  assert.deepEqual(rows, [
    { label: "Previous Role", value: "buyer" },
    { label: "New Role", value: "seller" },
    { label: "Nested", value: '{"a":1}' },
    { label: "Enabled", value: "false" },
  ]);
  assert.deepEqual(formatAuditMetadata(null), []);
});

test("buildAuditLogsQueryString omits empty filters and clamps page bounds", () => {
  const defaults = new URLSearchParams(buildAuditLogsQueryString({}));
  assert.equal(defaults.get("search"), null);
  assert.equal(defaults.get("action"), null);
  assert.equal(defaults.get("targetType"), null);
  assert.equal(defaults.get("page"), "1");
  assert.equal(defaults.get("limit"), String(DEFAULT_AUDIT_LOGS_PAGE_SIZE));

  const filtered = new URLSearchParams(
    buildAuditLogsQueryString({
      search: "  admin@example.com ",
      action: "user.status_changed",
      targetType: "user",
      page: 2.9,
      limit: 500,
    })
  );
  assert.equal(filtered.get("search"), "admin@example.com");
  assert.equal(filtered.get("action"), "user.status_changed");
  assert.equal(filtered.get("targetType"), "user");
  assert.equal(filtered.get("page"), "2");
  assert.equal(filtered.get("limit"), "100");

  const allFilters = new URLSearchParams(
    buildAuditLogsQueryString({ action: "all", targetType: "all", page: -4 })
  );
  assert.equal(allFilters.get("action"), null);
  assert.equal(allFilters.get("targetType"), null);
  assert.equal(allFilters.get("page"), "1");
});
