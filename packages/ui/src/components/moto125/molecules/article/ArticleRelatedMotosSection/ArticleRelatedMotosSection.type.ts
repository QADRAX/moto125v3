import type { Moto } from "@moto125/domain-types";

/**
 * Props for {@link ArticleRelatedMotosSection}: grid of moto cards linked to the article.
 */
export type ArticleRelatedMotosSectionOwnProps = {
  motos: Moto[];
  /** Section heading. */
  heading?: string;
  className?: string;
};

export type ArticleRelatedMotosSectionProps = ArticleRelatedMotosSectionOwnProps;
