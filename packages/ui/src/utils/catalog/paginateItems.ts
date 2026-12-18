/** Slice a list for catalog page stories / clients. */
export function paginateItems<T>(
  items: readonly T[],
  page: number,
  pageSize: number,
): {
  slice: T[];
  page: number;
  totalPages: number;
  total: number;
} {
  const total = items.length;
  const size = Math.max(1, pageSize);
  const totalPages = Math.max(1, Math.ceil(total / size) || 1);
  const safePage = Math.min(Math.max(1, Math.floor(page) || 1), totalPages);
  const start = (safePage - 1) * size;
  return {
    slice: items.slice(start, start + size) as T[],
    page: safePage,
    totalPages,
    total,
  };
}
