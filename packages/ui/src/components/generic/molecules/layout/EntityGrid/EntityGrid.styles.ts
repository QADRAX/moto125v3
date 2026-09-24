import { Box } from "../../../atoms/layout/Box/Box.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const entityGridSlotComponents = {
  root: Box,
} as const;

export type EntityGridSlotMap = typeof entityGridSlotComponents;

export const entityGridSlotPropsDefaults = {
  root: {
    sx: { display: "grid" },
  },
} satisfies SlotPropsOf<EntityGridSlotMap>;

export const entityGridStyles = {
  slots: entityGridSlotComponents,
  slotProps: entityGridSlotPropsDefaults,
} as const satisfies SlotStyleConfig<EntityGridSlotMap>;
