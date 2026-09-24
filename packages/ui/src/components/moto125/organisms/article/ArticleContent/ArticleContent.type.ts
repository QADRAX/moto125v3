import type { ArticleContentBlock, Company, Moto } from "@moto125/domain-types";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { ArticleContentSlotMap } from "./ArticleContent.styles.js";

/**
 * Props for {@link ArticleContent}: article body (CMS blocks, video, related motos/brands).
 */
export type ArticleContentOwnProps = {
  blocks?: ArticleContentBlock[] | null;
  youtubeLink?: string | null;
  youtubeTitle?: string | null;
  motos?: Moto[] | null;
  companies?: Company[] | null;
  className?: string;
  sx?: Sx;
};

export type ArticleContentProps = ArticleContentOwnProps &
  CreateSlotsAndSlotProps<ArticleContentSlotMap>;
