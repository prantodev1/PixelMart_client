import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Secure Checkout | PixelMart" },
  description: "Review your cart and complete your purchase securely through Stripe on PixelMart.",
};

export default function CheckoutLayout({ children }: { children: ReactNode }) {
  return children;
}
