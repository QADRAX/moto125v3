import type { Article } from "@moto125/domain-types";

/** Props for {@link ArticleCategorySection}: home category row. */
export type ArticleCategorySectionOwnProps = {
  title: string;
  moreHref: string;
  articles: Article[];
  /** "Ver más" link copy (`m.common.more`), passed by the parent organism. */
  moreLabel: string;
};

export type ArticleCategorySectionProps = ArticleCategorySectionOwnProps;
