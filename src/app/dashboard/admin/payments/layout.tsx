import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Payment Management | PixelMart" },
  description: "Audit Stripe transactions and payment validation records on PixelMart.",
};

export default function AdminPaymentsLayout({ children }: { children: ReactNode }) {
  return children;
}
