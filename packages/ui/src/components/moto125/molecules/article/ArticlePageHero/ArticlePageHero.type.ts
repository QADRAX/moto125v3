import type { Article } from "@moto125/domain-types";

/** Props for {@link ArticlePageHero}: cover, title, and meta for an article detail page. */
export type ArticlePageHeroProps = {
  article: Article;
  className?: string;
};
