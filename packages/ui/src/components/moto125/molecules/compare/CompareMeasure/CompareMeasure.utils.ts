import type { CompareMeasureRow } from "./CompareMeasure.type.js";

/**
 * Bar length from 0 to 100 against the largest figure in the same unit.
 * No bar for a figure alone in its unit while the rest use another one: full or
 * empty, it would say something untrue.
 */
export function barShare(
  rows: readonly CompareMeasureRow[],
  unit: string,
  value: number | undefined,
): number | undefined {
  const rivals = rows.flatMap((row) =>
    row.unit === unit && row.value != null ? [row.value] : [],
  );
  const mixed = rows.some((row) => row.unit !== unit);
  if (value == null) return 0;
  if (mixed && rivals.length < 2) return undefined;
  return (value / Math.max(...rivals)) * 100;
}
