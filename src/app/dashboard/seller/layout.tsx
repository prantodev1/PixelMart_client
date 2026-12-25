import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Seller Dashboard | PixelMart" },
  description: "Monitor your PixelMart sales, earnings, product approvals, and creator performance.",
};

export default function SellerDashboardLayout({ children }: { children: ReactNode }) {
  return children;
}
