export const DEFAULT_ADMIN_ORDERS_PAGE_SIZE = 10;
export const MAX_ADMIN_ORDERS_PAGE_SIZE = 50;

export interface AdminOrdersQueryParams {
  search?: string;
  status?: string;
  page?: number;
  limit?: number;
}

/**
 * Normalizes page and limit bounds and serializes Admin Orders query parameters.
 */
export function buildAdminOrdersQueryString(
  params: AdminOrdersQueryParams
): string {
  const qs = new URLSearchParams();
  const trimmedSearch = params.search?.trim();
  if (trimmedSearch) {
    qs.set("search", trimmedSearch);
  }
  if (params.status && params.status !== "all") {
    qs.set("status", params.status);
  }

  const safePage =
    typeof params.page === "number" && Number.isFinite(params.page) && params.page >= 1
      ? Math.floor(params.page)
      : 1;
  const rawLimit =
    typeof params.limit === "number" && Number.isFinite(params.limit) && params.limit >= 1
      ? Math.floor(params.limit)
      : DEFAULT_ADMIN_ORDERS_PAGE_SIZE;
  const safeLimit = Math.min(rawLimit, MAX_ADMIN_ORDERS_PAGE_SIZE);

  qs.set("page", String(safePage));
  qs.set("limit", String(safeLimit));
  return qs.toString();
}

/**
 * Serializes the search and status filters used by the admin orders CSV
 * export endpoint. Pagination parameters are intentionally omitted because
 * the server exports all matching orders (up to its safety cap).
 */
export function buildAdminOrdersExportQueryString(
  params: Pick<AdminOrdersQueryParams, "search" | "status">
): string {
  const qs = new URLSearchParams();
  const trimmedSearch = params.search?.trim();
  if (trimmedSearch) {
    qs.set("search", trimmedSearch);
  }
  if (params.status && params.status !== "all") {
    qs.set("status", params.status);
  }
  return qs.toString();
}

export type PaginationItem = number | "ellipsis";

/**
 * Builds a compact, bounded page list for large result sets. Small totals are
 * returned in full; larger totals keep the first/last pages, the current page,
 * and up to `siblingCount` neighbors on each side, separated by ellipses.
 */
export function getPaginationRange(
  currentPage: number,
  totalPages: number,
  siblingCount = 1
): PaginationItem[] {
  const safeTotal =
    Number.isFinite(totalPages) && totalPages >= 1 ? Math.floor(totalPages) : 0;
  if (safeTotal === 0) return [];
  if (safeTotal === 1) return [1];

  const safeCurrent = Number.isFinite(currentPage)
    ? Math.min(Math.max(Math.floor(currentPage), 1), safeTotal)
    : 1;
  const safeSiblings =
    Number.isFinite(siblingCount) && siblingCount >= 0
      ? Math.floor(siblingCount)
      : 1;

  const threshold = safeSiblings * 2 + 5;
  if (safeTotal <= threshold) {
    return Array.from({ length: safeTotal }, (_, index) => index + 1);
  }

  const start = Math.max(2, safeCurrent - safeSiblings);
  const end = Math.min(safeTotal - 1, safeCurrent + safeSiblings);
  const range: PaginationItem[] = [1];

  if (start > 2) range.push("ellipsis");
  for (let page = start; page <= end; page += 1) {
    range.push(page);
  }
  if (end < safeTotal - 1) range.push("ellipsis");
  range.push(safeTotal);

  return range;
}
