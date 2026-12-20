import { normalizeSearchText } from "../catalog/normalize.js";
import type { CompareMoto, CompareType } from "./types.js";

export function compareMotoName(
  moto: Pick<CompareMoto, "brand" | "name">,
): string {
  return `${moto.brand} ${moto.name}`;
}

/** Type name without its class ("Scooter rueda alta" → "Rueda alta"). */
export function compareTypeLabel(type: CompareType): string {
  const prefix = `${type.category} `.toLowerCase();
  const name = type.name.toLowerCase().startsWith(prefix)
    ? type.name.slice(prefix.length)
    : type.name;
  const short = name.split("/")[0]!;
  return short.charAt(0).toUpperCase() + short.slice(1);
}

/** Types with comparable motos, most populated first. */
export function compareTypes(motos: readonly CompareMoto[]): CompareType[] {
  const found = new Map<string, { type: CompareType; count: number }>();
  for (const { type } of motos) {
    if (!type) continue;
    const entry = found.get(type.slug);
    if (entry) entry.count += 1;
    else found.set(type.slug, { type, count: 1 });
  }
  return [...found.values()]
    .sort((a, b) => b.count - a.count)
    .map((entry) => entry.type);
}

/** Types split by class, in alphabetical order. */
export function groupCompareTypes(
  types: readonly CompareType[],
): { category: string; types: CompareType[] }[] {
  const categories = [...new Set(types.map((t) => t.category))].sort();
  return categories.map((category) => ({
    category,
    types: types.filter((t) => t.category === category),
  }));
}

export type CompareFilter = {
  query: string;
  category?: string;
  typeSlug?: string;
  brand?: string;
};

/** Search text wins over category and type; the brand always applies. */
export function filterCompareMotos(
  motos: readonly CompareMoto[],
  { query, category, typeSlug, brand }: CompareFilter,
): CompareMoto[] {
  const words = normalizeSearchText(query).split(/\s+/).filter(Boolean);
  return motos.filter((moto) => {
    if (brand && moto.brand !== brand) return false;
    if (words.length) {
      const name = normalizeSearchText(compareMotoName(moto));
      return words.every((word) => name.includes(word));
    }
    if (typeSlug) return moto.type?.slug === typeSlug;
    // A moto without type belongs to no class: never hide it.
    return !moto.type || !category || moto.type.category === category;
  });
}

/** Tested first, then with power figures, then closest in price. */
export function sortCompareCandidates(
  motos: readonly CompareMoto[],
  reference?: CompareMoto,
): CompareMoto[] {
  const score = (moto: CompareMoto) =>
    (moto.test ? 0 : 2) +
    (moto.specs.powerCv ? 0 : 1) +
    (reference?.price && moto.price
      ? Math.min(Math.abs(moto.price - reference.price) / 1500, 3)
      : 1.5);
  return [...motos].sort((a, b) => score(a) - score(b));
}

const COMMON_SPECS = [
  "powerCv",
  "seatHeight",
  "length",
  "wheelbase",
  "frontBrake",
  "rearBrake",
  "fork",
  "frontTyre",
  "rearTyre",
] as const;
const FUEL_SPECS = [
  "displacement",
  "torque",
  "gearbox",
  "cooling",
  "tank",
] as const;

/** Whether the spec table has no gaps for this moto. */
export function hasFullSpecs({ powertrain, specs }: CompareMoto): boolean {
  const own = powertrain === "electric" ? (["battery"] as const) : FUEL_SPECS;
  return [...COMMON_SPECS, ...own].every((key) => specs[key] != null);
}

/**
 * Best documented first: with road test, price and full specs. Then the ones
 * tested last.
 */
export function sortByShowcase(motos: readonly CompareMoto[]): CompareMoto[] {
  const score = (moto: CompareMoto) =>
    Number(Boolean(moto.test)) +
    Number(Boolean(moto.price)) +
    Number(hasFullSpecs(moto));
  return [...motos].sort(
    (a, b) =>
      score(b) - score(a) ||
      (b.test?.date ?? "").localeCompare(a.test?.date ?? ""),
  );
}
