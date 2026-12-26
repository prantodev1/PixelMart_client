"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { Toaster } from "sonner";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { CompareProvider } from "@/context/CompareContext";
import { WishlistProvider } from "@/context/WishlistContext";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <WishlistProvider>
          <CompareProvider>
            <CartProvider>
              {children}
              <Toaster richColors position="top-right" closeButton />
            </CartProvider>
          </CompareProvider>
        </WishlistProvider>
      </AuthProvider>
    </MotionConfig>
  );
}
