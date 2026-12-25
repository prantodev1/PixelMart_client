import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Admin Audit Trail | PixelMart" },
  description: "Review a chronological record of administrative actions on PixelMart.",
};

export default function AdminAuditLogsLayout({ children }: { children: ReactNode }) {
  return children;
}
