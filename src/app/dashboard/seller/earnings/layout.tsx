import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Earnings & Commission | PixelMart" },
  description: "Track your PixelMart earnings, 90% creator share, and 10% platform commission.",
};

export default function SellerEarningsLayout({ children }: { children: ReactNode }) {
  return children;
}
