import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import { ArticleEmphasisGrid } from "../../media/ArticleEmphasisGrid/ArticleEmphasisGrid.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const articleCategorySectionSlotComponents = {
  root: Box,
  header: SectionHeader,
  grid: ArticleEmphasisGrid,
} as const;

export type ArticleCategorySectionSlotMap =
  typeof articleCategorySectionSlotComponents;

export const articleCategorySectionSlotPropsDefaults = {
  root: {
    component: "section" as const,
    sx: {
      mx: "auto",
      maxWidth: "page",
      px: "md",
      py: "lg",
      mb: "md",
    },
  },
} satisfies SlotPropsOf<ArticleCategorySectionSlotMap>;

export const articleCategorySectionStyles = {
  slots: articleCategorySectionSlotComponents,
  slotProps: articleCategorySectionSlotPropsDefaults,
} as const satisfies SlotStyleConfig<ArticleCategorySectionSlotMap>;
