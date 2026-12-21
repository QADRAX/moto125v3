import type { RankingMetricKey } from "./ranking.js";

const number = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 2 });

const UNITS: Record<RankingMetricKey, string> = {
  speed: "km/h",
  weight: "kg",
  range: "km",
  consumption: "l/100\u00a0km",
};

export const compareFigureNumber = (value: number) => number.format(value);

export const compareFigureUnit = (key: RankingMetricKey) => UNITS[key];

/** A measured figure with its unit: "19,39 s". */
export const compareFigureText = (key: RankingMetricKey, value: number) =>
  `${compareFigureNumber(value)} ${UNITS[key]}`;

/** How far a figure is from another one: "−2,7 km/h", "+3 kg". */
export function compareFigureGap(
  key: RankingMetricKey,
  value: number,
  from: number,
): string | undefined {
  const gap = Math.round((value - from) * 100) / 100;
  return gap
    ? `${gap < 0 ? "\u2212" : "+"}${compareFigureText(key, Math.abs(gap))}`
    : undefined;
}
