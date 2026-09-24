import { Box } from "../../../atoms/layout/Box/Box.js";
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
  root: Box,
  pageLink: Anchor,
  ellipsis: Text,
} as const;

export type PaginationSlotMap = typeof paginationSlotComponents;

export const paginationSlotPropsDefaults = {
  root: {
    sx: {
      mt: "lg",
      display: "flex",
      alignItems: "center",
      gap: "sm",
      flexWrap: "wrap",
    },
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
