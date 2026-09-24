import { Box } from "../../../atoms/layout/Box/Box.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Heading } from "../../../atoms/typography/Heading/Heading.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const sectionHeaderSlotComponents = {
  root: Box,
  row: Stack,
  title: Heading,
  action: Text,
} as const;

export type SectionHeaderSlotMap = typeof sectionHeaderSlotComponents;

export const sectionHeaderSlotPropsDefaults = {
  root: {
    sx: { border: "default", bg: "surface", mb: "md" },
  },
  row: {
    direction: "row" as const,
    align: "center" as const,
    justify: "between" as const,
    gap: "sm" as const,
  },
  title: {
    level: 2,
    sx: {
      m: "none",
      textTransform: "uppercase",
    },
  },
  action: {
    component: "span" as const,
    variant: "overline" as const,
    sx: {
      shrink: 0,
      font: "heading",
    },
    style: { marginRight: 12 },
  },
} satisfies SlotPropsOf<SectionHeaderSlotMap>;

export const sectionHeaderStyles = {
  slots: sectionHeaderSlotComponents,
  slotProps: sectionHeaderSlotPropsDefaults,
} as const satisfies SlotStyleConfig<SectionHeaderSlotMap>;
