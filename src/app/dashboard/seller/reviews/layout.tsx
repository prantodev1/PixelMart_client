import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Product Reviews | PixelMart" },
  description: "Read customer reviews for your digital products on PixelMart.",
};

export default function SellerReviewsLayout({ children }: { children: ReactNode }) {
  return children;
}
