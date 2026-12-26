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
import { toast } from "sonner";
import {
  COMPARE_STORAGE_KEY,
  MAX_COMPARE_ITEMS,
  normalizeCompareIds,
  removeCompareId,
  toggleCompareId,
} from "@/lib/compare";

interface CompareContextValue {
  ids: string[];
  count: number;
  maxItems: number;
  isComparing: (productId: string) => boolean;
  toggleCompare: (productId: string, title?: string) => void;
  removeCompare: (productId: string) => void;
  clearCompare: () => void;
}

const CompareContext = createContext<CompareContextValue | undefined>(undefined);

export function CompareProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    void Promise.resolve().then(() => {
      try {
        const raw = localStorage.getItem(COMPARE_STORAGE_KEY);
        if (raw) {
          setIds(normalizeCompareIds(JSON.parse(raw)));
        }
      } catch {
        // Ignore unavailable or malformed local storage.
      } finally {
        setHydrated(true);
      }
    });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // Ignore storage quota and privacy-mode errors.
    }
  }, [hydrated, ids]);

  const toggleCompare = useCallback(
    (productId: string, title?: string) => {
      const result = toggleCompareId(ids, productId);
      if (result.limitReached) {
        toast.error(
          `You can compare up to ${MAX_COMPARE_ITEMS} products at once. Remove one before adding another.`
        );
        return;
      }
      setIds(result.ids);
      if (result.added) {
        toast.success(
          title
            ? `Added "${title}" to comparison (${result.ids.length}/${MAX_COMPARE_ITEMS}).`
            : `Added to comparison (${result.ids.length}/${MAX_COMPARE_ITEMS}).`
        );
      } else {
        toast.info("Removed from comparison.");
      }
    },
    [ids]
  );

  const removeCompare = useCallback((productId: string) => {
    setIds((current) => removeCompareId(current, productId));
  }, []);

  const clearCompare = useCallback(() => {
    setIds([]);
    toast.info("Comparison cleared.");
  }, []);

  const value = useMemo<CompareContextValue>(
    () => ({
      ids,
      count: ids.length,
      maxItems: MAX_COMPARE_ITEMS,
      isComparing: (productId: string) => ids.includes(productId),
      toggleCompare,
      removeCompare,
      clearCompare,
    }),
    [clearCompare, ids, removeCompare, toggleCompare]
  );

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}

export function useCompare(): CompareContextValue {
  const ctx = useContext(CompareContext);
  if (!ctx) {
    throw new Error("useCompare must be used within a CompareProvider.");
  }
  return ctx;
}
