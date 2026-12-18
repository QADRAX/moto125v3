import { Box } from "../../../atoms/layout/Box/Box.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const gridSlotComponents = {
  root: Box,
} as const;

export type GridSlotMap = typeof gridSlotComponents;

export const gridSlotPropsDefaults = {
  root: {
    sx: { display: "grid" as const },
  },
} satisfies SlotPropsOf<GridSlotMap>;

export const gridStyles = {
  slots: gridSlotComponents,
  slotProps: gridSlotPropsDefaults,
} as const satisfies SlotStyleConfig<GridSlotMap>;
