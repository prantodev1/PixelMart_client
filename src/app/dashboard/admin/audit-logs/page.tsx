"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Package,
  ReceiptText,
  RefreshCw,
  ScrollText,
  Search,
  ShieldAlert,
  Store,
  UserCog,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  PageLoader,
  Select,
} from "@/components/ui/primitives";
import { apiFetch, ApiError } from "@/lib/api";
import {
  AUDIT_ACTION_OPTIONS,
  AUDIT_TARGET_TYPE_OPTIONS,
  buildAuditLogsQueryString,
  formatAuditAction,
  formatAuditMetadata,
  formatAuditTimestamp,
  getAuditCategory,
  type AuditCategory,
} from "@/lib/audit";
import type { AdminAuditLog, PaginationMeta } from "@/types";

interface AuditLogsResponse {
  success: boolean;
  data: AdminAuditLog[];
  pagination: PaginationMeta;
}

const CATEGORY_STYLES: Record<
  AuditCategory,
  { icon: LucideIcon; iconClass: string; label: string }
> = {
  user: { icon: UserCog, iconClass: "bg-indigo-50 text-indigo-700", label: "User" },
  seller: { icon: Store, iconClass: "bg-emerald-50 text-emerald-700", label: "Seller" },
  product: { icon: Package, iconClass: "bg-sky-50 text-sky-700", label: "Product" },
  review: { icon: MessageSquare, iconClass: "bg-amber-50 text-amber-700", label: "Review" },
  order: { icon: ReceiptText, iconClass: "bg-violet-50 text-violet-700", label: "Order" },
  other: { icon: ShieldAlert, iconClass: "bg-stone-100 text-slate-700", label: "System" },
};

