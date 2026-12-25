import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Seller Profile | PixelMart" },
  description: "Update your PixelMart storefront, bio, and creator contact details.",
};

export default function SellerProfileLayout({ children }: { children: ReactNode }) {
  return children;
}
