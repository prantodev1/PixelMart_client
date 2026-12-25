"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { apiFetch, ApiError } from "@/lib/api";
import type { Product, WishlistEntry } from "@/types";

interface WishlistResponse {
  success: boolean;
  data: WishlistEntry[];
}

interface WishlistContextValue {
  entries: WishlistEntry[];
  count: number;
  loading: boolean;
  isSaved: (productId: string) => boolean;
  isPending: (productId: string) => boolean;
  toggleWishlist: (product: Product) => Promise<void>;
  removeFromWishlist: (productId: string) => Promise<void>;
}

const WishlistContext = createContext<WishlistContextValue | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const [entries, setEntries] = useState<WishlistEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [pendingIds, setPendingIds] = useState<Set<string>>(() => new Set());

  const canSave = Boolean(isAuthenticated && user?.role === "buyer");
  const userId = user?._id;

  useEffect(() => {
    let active = true;

    if (authLoading) return;

    if (!canSave || !userId) {
      void Promise.resolve().then(() => {
        if (!active) return;
        setEntries([]);
        setLoading(false);
      });
      return () => {
        active = false;
      };
    }

    void Promise.resolve().then(() => {
      if (active) setLoading(true);
    });
    apiFetch<WishlistResponse>("/api/wishlist", { requireAuth: true })
      .then((res) => {
        if (active) setEntries(Array.isArray(res.data) ? res.data : []);
      })
      .catch((error) => {
        if (!active) return;
        if (error instanceof ApiError && error.status !== 401) {
          toast.error(error.message);
        }
        setEntries([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [authLoading, canSave, userId]);

  const savedIds = useMemo(
    () => new Set(entries.map((entry) => entry.product._id)),
    [entries]
  );

  const markPending = useCallback((productId: string, pending: boolean) => {
    setPendingIds((prev) => {
      const next = new Set(prev);
      if (pending) next.add(productId);
      else next.delete(productId);
      return next;
    });
  }, []);

  const removeFromWishlist = useCallback(
    async (productId: string) => {
      if (!canSave) return;
      markPending(productId, true);
      try {
        await apiFetch(`/api/wishlist/${productId}`, {
          method: "DELETE",
          requireAuth: true,
        });
        setEntries((prev) => prev.filter((entry) => entry.product._id !== productId));
        toast.success("Removed from saved items.");
      } catch (error) {
        toast.error(error instanceof ApiError ? error.message : "Could not update saved items.");
        throw error;
      } finally {
        markPending(productId, false);
      }
    },
    [canSave, markPending]
  );

  const toggleWishlist = useCallback(
    async (product: Product) => {
      if (!isAuthenticated || !user) {
        toast.info("Please log in to save products for later.");
        const redirect =
          typeof window !== "undefined" ? window.location.pathname : `/products/${product._id}`;
        router.push(`/login?redirect=${encodeURIComponent(redirect)}`);
        return;
      }
      if (user.role !== "buyer") {
        toast.error("Only Buyer accounts can save products.");
        return;
      }
      if (pendingIds.has(product._id)) return;

      if (savedIds.has(product._id)) {
        try {
          await removeFromWishlist(product._id);
        } catch {
          // Error feedback is already shown by removeFromWishlist.
        }
        return;
      }

      markPending(product._id, true);
      try {
        await apiFetch(`/api/wishlist/${product._id}`, {
          method: "POST",
          requireAuth: true,
        });
        setEntries((prev) => {
          const withoutDuplicate = prev.filter((entry) => entry.product._id !== product._id);
          return [
            { savedAt: new Date().toISOString(), product },
            ...withoutDuplicate,
          ].slice(0, 100);
        });
        toast.success(`Saved "${product.title}" for later.`);
      } catch (error) {
        toast.error(error instanceof ApiError ? error.message : "Could not save this product.");
      } finally {
        markPending(product._id, false);
      }
    },
    [
      isAuthenticated,
      markPending,
      pendingIds,
      removeFromWishlist,
      router,
      savedIds,
      user,
    ]
  );

  const value = useMemo<WishlistContextValue>(
    () => ({
      entries,
      count: entries.length,
      loading,
      isSaved: (productId: string) => savedIds.has(productId),
      isPending: (productId: string) => pendingIds.has(productId),
      toggleWishlist,
      removeFromWishlist,
    }),
    [entries, loading, pendingIds, removeFromWishlist, savedIds, toggleWishlist]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error("useWishlist must be used within a WishlistProvider.");
  }
  return ctx;
}
