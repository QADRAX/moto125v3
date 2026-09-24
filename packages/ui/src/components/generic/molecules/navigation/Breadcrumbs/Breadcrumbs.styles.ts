import { Box } from "../../../atoms/layout/Box/Box.js";
import { Anchor } from "../../../atoms/actions/Anchor/Anchor.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const breadcrumbsSlotComponents = {
  root: Text,
  list: Box,
  link: Anchor,
  current: Box,
} as const;

export type BreadcrumbsSlotMap = typeof breadcrumbsSlotComponents;

export const breadcrumbsSlotPropsDefaults = {
  root: {
    variant: "caption" as const,
  },
  list: {
    sx: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      gap: "sm",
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
