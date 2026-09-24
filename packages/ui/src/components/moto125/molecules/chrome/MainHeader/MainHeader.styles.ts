import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { HeaderBar } from "../HeaderBar/HeaderBar.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const mainHeaderSlotComponents = {
  root: Box,
  bar: HeaderBar,
  spacer: Box,
} as const;

export type MainHeaderSlotMap = typeof mainHeaderSlotComponents;

export const mainHeaderSlotPropsDefaults = {
  root: { component: "header" as const },
  spacer: { "aria-hidden": true, sx: { height: "lg" } },
} satisfies SlotPropsOf<MainHeaderSlotMap>;

export const mainHeaderStyles = {
  slots: mainHeaderSlotComponents,
  slotProps: mainHeaderSlotPropsDefaults,
} as const satisfies SlotStyleConfig<MainHeaderSlotMap>;
