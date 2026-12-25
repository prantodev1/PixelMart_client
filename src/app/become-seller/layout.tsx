import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Become a Seller | PixelMart" },
  description: "Apply to become a PixelMart seller and start earning 90% on every digital product you sell.",
};

export default function BecomeSellerLayout({ children }: { children: ReactNode }) {
  return children;
}
