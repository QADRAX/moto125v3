import { Box } from "../../../atoms/layout/Box/Box.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const autoFillGridSlotComponents = {
  root: Box,
} as const;

export type AutoFillGridSlotMap = typeof autoFillGridSlotComponents;

export const autoFillGridSlotPropsDefaults = {
  root: {
    sx: { display: "grid" },
  },
} satisfies SlotPropsOf<AutoFillGridSlotMap>;

export const autoFillGridStyles = {
  slots: autoFillGridSlotComponents,
  slotProps: autoFillGridSlotPropsDefaults,
} as const satisfies SlotStyleConfig<AutoFillGridSlotMap>;
