import type { Article } from "@moto125/domain-types";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { ArticleViewSlotMap } from "./ArticleView.styles.js";

/**
 * Props for {@link ArticleView}: full article page (hero, blocks, footer, related carousel).
 */
export type ArticleViewOwnProps = {
  article: Article;
  /** Related articles for the carousel (typically from `selectRelatedArticles`). */
  relatedArticles?: Article[];
  className?: string;
};

export type ArticleViewProps = ArticleViewOwnProps &
  CreateSlotsAndSlotProps<ArticleViewSlotMap>;
