import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const fortalezasDebilidadesBlockSlotComponents = {
  root: Box,
  header: SectionHeader,
  table: Box,
} as const;

export type FortalezasDebilidadesBlockSlotMap =
  typeof fortalezasDebilidadesBlockSlotComponents;

export const fortalezasDebilidadesBlockSlotPropsDefaults = {
  root: { component: "section" as const, sx: { mt: "lg" } },
  table: {
    component: "table" as const,
    sx: { width: "full", borderCollapse: "collapse", shadow: "sm" },
  },
} satisfies SlotPropsOf<FortalezasDebilidadesBlockSlotMap>;

export const fortalezasDebilidadesBlockStyles = {
  slots: fortalezasDebilidadesBlockSlotComponents,
  slotProps: fortalezasDebilidadesBlockSlotPropsDefaults,
} as const satisfies SlotStyleConfig<FortalezasDebilidadesBlockSlotMap>;
