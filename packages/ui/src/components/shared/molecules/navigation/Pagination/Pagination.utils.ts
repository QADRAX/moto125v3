import {
  DEFAULT_PAGE_SIZE,
  DEFAULT_PAGE_SIZE_OPTIONS,
  PAGE_SIZE_QUERY_KEY,
} from "./Pagination.constants.js";

export type PageRangeItem = number | "ellipsis";

/**
 * Compact page list: all pages when ≤7; otherwise `1 … neighbors … n`
 * with current ±1 included.
 */
export function pageRangeItems(
  page: number,
  totalPages: number,
): PageRangeItem[] {
  if (totalPages <= 0) return [];
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const current = Math.min(Math.max(1, page), totalPages);
  const pages = new Set<number>([
    1,
    totalPages,
    current,
    current - 1,
    current + 1,
  ]);
  const sorted = [...pages]
    .filter((p) => p >= 1 && p <= totalPages)
    .sort((a, b) => a - b);

  const items: PageRangeItem[] = [];
  for (let i = 0; i < sorted.length; i++) {
    const p = sorted[i]!;
    if (i > 0) {
      const prev = sorted[i - 1]!;
      if (p - prev > 1) items.push("ellipsis");
    }
    items.push(p);
  }
  return items;
}

/** Merge `ps` into a query record (omit when equal to default). */
export function pageSizeQueryRecord(
  pageSize: number,
  opts?: { defaultSize?: number; key?: string },
): Record<string, string | undefined> {
  const key = opts?.key ?? PAGE_SIZE_QUERY_KEY;
  const def = opts?.defaultSize ?? DEFAULT_PAGE_SIZE;
  return { [key]: pageSize !== def ? String(pageSize) : undefined };
}

/** Resolve page size from a search-params-like record; invalid → default. */
export function parsePageSizeParam(
  raw: string | string[] | null | undefined,
  opts?: {
    defaultSize?: number;
    options?: readonly number[];
  },
): number {
  const def = opts?.defaultSize ?? DEFAULT_PAGE_SIZE;
  const allowed = opts?.options ?? DEFAULT_PAGE_SIZE_OPTIONS;
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (value == null || value === "") return def;
  const n = Number(value);
  if (!Number.isFinite(n)) return def;
  return (allowed as readonly number[]).includes(n) ? n : def;
}

/**
 * Pages that stay visible on phones, where the full range does not fit next to
 * the dock summary: the current one and the far end.
 */
export function isCompactPage(
  item: number,
  page: number,
  totalPages: number,
): boolean {
  if (totalPages <= 3) return true;
  return item === page || item === (page === totalPages ? 1 : totalPages);
}
