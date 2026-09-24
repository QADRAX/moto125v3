import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { ArticlePageHero } from "../../../molecules/article/ArticlePageHero/ArticlePageHero.js";
import { ArticleContent } from "../ArticleContent/ArticleContent.js";
import { ArticleFooter } from "../../../molecules/article/ArticleFooter/ArticleFooter.js";
import { RelatedArticlesCarousel } from "../RelatedArticlesCarousel/RelatedArticlesCarousel.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const articleViewSlotComponents = {
  root: Box,
  hero: ArticlePageHero,
  contentWrap: Container,
  content: ArticleContent,
  footer: ArticleFooter,
  carousel: RelatedArticlesCarousel,
} as const;

export type ArticleViewSlotMap = typeof articleViewSlotComponents;

export const articleViewSlotPropsDefaults =
  {} satisfies SlotPropsOf<ArticleViewSlotMap>;

export const articleViewStyles = {
  slots: articleViewSlotComponents,
  slotProps: articleViewSlotPropsDefaults,
} as const satisfies SlotStyleConfig<ArticleViewSlotMap>;
