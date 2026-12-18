import type { Article, Company, Moto } from "@moto125/domain-types";
import type {
  ArticleCatalogQuery,
  ArticleFacetOptions,
  MotoCatalogQuery,
  SearchTab,
} from "../../../../../utils/catalog/types.js";
import type { PaginationHrefSpec } from "../../../../shared/molecules/navigation/Pagination/Pagination.type.js";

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
  /** `loading` / `error` replace the results (route loading and error UI). */
  status?: "ready" | "loading" | "error";
  onRetry?: () => void;
  /** Article tab */
  articleResults?: SearchArticleResult[];
  articleTotal?: number;
  /** Brand / model / sort applied to the article tab (without the text). */
  articleQuery?: ArticleCatalogQuery;
  /** Enables the article filters when set. */
  articleFacets?: ArticleFacetOptions;
  /** Moto tab */
  motoResults?: SearchMotoResult[];
  motoTotal?: number;
  motoQuery?: MotoCatalogQuery;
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
