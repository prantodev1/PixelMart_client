import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Terms & Conditions | PixelMart" },
  description: "Read the terms and conditions governing buying and selling digital products on PixelMart.",
};

export default function TermsLayout({ children }: { children: ReactNode }) {
  return children;
}
