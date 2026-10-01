import { Box } from "../../../atoms/layout/Box/Box.js";
import { Container } from "../../../atoms/layout/Container/Container.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const stickyChromeSlotComponents = {
  root: Box,
  surface: Box,
  container: Container,
  content: Box,
  bar: Stack,
  leading: Stack,
  actions: Stack,
  toolbar: Box,
  search: Box,
  fade: Box,
} as const;

export type StickyChromeSlotMap = typeof stickyChromeSlotComponents;

export const stickyChromeSlotPropsDefaults = {
  root: {
    shell: "stickyChrome" as const,
    "data-catalog-browse-strip": true as const,
    "data-catalog-browse-dock": true as const,
    "data-catalog-browse-chrome": "top" as const,
  },
  surface: {
    position: "relative" as const,
    bg: "white" as const,
  },
  container: {
    variant: "page" as const,
  },
  content: {
    position: "relative" as const,
  },
  bar: {
    direction: "row" as const,
    align: "center" as const,
    gap: "md" as const,
    height: "lg" as const,
    minWidthZero: true as const,
    justify: "between" as const,
  },
  leading: {
    direction: "row" as const,
    align: "center" as const,
    gap: "md" as const,
    minWidthZero: true as const,
    grow: true as const,
  },
  actions: {
    direction: "row" as const,
    align: "center" as const,
    gap: "none" as const,
    minWidthZero: true as const,
    shrink: 0 as const,
    "data-catalog-browse-actions": true as const,
  },
  toolbar: {
    minWidthZero: true as const,
    maxWidth: "full" as const,
    pb: "sm" as const,
  },
  search: {
    minWidthZero: true as const,
    maxWidth: "full" as const,
    pb: "sm" as const,
    "data-catalog-browse-search": true as const,
  },
  fade: {
    "aria-hidden": true as const,
    pointerEvents: "none" as const,
    height: "lg" as const,
    position: "relative" as const,
    "data-catalog-browse-fade": true as const,
  },
} satisfies SlotPropsOf<StickyChromeSlotMap>;

export const stickyChromeStyles = {
  slots: stickyChromeSlotComponents,
  slotProps: stickyChromeSlotPropsDefaults,
} as const satisfies SlotStyleConfig<StickyChromeSlotMap>;
