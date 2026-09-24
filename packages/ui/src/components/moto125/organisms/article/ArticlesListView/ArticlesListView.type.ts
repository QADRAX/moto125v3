import type { Article } from "@moto125/domain-types";
import type { Sx } from "../../../../../utils/sx.js";
import type { PaginationProps } from "../../../../generic/molecules/navigation/Pagination/Pagination.type.js";

/** Props for {@link ArticlesListView}. */
export type ArticlesListViewProps = {
  title: string;
  articles: Article[];
  pagination?: Pick<
    PaginationProps,
    "page" | "totalPages" | "baseHref" | "hrefForPage"
  >;
  allEmphasis?: boolean;
  titleVisuallyHidden?: boolean;
  className?: string;
  sx?: Sx;
};
