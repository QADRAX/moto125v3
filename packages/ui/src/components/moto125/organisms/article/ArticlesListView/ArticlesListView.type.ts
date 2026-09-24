import type { Article } from "@moto125/domain-types";
import type { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import type { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import type { ArticleEmphasisGrid } from "../../../molecules/media/ArticleEmphasisGrid/ArticleEmphasisGrid.js";
import type { Pagination } from "../../../../generic/molecules/navigation/Pagination/Pagination.js";
import type { PaginationProps } from "../../../../generic/molecules/navigation/Pagination/Pagination.type.js";

/** Props for {@link ArticlesListView}. */
export type ArticlesListViewOwnProps = {
  title: string;
  articles: Article[];
  pagination?: Pick<
    PaginationProps,
    "page" | "totalPages" | "baseHref" | "hrefForPage"
  >;
  allEmphasis?: boolean;
  titleVisuallyHidden?: boolean;
};

export type ArticlesListViewProps = ArticlesListViewOwnProps;
