import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Admin Profile | PixelMart" },
  description: "Manage your PixelMart administrator profile information.",
};

export default function AdminProfileLayout({ children }: { children: ReactNode }) {
  return children;
}
