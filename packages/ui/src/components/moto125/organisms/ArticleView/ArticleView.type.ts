import type { Article } from "@moto125/domain-types";

export type ArticleViewProps = {
  article: Article;
  /** Related articles for the carousel (use selectRelatedArticles). */
  relatedArticles?: Article[];
  className?: string;
};
