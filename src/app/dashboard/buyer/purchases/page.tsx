"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Download, Edit3, Eye, ShoppingBag, Star, X } from "lucide-react";
import { toast } from "sonner";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { ReviewComposerModal } from "@/components/marketplace/ReviewComposer";
import { PaymentReceipt } from "@/components/payment/PaymentReceipt";
import { Badge, Button, Card, EmptyState, PageLoader } from "@/components/ui/primitives";
import { useAuth } from "@/context/AuthContext";
import { apiFetch, ApiError, downloadPurchasedAsset } from "@/lib/api";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { BuyerReviewSummary, Order, OrderItem } from "@/types";

interface ReviewModalTarget {
  productId: string;
  productTitle: string;
  existingReview: BuyerReviewSummary | null;
}

export default function BuyerPurchasesPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [reviewTarget, setReviewTarget] = useState<ReviewModalTarget | null>(null);

  const fetchOrders = useCallback(async () => {
    const res = await apiFetch<{ success: boolean; data: Order[] }>(
      "/api/orders/my-purchases",
      { requireAuth: true }
    );
    return res.data;
  }, []);

  useEffect(() => {
    let active = true;
    fetchOrders()
      .then((data) => {
        if (active) setOrders(data);
      })
      .catch((err) => {
        if (active) {
          toast.error(err instanceof ApiError ? err.message : "Failed to load orders.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetchOrders]);

  const reloadOrders = async () => {
    try {
      const data = await fetchOrders();
      setOrders(data);
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Failed to refresh orders.");
    }
  };

  const handleDownload = async (orderId: string, productId: string, title: string) => {
    try {
      await downloadPurchasedAsset(orderId, productId, title);
      toast.success(`Downloading ${title}...`);
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Download failed.");
    }
  };

  const openReviewModal = (item: OrderItem) => {
    setReviewTarget({
      productId: item.productId,
      productTitle: item.title,
      existingReview: item.canEditReview ? item.existingReview ?? null : null,
    });
  };

  const selectedOrder = selectedOrderId
    ? orders.find((order) => order._id === selectedOrderId) ?? null
    : null;

  return (
    <DashboardShell
      role="buyer"
      title="My Purchases"
      subtitle="View order details, payment receipts, download your digital files, and review purchased assets."
    >
      {loading ? (
        <PageLoader label="Loading purchase history..." />
      ) : orders.length === 0 ? (
        <EmptyState
          icon={<ShoppingBag className="h-6 w-6" />}
          title="No purchases yet"
          description="You have not placed any orders yet. Discover digital templates and tools in the marketplace."
          action={
            <Link href="/products">
              <Button variant="primary">Explore Products</Button>
            </Link>
          }
        />
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-stone-200 bg-stone-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
                <tr>
                  <th className="px-5 py-3.5">Order ID</th>
                  <th className="px-5 py-3.5">Purchase Date</th>
                  <th className="px-5 py-3.5">Purchased Products</th>
                  <th className="px-5 py-3.5">Total Amount</th>
                  <th className="px-5 py-3.5">Payment Status</th>
                  <th className="px-5 py-3.5">Order Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {orders.map((order) => (
                  <tr key={order._id} className="hover:bg-stone-50/70">
                    <td className="px-5 py-4 font-semibold text-slate-950">
                      {order.orderNumber}
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="px-5 py-4">
                      <div className="space-y-2">
                        {order.items.map((item) => (
                          <div
                            key={item.productId}
                            className="flex flex-wrap items-center gap-2"
                          >
                            <Link
                              href={`/products/${item.productId}`}
                              className="font-medium text-slate-900 hover:text-indigo-600"
                            >
                              {item.title}
                            </Link>
                            {order.paymentStatus === "paid" && (
                              <>
                                <button
                                  type="button"
                                  onClick={() =>
                                    void handleDownload(
                                      order._id,
                                      item.productId,
                                      item.title
                                    )
                                  }
                                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
                                >
                                  <Download className="h-3 w-3" />
                                  Download
                                </button>
                                {item.canReview && (
                                  <button
                                    type="button"
                                    onClick={() => openReviewModal(item)}
                                    className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
                                  >
                                    <Star className="h-3 w-3" />
                                    Write Review
                                  </button>
                                )}
                                {item.canEditReview && (
                                  <button
                                    type="button"
                                    onClick={() => openReviewModal(item)}
                                    className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-stone-100"
                                  >
                                    <Edit3 className="h-3 w-3" />
                                    Edit Review
                                  </button>
                                )}
                                {item.existingReview?.isRemoved && (
                                  <Badge variant="rose">Review Removed</Badge>
                                )}
                              </>
                            )}
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-4 font-bold text-slate-950">
                      {formatCurrency(order.totalAmount)}
                    </td>
                    <td className="px-5 py-4">
                      <Badge
                        variant={
                          order.paymentStatus === "paid"
                            ? "emerald"
                            : order.paymentStatus === "pending"
                            ? "amber"
                            : "rose"
                        }
                        className="capitalize"
                      >
                        {order.paymentStatus}
                      </Badge>
                    </td>
                    <td className="px-5 py-4">
                      <Badge
                        variant={
                          order.orderStatus === "completed" ? "indigo" : "neutral"
                        }
                        className="capitalize"
                      >
                        {order.orderStatus}
                      </Badge>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedOrderId(order._id)}
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Details
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {selectedOrder && (
        <div className="fixed inset-0 z-40 flex items-start justify-center overflow-y-auto bg-slate-950/50 p-4 sm:items-center">
          <div className="relative w-full max-w-4xl">
            <button
              type="button"
              onClick={() => setSelectedOrderId(null)}
              aria-label="Close order details"
              className="absolute right-4 top-4 z-10 rounded-lg bg-white/90 p-1.5 text-slate-500 shadow-sm transition hover:bg-stone-100"
            >
              <X className="h-5 w-5" />
            </button>
            <PaymentReceipt
              order={selectedOrder}
              buyerPhone={user?.phone}
              onDownload={(item) =>
                void handleDownload(
                  selectedOrder._id,
                  item.productId,
                  item.title
                )
              }
              renderItemActions={(item) =>
                selectedOrder.paymentStatus === "paid" ? (
                  <>
                    {item.canReview && (
                      <button
                        type="button"
                        onClick={() => openReviewModal(item)}
                        className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
                      >
                        <Star className="h-3.5 w-3.5" />
                        Write Review
                      </button>
                    )}
                    {item.canEditReview && (
                      <button
                        type="button"
                        onClick={() => openReviewModal(item)}
                        className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-stone-100"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        Edit Review
                      </button>
                    )}
                    {item.existingReview?.isRemoved && (
                      <Badge variant="rose">Review Removed</Badge>
                    )}
                  </>
                ) : null
              }
            />
          </div>
        </div>
      )}

      {reviewTarget && (
        <ReviewComposerModal
          productId={reviewTarget.productId}
          productTitle={reviewTarget.productTitle}
          existingReview={reviewTarget.existingReview}
          onClose={() => setReviewTarget(null)}
          onSuccess={reloadOrders}
        />
      )}
    </DashboardShell>
  );
}
