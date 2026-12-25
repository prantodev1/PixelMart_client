import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "About | PixelMart" },
  description: "Learn how PixelMart empowers digital creators with a 90% creator share and helps buyers find production-ready digital assets.",
};

export default function AboutLayout({ children }: { children: ReactNode }) {
  return children;
}
