import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import { ZoomableImage } from "../../../../generic/molecules/media/ZoomableImage/ZoomableImage.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const motoImageGallerySlotComponents = {
  root: Box,
  header: SectionHeader,
  list: Box,
  image: ZoomableImage,
} as const;

export type MotoImageGallerySlotMap = typeof motoImageGallerySlotComponents;

export const motoImageGallerySlotPropsDefaults = {
  root: { component: "section" as const, sx: { mt: "xl" } },
  list: {
    component: "ul" as const,
    role: "list",
    sx: {
      display: "grid",
      gridAutoFill: "md",
      gap: "sm",
      listStyle: "none",
      m: "none",
      p: "none",
    },
  },
  image: {
    sx: {
      width: "full",
      height: "2xl",
      objectFit: "cover",
      shadow: "sm",
    },
  },
} satisfies SlotPropsOf<MotoImageGallerySlotMap>;

export const motoImageGalleryStyles = {
  slots: motoImageGallerySlotComponents,
  slotProps: motoImageGallerySlotPropsDefaults,
} as const satisfies SlotStyleConfig<MotoImageGallerySlotMap>;
