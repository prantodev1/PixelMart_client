import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "User Management | PixelMart" },
  description: "Manage PixelMart user roles and account access.",
};

export default function AdminUsersLayout({ children }: { children: ReactNode }) {
  return children;
}
