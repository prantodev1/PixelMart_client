import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Order Management | PixelMart" },
  description: "Monitor PixelMart orders and Stripe-verified payment statuses.",
};

export default function AdminOrdersLayout({ children }: { children: ReactNode }) {
  return children;
}
