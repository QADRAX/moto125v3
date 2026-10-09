import type { Article, Company, Moto } from "@moto125/domain-types";
import type {
  MotoCatalogQuery,
  MotoFacetOptions,
  SearchTab,
} from "../../../../../utils/catalog/types.js";
import type { PaginationHrefSpec } from "../../../../generic/molecules/navigation/Pagination/Pagination.type.js";

export type SearchArticleResult = {
  article: Article;
  snippetHtml?: string;
};

export type SearchMotoResult = {
  moto: Moto;
};

export type SearchBrandResult = {
  company: Company;
  activeMotoCount: number;
};

export type SearchViewOwnProps = {
  query: string;
  tab: SearchTab;
  formAction?: string;
  /** Article tab */
  articleResults?: SearchArticleResult[];
  articleTotal?: number;
  articleRangeStart?: number;
  /** Moto tab */
  motoResults?: SearchMotoResult[];
  motoTotal?: number;
  motoQuery?: MotoCatalogQuery;
  motoFacets?: MotoFacetOptions;
  motoPathname?: string;
  /** Brand tab */
  brandResults?: SearchBrandResult[];
  brandTotal?: number;
  pagination?: {
    page: number;
    totalPages: number;
    pageSize?: number;
    pageSizeOptions?: readonly number[];
    /** Serializable — do not pass functions from RSC. */
    hrefSpec: PaginationHrefSpec;
  };
};

export type SearchViewProps = SearchViewOwnProps;

/** @deprecated Use SearchArticleResult */
export type SearchResultItem = SearchArticleResult;
