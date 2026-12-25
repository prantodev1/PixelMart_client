import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Sales History | PixelMart" },
  description: "Review verified sales and commission details for your PixelMart products.",
};

export default function SellerSalesLayout({ children }: { children: ReactNode }) {
  return children;
}
