import { Box } from "../../../atoms/layout/Box/Box.js";
import { Container } from "../../../atoms/layout/Container/Container.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";
import { DOCK_FADE_DOWN } from "../dockChrome.constants.js";

export const stickyDockSlotComponents = {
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

export type StickyDockSlotMap = typeof stickyDockSlotComponents;

export const stickyDockSlotPropsDefaults = {
  root: {
    shell: "stickyChrome" as const,
    "data-page-chrome": true as const,
    "data-page-chrome-strip": true as const,
  },
  surface: {
    position: "relative" as const,
    bg: "surface" as const,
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
    nowrap: true as const,
    justify: "between" as const,
  },
  leading: {
    direction: "row" as const,
    align: "center" as const,
    gap: "md" as const,
    minWidthZero: true as const,
    grow: true as const,
    shrink: 1 as const,
    nowrap: true as const,
    "data-page-chrome-leading": true as const,
  },
  actions: {
    direction: "row" as const,
    align: "center" as const,
    justify: "end" as const,
    gap: "none" as const,
    minWidthZero: true as const,
    shrink: 0 as const,
    nowrap: true as const,
    "data-page-chrome-actions": true as const,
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
    "data-page-chrome-search": true as const,
  },
  fade: {
    "aria-hidden": true as const,
    pointerEvents: "none" as const,
    position: "absolute" as const,
    width: "full" as const,
    height: "lg" as const,
    // 1px overlap kills the hairline between solid surface and fade.
    style: {
      top: "100%",
      left: 0,
      right: 0,
      marginTop: -1,
      background: DOCK_FADE_DOWN,
    },
    "data-page-chrome-fade": true as const,
  },
} satisfies SlotPropsOf<StickyDockSlotMap>;

export const stickyDockStyles = {
  slots: stickyDockSlotComponents,
  slotProps: stickyDockSlotPropsDefaults,
} as const satisfies SlotStyleConfig<StickyDockSlotMap>;
