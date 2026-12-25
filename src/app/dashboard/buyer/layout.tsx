import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Buyer Dashboard | PixelMart" },
  description: "Track your purchases, downloads, and reviews from your PixelMart buyer dashboard.",
};

export default function BuyerDashboardLayout({ children }: { children: ReactNode }) {
  return children;
}
