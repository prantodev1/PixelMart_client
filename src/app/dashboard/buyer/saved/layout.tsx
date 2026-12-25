import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Saved Items | PixelMart" },
  description: "View and manage digital products you saved for later on PixelMart.",
};

export default function BuyerSavedLayout({ children }: { children: ReactNode }) {
  return children;
}
