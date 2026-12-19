import type { CatalogViewMode } from "../../../../../utils/catalog/types.js";

export type ViewToggleLabels = {
  /** Short dock labels. */
  grid: string;
  list: string;
  /** Accessible names of the action. */
  showGrid: string;
  showList: string;
};

export type ViewToggleProps = {
  value: CatalogViewMode;
  labels: ViewToggleLabels;
  onChange: (next: CatalogViewMode) => void;
};
