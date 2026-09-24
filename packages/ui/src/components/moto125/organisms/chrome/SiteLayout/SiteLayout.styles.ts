import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { SiteHeader } from "../SiteHeader/SiteHeader.js";
import { SiteFooter } from "../SiteFooter/SiteFooter.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const siteLayoutSlotComponents = {
  root: Box,
  header: SiteHeader,
  main: Box,
  footer: SiteFooter,
} as const;

export type SiteLayoutSlotMap = typeof siteLayoutSlotComponents;

export const siteLayoutSlotPropsDefaults = {
  root: {
    sx: {
      minHeight: "screen",
      display: "flex",
      flexDirection: "column",
      bg: "bg",
    },
  },
  main: {
    component: "main" as const,
    sx: { flex: 1 },
  },
} satisfies SlotPropsOf<SiteLayoutSlotMap>;

export const siteLayoutStyles = {
  slots: siteLayoutSlotComponents,
  slotProps: siteLayoutSlotPropsDefaults,
} as const satisfies SlotStyleConfig<SiteLayoutSlotMap>;
