import type { CatalogViewOption } from "./viewOptions.js";

/** Sort option for catalog dock menus (SortMenu). */
export type CatalogBrowseSortOption = {
  value: string;
  label: string;
  /** Optional arrow hint for asc/desc options. */
  direction?: "asc" | "desc" | "neutral";
};

export type CatalogBrowseSortConfig = {
  value: string;
  options: CatalogBrowseSortOption[];
  onChange: (value: string) => void;
  /** Value treated as “no custom sort” (icon inactive). Defaults to first option. */
  defaultValue?: string;
};

/** @deprecated Prefer CatalogBrowseViewConfig / CatalogViewMode from catalog utils. */
export type CatalogViewMode = "grid" | "list" | "grid-2" | "grid-3" | "grid-4";

export type CatalogBrowseViewSecondary = {
  value: string;
  options: CatalogViewOption[];
  onChange: (value: string) => void;
  defaultValue?: string;
  sectionLabel?: string;
};

export type CatalogBrowseViewConfig = {
  value: string;
  options: CatalogViewOption[];
  onChange: (value: string) => void;
  defaultValue?: string;
  /** @deprecated Prefer dedicated `GroupMenu` via BrowseLayout `group` slot. */
  secondary?: CatalogBrowseViewSecondary;
};
