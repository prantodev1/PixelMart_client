import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "My Profile | PixelMart" },
  description: "Update your PixelMart profile details, billing address, and account preferences.",
};

export default function BuyerProfileLayout({ children }: { children: ReactNode }) {
  return children;
}
