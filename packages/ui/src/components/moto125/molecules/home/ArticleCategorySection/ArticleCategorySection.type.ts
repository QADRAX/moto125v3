import type { Article } from "@moto125/domain-types";

/** Props for {@link ArticleCategorySection}: home category row. */
export type ArticleCategorySectionOwnProps = {
  title: string;
  moreHref: string;
  articles: Article[];
  moreLabel?: string;
};

export type ArticleCategorySectionProps = ArticleCategorySectionOwnProps;
