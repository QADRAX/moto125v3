import "server-only";

/**
 * Parse `/…` or `/…/p/{n}` from an optional catch-all `[[...parts]]`.
 * Returns `null` when the segments are not a valid list pagination path.
 */
export function parseListPageParts(
  parts: string[] | undefined,
): number | null {
  if (parts == null || parts.length === 0) return 1;
  if (parts.length === 2 && parts[0] === "p") {
    const n = Number(parts[1]);
    if (Number.isFinite(n) && n >= 1) return n;
  }
  return null;
}
