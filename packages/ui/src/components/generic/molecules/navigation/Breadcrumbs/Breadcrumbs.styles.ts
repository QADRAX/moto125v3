import { Box } from "../../../atoms/layout/Box/Box.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Anchor } from "../../../atoms/actions/Anchor/Anchor.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const breadcrumbsSlotComponents = {
  root: Text,
  list: Stack,
  link: Anchor,
  current: Box,
} as const;

export type BreadcrumbsSlotMap = typeof breadcrumbsSlotComponents;

export const breadcrumbsSlotPropsDefaults = {
  root: {
    variant: "caption" as const,
  },
  list: {
    component: "ol" as const,
    direction: "row" as const,
    wrap: true,
    align: "center" as const,
    gap: "sm" as const,
    sx: {
      listStyle: "none",
      m: "none",
      p: "none",
    },
  },
  current: {
    sx: { color: "heading" },
  },
} satisfies SlotPropsOf<BreadcrumbsSlotMap>;

export const breadcrumbsStyles = {
  slots: breadcrumbsSlotComponents,
  slotProps: breadcrumbsSlotPropsDefaults,
} as const satisfies SlotStyleConfig<BreadcrumbsSlotMap>;
