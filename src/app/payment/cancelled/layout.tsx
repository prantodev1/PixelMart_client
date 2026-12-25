import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Payment Cancelled | PixelMart" },
  description: "Your PixelMart checkout was cancelled. Your cart is still available.",
};

export default function PaymentCancelledLayout({ children }: { children: ReactNode }) {
  return children;
}
