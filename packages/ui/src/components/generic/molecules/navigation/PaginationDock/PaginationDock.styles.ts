import { Box } from "../../../atoms/layout/Box/Box.js";
import { Container } from "../../../atoms/layout/Container/Container.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const paginationDockSlotComponents = {
  root: Box,
  end: Box,
  spacer: Box,
  dock: Box,
  fade: Box,
  bar: Box,
  container: Container,
  row: Stack,
} as const;

export type PaginationDockSlotMap = typeof paginationDockSlotComponents;

export const paginationDockSlotPropsDefaults = {
  root: {},
  end: {
    width: "full" as const,
    shrink: 0 as const,
    "aria-hidden": true as const,
    style: { height: 1 },
    "data-catalog-browse-pagination-end": true as const,
  },
  spacer: {
    "aria-hidden": true as const,
    width: "full" as const,
    shrink: 0 as const,
    "data-catalog-browse-pagination-spacer": true as const,
  },
  dock: {
    width: "full" as const,
    "data-catalog-browse-pagination": true as const,
  },
  fade: {
    "aria-hidden": true as const,
    pointerEvents: "none" as const,
    position: "absolute" as const,
    width: "full" as const,
    height: "lg" as const,
    style: { bottom: "100%", left: 0, right: 0 },
    "data-catalog-browse-pagination-fade": true as const,
  },
  bar: {
    pb: "sm" as const,
    pt: "xs" as const,
    style: {
      backgroundColor: "rgba(255, 255, 255, 0.95)",
      backdropFilter: "blur(2px)",
    },
  },
  container: {
    variant: "page" as const,
  },
  row: {
    direction: "row" as const,
    align: "center" as const,
    justify: "center" as const,
    height: "lg" as const,
  },
} satisfies SlotPropsOf<PaginationDockSlotMap>;

export const paginationDockStyles = {
  slots: paginationDockSlotComponents,
  slotProps: paginationDockSlotPropsDefaults,
} as const satisfies SlotStyleConfig<PaginationDockSlotMap>;
