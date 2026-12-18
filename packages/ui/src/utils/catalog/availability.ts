/** Availability filter: En tiendas vs Históricas (separate, default = active only). */
export type MotoAvailability = {
  /** Default true — show active / “en tiendas”. */
  includeActive: boolean;
  /** Default false — show historical / inactive. */
  includeHistorical: boolean;
};

export const DEFAULT_AVAILABILITY: MotoAvailability = {
  includeActive: true,
  includeHistorical: false,
};

/**
 * Normalize availability.
 * Both false = no availability filter (show all) — user can deselect “Solo en tiendas”.
 */
export function normalizeAvailability(
  a: Partial<MotoAvailability> | undefined,
): MotoAvailability {
  if (!a) return { ...DEFAULT_AVAILABILITY };
  return {
    includeActive: a.includeActive === true,
    includeHistorical: a.includeHistorical === true,
  };
}

export function matchesAvailability(
  active: boolean | undefined,
  availability: MotoAvailability,
): boolean {
  const a = normalizeAvailability(availability);
  // Neither toggle → show everything
  if (!a.includeActive && !a.includeHistorical) return true;
  if (active) return a.includeActive;
  return a.includeHistorical;
}

/** Bridge legacy `activeOnly` boolean. */
export function availabilityFromActiveOnly(
  activeOnly: boolean,
): MotoAvailability {
  return activeOnly
    ? { includeActive: true, includeHistorical: false }
    : { includeActive: true, includeHistorical: true };
}

export function activeOnlyFromAvailability(a: MotoAvailability): boolean {
  const n = normalizeAvailability(a);
  return n.includeActive && !n.includeHistorical;
}
