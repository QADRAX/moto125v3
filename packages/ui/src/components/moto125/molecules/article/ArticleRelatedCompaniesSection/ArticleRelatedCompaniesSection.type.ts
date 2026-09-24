import type { Company } from "@moto125/domain-types";

/**
 * Props for {@link ArticleRelatedCompaniesSection}: grid of brand cards linked to the article.
 */
export type ArticleRelatedCompaniesSectionOwnProps = {
  companies: Company[];
  /** Section heading. */
  heading?: string;
  className?: string;
};

export type ArticleRelatedCompaniesSectionProps = ArticleRelatedCompaniesSectionOwnProps;
