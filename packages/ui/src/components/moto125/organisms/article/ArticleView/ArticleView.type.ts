import type { Components } from "react-markdown";
import type { Article } from "@moto125/domain-types";

/**
 * Props for {@link ArticleView}: full article page (hero, blocks, footer, related carousel).
 */
export type ArticleViewOwnProps = {
  article: Article;
  /** Related articles for the carousel (typically from `selectRelatedArticles`). */
  relatedArticles?: Article[];
  /**
   * Partial react-markdown overrides merged onto article body components
   * (e.g. GA-tracked links/headings from the host app).
   */
  markdownComponents?: Partial<Components>;
};

export type ArticleViewProps = ArticleViewOwnProps;
