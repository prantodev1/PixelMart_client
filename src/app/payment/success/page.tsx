"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Printer, XCircle } from "lucide-react";
import { toast } from "sonner";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { PublicShell } from "@/components/layout/PublicShell";
import { PaymentReceipt } from "@/components/payment/PaymentReceipt";
import { Button, Card, PageLoader } from "@/components/ui/primitives";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { apiFetch, ApiError, downloadPurchasedAsset } from "@/lib/api";
import type { Order, OrderItem } from "@/types";

function PaymentSuccessContent() {
  const params = useSearchParams();
  const sessionId = params.get("session_id") || "";
  const orderId = params.get("order_id") || "";
  const { clearCart } = useCart();
  const { user } = useAuth();

  const [order, setOrder] = useState<Order | null>(null);
  const [verifying, setVerifying] = useState(Boolean(sessionId && orderId));
  const [error, setError] = useState<string | null>(
    !sessionId || !orderId
      ? "Missing Stripe session or order verification parameters."
      : null
  );

  useEffect(() => {
    if (!sessionId || !orderId) {
      return;
    }

    let active = true;
    async function verify() {
      try {
        const res = await apiFetch<{ success: boolean; data: Order }>(
          "/api/orders/verify-payment",
          {
            method: "POST",
            requireAuth: true,
            body: JSON.stringify({ sessionId, orderId }),
          }
        );
        if (!active) return;
        setOrder(res.data);
        clearCart();
        toast.success("Payment verified! Your digital downloads are unlocked.");
      } catch (err) {
        if (!active) return;
        setError(
          err instanceof ApiError ? err.message : "Payment verification failed."
        );
      } finally {
        if (active) setVerifying(false);
      }
    }

    void verify();
    return () => {
      active = false;
    };
  }, [sessionId, orderId, clearCart]);

  const handleDownload = async (item: OrderItem) => {
    if (!order) return;
    try {
      await downloadPurchasedAsset(order._id, item.productId, item.title);
      toast.success(`Downloading ${item.title}...`);
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Download failed.");
    }
  };

  if (verifying) {
    return <PageLoader label="Verifying payment with Stripe..." />;
  }

  if (error || !order) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <Card className="p-8">
          <XCircle className="mx-auto h-12 w-12 text-rose-600" />
          <h1 className="mt-4 text-2xl font-bold text-slate-950">
            Payment Verification Failed
          </h1>
          <p className="mt-2 text-sm text-slate-600">{error}</p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/checkout">
              <Button variant="primary">Retry Checkout</Button>
            </Link>
            <Link href="/dashboard/buyer/purchases">
              <Button variant="outline">My Purchases</Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/dashboard/buyer/purchases"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-slate-950"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to My Purchases
        </Link>
        <Button
          type="button"
          onClick={() => window.print()}
          className="bg-sky-500 text-white shadow-sm hover:bg-sky-600"
        >
          <Printer className="h-4 w-4" />
          Save / Print PDF Invoice
        </Button>
      </div>

      <PaymentReceipt
        order={order}
        buyerPhone={user?.phone}
        onDownload={handleDownload}
      />

      <div className="mt-8 flex flex-wrap justify-center gap-3 print:hidden">
        <Link href="/dashboard/buyer/purchases">
          <Button variant="primary">View My Purchases</Button>
        </Link>
        <Link href="/products">
          <Button variant="outline">Continue Exploring</Button>
        </Link>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <PublicShell>
      <AuthGuard>
        <Suspense fallback={<PageLoader label="Loading order verification..." />}>
          <PaymentSuccessContent />
        </Suspense>
      </AuthGuard>
    </PublicShell>
  );
}
