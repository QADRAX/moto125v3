import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { HeaderBar } from "../HeaderBar/HeaderBar.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const compactHeaderSlotComponents = {
  root: Box,
  bar: HeaderBar,
} as const;

export type CompactHeaderSlotMap = typeof compactHeaderSlotComponents;

export const compactHeaderSlotPropsDefaults = {
  root: {
    sx: {
      zIndex: "header",
      bg: "white",
      border: "primaryThick",
    },
    "aria-hidden": "true",
  },
} satisfies SlotPropsOf<CompactHeaderSlotMap>;

export const compactHeaderStyles = {
  slots: compactHeaderSlotComponents,
  slotProps: compactHeaderSlotPropsDefaults,
} as const satisfies SlotStyleConfig<CompactHeaderSlotMap>;
