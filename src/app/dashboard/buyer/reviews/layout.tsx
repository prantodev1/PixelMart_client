import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "My Reviews | PixelMart" },
  description: "Manage reviews you have published for purchased digital products on PixelMart.",
};

export default function BuyerReviewsLayout({ children }: { children: ReactNode }) {
  return children;
}
