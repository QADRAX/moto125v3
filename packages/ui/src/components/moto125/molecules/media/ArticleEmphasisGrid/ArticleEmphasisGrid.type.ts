import type { Article } from "@moto125/domain-types";
import type { Sx } from "../../../../../utils/sx.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { ArticleEmphasisGridSlotMap } from "./ArticleEmphasisGrid.styles.js";

/** Props for {@link ArticleEmphasisGrid}: 4-col article grid with span emphasis. */
export type ArticleEmphasisGridOwnProps = {
  articles: Article[];
  /** When true, every card is emphasized (lg col-span-2 + large size). */
  allEmphasis?: boolean;
  className?: string;
  sx?: Sx;
};

export type ArticleEmphasisGridProps = ArticleEmphasisGridOwnProps &
  CreateSlotsAndSlotProps<ArticleEmphasisGridSlotMap>;
