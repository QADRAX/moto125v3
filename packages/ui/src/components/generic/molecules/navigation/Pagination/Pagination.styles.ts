import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Anchor } from "../../../atoms/actions/Anchor/Anchor.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const paginationLinkSx = {
  px: "sm" as const,
  py: "xs" as const,
  border: "default" as const,
  rounded: "md" as const,
  hoverBg: "subtle" as const,
  transition: "colors" as const,
};

export const paginationSlotComponents = {
  root: Stack,
  pageLink: Anchor,
  ellipsis: Text,
} as const;

export type PaginationSlotMap = typeof paginationSlotComponents;

export const paginationSlotPropsDefaults = {
  root: {
    direction: "row" as const,
    wrap: true,
    align: "center" as const,
    gap: "sm" as const,
    sx: { mt: "lg" },
  },
  pageLink: {
    sx: paginationLinkSx,
  },
  ellipsis: {
    sx: { px: "sm" },
  },
} satisfies SlotPropsOf<PaginationSlotMap>;

export const paginationStyles = {
  slots: paginationSlotComponents,
  slotProps: paginationSlotPropsDefaults,
} as const satisfies SlotStyleConfig<PaginationSlotMap>;
