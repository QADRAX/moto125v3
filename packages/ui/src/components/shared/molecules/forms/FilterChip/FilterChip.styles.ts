import { Box } from "../../../atoms/layout/Box/Box.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const filterChipSlotComponents = {
  root: Box,
  label: Box,
  count: Text,
} as const;

export type FilterChipSlotMap = typeof filterChipSlotComponents;

export const filterChipSlotPropsDefaults = {
  root: {
    component: "button" as const,
    type: "button" as const,
    sx: {
      display: "inlineFlex",
      alignItems: "center",
      gap: "xs",
      rounded: "full",
      px: "sm",
      py: "xs",
      font: "body",
      fontSize: "xs",
      border: "default",
      cursor: "pointer",
      select: "none",
    },
  },
  label: {
    component: "span" as const,
  },
  count: {
    component: "span" as const,
    variant: "meta" as const,
    mb: "none" as const,
    sx: { opacity: "muted" },
  },
} satisfies SlotPropsOf<FilterChipSlotMap>;

export const filterChipStyles = {
  slots: filterChipSlotComponents,
  slotProps: filterChipSlotPropsDefaults,
} as const satisfies SlotStyleConfig<FilterChipSlotMap>;
