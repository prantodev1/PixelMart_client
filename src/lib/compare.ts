export const MAX_COMPARE_ITEMS = 4;
export const COMPARE_STORAGE_KEY = "pixelmart_compare_v1";

export interface ToggleCompareResult {
  ids: string[];
  added: boolean;
  limitReached: boolean;
}

/** Normalizes persisted or user-supplied IDs into a unique, bounded comparison list. */
export function normalizeCompareIds(input: unknown): string[] {
  if (!Array.isArray(input)) return [];
  const seen = new Set<string>();
  const ids: string[] = [];
  for (const value of input) {
    if (typeof value !== "string") continue;
    const id = value.trim();
    if (!id || seen.has(id)) continue;
    seen.add(id);
    ids.push(id);
    if (ids.length >= MAX_COMPARE_ITEMS) break;
  }
  return ids;
}

/**
 * Adds or removes a product from the comparison list. The list keeps insertion
 * order and never exceeds MAX_COMPARE_ITEMS.
 */
export function toggleCompareId(current: string[], productId: string): ToggleCompareResult {
  const id = productId.trim();
  const existing = normalizeCompareIds(current);
  if (!id) {
    return { ids: existing, added: false, limitReached: false };
  }
  if (existing.includes(id)) {
    return {
      ids: existing.filter((entry) => entry !== id),
      added: false,
      limitReached: false,
    };
  }
  if (existing.length >= MAX_COMPARE_ITEMS) {
    return { ids: existing, added: false, limitReached: true };
  }
  return { ids: [...existing, id], added: true, limitReached: false };
}

export function removeCompareId(current: string[], productId: string): string[] {
  return normalizeCompareIds(current).filter((entry) => entry !== productId);
}
