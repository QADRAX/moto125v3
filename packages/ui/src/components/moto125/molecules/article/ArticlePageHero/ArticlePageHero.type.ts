import type { Article } from "@moto125/domain-types";

export type ArticlePageHeroLabels = {
  authorLabel: string;
  photosLabel: string;
  actionLabel: string;
};

/** Props for {@link ArticlePageHero}: cover, title, and meta for an article detail page. */
export type ArticlePageHeroOwnProps = {
  article: Article;
  labels: ArticlePageHeroLabels;
};

export type ArticlePageHeroProps = ArticlePageHeroOwnProps;
