import { Box } from "../../../atoms/layout/Box/Box.js";
import { handleCardClick } from "./utils.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const autoCarouselSlotComponents = {
  root: Box,
  item: Box,
} as const;

export type AutoCarouselSlotMap = typeof autoCarouselSlotComponents;

export const autoCarouselSlotPropsDefaults = {
  root: {
    sx: { position: "relative", mx: "pull" },
  },
  item: {
    sx: { snap: "start", flexNone: true, width: "xl" },
    onClick: handleCardClick,
  },
} satisfies SlotPropsOf<AutoCarouselSlotMap>;

export const autoCarouselStyles = {
  slots: autoCarouselSlotComponents,
  slotProps: autoCarouselSlotPropsDefaults,
} as const satisfies SlotStyleConfig<AutoCarouselSlotMap>;
