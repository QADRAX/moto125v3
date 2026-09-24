import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import { HeaderBrand } from "../HeaderBrand/HeaderBrand.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const mobileHeaderBarSlotComponents = {
  root: Box,
  brand: HeaderBrand,
  menuButton: Button,
} as const;

export type MobileHeaderBarSlotMap = typeof mobileHeaderBarSlotComponents;

export const mobileHeaderBarSlotPropsDefaults = {
  root: {
    sx: {
      height: "lg",
      px: "md",
      display: "flex",
      alignItems: "center",
      justifyContent: "between",
      bg: "white",
    },
  },
  menuButton: {
    type: "button" as const,
    variant: "text" as const,
    size: "icon" as const,
    sx: {
      bg: "white",
      hoverBg: "subtle",
      border: "none",
      cursor: "pointer",
    },
    "aria-controls": "mobile-drawer",
  },
} satisfies SlotPropsOf<MobileHeaderBarSlotMap>;

export const mobileHeaderBarStyles = {
  slots: mobileHeaderBarSlotComponents,
  slotProps: mobileHeaderBarSlotPropsDefaults,
} as const satisfies SlotStyleConfig<MobileHeaderBarSlotMap>;
