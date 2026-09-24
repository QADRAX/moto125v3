import type { Article } from "@moto125/domain-types";
import type { Sx } from "../../../../../utils/sx.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { ArticleCategorySectionSlotMap } from "./ArticleCategorySection.styles.js";

/** Props for {@link ArticleCategorySection}: home category row. */
export type ArticleCategorySectionOwnProps = {
  title: string;
  moreHref: string;
  articles: Article[];
  moreLabel?: string;
  className?: string;
  sx?: Sx;
};

export type ArticleCategorySectionProps = ArticleCategorySectionOwnProps &
  CreateSlotsAndSlotProps<ArticleCategorySectionSlotMap>;
