import type { ReactNode } from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Order, OrderItem, PaymentSummary } from "@/types";

interface PaymentReceiptProps {
  order: Order;
  buyerPhone?: string;
  onDownload?: (item: OrderItem) => void;
  renderItemActions?: (item: OrderItem) => ReactNode;
  className?: string;
}

function getPayment(order: Order): PaymentSummary | null {
  return typeof order.paymentId === "object" && order.paymentId
    ? (order.paymentId as PaymentSummary)
    : null;
}

export function PaymentReceipt({
  order,
  buyerPhone,
  onDownload,
  renderItemActions,
  className,
}: PaymentReceiptProps) {
  const payment = getPayment(order);
  const isPaid = order.paymentStatus === "paid";
  const transactionId =
    payment?.stripePaymentIntentId ||
    payment?.transactionId ||
    order.stripeSessionId ||
    "—";
  const paidOn = formatDate(payment?.validatedAt || order.createdAt);

  const sellers = Array.from(
    new Map(
      order.items.map((item) => [
        item.sellerId,
        { id: item.sellerId, name: item.sellerName },
      ])
    ).values()
  );
  const primarySeller = sellers[0];

  const statusLabel =
    order.paymentStatus.charAt(0).toUpperCase() + order.paymentStatus.slice(1);

  return (
    <div
      className={`rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-10 print:border-0 print:shadow-none ${className ?? ""}`}
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-3xl font-extrabold tracking-tight text-slate-950">
            Pixel<span className="text-indigo-600">Mart</span>
          </p>
          <span
            className={`mt-3 inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold ${
              isPaid
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : order.paymentStatus === "pending"
                ? "border-amber-200 bg-amber-50 text-amber-800"
                : "border-rose-200 bg-rose-50 text-rose-700"
            }`}
          >
            {isPaid ? "Paid" : statusLabel}
          </span>
        </div>

        <div className="space-y-1 text-sm text-slate-600 sm:text-right">
          <p>
            <span className="font-semibold text-slate-900">Invoice #:</span>{" "}
            {order.orderNumber}
          </p>
          <p>
            <span className="font-semibold text-slate-900">Paid on:</span> {paidOn}
          </p>
          <p className="break-all">
            <span className="font-semibold text-slate-900">Transaction ID:</span>{" "}
            {transactionId}
          </p>
          <p className="break-all">
            <span className="font-semibold text-slate-900">Order ID:</span>{" "}
            {order._id}
          </p>
        </div>
      </div>

      <div className="my-7 border-t border-stone-200" />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-stone-200 bg-stone-50 p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Billed To
          </p>
          <p className="mt-2 text-base font-bold text-slate-950">
            {order.buyerName}
          </p>
          <div className="mt-2 space-y-1.5 text-sm text-slate-600">
            <p>Email: {order.buyerEmail}</p>
            {buyerPhone && <p>Phone: {buyerPhone}</p>}
          </div>
        </div>

        <div className="rounded-xl border border-stone-200 bg-stone-50 p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {sellers.length > 1 ? "Sellers" : "Seller"}
          </p>
          <p className="mt-2 text-base font-bold text-slate-950">
            {sellers.length > 1
              ? `${sellers.length} Sellers`
              : primarySeller?.name ?? "PixelMart Seller"}
          </p>
          <div className="mt-2 space-y-1.5 text-sm text-slate-600">
            {sellers.length > 1 && (
              <p>Sellers: {sellers.map((seller) => seller.name).join(", ")}</p>
            )}
            {sellers.length === 1 && primarySeller && (
              <p className="break-all">Seller ID: {primarySeller.id}</p>
            )}
            <p>
              Assets: {order.items.length}{" "}
              {order.items.length === 1 ? "digital item" : "digital items"}
            </p>
            <p>
              Delivery:{" "}
              {isPaid ? "Instant download unlocked" : "Unlocked after payment"}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead>
            <tr className="border-y border-stone-200 bg-stone-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <th className="px-4 py-3">Item</th>
              <th className="px-4 py-3">Seller</th>
              <th className="px-4 py-3">Purchased</th>
              <th className="px-4 py-3 text-right">Amount</th>
              {(onDownload || renderItemActions) && (
                <th className="px-4 py-3 text-right">Asset</th>
              )}
            </tr>
          </thead>
          <tbody>
            {order.items.map((item) => (
              <tr
                key={item.productId}
                className="border-b border-stone-100 last:border-0"
              >
                <td className="max-w-xs px-4 py-4 align-top">
                  <Link
                    href={`/products/${item.productId}`}
                    className="font-bold text-slate-950 hover:text-indigo-600"
                  >
                    {item.title}
                  </Link>
                  {item.quantity > 1 && (
                    <span className="ml-1 text-xs font-semibold text-slate-500">
                      ×{item.quantity}
                    </span>
                  )}
                  <p className="mt-1 text-xs text-slate-500">
                    {item.fileType} • {item.fileSizeLabel}
                  </p>
                </td>
                <td className="px-4 py-4 align-top text-slate-600">
                  {item.sellerName}
                </td>
                <td className="whitespace-nowrap px-4 py-4 align-top text-slate-600">
                  {formatDate(order.createdAt)}
                </td>
                <td className="whitespace-nowrap px-4 py-4 text-right align-top font-bold text-slate-950">
                  {formatCurrency(item.unitPrice * item.quantity)}
                </td>
                {(onDownload || renderItemActions) && (
                  <td className="px-4 py-4 text-right align-top">
                    <div className="flex flex-wrap items-center justify-end gap-2">
                      {isPaid && onDownload && (
                        <button
                          type="button"
                          onClick={() => onDownload(item)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-700 print:hidden"
                        >
                          <Download className="h-3.5 w-3.5" />
                          Download
                        </button>
                      )}
                      {renderItemActions?.(item)}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 flex justify-end">
        <div className="w-full space-y-2.5 rounded-xl border border-stone-200 bg-stone-50 p-5 text-sm sm:w-80">
          <div className="flex justify-between text-slate-600">
            <span>Subtotal</span>
            <span>{formatCurrency(order.subtotal)}</span>
          </div>
          {order.discountAmount > 0 && (
            <div className="flex justify-between text-slate-600">
              <span>Discount</span>
              <span>-{formatCurrency(order.discountAmount)}</span>
            </div>
          )}
          <div className="flex justify-between text-slate-600">
            <span>Payment</span>
            <span className={isPaid ? "font-semibold text-emerald-700" : "font-semibold"}>
              {isPaid ? "Paid" : statusLabel}
            </span>
          </div>
          <div className="flex justify-between border-t border-stone-200 pt-3 text-base font-extrabold text-indigo-600">
            <span>Total {isPaid ? "paid" : "amount"}</span>
            <span>{formatCurrency(order.totalAmount)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
