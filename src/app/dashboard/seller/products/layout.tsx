import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "My Products | PixelMart" },
  description: "Manage your digital product listings, approval statuses, and pricing on PixelMart.",
};

export default function SellerProductsLayout({ children }: { children: ReactNode }) {
  return children;
}
