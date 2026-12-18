import type { MotoFichaTecnica } from "@moto125/domain-types";

export type MotoKeyFactsLabels = {
  power: string;
  weight: string;
  seat: string;
  tank: string;
  battery: string;
};

export type MotoKeyFactsOwnProps = {
  ficha?: MotoFichaTecnica | null;
  labels: MotoKeyFactsLabels;
};

export type MotoKeyFactsProps = MotoKeyFactsOwnProps;
