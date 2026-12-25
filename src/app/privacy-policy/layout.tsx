import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | PixelMart" },
  description: "Learn how PixelMart collects, uses, and protects your personal information.",
};

export default function PrivacyPolicyLayout({ children }: { children: ReactNode }) {
  return children;
}
