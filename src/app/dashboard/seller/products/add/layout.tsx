import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Add New Product | PixelMart" },
  description: "Upload a new digital product to PixelMart with previews, pricing, and a private asset file.",
};

export default function SellerAddProductLayout({ children }: { children: ReactNode }) {
  return children;
}
