import { Box } from "../../../atoms/layout/Box/Box.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { List } from "../../../atoms/layout/List/List.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const groupedListSlotComponents = {
  root: Stack,
  group: Stack,
  rail: Box,
  content: Stack,
  list: List,
} as const;

export type GroupedListSlotMap = typeof groupedListSlotComponents;

export const groupedListSlotPropsDefaults = {
  root: {
    direction: "column" as const,
    gap: "xl" as const,
    width: "full" as const,
  },
  group: {
    direction: "row" as const,
    align: "stretch" as const,
    gap: "sm" as const,
    width: "full" as const,
    minWidthZero: true,
  },
  rail: {
    shrink: 0 as const,
    bg: "primary" as const,
    style: { width: 3 },
    "aria-hidden": true as const,
  },
  content: {
    direction: "column" as const,
    gap: "md" as const,
    grow: true,
    minWidthZero: true,
  },
  list: {
    gap: "sm" as const,
  },
} satisfies SlotPropsOf<GroupedListSlotMap>;

export const groupedListStyles = {
  slots: groupedListSlotComponents,
  slotProps: groupedListSlotPropsDefaults,
} as const satisfies SlotStyleConfig<GroupedListSlotMap>;
