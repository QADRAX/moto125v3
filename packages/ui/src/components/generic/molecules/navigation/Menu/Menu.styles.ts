import { Box } from "../../../atoms/layout/Box/Box.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { IconButton } from "../../../atoms/actions/IconButton/IconButton.js";
import { MenuSurface } from "../../../atoms/navigation/MenuSurface/MenuSurface.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const menuSlotComponents = {
  root: Box,
  trigger: IconButton,
  surface: MenuSurface,
  list: Stack,
} as const;

export type MenuSlotMap = typeof menuSlotComponents;

export const menuSlotPropsDefaults = {
  root: {
    position: "relative" as const,
    display: "inlineBlock" as const,
  },
  trigger: {
    type: "button" as const,
    variant: "ghost" as const,
    size: "comfortable" as const,
  },
  surface: {
    role: "menu" as const,
    placement: "bottom" as const,
    align: "left" as const,
    size: "md" as const,
  },
  list: {
    direction: "column" as const,
    gap: "none" as const,
    role: "none" as const,
    overflow: "hidden" as const,
    minWidthZero: true,
    width: "full" as const,
  },
} satisfies SlotPropsOf<MenuSlotMap>;

export const menuStyles = {
  slots: menuSlotComponents,
  slotProps: menuSlotPropsDefaults,
} as const satisfies SlotStyleConfig<MenuSlotMap>;
