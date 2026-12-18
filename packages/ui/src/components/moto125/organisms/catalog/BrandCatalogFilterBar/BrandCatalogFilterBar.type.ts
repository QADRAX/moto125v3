import type {
  BrandCatalogQuery,
  BrandFacetOptions,
} from "../../../../../utils/catalog/types.js";

/** @deprecated `search` treated as facets (no text filter). */
export type BrandCatalogFilterBarVariant = "full" | "search" | "facets";

export type BrandCatalogFilterBarProps = {
  query: BrandCatalogQuery;
  facets: BrandFacetOptions;
  onQueryChange?: (query: BrandCatalogQuery) => void;
  pathname?: string;
  embedded?: boolean;
  variant?: BrandCatalogFilterBarVariant;
  /** @deprecated Unused — submenu placement is owned by MenuSubmenu. */
  menuPlacement?: "top" | "bottom";
};
