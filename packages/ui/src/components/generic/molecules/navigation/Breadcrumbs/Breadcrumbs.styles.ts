import { Box } from "../../../atoms/layout/Box/Box.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Anchor } from "../../../atoms/actions/Anchor/Anchor.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

/**
 * Matches header nav chrome, scaled down on narrow viewports so long trails
 * (class / type / brand / model) still fit in the sticky strip.
 */
export const breadcrumbsNavClassName =
  "font-heading text-[length:clamp(0.7rem,2.6vw+0.45rem,1.125rem)] font-bold uppercase leading-none tracking-[var(--tracking-wide-1)] text-[var(--color-heading)]";

export const breadcrumbsSlotComponents = {
  root: Box,
  list: Stack,
  link: Anchor,
  current: Box,
} as const;

export type BreadcrumbsSlotMap = typeof breadcrumbsSlotComponents;

export const breadcrumbsSlotPropsDefaults = {
  root: {
    className: `${breadcrumbsNavClassName} min-w-0 max-w-full`,
  },
  list: {
    component: "ol" as const,
    direction: "row" as const,
    wrap: false,
    align: "center" as const,
    gap: "xs" as const,
    className:
      "min-w-0 max-w-full flex-nowrap overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
    sx: {
      listStyle: "none",
      m: "none",
      p: "none",
    },
  },
  link: {
    variant: "inherit" as const,
    tone: "inherit" as const,
    className: "shrink-0 whitespace-nowrap hover:opacity-70",
  },
  current: {
    className: "shrink-0 whitespace-nowrap",
  },
} satisfies SlotPropsOf<BreadcrumbsSlotMap>;

export const breadcrumbsStyles = {
  slots: breadcrumbsSlotComponents,
  slotProps: breadcrumbsSlotPropsDefaults,
} as const satisfies SlotStyleConfig<BreadcrumbsSlotMap>;
