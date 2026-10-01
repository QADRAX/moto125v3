import type { CatalogBrowseSortConfig } from "../../layout/CatalogBrowseLayout/CatalogBrowseLayout.type.js";

export type CatalogSortMenuProps = CatalogBrowseSortConfig & {
  label: string;
  /** `up` opens above the trigger (bottom dock); `down` opens below (top strip). */
  menuPlacement?: "up" | "down";
};
