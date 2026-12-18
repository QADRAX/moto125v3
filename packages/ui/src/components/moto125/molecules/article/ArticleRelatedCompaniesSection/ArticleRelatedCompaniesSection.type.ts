import type { Company } from "@moto125/domain-types";

export type ArticleRelatedCompaniesSectionOwnProps = {
  companies: Company[];
  heading: string;
};

export type ArticleRelatedCompaniesSectionProps =
  ArticleRelatedCompaniesSectionOwnProps;
