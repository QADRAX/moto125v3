import type { CompareMoto } from "./types.js";

export type CompareDirection = "higher" | "lower";

/**
 * Index of the best value: one winner at most. None when fewer than two are
 * known, or when the best figure is shared.
 */
export function bestIndex(
  values: readonly (number | undefined)[],
  direction: CompareDirection,
): number | undefined {
  const known = values.filter((v): v is number => v != null);
  if (known.length < 2) return undefined;
  const best = direction === "higher" ? Math.max(...known) : Math.min(...known);
  return known.filter((v) => v === best).length === 1
    ? values.indexOf(best)
    : undefined;
}

export type CompareWinKey =
  | "price"
  | "speed"
  | "acceleration"
  | "weight"
  | "range"
  | "consumption"
  | "power"
  | "torque";

/** Most useful first: the stage only shows the first few. */
const WIN_RULES: readonly {
  key: CompareWinKey;
  direction: CompareDirection;
  value: (moto: CompareMoto) => number | undefined;
}[] = [
  { key: "price", direction: "lower", value: (m) => m.price },
  { key: "speed", direction: "higher", value: (m) => m.test?.maxSpeed },
  { key: "acceleration", direction: "lower", value: (m) => m.test?.acc400 },
  { key: "weight", direction: "lower", value: (m) => m.test?.weight },
  { key: "range", direction: "higher", value: (m) => m.test?.range },
  { key: "consumption", direction: "lower", value: (m) => m.test?.consumption },
  { key: "power", direction: "higher", value: (m) => m.specs.powerCv },
  { key: "torque", direction: "higher", value: (m) => m.specs.torque },
];

/**
 * What each moto wins outright, in moto order. A win needs a figure from every
 * moto: otherwise the missing one could be better.
 */
export function compareWins(
  motos: readonly CompareMoto[],
  limit = 3,
): CompareWinKey[][] {
  const wins: CompareWinKey[][] = motos.map(() => []);
  for (const rule of WIN_RULES) {
    const values = motos.map(rule.value);
    if (values.some((v) => v == null)) continue;
    const best = bestIndex(values, rule.direction);
    if (best != null) wins[best]!.push(rule.key);
  }
  return wins.map((keys) => keys.slice(0, limit));
}
