import type { Article } from "@moto125/domain-types";
import type {
  ArticleCatalogQuery,
  ArticleFacetOptions,
} from "../../../../../utils/catalog/types.js";
import type { PaginationProps } from "../../../../generic/molecules/navigation/Pagination/Pagination.type.js";
import type { BreadcrumbItem } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";

/** Props for {@link ArticlesListView}. */
export type ArticlesListViewOwnProps = {
  title: string;
  articles: Article[];
  /** Override chrome trail (default: single “Artículos” crumb). */
  breadcrumbs?: BreadcrumbItem[];
  pagination?: Pick<
    PaginationProps,
    "page" | "totalPages" | "baseHref" | "hrefForPage" | "hrefSpec"
  >;
  allEmphasis?: boolean;
  /** @deprecated Unused — title is always sr-only via BrowseLayout. */
  titleVisuallyHidden?: boolean;
  enableFilters?: boolean;
  pathname?: string;
  query?: ArticleCatalogQuery;
  facets?: ArticleFacetOptions;
  onQueryChange?: (query: ArticleCatalogQuery) => void;
  showTipoFacet?: boolean;
  emptyMessage?: string;
};

export type ArticlesListViewProps = ArticlesListViewOwnProps;
