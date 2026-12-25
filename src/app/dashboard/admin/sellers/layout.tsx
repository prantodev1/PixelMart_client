import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Seller Applications | PixelMart" },
  description: "Review and approve seller applications on PixelMart.",
};

export default function AdminSellersLayout({ children }: { children: ReactNode }) {
  return children;
}
