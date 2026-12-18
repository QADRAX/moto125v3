export type PowertrainIconKind = "combustion" | "electric" | "hybrid";

/** Map powertrain facet value → icon kind. */
export function powertrainIconKind(value: string): PowertrainIconKind {
  if (value === "electrico" || value.startsWith("electrico")) return "electric";
  if (value === "hibrido" || value.startsWith("hibrido")) return "hybrid";
  return "combustion";
}

/** Euro short label for combustion powertrain values (`Euro 5+`, `E4`, …). */
export function powertrainEuroBadge(value: string): string | undefined {
  if (!value.startsWith("combustion:")) return undefined;
  const n = value.slice("combustion:".length);
  if (n === "Euro 5plus") return "E5+";
  const m = /^Euro\s+(\d+)$/i.exec(n);
  return m ? `E${m[1]}` : undefined;
}
