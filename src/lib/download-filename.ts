export function parseContentDispositionFileName(
  disposition: string | null | undefined,
  fallbackFileName: string
): string {
  const fallback = fallbackFileName?.trim() || "pixelmart-asset";
  if (!disposition) return fallback;

  const extended = disposition.match(
    /filename\*\s*=\s*(?:UTF-8''|utf-8'')([^;]+)/i
  );
  if (extended?.[1]) {
    const rawValue = extended[1].trim().replace(/^"|"$/g, "");
    try {
      return decodeURIComponent(rawValue);
    } catch {
      return rawValue;
    }
  }

  const quoted = disposition.match(/filename\s*=\s*"([^"]+)"/i);
  if (quoted?.[1]) {
    return quoted[1];
  }

  const bare = disposition.match(/filename\s*=\s*([^;]+)/i);
  if (bare?.[1]) {
    return bare[1].trim();
  }

  return fallback;
}
