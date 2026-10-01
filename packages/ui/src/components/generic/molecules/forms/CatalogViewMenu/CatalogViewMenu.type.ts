import type { CatalogBrowseViewConfig } from "../../layout/CatalogBrowseLayout/CatalogBrowseLayout.type.js";

export type CatalogViewMenuProps = CatalogBrowseViewConfig & {
  label: string;
  layoutSectionLabel?: string;
  menuPlacement?: "up" | "down";
};
