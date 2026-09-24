import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { ArticleVideoSectionSlotMap } from "./ArticleVideoSection.styles.js";

/**
 * Props for {@link ArticleVideoSection}.
 */
export type ArticleVideoSectionOwnProps = {
  src: string;
  title?: string | null;
  heading?: string;
  className?: string;
};

export type ArticleVideoSectionProps = ArticleVideoSectionOwnProps &
  CreateSlotsAndSlotProps<ArticleVideoSectionSlotMap>;
