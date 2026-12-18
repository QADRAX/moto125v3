import { Box } from "../../../atoms/layout/Box/Box.js";
import { IconButton } from "../../../atoms/actions/IconButton/IconButton.js";
import { MenuSurface } from "../../../atoms/navigation/MenuSurface/MenuSurface.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const popoverSlotComponents = {
  root: Box,
  trigger: IconButton,
  surface: MenuSurface,
} as const;

export type PopoverSlotMap = typeof popoverSlotComponents;

export const popoverSlotPropsDefaults = {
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
    role: "dialog" as const,
    placement: "bottom" as const,
    align: "left" as const,
    size: "md" as const,
  },
} satisfies SlotPropsOf<PopoverSlotMap>;

export const popoverStyles = {
  slots: popoverSlotComponents,
  slotProps: popoverSlotPropsDefaults,
} as const satisfies SlotStyleConfig<PopoverSlotMap>;