export default function AdminAuditLogsPage() {
  const [logs, setLogs] = useState<AdminAuditLog[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [searchInput, setSearchInput] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [actionFilter, setActionFilter] = useState("all");
  const [targetTypeFilter, setTargetTypeFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);

  const loadLogs = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const qs = buildAuditLogsQueryString({
        search: appliedSearch,
        action: actionFilter,
        targetType: targetTypeFilter,
        page,
      });
      const res = await apiFetch<AuditLogsResponse>(`/api/admin/audit-logs?${qs}`, {
        requireAuth: true,
      });
      setLogs(res.data);
      setPagination(res.pagination);
    } catch (error) {
      const message =
        error instanceof ApiError ? error.message : "Failed to load the audit trail.";
      setLoadError(message);
      setLogs([]);
      setPagination(null);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, [actionFilter, appliedSearch, page, targetTypeFilter]);

  useEffect(() => {
    void Promise.resolve().then(loadLogs);
  }, [loadLogs, reloadKey]);

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPage(1);
    setAppliedSearch(searchInput.trim());
    setReloadKey((count) => count + 1);
  };

  const clearFilters = () => {
    setSearchInput("");
    setAppliedSearch("");
    setActionFilter("all");
    setTargetTypeFilter("all");
    setPage(1);
  };

  const hasFilters =
    Boolean(appliedSearch) || actionFilter !== "all" || targetTypeFilter !== "all";

  return (
    <DashboardShell
      role="admin"
      title="Audit Trail"
      subtitle="A chronological record of administrative actions and moderation decisions."
    >
      <Card className="mb-6 p-4 sm:p-5">
        <form
          onSubmit={handleSearchSubmit}
          className="flex flex-col gap-3 lg:flex-row lg:items-center"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              aria-label="Search audit trail"
              placeholder="Search actor, target, order ID, or summary..."
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              className="pl-9"
            />
          </div>
          <Select
            aria-label="Filter by action"
            value={actionFilter}
            onChange={(event) => {
              setActionFilter(event.target.value);
              setPage(1);
            }}
            className="lg:w-60"
          >
            <option value="all">All Actions</option>
            {AUDIT_ACTION_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
          <Select
            aria-label="Filter by target type"
            value={targetTypeFilter}
            onChange={(event) => {
              setTargetTypeFilter(event.target.value);
              setPage(1);
            }}
            className="lg:w-48"
          >
            <option value="all">All Targets</option>
            {AUDIT_TARGET_TYPE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
          <div className="flex items-center gap-2">
            <Button type="submit" variant="primary">
              <Search className="h-4 w-4" />
              Apply
            </Button>
            {hasFilters && (
              <Button type="button" variant="ghost" onClick={clearFilters}>
                Clear
              </Button>
            )}
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="px-2.5"
              aria-label="Refresh audit trail"
              title="Refresh"
              onClick={() => setReloadKey((count) => count + 1)}
            >
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
        </form>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 pt-4 text-xs text-slate-600">
          <span>
            {pagination ? (
              <>
                Showing <span className="font-semibold text-slate-950">{logs.length}</span> of{" "}
                <span className="font-semibold text-slate-950">{pagination.totalCount}</span>{" "}
                recorded actions
              </>
            ) : (
              "Admin activity log"
            )}
          </span>
          <span>Audit entries are read-only and cannot be edited or deleted from the dashboard.</span>
        </div>
      </Card>

      {loading ? (
        <PageLoader label="Loading audit trail..." />
      ) : loadError ? (
        <EmptyState
          icon={<ShieldAlert className="h-6 w-6" />}
          title="Unable to load the audit trail"
          description={loadError}
          action={
            <Button variant="primary" onClick={() => setReloadKey((count) => count + 1)}>
              Try Again
            </Button>
          }
        />
      ) : logs.length === 0 ? (
        <EmptyState
          icon={<ScrollText className="h-6 w-6" />}
          title={hasFilters ? "No matching audit entries" : "No admin actions recorded yet"}
          description={
            hasFilters
              ? "Try a different keyword, action, or target type."
              : "Role changes, moderation decisions, and exports will appear here automatically."
          }
          action={
            hasFilters ? (
              <Button variant="outline" onClick={clearFilters}>
                Clear Filters
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="space-y-3">
          {logs.map((log) => {
            const category = getAuditCategory(log.action, log.targetType);
            const style = CATEGORY_STYLES[category];
            const Icon = style.icon;
            const metadataRows = formatAuditMetadata(log.metadata);

            return (
              <Card key={log._id} className="p-4 sm:p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${style.iconClass}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="neutral" className="capitalize">
                        {style.label}
                      </Badge>
                      <span className="text-xs font-semibold text-slate-700">
                        {formatAuditAction(log.action)}
                      </span>
                      <span className="text-xs text-slate-400" aria-hidden="true">
                        •
                      </span>
                      <time className="text-xs text-slate-500" dateTime={log.createdAt}>
                        {formatAuditTimestamp(log.createdAt)}
                      </time>
                    </div>

                    <p className="mt-2 text-sm font-medium text-slate-900">{log.summary}</p>

                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                      <span>
                        Actor:{" "}
                        <span className="font-medium text-slate-700">
                          {log.actorName || log.actorEmail}
                        </span>{" "}
                        ({log.actorEmail})
                      </span>
                      {log.targetLabel && (
                        <span>
                          Target:{" "}
                          <span className="font-medium text-slate-700">{log.targetLabel}</span>
                        </span>
                      )}
                    </div>

                    {(metadataRows.length > 0 || log.targetId || log.ipAddress) && (
                      <details className="group mt-3 text-xs text-slate-600">
                        <summary className="inline-flex cursor-pointer select-none items-center gap-1 font-semibold text-indigo-600 hover:text-indigo-800">
                          View details
                        </summary>
                        <div className="mt-2 grid gap-1.5 rounded-xl border border-stone-200 bg-stone-50 p-3 sm:grid-cols-2">
                          {metadataRows.map((row) => (
                            <div key={row.label} className="min-w-0">
                              <span className="font-semibold text-slate-700">{row.label}: </span>
                              <span className="break-words text-slate-600">{row.value}</span>
                            </div>
                          ))}
                          {log.targetId && (
                            <div className="min-w-0">
                              <span className="font-semibold text-slate-700">Target ID: </span>
                              <span className="break-all font-mono text-[11px] text-slate-600">
                                {log.targetId}
                              </span>
                            </div>
                          )}
                          {log.ipAddress && (
                            <div className="min-w-0">
                              <span className="font-semibold text-slate-700">IP address: </span>
                              <span className="font-mono text-[11px] text-slate-600">
                                {log.ipAddress}
                              </span>
                            </div>
                          )}
                        </div>
                      </details>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}

          {pagination && pagination.totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white px-4 py-3">
              <p className="text-xs text-slate-600">
                Page <span className="font-semibold text-slate-950">{pagination.currentPage}</span>{" "}
                of <span className="font-semibold text-slate-950">{pagination.totalPages}</span> (
                {pagination.pageSize} per page)
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={!pagination.hasPrevPage}
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={!pagination.hasNextPage}
                  onClick={() => setPage((current) => current + 1)}
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </DashboardShell>
  );
}
