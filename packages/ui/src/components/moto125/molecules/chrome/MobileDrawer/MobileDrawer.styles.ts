import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Overlay } from "../../../../generic/atoms/feedback/Overlay/Overlay.js";
import { HeaderBrand } from "../HeaderBrand/HeaderBrand.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const mobileDrawerSlotComponents = {
  root: Box,
  backdrop: Overlay,
  toolbar: Box,
  brand: HeaderBrand,
  closeButton: Button,
  nav: Box,
  searchLink: Anchor,
  navLink: Anchor,
} as const;

export type MobileDrawerSlotMap = typeof mobileDrawerSlotComponents;

export const mobileDrawerSlotPropsDefaults = {
  root: {
    component: "aside" as const,
    id: "mobile-drawer",
    sx: {
      visibleUntil: "md",
      position: "fixed",
      zIndex: "overlay",
      inset: "y0",
      left: "0",
      width: "xl",
      display: "flex",
      flexDirection: "column",
      bg: "white",
      shadow: "md",
      border: "rDefault",
      transition: "transform",
    },
    role: "dialog",
    "aria-modal": true,
  },
  backdrop: {
    variant: "backdrop" as const,
    sx: { zIndex: "drawer", visibleUntil: "md" as const },
  },
  toolbar: {
    sx: {
      height: "lg",
      display: "flex",
      alignItems: "center",
      justifyContent: "between",
      px: "md",
      border: "bDefault",
    },
  },
  closeButton: {
    type: "button" as const,
    variant: "outlined" as const,
    size: "icon" as const,
  },
  nav: {
    component: "nav" as const,
    sx: {
      p: "sm",
      overflow: "yAuto",
      font: "heading",
      textTransform: "uppercase",
    },
  },
  navLink: {
    variant: "inherit" as const,
    sx: {
      display: "flex",
      alignItems: "center",
      gap: "sm",
      px: "md",
      py: "sm",
      hoverBg: "subtle",
      transition: "colors",
      noUnderline: true,
      color: "inherit",
    },
  },
  searchLink: {
    variant: "inherit" as const,
  },
} satisfies SlotPropsOf<MobileDrawerSlotMap>;

export const mobileDrawerStyles = {
  slots: mobileDrawerSlotComponents,
  slotProps: mobileDrawerSlotPropsDefaults,
} as const satisfies SlotStyleConfig<MobileDrawerSlotMap>;
