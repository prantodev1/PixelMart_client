import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Access Denied | PixelMart" },
  description: "You do not have permission to access this PixelMart page.",
};

export default function UnauthorizedLayout({ children }: { children: ReactNode }) {
  return children;
}
