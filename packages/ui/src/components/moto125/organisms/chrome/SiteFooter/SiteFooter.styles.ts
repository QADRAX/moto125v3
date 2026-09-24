import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const siteFooterSlotComponents = {
  root: Box,
  container: Container,
  link: Anchor,
} as const;

export type SiteFooterSlotMap = typeof siteFooterSlotComponents;

export const siteFooterSlotPropsDefaults = {
  root: {
    component: "footer" as const,
    sx: {
      border: "primaryTop",
      mt: "xl",
      bg: "surface",
    },
  },
  container: { variant: "page" as const },
  link: { variant: "default" as const, sx: { fontSize: "sm" } },
} satisfies SlotPropsOf<SiteFooterSlotMap>;

export const siteFooterStyles = {
  slots: siteFooterSlotComponents,
  slotProps: siteFooterSlotPropsDefaults,
} as const satisfies SlotStyleConfig<SiteFooterSlotMap>;
