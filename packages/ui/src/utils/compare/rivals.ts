import { sortCompareCandidates } from "./catalog.js";
import type { CompareMoto } from "./types.js";

/**
 * Two motos of the same type, both with road test: a comparison with enough of
 * our own data to stand as a page of its own in search engines.
 */
export function areRivals(motos: readonly CompareMoto[]): boolean {
  const [a, b] = motos;
  return (
    motos.length === 2 &&
    Boolean(a!.type && a!.test && b!.test) &&
    a!.type!.slug === b!.type?.slug
  );
}

/** Motos of the same type to compare one with: tested first, then by price. */
export function closestRivals(
  moto: CompareMoto,
  motos: readonly CompareMoto[],
  limit: number,
): CompareMoto[] {
  const others = motos.filter(
    (other) =>
      other.id !== moto.id && moto.type && other.type?.slug === moto.type.slug,
  );
  return sortCompareCandidates(others, moto).slice(0, limit);
}

/** Every pair of {@link areRivals}, once. */
export function rivalPairs(
  motos: readonly CompareMoto[],
): [CompareMoto, CompareMoto][] {
  return motos.flatMap((a, i) =>
    motos
      .slice(i + 1)
      .filter((b) => areRivals([a, b]))
      .map((b): [CompareMoto, CompareMoto] => [a, b]),
  );
}
