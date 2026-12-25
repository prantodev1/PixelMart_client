import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Admin Dashboard | PixelMart" },
  description: "Monitor PixelMart platform analytics, revenue, users, and approvals.",
};

export default function AdminDashboardLayout({ children }: { children: ReactNode }) {
  return children;
}
