import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import { RelatedArticleRow } from "../RelatedArticleRow/RelatedArticleRow.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const relatedArticlesListSlotComponents = {
  root: Box,
  header: SectionHeader,
  list: Box,
  row: RelatedArticleRow,
  loadMore: Button,
} as const;

export type RelatedArticlesListSlotMap = typeof relatedArticlesListSlotComponents;

export const relatedArticlesListSlotPropsDefaults = {
  root: { component: "section" as const, sx: { mt: "xl" } },
  list: {
    component: "ul" as const,
    role: "list",
    sx: {
      display: "flex",
      flexDirection: "column",
      gap: "sm",
      listStyle: "none",
      m: "none",
      p: "none",
    },
  },
  loadMore: { type: "button" as const, variant: "outlined" as const },
} satisfies SlotPropsOf<RelatedArticlesListSlotMap>;

export const relatedArticlesListStyles = {
  slots: relatedArticlesListSlotComponents,
  slotProps: relatedArticlesListSlotPropsDefaults,
} as const satisfies SlotStyleConfig<RelatedArticlesListSlotMap>;
