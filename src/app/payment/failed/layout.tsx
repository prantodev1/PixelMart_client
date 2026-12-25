import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Payment Failed | PixelMart" },
  description: "Your PixelMart payment could not be completed. Review your cart and try again.",
};

export default function PaymentFailedLayout({ children }: { children: ReactNode }) {
  return children;
}
