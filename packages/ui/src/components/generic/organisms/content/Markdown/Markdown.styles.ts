import { Box } from "../../../atoms/layout/Box/Box.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const markdownSlotComponents = {
  root: Box,
} as const;

export type MarkdownSlotMap = typeof markdownSlotComponents;

export const markdownSlotPropsDefaults = {
  root: {
    component: "section" as const,
    className: "prose max-w-none",
    sx: { maxWidth: "prose", width: "full", mx: "auto" },
  },
} satisfies SlotPropsOf<MarkdownSlotMap>;

export const markdownStyles = {
  slots: markdownSlotComponents,
  slotProps: markdownSlotPropsDefaults,
} as const satisfies SlotStyleConfig<MarkdownSlotMap>;
