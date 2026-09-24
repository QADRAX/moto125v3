import type { Article } from "@moto125/domain-types";
import type {
  ArticleCatalogQuery,
  ArticleFacetOptions,
} from "../../../../../utils/catalog/types.js";
import type { PaginationProps } from "../../../../generic/molecules/navigation/Pagination/Pagination.type.js";

/** Props for {@link ArticlesListView}. */
export type ArticlesListViewOwnProps = {
  title: string;
  articles: Article[];
  pagination?: Pick<
    PaginationProps,
    "page" | "totalPages" | "baseHref" | "hrefForPage" | "hrefSpec"
  >;
  allEmphasis?: boolean;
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
