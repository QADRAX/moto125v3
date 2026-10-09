import type { Company, Moto, MotoClass, MotoType } from "@moto125/domain-types";
import type { BreadcrumbItem } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";
import type { PaginationProps } from "../../../../generic/molecules/navigation/Pagination/Pagination.type.js";
import type {
  MotoCatalogQuery,
  MotoFacetOptions,
} from "../../../../../utils/catalog/types.js";

export type MotosByTypeViewOwnProps = {
  title: string;
  /**
   * Moto universe for this page (usually all of one type).
   * The view filters this list interactively unless `query`+`facets` are
   * provided for controlled/URL mode.
   */
  motos: Moto[];
  breadcrumbs?: BreadcrumbItem[];
  /** Show catalog filter bar (default true). */
  enableFilters?: boolean;
  /** Default active-only when using internal filter state. */
  defaultActiveOnly?: boolean;
  /** Controlled / URL mode */
  pathname?: string;
  query?: MotoCatalogQuery;
  facets?: MotoFacetOptions;
  onQueryChange?: (query: MotoCatalogQuery) => void;
  pagination?: Pick<
    PaginationProps,
    "page" | "totalPages" | "baseHref" | "hrefForPage" | "hrefSpec"
  > & {
    pageSize?: number;
    pageSizeOptions?: readonly number[];
    onPageSizeChange?: (pageSize: number) => void;
  };
  /** Flat popularidad scores (`documentId` / `moto125Id`). */
  popularityByMotoId?: Record<string, number>;
  /** Strapi icon catalogs when nested moto media is missing. */
  iconCatalog?: {
    companies?: Company[];
    motoTypes?: MotoType[];
    motoClasses?: MotoClass[];
  };
  emptyMessage?: string;
};

export type MotosByTypeViewProps = MotosByTypeViewOwnProps;
