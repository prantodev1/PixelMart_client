import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Product Details | PixelMart" },
  description: "View product details, previews, pricing, creator information, and verified customer reviews on PixelMart.",
};

export default function ProductDetailsLayout({ children }: { children: ReactNode }) {
  return children;
}
