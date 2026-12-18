import type {
  ArticleCatalogQuery,
  ArticleFacetOptions,
} from "../../../../../utils/catalog/types.js";

/** @deprecated `search` treated as facets (no text filter). */
export type ArticleCatalogFilterBarVariant = "full" | "search" | "facets";

export type ArticleCatalogFilterBarProps = {
  query: ArticleCatalogQuery;
  facets: ArticleFacetOptions;
  onQueryChange?: (query: ArticleCatalogQuery) => void;
  pathname?: string;
  embedded?: boolean;
  variant?: ArticleCatalogFilterBarVariant;
  /** @deprecated Unused — submenu placement is owned by MenuSubmenu. */
  menuPlacement?: "top" | "bottom";
};
