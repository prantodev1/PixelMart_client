import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Compare Products | PixelMart" },
  description:
    "Compare up to four digital products side by side on price, format, file size, seller, rating, and sales.",
};

export default function CompareLayout({ children }: { children: ReactNode }) {
  return children;
}
