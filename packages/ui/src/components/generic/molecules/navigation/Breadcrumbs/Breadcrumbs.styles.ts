import { Text } from "../../../atoms/typography/Text/Text.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Anchor } from "../../../atoms/actions/Anchor/Anchor.js";
import { Box } from "../../../atoms/layout/Box/Box.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";
import {
  BREADCRUMB_FADE_TRANSITION,
  BREADCRUMB_RAIL_HEIGHT,
} from "./Breadcrumbs.constants.js";

export const breadcrumbsSlotComponents = {
  root: Box,
  inline: Stack,
  compact: Stack,
  list: Stack,
  link: Anchor,
  current: Text,
  separator: Box,
  compactAncestors: Stack,
  compactCurrent: Text,
} as const;

export type BreadcrumbsSlotMap = typeof breadcrumbsSlotComponents;

const fadeTransition = BREADCRUMB_FADE_TRANSITION;

/**
 * Inline stays in-flow so the rail keeps intrinsic width (absolute-only children
 * collapsed the parent to 0×h). Compact overlays the same box.
 */
export const breadcrumbsSlotPropsDefaults = {
  root: {
    position: "relative" as const,
    height: BREADCRUMB_RAIL_HEIGHT,
    width: "full" as const,
    minWidthZero: true as const,
    overflow: "hidden" as const,
    "data-breadcrumb-rail": true as const,
  },
  inline: {
    direction: "row" as const,
    align: "center" as const,
    gap: "xs" as const,
    minWidthZero: true as const,
    nowrap: true as const,
    overflow: "hidden" as const,
    height: "full" as const,
    width: "full" as const,
    "data-breadcrumb-layer": "inline" as const,
    style: {
      transition: fadeTransition,
    },
  },
  compact: {
    direction: "column" as const,
    justify: "center" as const,
    gap: "xs" as const,
    minWidthZero: true as const,
    overflow: "hidden" as const,
    "data-breadcrumb-layer": "compact" as const,
    style: {
      position: "absolute" as const,
      inset: 0,
      transition: fadeTransition,
    },
  },
  list: {
    component: "ol" as const,
    direction: "row" as const,
    wrap: false,
    align: "center" as const,
    gap: "xs" as const,
    minWidthZero: true,
    maxWidth: "full" as const,
    nowrap: true,
    overflow: "hidden" as const,
    grow: true as const,
    sx: {
      listStyle: "none",
      m: "none",
      p: "none",
    },
  },
  link: {
    variant: "breadcrumbCrumb" as const,
  },
  current: {
    component: "span" as const,
    variant: "breadcrumbCurrent" as const,
    shrink: 1,
    minWidthZero: true as const,
    truncate: true as const,
    mb: "none" as const,
    sx: { nowrap: true as const },
  },
  separator: {
    component: "span" as const,
    shrink: 0 as const,
    select: "none" as const,
    "aria-hidden": true as const,
    "data-breadcrumb-sep": true as const,
  },
  compactAncestors: {
    direction: "row" as const,
    align: "center" as const,
    gap: "sm" as const,
    minWidthZero: true as const,
    nowrap: true as const,
    overflow: "hidden" as const,
    maxWidth: "full" as const,
  },
  compactCurrent: {
    component: "span" as const,
    variant: "breadcrumbCurrent" as const,
    truncate: true as const,
    minWidthZero: true as const,
    mb: "none" as const,
    display: "block" as const,
    sx: { nowrap: true as const },
  },
} satisfies SlotPropsOf<BreadcrumbsSlotMap>;

export const breadcrumbsStyles = {
  slots: breadcrumbsSlotComponents,
  slotProps: breadcrumbsSlotPropsDefaults,
} as const satisfies SlotStyleConfig<BreadcrumbsSlotMap>;
