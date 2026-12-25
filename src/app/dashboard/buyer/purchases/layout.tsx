import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "My Purchases | PixelMart" },
  description: "View your PixelMart order history, download purchased assets, and manage reviews.",
};

export default function BuyerPurchasesLayout({ children }: { children: ReactNode }) {
  return children;
}
