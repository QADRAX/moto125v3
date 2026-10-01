import { Box } from "../../../atoms/layout/Box/Box.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { IconButton } from "../../../atoms/actions/IconButton/IconButton.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { Badge } from "../../../atoms/feedback/Badge/Badge.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const filterPanelControlSlotComponents = {
  root: Box,
  trigger: IconButton,
  triggerLabel: Text,
  badge: Badge,
  badgeLabel: Text,
  badgeRow: Stack,
  panel: Box,
  panelHeader: Stack,
  panelTitle: Text,
  close: IconButton,
  body: Stack,
} as const;

export type FilterPanelControlSlotMap = typeof filterPanelControlSlotComponents;

export const filterPanelControlSlotPropsDefaults = {
  root: {
    style: { display: "contents" },
  },
  trigger: {
    type: "button" as const,
    variant: "ghost" as const,
    size: "comfortable" as const,
    sx: { overflow: "visible", color: "heading" },
  },
  triggerLabel: {
    component: "span" as const,
    variant: "dockAction" as const,
    truncate: true as const,
    maxWidth: "sm" as const,
    visibleFrom: "sm" as const,
    mb: "none" as const,
  },
  badge: {
    variant: "filled" as const,
    color: "primary" as const,
    position: "absolute" as const,
    select: "none" as const,
    display: "inlineFlex" as const,
    sx: { pointerEvents: "none" },
    style: {
      top: -2,
      right: -2,
      minWidth: 16,
      height: 16,
      paddingInline: 2,
    },
    "data-testid": "catalog-filters-badge",
  },
  badgeLabel: {
    component: "span" as const,
    variant: "micro" as const,
    mb: "none" as const,
  },
  badgeRow: {
    direction: "row" as const,
    align: "center" as const,
    justify: "center" as const,
    width: "full" as const,
    height: "full" as const,
  },
  panel: {
    role: "region" as const,
    position: "absolute" as const,
    maxWidth: "full" as const,
    width: "filterPanel" as const,
    border: "default" as const,
    bg: "surface" as const,
    p: "sm" as const,
    top: "full" as const,
    sx: { right: "0" },
    style: { zIndex: 60, borderTopWidth: 0 },
    "data-filter-panel": true as const,
  },
  panelHeader: {
    direction: "row" as const,
    align: "center" as const,
    justify: "between" as const,
    gap: "sm" as const,
  },
  panelTitle: {
    component: "span" as const,
    variant: "micro" as const,
    weight: "bold" as const,
    mb: "none" as const,
  },
  close: {
    type: "button" as const,
    variant: "ghost" as const,
    size: "comfortable" as const,
  },
  body: {
    gap: "md" as const,
  },
} satisfies SlotPropsOf<FilterPanelControlSlotMap>;

export const filterPanelControlStyles = {
  slots: filterPanelControlSlotComponents,
  slotProps: filterPanelControlSlotPropsDefaults,
} as const satisfies SlotStyleConfig<FilterPanelControlSlotMap>;
