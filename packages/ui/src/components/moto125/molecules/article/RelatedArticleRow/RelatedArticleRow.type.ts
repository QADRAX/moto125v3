import type { Article } from "@moto125/domain-types";

export type RelatedArticleRowOwnProps = {
  article: Article;
  /** Fallback when `article.title` is empty (from messages). */
  fallbackTitle: string;
};

export type RelatedArticleRowProps = RelatedArticleRowOwnProps;
