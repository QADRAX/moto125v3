import type { Article } from "@moto125/domain-types";

/** Props for {@link ArticleEmphasisGrid}: 4-col article grid with span emphasis. */
export type ArticleEmphasisGridOwnProps = {
  articles: Article[];
  /** When true, every card is emphasized (lg col-span-2 + large size). */
  allEmphasis?: boolean;
};

export type ArticleEmphasisGridProps = ArticleEmphasisGridOwnProps;
