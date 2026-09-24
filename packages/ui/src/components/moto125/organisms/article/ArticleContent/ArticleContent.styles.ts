import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const articleContentSlotComponents = {
  root: Box,
} as const;

export type ArticleContentSlotMap = typeof articleContentSlotComponents;

export const articleContentSlotPropsDefaults = {
  root: {
    sx: {
      display: "flex",
      flexDirection: "column",
      gap: "lg",
    },
  },
} satisfies SlotPropsOf<ArticleContentSlotMap>;

export const articleContentStyles = {
  slots: articleContentSlotComponents,
  slotProps: articleContentSlotPropsDefaults,
} as const satisfies SlotStyleConfig<ArticleContentSlotMap>;
