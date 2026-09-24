import type { Company } from "@moto125/domain-types";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { ArticleRelatedCompaniesSectionSlotMap } from "./ArticleRelatedCompaniesSection.styles.js";

/**
 * Props for {@link ArticleRelatedCompaniesSection}: grid of brand cards linked to the article.
 */
export type ArticleRelatedCompaniesSectionOwnProps = {
  companies: Company[];
  /** Section heading. */
  heading?: string;
  className?: string;
};

export type ArticleRelatedCompaniesSectionProps =
  ArticleRelatedCompaniesSectionOwnProps &
    CreateSlotsAndSlotProps<ArticleRelatedCompaniesSectionSlotMap>;
