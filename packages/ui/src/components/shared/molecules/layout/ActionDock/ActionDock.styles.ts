import { Box } from "../../../atoms/layout/Box/Box.js";
import { Container } from "../../../atoms/layout/Container/Container.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";
import { DOCK_FADE_UP } from "../dockChrome.constants.js";

export const actionDockSlotComponents = {
  root: Box,
  surface: Box,
  fade: Box,
  container: Container,
  row: Stack,
  leading: Box,
  center: Box,
  trailing: Box,
} as const;

export type ActionDockSlotMap = typeof actionDockSlotComponents;

/**
 * Sticky bottom action dock — same shell width + surface/fade recipe as
 * PaginationDock / StickyDock. Hosts arbitrary leading/trailing actions.
 */
export const actionDockSlotPropsDefaults = {
  root: {
    shell: "stickyChrome" as const,
    "data-action-dock": true as const,
    // Brand marks may peek into the fade above the dock.
    overflow: "visible" as const,
    style: { bottom: 0 },
  },
  surface: {
    position: "relative" as const,
    bg: "surface" as const,
    overflow: "visible" as const,
  },
  fade: {
    "aria-hidden": true as const,
    pointerEvents: "none" as const,
    position: "absolute" as const,
    width: "full" as const,
    height: "lg" as const,
    style: {
      bottom: "100%",
      left: 0,
      right: 0,
      marginBottom: -1,
      background: DOCK_FADE_UP,
    },
    "data-action-dock-fade": true as const,
  },
  container: {
    variant: "page" as const,
  },
  row: {
    direction: "row" as const,
    align: "center" as const,
    justify: "between" as const,
    height: "lg" as const,
    nowrap: true as const,
    gap: "sm" as const,
    overflow: "visible" as const,
  },
  leading: {
    shrink: 0 as const,
    overflow: "visible" as const,
    "data-action-dock-leading": true as const,
  },
  center: {
    grow: true as const,
    minWidthZero: true as const,
    "data-action-dock-center": true as const,
  },
  trailing: {
    shrink: 0 as const,
    overflow: "visible" as const,
    "data-action-dock-trailing": true as const,
  },
} satisfies SlotPropsOf<ActionDockSlotMap>;

export const actionDockStyles = {
  slots: actionDockSlotComponents,
  slotProps: actionDockSlotPropsDefaults,
} as const satisfies SlotStyleConfig<ActionDockSlotMap>;
