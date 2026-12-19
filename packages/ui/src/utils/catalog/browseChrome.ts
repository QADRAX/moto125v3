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
