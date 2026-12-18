import { parsePageSizeParam, pageSizeQueryRecord } from "@moto125/ui";
import { PAGE_SIZE, PAGE_SIZE_OPTIONS } from "@/constants";

export function parsePageSize(
  searchParams: Record<string, string | string[] | undefined>,
): number {
  return parsePageSizeParam(searchParams.ps, {
    defaultSize: PAGE_SIZE,
    options: PAGE_SIZE_OPTIONS,
  });
}

/** Merge `ps` into a catalog/search query record (omit default). */
export function withPageSizeQuery(
  query: Record<string, string>,
  pageSize: number,
): Record<string, string> {
  const ps = pageSizeQueryRecord(pageSize, { defaultSize: PAGE_SIZE });
  const out: Record<string, string> = { ...query };
  if (ps.ps) out.ps = ps.ps;
  else delete out.ps;
  return out;
}
