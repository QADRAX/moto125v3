import { Box } from "../../../atoms/layout/Box/Box.js";
import { Container } from "../../../atoms/layout/Container/Container.js";
import { CardActionArea } from "../../../atoms/surfaces/CardActionArea/CardActionArea.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const scrollImmersiveHeroSlotComponents = {
  root: Box,
  stage: Box,
  link: CardActionArea,
  media: Box,
  scrim: Box,
  overlay: Box,
  overlayFrame: Container,
} as const;

export type ScrollImmersiveHeroSlotMap = typeof scrollImmersiveHeroSlotComponents;

export const scrollImmersiveHeroSlotPropsDefaults = {
  root: {
    position: "relative" as const,
    width: "full" as const,
  },
  stage: {
    position: "sticky" as const,
    top: "0" as const,
    width: "full" as const,
    overflow: "hidden" as const,
  },
  link: {
    sx: {
      display: "block" as const,
      position: "relative" as const,
      height: "full" as const,
      width: "full" as const,
    },
  },
  media: {},
  scrim: {
    "aria-hidden": true as const,
  },
  overlay: {
    width: "full" as const,
    pointerEvents: "none" as const,
  },
  overlayFrame: {
    variant: "page" as const,
    sx: { pointerEvents: "auto", width: "full" as const },
  },
} satisfies SlotPropsOf<ScrollImmersiveHeroSlotMap>;

export const scrollImmersiveHeroStyles = {
  slots: scrollImmersiveHeroSlotComponents,
  slotProps: scrollImmersiveHeroSlotPropsDefaults,
} as const satisfies SlotStyleConfig<ScrollImmersiveHeroSlotMap>;
