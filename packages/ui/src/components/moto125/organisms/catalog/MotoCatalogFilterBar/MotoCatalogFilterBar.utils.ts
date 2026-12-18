import { priceBucketToRange } from "../../../../../utils/catalog/facets.js";
import { resolveQueryAvailability } from "../../../../../utils/catalog/resolveAvailability.js";
import type { MotoCatalogQuery } from "../../../../../utils/catalog/types.js";

/** Merge a patch and keep `activeOnly` in sync with the availability flags. */
export function patchMotoQuery(
  query: MotoCatalogQuery,
  patch: Partial<MotoCatalogQuery>,
): MotoCatalogQuery {
  const next = { ...query, ...patch };
  const avail = resolveQueryAvailability(next);
  next.activeOnly = avail.includeActive && !avail.includeHistorical;
  return next;
}

/** Single-year facet value (`yearMin` drives the selection). */
export function selectedYear(query: MotoCatalogQuery): string | undefined {
  return query.yearMin != null ? String(query.yearMin) : undefined;
}

/** Patch for a single-select year facet value. */
export function yearPatch(
  vals: string | string[] | undefined,
): Partial<MotoCatalogQuery> {
  const raw = Array.isArray(vals) ? vals[0] : vals;
  const y = raw ? Number(raw) : undefined;
  return y != null
    ? { yearMin: y, yearMax: y }
    : { yearMin: undefined, yearMax: undefined };
}

/** Patch for a single-select price bucket value. */
export function pricePatch(
  vals: string | string[] | undefined,
): Partial<MotoCatalogQuery> {
  const bucket = Array.isArray(vals) ? vals[0] : vals;
  return bucket
    ? priceBucketToRange(bucket)
    : { priceMin: undefined, priceMax: undefined };
}
