import { Box } from "../../../atoms/layout/Box/Box.js";
import { Heading } from "../../../atoms/typography/Heading/Heading.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const sectionHeaderSlotComponents = {
  root: Box,
  title: Heading,
  action: Box,
} as const;

export type SectionHeaderSlotMap = typeof sectionHeaderSlotComponents;

export const sectionHeaderSlotPropsDefaults = {
  root: {
    sx: { border: "default", bg: "surface", mb: "md" },
  },
  title: {
    level: 2,
    sx: {
      m: "none",
      fontSize: "lg",
      fontWeight: "bold",
      textTransform: "uppercase",
    },
  },
  action: {
    sx: {
      shrink: 0,
      fontSize: "xs",
      font: "heading",
      textTransform: "uppercase",
    },
    style: { marginRight: 12 },
  },
} satisfies SlotPropsOf<SectionHeaderSlotMap>;

export const sectionHeaderStyles = {
  slots: sectionHeaderSlotComponents,
  slotProps: sectionHeaderSlotPropsDefaults,
} as const satisfies SlotStyleConfig<SectionHeaderSlotMap>;
