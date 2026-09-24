import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { HeaderBrand } from "../HeaderBrand/HeaderBrand.js";
import { HeaderNav } from "../HeaderNav/HeaderNav.js";
import { MobileHeaderBar } from "../MobileHeaderBar/MobileHeaderBar.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const headerBarSlotComponents = {
  root: Container,
  mobileShell: Box,
  mobileBar: MobileHeaderBar,
  desktopShell: Box,
  desktopRow: Box,
  brand: HeaderBrand,
  nav: HeaderNav,
} as const;

export type HeaderBarSlotMap = typeof headerBarSlotComponents;

export const headerBarSlotPropsDefaults = {
  root: { variant: "page" as const },
  mobileShell: { sx: { visibleUntil: "md" as const } },
  desktopShell: { sx: { visibleFrom: "md" as const, width: "full" as const } },
  desktopRow: {
    sx: {
      height: "lg",
      display: "flex",
      alignItems: "center",
      gap: "md",
    },
  },
} satisfies SlotPropsOf<HeaderBarSlotMap>;

export const headerBarStyles = {
  slots: headerBarSlotComponents,
  slotProps: headerBarSlotPropsDefaults,
} as const satisfies SlotStyleConfig<HeaderBarSlotMap>;
