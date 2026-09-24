import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Badge } from "../../../../generic/atoms/feedback/Badge/Badge.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const articleFooterSlotComponents = {
  root: Box,
  tags: Box,
  badge: Badge,
} as const;

export type ArticleFooterSlotMap = typeof articleFooterSlotComponents;

export const articleFooterSlotPropsDefaults = {
  root: {
    component: "footer" as const,
    sx: { mt: "xl", spaceY: "md" },
  },
  tags: {
    sx: { display: "flex", flexWrap: "wrap", gap: "sm" },
  },
  badge: {
    variant: "outlined" as const,
    color: "default" as const,
  },
} satisfies SlotPropsOf<ArticleFooterSlotMap>;

export const articleFooterStyles = {
  slots: articleFooterSlotComponents,
  slotProps: articleFooterSlotPropsDefaults,
} as const satisfies SlotStyleConfig<ArticleFooterSlotMap>;
