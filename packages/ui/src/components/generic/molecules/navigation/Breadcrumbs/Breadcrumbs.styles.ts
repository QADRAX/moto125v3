import { Text } from "../../../atoms/typography/Text/Text.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Anchor } from "../../../atoms/actions/Anchor/Anchor.js";
import { Box } from "../../../atoms/layout/Box/Box.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const breadcrumbsSlotComponents = {
  root: Text,
  list: Stack,
  link: Anchor,
  current: Box,
} as const;

export type BreadcrumbsSlotMap = typeof breadcrumbsSlotComponents;

export const breadcrumbsSlotPropsDefaults = {
  root: {
    component: "nav" as const,
    variant: "breadcrumbNav" as const,
    mb: "none" as const,
    minWidthZero: true,
    maxWidth: "full" as const,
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
    overflow: "xAuto" as const,
    scrollbarNone: true,
    sx: {
      listStyle: "none",
      m: "none",
      p: "none",
    },
  },
  link: {
    variant: "breadcrumbCrumb" as const,
    tone: "inherit" as const,
  },
  current: {
    component: "span" as const,
    shrink: 1,
    nowrap: true,
  },
} satisfies SlotPropsOf<BreadcrumbsSlotMap>;

export const breadcrumbsStyles = {
  slots: breadcrumbsSlotComponents,
  slotProps: breadcrumbsSlotPropsDefaults,
} as const satisfies SlotStyleConfig<BreadcrumbsSlotMap>;
