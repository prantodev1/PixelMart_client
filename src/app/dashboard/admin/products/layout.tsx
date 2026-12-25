import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Product Management | PixelMart" },
  description: "Approve, reject, archive, and manage digital products on PixelMart.",
};

export default function AdminProductsLayout({ children }: { children: ReactNode }) {
  return children;
}
