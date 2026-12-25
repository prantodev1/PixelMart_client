import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Review Management | PixelMart" },
  description: "Moderate customer reviews on PixelMart marketplace products.",
};

export default function AdminReviewsLayout({ children }: { children: ReactNode }) {
  return children;
}
