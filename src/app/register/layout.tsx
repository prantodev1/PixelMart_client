import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Create Account | PixelMart" },
  description: "Create your free PixelMart buyer account to purchase and download digital products.",
};

export default function RegisterLayout({ children }: { children: ReactNode }) {
  return children;
}
