import type { Article } from "@moto125/domain-types";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { ArticleFooterSlotMap } from "./ArticleFooter.styles.js";

/** Props for {@link ArticleFooter}: tag list under article content. */
export type ArticleFooterOwnProps = {
  article: Article;
  className?: string;
};

export type ArticleFooterProps = ArticleFooterOwnProps &
  CreateSlotsAndSlotProps<ArticleFooterSlotMap>;

export type { Article };
