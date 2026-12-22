import type { MotoFichaTecnica } from "@moto125/domain-types";
import type { SpecIconName } from "../../../../shared/atoms/icons/specIcon.constants.js";
import type { SpecTableRow } from "../SpecTableSection/SpecTableSection.type.js";

export type MotoKeyFactsLabels = {
  power: string;
  weight: string;
  seat: string;
  tank: string;
  battery: string;
};

export type MotoKeyFact = SpecTableRow & { icon: SpecIconName };

export type MotoKeyFactsOwnProps = {
  ficha?: MotoFichaTecnica | null;
  labels: MotoKeyFactsLabels;
  /** `plain`: an icon with each figure and no boxes, inside another panel. */
  appearance?: "boxes" | "plain";
};

export type MotoKeyFactsProps = MotoKeyFactsOwnProps;
