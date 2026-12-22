import type { MotoFichaTecnica } from "@moto125/domain-types";
import type { UiMessages } from "../../../../../messages/types.js";
import { fmtNum } from "../MotoFichaTecnicaBlock/MotoFichaTecnicaBlock.utils.js";
import type { MotoKeyFact, MotoKeyFactsLabels } from "./MotoKeyFacts.type.js";

/** Pick the key facts copy from the product messages. */
export function motoKeyFactsLabels(m: UiMessages["motos"]): MotoKeyFactsLabels {
  return {
    power: m.factPower,
    weight: m.factWeight,
    seat: m.factSeat,
    tank: m.factTank,
    battery: m.factBattery,
  };
}

/** The four figures a buyer compares first; unknown ones are left out. */
export function keyFacts(
  ficha: MotoFichaTecnica | null | undefined,
  labels: MotoKeyFactsLabels,
): MotoKeyFact[] {
  const { combustionEngine, electricEngine } = ficha ?? {};
  const cv = fmtNum(combustionEngine?.horsePower, "CV");
  return [
    {
      icon: "power" as const,
      label: labels.power,
      value: cv !== "-" ? cv : fmtNum(electricEngine?.powerKW, "kW"),
    },
    {
      icon: "weight" as const,
      label: labels.weight,
      value: fmtNum(ficha?.totalWeight, "kg"),
    },
    {
      icon: "seat" as const,
      label: labels.seat,
      value: fmtNum(ficha?.seatHeight, "mm"),
    },
    {
      icon: "tank" as const,
      label: labels.tank,
      value: fmtNum(ficha?.depositCapacity, "L"),
    },
    {
      icon: "battery" as const,
      label: labels.battery,
      value: fmtNum(electricEngine?.batteryCapacity, "kWh"),
    },
  ]
    .filter((fact) => fact.value !== "-")
    .slice(0, 4);
}
