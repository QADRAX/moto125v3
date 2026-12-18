import type { Article } from "@moto125/domain-types";

export type RelatedArticlesCarouselOwnProps = {
  articles: Article[];
  title: string;
  moreLabel: string;
  ariaLabel: string;
  moreHref?: string;
  intervalMs?: number;
};

export type RelatedArticlesCarouselProps = RelatedArticlesCarouselOwnProps;
