import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Explore Digital Products | PixelMart" },
  description: "Browse website templates, UI kits, source code, graphics, e-books, and pitch decks from verified creators on PixelMart.",
};

export default function ProductsLayout({ children }: { children: ReactNode }) {
  return children;
}
