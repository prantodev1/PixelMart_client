export const AUDIT_ACTION_OPTIONS = [
  { value: "user.role_changed", label: "User role changed" },
  { value: "user.status_changed", label: "User status changed" },
  { value: "seller_application.approved", label: "Seller application approved" },
  { value: "seller_application.rejected", label: "Seller application rejected" },
  { value: "product.status_changed", label: "Product status changed" },
  { value: "product.archived", label: "Product archived" },
  { value: "product.deleted", label: "Product deleted" },
  { value: "review.removed", label: "Review removed" },
  { value: "orders.exported", label: "Orders exported" },
] as const;

export const AUDIT_TARGET_TYPE_OPTIONS = [
  { value: "user", label: "User" },
  { value: "seller_application", label: "Seller application" },
  { value: "product", label: "Product" },
  { value: "review", label: "Review" },
  { value: "order", label: "Order" },
] as const;

export type AuditCategory = "user" | "seller" | "product" | "review" | "order" | "other";

const ACTION_LABELS: Record<string, string> = Object.fromEntries(
  AUDIT_ACTION_OPTIONS.map((option) => [option.value, option.label])
);

/** Converts a stored audit action key into a readable label, even for future actions. */
export function formatAuditAction(action: string): string {
  const known = ACTION_LABELS[action];
  if (known) return known;
  const words = action.replace(/[._-]+/g, " ").trim();
  if (!words) return "Admin action";
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export function getAuditCategory(action: string, targetType?: string): AuditCategory {
  const prefix = action.split(".")[0];
  if (prefix === "user") return "user";
  if (prefix === "seller" || action.startsWith("seller_")) return "seller";
  if (prefix === "product") return "product";
  if (prefix === "review") return "review";
  if (prefix === "orders" || prefix === "order" || targetType === "order") return "order";
  if (targetType === "user") return "user";
  if (targetType === "seller_application") return "seller";
  if (targetType === "product") return "product";
  if (targetType === "review") return "review";
  return "other";
}

export interface AuditMetadataRow {
  label: string;
  value: string;
}

function humanizeKey(key: string): string {
  return key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

/** Flattens audit metadata into safe, human-readable label/value pairs for display. */
export function formatAuditMetadata(
  metadata?: Record<string, unknown> | null
): AuditMetadataRow[] {
  if (!metadata || typeof metadata !== "object") return [];
  return Object.entries(metadata)
    .filter(([, value]) => value !== undefined && value !== null && value !== "")
    .map(([key, value]) => ({
      label: humanizeKey(key),
      value:
        typeof value === "string" || typeof value === "number" || typeof value === "boolean"
          ? String(value)
          : JSON.stringify(value),
    }));
}

export interface AuditLogsQueryParams {
  search?: string;
  action?: string;
  targetType?: string;
  page?: number;
  limit?: number;
}

export const DEFAULT_AUDIT_LOGS_PAGE_SIZE = 20;

/** Builds the audit-log query string while omitting empty filters and unsafe pages. */
export function buildAuditLogsQueryString(params: AuditLogsQueryParams): string {
  const qs = new URLSearchParams();
  const search = params.search?.trim();
  if (search) qs.set("search", search);
  if (params.action && params.action !== "all") qs.set("action", params.action);
  if (params.targetType && params.targetType !== "all") {
    qs.set("targetType", params.targetType);
  }
  const page =
    typeof params.page === "number" && Number.isFinite(params.page) && params.page >= 1
      ? Math.floor(params.page)
      : 1;
  const rawLimit =
    typeof params.limit === "number" && Number.isFinite(params.limit) && params.limit >= 1
      ? Math.floor(params.limit)
      : DEFAULT_AUDIT_LOGS_PAGE_SIZE;
  const limit = Math.min(rawLimit, 100);
  qs.set("page", String(page));
  qs.set("limit", String(limit));
  return qs.toString();
}

export function formatAuditTimestamp(value?: string | null): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}
