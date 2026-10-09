import type { Article, Company, Moto } from "@moto125/domain-types";
import type { BreadcrumbItem } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";
import type { PaginationProps } from "../../../../generic/molecules/navigation/Pagination/Pagination.type.js";
import type { BrandListItem } from "../../../../../utils/catalog/brandCatalog.js";
import type {
  BrandCatalogQuery,
  BrandFacetOptions,
} from "../../../../../utils/catalog/types.js";

/** Props for {@link BrandsListView}. */
export type BrandsListViewOwnProps = {
  companies: Company[];
  /**
   * Precomputed brand rows (counts, labels, popularity). Prefer this in
   * URL-controlled SSR pages so the client need not receive full motos/articles.
   */
  items?: BrandListItem[];
  /** Full moto universe for counts / filters (defaults to empty). */
  motos?: Moto[];
  /** Article universe for popularidad (recency + consistency). */
  articles?: Article[];
  breadcrumbs?: BreadcrumbItem[];
  enableFilters?: boolean;
  query?: BrandCatalogQuery;
  facets?: BrandFacetOptions;
  onQueryChange?: (query: BrandCatalogQuery) => void;
  pathname?: string;
  pagination?: Pick<
    PaginationProps,
    "page" | "totalPages" | "baseHref" | "hrefForPage" | "hrefSpec"
  > & {
    pageSize?: number;
    pageSizeOptions?: readonly number[];
    onPageSizeChange?: (pageSize: number) => void;
  };
  /** @deprecated Prefer catalog query `q`. */
  searchQuery?: string;
  /** @deprecated Prefer onQueryChange. */
  onSearchQueryChange?: (q: string) => void;
};

export type BrandsListViewProps = BrandsListViewOwnProps;
