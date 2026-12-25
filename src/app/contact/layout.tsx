import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Contact | PixelMart" },
  description: "Get in touch with the PixelMart team for buyer support, creator onboarding, and partnership inquiries.",
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
