import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Payment Successful | PixelMart" },
  description: "Your PixelMart order is confirmed. Access your downloads and payment receipt.",
};

export default function PaymentSuccessLayout({ children }: { children: ReactNode }) {
  return children;
}
