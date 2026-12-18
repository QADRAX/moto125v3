import type { CatalogViewOption } from "../../../../../utils/catalog/viewOptions.js";

export type ViewMenuOptionListProps = {
  options: CatalogViewOption[];
  value: string;
  onChange: (next: string) => void;
};
