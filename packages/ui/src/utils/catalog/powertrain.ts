import type { Moto, MotoEngineType, MotoNormativa } from "@moto125/domain-types";

/**
 * Combined motor + normativa facet values.
 * - `combustion:Euro 4` … `combustion:Euro 5plus`
 * - `combustion` (combustión without normativa)
 * - `electrico`
 * - `hibrido`
 */
export type PowertrainValue = string;

const NORMATIVA_ORDER: MotoNormativa[] = [
  "Euro 1",
  "Euro 2",
  "Euro 3",
  "Euro 4",
  "Euro 5",
  "Euro 5plus",
];

function formatNormativaLabel(n: string): string {
  return n === "Euro 5plus" ? "Euro 5+" : n;
}

/** Stable value for a moto's powertrain bucket. */
export function powertrainValueForMoto(m: Moto): PowertrainValue | null {
  const engine = m.engineType;
  if (engine === "eléctrico") return "electrico";
  if (engine === "hibrido") return "hibrido";
  // combustión (explicit or missing engine with normativa)
  if (engine === "combustión" || (!engine && m.normativa)) {
    if (m.normativa) return `combustion:${m.normativa}`;
    return "combustion";
  }
  if (!engine && !m.normativa) return null;
  return "combustion";
}

/** Human label for a powertrain value. */
export function powertrainLabel(value: PowertrainValue): string {
  if (value === "electrico") return "Eléctrico";
  if (value === "hibrido") return "Híbrido";
  if (value === "combustion") return "Combustión";
  if (value.startsWith("combustion:")) {
    const n = value.slice("combustion:".length);
    return `Combustión - ${formatNormativaLabel(n)}`;
  }
  return value;
}

export function matchesPowertrain(
  m: Moto,
  selected: PowertrainValue[] | undefined,
): boolean {
  if (!selected?.length) return true;
  const value = powertrainValueForMoto(m);
  if (!value) return false;
  return selected.includes(value);
}

/** Sort powertrain options: combustion euros first, then combustion bare, eléctrico, híbrido. */
export function comparePowertrainValues(a: string, b: string): number {
  const rank = (v: string): number => {
    if (v.startsWith("combustion:")) {
      const n = v.slice("combustion:".length) as MotoNormativa;
      const i = NORMATIVA_ORDER.indexOf(n);
      return i >= 0 ? i : 50;
    }
    if (v === "combustion") return 60;
    if (v === "electrico") return 70;
    if (v === "hibrido") return 80;
    return 90;
  };
  const d = rank(a) - rank(b);
  if (d !== 0) return d;
  return a.localeCompare(b);
}

/** Expand legacy engineType + normativa into powertrain values. */
export function legacyToPowertrain(opts: {
  engineType?: MotoEngineType[];
  normativa?: MotoNormativa[];
}): PowertrainValue[] | undefined {
  const out = new Set<PowertrainValue>();
  const engines = opts.engineType ?? [];
  const normas = opts.normativa ?? [];

  if (!engines.length && !normas.length) return undefined;

  if (normas.length) {
    for (const n of normas) out.add(`combustion:${n}`);
  }
  for (const e of engines) {
    if (e === "eléctrico") out.add("electrico");
    else if (e === "hibrido") out.add("hibrido");
    else if (e === "combustión" && !normas.length) out.add("combustion");
  }
  return out.size ? Array.from(out) : undefined;
}
