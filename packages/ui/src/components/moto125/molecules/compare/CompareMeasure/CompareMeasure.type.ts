import type { SpecIconName } from "../../../../shared/atoms/icons/specIcon.constants.js";

export type CompareMeasureRow = {
  id: string;
  name: string;
  /** What the figure depends on, beside the name. */
  note?: string;
  /** Only figures in the same unit share a scale. */
  unit: string;
  /** Measured figure; the bar starts at zero. */
  value?: number;
  /** Printed instead of a missing figure. */
  fallback?: string;
  best?: boolean;
};

export type CompareMeasureOwnProps = {
  icon: SpecIconName;
  title: string;
  rows: CompareMeasureRow[];
};

export type CompareMeasureProps = CompareMeasureOwnProps;
