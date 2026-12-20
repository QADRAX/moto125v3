export const COMPARE_PATH = "/comparador";
export const COMPARE_MAX_MOTOS = 4;

/** `/comparador/1231-1151` for the given moto125 ids. */
export function compareHref(ids: readonly string[] = []): string {
  return ids.length ? `${COMPARE_PATH}/${ids.join("-")}` : COMPARE_PATH;
}

/** One address for the same motos in any order. */
export function compareCanonicalHref(ids: readonly string[] = []): string {
  return compareHref([...ids].sort());
}

/** Ids of a `/comparador/{ids}` segment: unique and capped. */
export function parseCompareIds(segment: string | null | undefined): string[] {
  const ids = (segment ?? "").split("-").filter((id) => /^\w+$/.test(id));
  return [...new Set(ids)].slice(0, COMPARE_MAX_MOTOS);
}
