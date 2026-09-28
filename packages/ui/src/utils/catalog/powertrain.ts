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

/**
 * Compact visible label beside a powertrain icon on cards:
 * Euro text for combustion, engine name otherwise.
 */
export function powertrainCardLabel(value: PowertrainValue): string {
  if (value.startsWith("combustion:")) {
    return formatNormativaLabel(value.slice("combustion:".length));
  }
  return powertrainLabel(value);
}

/** Normativa-only tooltip copy (null when the powertrain has no Euro label). */
export function powertrainNormativaTooltip(
  value: PowertrainValue,
): string | null {
  if (!value.startsWith("combustion:")) return null;
  return formatNormativaLabel(value.slice("combustion:".length));
}

function formatSpecNum(value: number | null | undefined, unit: string): string | null {
  if (value == null || !Number.isFinite(value) || value === 0) return null;
  const n = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 2 }).format(
    value,
  );
  return `${n} ${unit}`;
}

/**
 * Card powertrain tooltip (two lines when both groups exist):
 * 1) engine kind · normativa
 * 2) cilindrada · potencia
 * Omits missing fields (no N/A placeholders).
 */
export function buildMotoCardPowertrainTooltip(moto: Moto): string | null {
  const line1: string[] = [];
  const line2: string[] = [];
  const value = powertrainValueForMoto(moto);

  if (value === "electrico") line1.push("Eléctrico");
  else if (value === "hibrido") line1.push("Híbrido");
  else if (value) line1.push("Combustión");

  if (moto.normativa) {
    line1.push(formatNormativaLabel(moto.normativa));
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
