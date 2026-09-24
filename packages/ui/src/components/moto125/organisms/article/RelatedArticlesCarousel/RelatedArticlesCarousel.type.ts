import type { Article } from "@moto125/domain-types";

/**
 * Props for {@link RelatedArticlesCarousel}: horizontal list of related article cards.
 */
export type RelatedArticlesCarouselProps = {
  /** Pre-selected related articles (caller runs `selectRelatedArticles`). */
  articles: Article[];
  title?: string;
  moreHref?: string;
  moreLabel?: string;
  intervalMs?: number;
  className?: string;
};
