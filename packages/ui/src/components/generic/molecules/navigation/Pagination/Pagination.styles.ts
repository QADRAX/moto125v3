import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Anchor } from "../../../atoms/actions/Anchor/Anchor.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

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
    justify: "center" as const,
    gap: "xs" as const,
  },
  pageLink: {
    variant: "catalogPagination" as const,
    underline: "none" as const,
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
