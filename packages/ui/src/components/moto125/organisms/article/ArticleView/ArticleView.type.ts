import type { Article } from "@moto125/domain-types";

/**
 * Props for {@link ArticleView}: full article page (hero, blocks, footer, related carousel).
 */
export type ArticleViewProps = {
  article: Article;
  /** Related articles for the carousel (typically from `selectRelatedArticles`). */
  relatedArticles?: Article[];
  className?: string;
};
