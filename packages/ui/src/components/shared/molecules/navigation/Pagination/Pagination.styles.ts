import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Anchor } from "../../../atoms/actions/Anchor/Anchor.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { Box } from "../../../atoms/layout/Box/Box.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const paginationSlotComponents = {
  root: Stack,
  pageLink: Anchor,
  pageSlot: Box,
  ellipsis: Text,
} as const;

export type PaginationSlotMap = typeof paginationSlotComponents;

/** Fixed chrome width so empty slots keep the same footprint as page links. */
const PAGE_SLOT_STYLE = {
  minWidth: "2.25rem",
  height: "2.25rem",
} as const;

export const paginationSlotPropsDefaults = {
  root: {
    direction: "row" as const,
    wrap: false,
    align: "center" as const,
    justify: "end" as const,
    gap: "xs" as const,
  },
  pageLink: {
    variant: "catalogPagination" as const,
    underline: "none" as const,
  },
  pageSlot: {
    shrink: 0 as const,
    display: "inlineFlex" as const,
    style: PAGE_SLOT_STYLE,
  },
  ellipsis: {
    component: "span" as const,
    variant: "micro" as const,
    weight: "bold" as const,
    leading: "none" as const,
    mb: "none" as const,
    opacity: "muted" as const,
    display: "inlineFlex" as const,
    shrink: 0,
    sx: {
      width: "2xs",
      alignItems: "center",
      justifyContent: "center",
      px: "xs",
    },
  },
} satisfies SlotPropsOf<PaginationSlotMap>;

export const paginationStyles = {
  slots: paginationSlotComponents,
  slotProps: paginationSlotPropsDefaults,
} as const satisfies SlotStyleConfig<PaginationSlotMap>;
