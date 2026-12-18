import type { MotoFichaTecnica } from "@moto125/domain-types";
import type { SpecTableRow } from "../SpecTableSection/SpecTableSection.type.js";
import { fmtNum } from "../MotoFichaTecnicaBlock/MotoFichaTecnicaBlock.utils.js";
import type { MotoKeyFactsLabels } from "./MotoKeyFacts.type.js";

/** The four figures a buyer compares first; unknown ones are left out. */
export function keyFacts(
  ficha: MotoFichaTecnica | null | undefined,
  labels: MotoKeyFactsLabels,
): SpecTableRow[] {
  const { combustionEngine, electricEngine } = ficha ?? {};
  const cv = fmtNum(combustionEngine?.horsePower, "CV");
  return [
    {
      label: labels.power,
      value: cv !== "-" ? cv : fmtNum(electricEngine?.powerKW, "kW"),
    },
    { label: labels.weight, value: fmtNum(ficha?.totalWeight, "kg") },
    { label: labels.seat, value: fmtNum(ficha?.seatHeight, "mm") },
    { label: labels.tank, value: fmtNum(ficha?.depositCapacity, "L") },
    {
      label: labels.battery,
      value: fmtNum(electricEngine?.batteryCapacity, "kWh"),
    },
  ]
    .filter((fact) => fact.value !== "-")
    .slice(0, 4);
}
