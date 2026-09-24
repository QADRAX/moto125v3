import type { Article } from "@moto125/domain-types";
import type { Sx } from "../../../../../utils/sx.js";

export type SearchResultItem = {
  article: Article;
  snippetHtml?: string;
};

export type SearchViewProps = {
  query: string;
  results: SearchResultItem[];
  total: number;
  rangeStart: number;
  formAction?: string;
  pagination?: {
    page: number;
    totalPages: number;
    hrefForPage: (p: number) => string;
  };
  className?: string;
  sx?: Sx;
};
