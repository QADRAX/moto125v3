import { Box } from "../../../atoms/layout/Box/Box.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { Badge } from "../../../atoms/feedback/Badge/Badge.js";
import { Menu } from "../../navigation/Menu/Menu.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

/**
 * FilterMenu composes Menu; slots wrap chrome around the Menu trigger children
 * and expose the Menu itself as `root`.
 */
export const filterMenuSlotComponents = {
  root: Menu,
  triggerLabel: Text,
  labelWrap: Box,
  badge: Badge,
  badgeLabel: Text,
  badgeRow: Stack,
  iconWrap: Box,
} as const;

export type FilterMenuSlotMap = typeof filterMenuSlotComponents;

export const filterMenuSlotPropsDefaults = {
  triggerLabel: {
    component: "span" as const,
    variant: "dockAction" as const,
    truncate: true as const,
    maxWidth: "sm" as const,
    inlineFrom: "sm" as const,
    mb: "none" as const,
  },
  labelWrap: {
    position: "relative" as const,
    display: "inlineFlex" as const,
    minWidthZero: true as const,
  },
  badge: {
    variant: "filled" as const,
    color: "primary" as const,
    position: "absolute" as const,
    select: "none" as const,
    display: "inlineFlex" as const,
    sx: { pointerEvents: "none" },
    style: {
      top: -5,
      right: -7,
      minWidth: 12,
      height: 12,
      paddingInline: 2,
    },
    "data-testid": "catalog-filters-badge",
  },
  badgeLabel: {
    component: "span" as const,
    variant: "micro" as const,
    mb: "none" as const,
    style: { fontSize: 9, lineHeight: 1 },
  },
  badgeRow: {
    direction: "row" as const,
    align: "center" as const,
    justify: "center" as const,
    width: "full" as const,
    height: "full" as const,
  },
  iconWrap: {
    display: "inlineFlex" as const,
    shrink: 0 as const,
  },
} satisfies SlotPropsOf<FilterMenuSlotMap>;

export const filterMenuStyles = {
  slots: filterMenuSlotComponents,
  slotProps: filterMenuSlotPropsDefaults,
} as const satisfies SlotStyleConfig<FilterMenuSlotMap>;
