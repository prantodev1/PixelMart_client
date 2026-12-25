import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Sign In | PixelMart" },
  description: "Sign in to your PixelMart account to access your purchases, downloads, and dashboard.",
};

export default function LoginLayout({ children }: { children: ReactNode }) {
  return children;
}
