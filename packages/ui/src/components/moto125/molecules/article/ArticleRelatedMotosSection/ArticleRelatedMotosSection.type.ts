import type { Moto } from "@moto125/domain-types";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { ArticleRelatedMotosSectionSlotMap } from "./ArticleRelatedMotosSection.styles.js";

/**
 * Props for {@link ArticleRelatedMotosSection}: grid of moto cards linked to the article.
 */
export type ArticleRelatedMotosSectionOwnProps = {
  motos: Moto[];
  /** Section heading. */
  heading?: string;
  className?: string;
};

export type ArticleRelatedMotosSectionProps = ArticleRelatedMotosSectionOwnProps &
  CreateSlotsAndSlotProps<ArticleRelatedMotosSectionSlotMap>;
