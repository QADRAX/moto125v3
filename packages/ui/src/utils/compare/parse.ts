import type { CompareBrake } from "./types.js";

/** Positive number rounded to 2 decimals; the CMS stores "unknown" as 0. */
export function positive(value: number | null | undefined): number | undefined {
  return value && value > 0 ? Math.round(value * 100) / 100 : undefined;
}

const UNITS = {
  /** "47,0/57,6/76,7 km/h Modos 1/2/3": the fastest mode comes last. */
  "km/h": /^(?:[\d.,]+\/)*([\d.,]+) ?km\/h/i,
  s: /^([\d.,]+) ?s/i,
  l: /^([\d.,]+) ?l/i,
  kwh: /^([\d.,]+) ?kwh/i,
  km: /^([\d.,]+) ?km(?!\/)/i,
  kg: /^([\d.,]+) ?kg/i,
  euro: /^([\d.,]+) ?€/,
} as const;

/** Leading figure of a Spanish road-test text ("1.234,5 km"), if the unit fits. */
export function parseMeasure(
  text: string | null | undefined,
  unit: keyof typeof UNITS,
): number | undefined {
  const match = String(text ?? "")
    .trim()
    .match(UNITS[unit]);
  if (!match) return undefined;
  const value = Number(
    match[1]!.replace(/\.(?=\d{3}(?!\d))/g, "").replace(",", "."),
  );
  return Number.isFinite(value) ? positive(value) : undefined;
}

/** Speed in brackets after a time: "19,39 s (104,1 km/h)". */
export function parsePassingSpeed(
  text: string | null | undefined,
): number | undefined {
  return parseMeasure(text?.match(/\(([^)]*)\)/)?.[1], "km/h");
}

/** Riding mode of a figure: "74 km Modo 1", "57 km (Road)" → "1", "Road". */
export function parseMode(text: string | null | undefined): string | undefined {
  const match = text?.match(/\bmodo (\w+)|\(([a-z]\w*)\)/i);
  return match?.[1] ?? match?.[2];
}

export function normalizeCooling(text?: string | null): string | undefined {
  if (!text) return undefined;
  if (/l[ií]quid/i.test(text)) return "Líquida";
  if (/aceite/i.test(text)) return "Aire y aceite";
  return /aire/i.test(text) ? "Aire" : text;
}

export function normalizeGearbox(text?: string | null): string | undefined {
  if (!text) return undefined;
  if (/cvt|autom|variador|variable/i.test(text)) return "Automática";
  const speeds = text.match(/(\d)\s*vel/i);
  return speeds ? `${speeds[1]} marchas` : text;
}

export function normalizeFork(text?: string | null): string | undefined {
  if (!text) return undefined;
  if (/invert/i.test(text)) return "Invertida";
  if (/telesc/i.test(text)) return "Telescópica";
  // Neither is stated: keep what the CMS says beyond "Horquilla".
  const rest = text.replace(/horquillas?( de)?/i, "").trim();
  return rest ? rest.charAt(0).toUpperCase() + rest.slice(1) : undefined;
}

export function normalizeBrake(
  text?: string | null,
  diameter?: number | null,
): CompareBrake | undefined {
  const kind = text?.match(/tambor|disco/i)?.[0].toLowerCase();
  if (!text || !kind) return undefined;
  return {
    kind: kind === "tambor" ? "Tambor" : "Disco",
    diameter: positive(diameter),
    assist: /abs/i.test(text) ? "ABS" : /cbs/i.test(text) ? "CBS" : undefined,
  };
}
