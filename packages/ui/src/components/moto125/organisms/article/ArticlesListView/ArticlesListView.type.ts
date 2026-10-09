import type { Article } from "@moto125/domain-types";
import type {
  ArticleCatalogQuery,
  ArticleFacetOptions,
} from "../../../../../utils/catalog/types.js";
import type { PaginationProps } from "../../../../generic/molecules/navigation/Pagination/Pagination.type.js";
import type { BreadcrumbItem } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";
import type { ArticleTypeMenuOption } from "../../../molecules/catalog/ArticleTypeMenu/ArticleTypeMenu.type.js";

/** Props for {@link ArticlesListView}. */
export type ArticlesListViewOwnProps = {
  title: string;
  articles: Article[];
  /** Override chrome trail (default: single “Artículos” crumb). */
  breadcrumbs?: BreadcrumbItem[];
  pagination?: Pick<
    PaginationProps,
    "page" | "totalPages" | "baseHref" | "hrefForPage" | "hrefSpec"
  > & {
    pageSize?: number;
    pageSizeOptions?: readonly number[];
    onPageSizeChange?: (pageSize: number) => void;
  };
  allEmphasis?: boolean;
  /** @deprecated Unused — title is always sr-only via BrowseLayout. */
  titleVisuallyHidden?: boolean;
  enableFilters?: boolean;
  pathname?: string;
  query?: ArticleCatalogQuery;
  facets?: ArticleFacetOptions;
  onQueryChange?: (query: ArticleCatalogQuery) => void;
  /**
   * Article type options for the dock scope menu (excluding the “all” option,
   * which is prepended by the view).
   */
  articleTypes?: ArticleTypeMenuOption[];
  /** Active type slug, or omit / `"all"` for the general index. */
  activeTipo?: string;
  emptyMessage?: string;
};

export type ArticlesListViewProps = ArticlesListViewOwnProps;
