import { Box } from "../../../atoms/layout/Box/Box.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const filterChipGroupSlotComponents = {
  root: Box,
  label: Text,
  group: Stack,
} as const;

export type FilterChipGroupSlotMap = typeof filterChipGroupSlotComponents;

export const filterChipGroupSlotPropsDefaults = {
  label: {
    component: "div" as const,
    variant: "overline" as const,
    mb: "none" as const,
    sx: { mb: "xs" },
  },
  group: {
    direction: "row" as const,
    wrap: true,
    gap: "sm" as const,
  },
} satisfies SlotPropsOf<FilterChipGroupSlotMap>;

export const filterChipGroupStyles = {
  slots: filterChipGroupSlotComponents,
  slotProps: filterChipGroupSlotPropsDefaults,
} as const satisfies SlotStyleConfig<FilterChipGroupSlotMap>;
