import { Box } from "../../../atoms/layout/Box/Box.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Grid } from "../Grid/Grid.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const groupedGridSlotComponents = {
  root: Stack,
  group: Stack,
  rail: Box,
  content: Stack,
  grid: Grid,
} as const;

export type GroupedGridSlotMap = typeof groupedGridSlotComponents;

export const groupedGridSlotPropsDefaults = {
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
  grid: {
    min: "md" as const,
    gap: "md" as const,
  },
} satisfies SlotPropsOf<GroupedGridSlotMap>;

export const groupedGridStyles = {
  slots: groupedGridSlotComponents,
  slotProps: groupedGridSlotPropsDefaults,
} as const satisfies SlotStyleConfig<GroupedGridSlotMap>;
