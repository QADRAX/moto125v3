import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { MainHeader } from "../../../molecules/chrome/MainHeader/MainHeader.js";
import { MobileDrawer } from "../../../molecules/chrome/MobileDrawer/MobileDrawer.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const siteHeaderSlotComponents = {
  root: Box,
  mainHeader: MainHeader,
  mobileDrawer: MobileDrawer,
} as const;

export type SiteHeaderSlotMap = typeof siteHeaderSlotComponents;

export const siteHeaderSlotPropsDefaults =
  {} satisfies SlotPropsOf<SiteHeaderSlotMap>;

export const siteHeaderStyles = {
  slots: siteHeaderSlotComponents,
  slotProps: siteHeaderSlotPropsDefaults,
} as const satisfies SlotStyleConfig<SiteHeaderSlotMap>;
