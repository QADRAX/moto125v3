import type {
  TaxonomyNavFacetOptions,
  TaxonomyNavQuery,
} from "../../../../../utils/catalog/types.js";

/** @deprecated `search` treated as facets (no text filter). */
export type TaxonomyNavFilterBarVariant = "full" | "search" | "facets";

export type TaxonomyNavFilterBarProps = {
  query: TaxonomyNavQuery;
  facets: TaxonomyNavFacetOptions;
  optionCount: number;
  onQueryChange?: (query: TaxonomyNavQuery) => void;
  pathname?: string;
  embedded?: boolean;
  variant?: TaxonomyNavFilterBarVariant;
  /** @deprecated Unused — submenu placement is owned by MenuSubmenu. */
  menuPlacement?: "top" | "bottom";
};
