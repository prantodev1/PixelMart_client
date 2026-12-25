import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Creator Storefront | PixelMart" },
  description: "Explore digital products published by verified PixelMart creators.",
};

export default function CreatorStorefrontLayout({ children }: { children: ReactNode }) {
  return children;
}
