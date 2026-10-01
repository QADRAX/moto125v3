import type {
  Moto,
  MotoEngineType,
  MotoNormativa,
} from "@moto125/domain-types";

/**
 * Coarse motor facet values (no Euro/normativa granularity).
 * - `combustion`
 * - `electrico`
 * - `hibrido`
 */
export type PowertrainValue = "combustion" | "electrico" | "hibrido" | string;

const COARSE = new Set(["combustion", "electrico", "hibrido"]);

/** Map any legacy `combustion:Euro *` (or coarse) value to a bucket. */
export function coarsePowertrainValue(
  value: string | null | undefined,
): "combustion" | "electrico" | "hibrido" | null {
  if (!value) return null;
  if (value === "electrico") return "electrico";
  if (value === "hibrido") return "hibrido";
  if (value === "combustion" || value.startsWith("combustion:")) {
    return "combustion";
  }
  return null;
}

/** Stable coarse value for a moto's powertrain bucket. */
export function powertrainValueForMoto(m: Moto): PowertrainValue | null {
  const engine = m.engineType;
  if (engine === "eléctrico") return "electrico";
  if (engine === "hibrido") return "hibrido";
  if (engine === "combustión" || (!engine && m.normativa)) return "combustion";
  if (!engine && !m.normativa) return null;
  return "combustion";
}

/** Human label for a powertrain value. */
export function powertrainLabel(value: PowertrainValue): string {
  const coarse = coarsePowertrainValue(value) ?? value;
  if (coarse === "electrico") return "Eléctrico";
  if (coarse === "hibrido") return "Híbrido";
  if (coarse === "combustion") return "Combustión";
  return value;
}

/**
 * Compact visible label beside a powertrain icon on cards.
 * @deprecated Card overlays no longer show powertrain; kept for callers.
 */
export function powertrainCardLabel(value: PowertrainValue): string {
  return powertrainLabel(value);
}

/** Normativa-only tooltip copy (null for coarse-only values). */
export function powertrainNormativaTooltip(
  value: PowertrainValue,
): string | null {
  if (!value.startsWith("combustion:")) return null;
  const n = value.slice("combustion:".length);
  return n === "Euro 5plus" ? "Euro 5+" : n;
}

function formatSpecNum(
  value: number | null | undefined,
  unit: string,
): string | null {
  if (value == null || !Number.isFinite(value) || value === 0) return null;
  const n = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 2 }).format(
    value,
  );
  return `${n} ${unit}`;
}

/**
 * Card powertrain tooltip (two lines when both groups exist).
 * @deprecated Prefer omitting powertrain overlays on cards/list items.
 */
export function buildMotoCardPowertrainTooltip(moto: Moto): string | null {
  const line1: string[] = [];
  const line2: string[] = [];
  const value = powertrainValueForMoto(moto);

  if (value === "electrico") line1.push("Eléctrico");
  else if (value === "hibrido") line1.push("Híbrido");
  else if (value) line1.push("Combustión");

  if (moto.normativa) {
    const n = moto.normativa === "Euro 5plus" ? "Euro 5+" : moto.normativa;
    line1.push(n);
  }

  const combustion = moto.fichaTecnica?.combustionEngine;
  const electric = moto.fichaTecnica?.electricEngine;

  const displacement = formatSpecNum(combustion?.engineDisplacement, "cc");
  if (displacement) line2.push(displacement);

  const powerCv = formatSpecNum(combustion?.horsePower, "CV");
  const powerKw =
    formatSpecNum(electric?.powerKW, "kW") ??
    formatSpecNum(electric?.powerPM, "kW");
  if (powerCv) line2.push(powerCv);
  else if (powerKw) line2.push(powerKw);

  const lines = [line1, line2]
    .map((parts) => parts.join(" · "))
    .filter(Boolean);
  return lines.length ? lines.join("\n") : null;
}

/** Dedupe + coerce selection to coarse buckets (legacy Euro URLs supported). */
export function normalizePowertrainSelection(
  values: string[] | undefined,
): PowertrainValue[] | undefined {
  if (!values?.length) return undefined;
  const out = new Set<PowertrainValue>();
  for (const v of values) {
    const c = coarsePowertrainValue(v);
    if (c) out.add(c);
  }
  return out.size ? Array.from(out) : undefined;
}

export function matchesPowertrain(
  m: Moto,
  selected: PowertrainValue[] | undefined,
): boolean {
  if (!selected?.length) return true;
  const value = powertrainValueForMoto(m);
  if (!value) return false;
  const want = normalizePowertrainSelection(selected) ?? [];
  return want.includes(value);
}

/** Sort: combustión → eléctrico → híbrido. */
export function comparePowertrainValues(a: string, b: string): number {
  const rank = (v: string): number => {
    const c = coarsePowertrainValue(v) ?? v;
    if (c === "combustion") return 10;
    if (c === "electrico") return 20;
    if (c === "hibrido") return 30;
    return 90;
  };
  const d = rank(a) - rank(b);
  if (d !== 0) return d;
  return a.localeCompare(b);
}

/** Expand legacy engineType + normativa into coarse powertrain values. */
export function legacyToPowertrain(opts: {
  engineType?: MotoEngineType[];
  normativa?: MotoNormativa[];
}): PowertrainValue[] | undefined {
  const out = new Set<PowertrainValue>();
  const engines = opts.engineType ?? [];
  const normas = opts.normativa ?? [];

  if (!engines.length && !normas.length) return undefined;

  if (normas.length) out.add("combustion");
  for (const e of engines) {
    if (e === "eléctrico") out.add("electrico");
    else if (e === "hibrido") out.add("hibrido");
    else if (e === "combustión") out.add("combustion");
  }
  return out.size ? Array.from(out) : undefined;
}

export function isCoarsePowertrainValue(value: string): boolean {
  return COARSE.has(value);
}
