import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { ArticleMediaCard } from "../ArticleMediaCard/ArticleMediaCard.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const articleEmphasisGridSlotComponents = {
  root: Box,
  item: Box,
  card: ArticleMediaCard,
} as const;

export type ArticleEmphasisGridSlotMap = typeof articleEmphasisGridSlotComponents;

export const articleEmphasisGridSlotPropsDefaults = {
  root: {
    sx: {
      display: "grid",
      gridCols: 4,
      gap: "lg",
      itemsStretch: true,
    },
  },
  item: {
    sx: { height: "full" },
  },
} satisfies SlotPropsOf<ArticleEmphasisGridSlotMap>;

export const articleEmphasisGridStyles = {
  slots: articleEmphasisGridSlotComponents,
  slotProps: articleEmphasisGridSlotPropsDefaults,
} as const satisfies SlotStyleConfig<ArticleEmphasisGridSlotMap>;
