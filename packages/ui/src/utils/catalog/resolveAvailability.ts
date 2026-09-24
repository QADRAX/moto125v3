import type { MotoCatalogQuery } from "./types.js";
import type { MotoAvailability } from "./availability.js";
import {
  DEFAULT_AVAILABILITY,
  availabilityFromActiveOnly,
  normalizeAvailability,
} from "./availability.js";

/** Resolve availability from new fields or legacy `activeOnly`. */
export function resolveQueryAvailability(
  query: Pick<
    MotoCatalogQuery,
    "activeOnly" | "includeActive" | "includeHistorical"
  >,
): MotoAvailability {
  if (
    query.includeActive !== undefined ||
    query.includeHistorical !== undefined
  ) {
    return normalizeAvailability({
      includeActive: query.includeActive === true,
      includeHistorical: query.includeHistorical === true,
    });
  }
  if (query.activeOnly !== undefined) {
    return availabilityFromActiveOnly(query.activeOnly);
  }
  return { ...DEFAULT_AVAILABILITY };
}
