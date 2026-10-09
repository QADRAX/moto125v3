import { Box } from "../../../atoms/layout/Box/Box.js";
import { Container } from "../../../atoms/layout/Container/Container.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";
import { DOCK_FADE_UP } from "../../layout/dockChrome.constants.js";

export const paginationDockSlotComponents = {
  root: Box,
  surface: Box,
  fade: Box,
  container: Container,
  row: Stack,
  summary: Stack,
  summaryLabel: Text,
  nav: Box,
} as const;

export type PaginationDockSlotMap = typeof paginationDockSlotComponents;

/**
 * Bottom pagination dock — same shell width + surface/fade recipe as StickyDock.
 * `sticky` bottom avoids fixed↔relative flicker when meeting the site footer.
 */
export const paginationDockSlotPropsDefaults = {
  root: {
    shell: "stickyChrome" as const,
    "data-pagination-dock": true as const,
    style: { bottom: 0 },
  },
  surface: {
    position: "relative" as const,
    bg: "surface" as const,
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
    "data-pagination-dock-fade": true as const,
  },
  container: {
    variant: "page" as const,
  },
  row: {
    direction: "row" as const,
    align: "center" as const,
    justify: "end" as const,
    height: "lg" as const,
    nowrap: true as const,
    gap: "sm" as const,
  },
  summary: {
    direction: "row" as const,
    align: "center" as const,
    gap: "xs" as const,
    wrap: false,
    shrink: 0 as const,
    "data-pagination-dock-summary": true as const,
  },
  summaryLabel: {
    component: "span" as const,
    variant: "dockMeta" as const,
    mb: "none" as const,
    opacity: "muted" as const,
    shrink: 0 as const,
  },
  nav: {
    shrink: 0 as const,
  },
} satisfies SlotPropsOf<PaginationDockSlotMap>;

export const paginationDockStyles = {
  slots: paginationDockSlotComponents,
  slotProps: paginationDockSlotPropsDefaults,
} as const satisfies SlotStyleConfig<PaginationDockSlotMap>;
