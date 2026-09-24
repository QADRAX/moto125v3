import { Image } from "../../../atoms/media/Image/Image.js";
import { Figure } from "../../../atoms/layout/Figure/Figure.js";
import { IconButton } from "../../../atoms/actions/IconButton/IconButton.js";
import { Overlay } from "../../../atoms/feedback/Overlay/Overlay.js";
import { ButtonBase } from "../../../atoms/actions/ButtonBase/ButtonBase.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const zoomableImageSlotComponents = {
  trigger: ButtonBase,
  thumbnail: Image,
  overlay: Overlay,
  figure: Figure,
  lightboxImage: Image,
  closeButton: IconButton,
} as const;

export type ZoomableImageSlotMap = typeof zoomableImageSlotComponents;

export const zoomableImageSlotPropsDefaults = {
  trigger: {
    component: "span" as const,
    role: "button" as const,
    tabIndex: 0,
    focusRing: "light" as const,
    sx: {
      position: "relative",
      display: "block",
      width: "full",
      maxWidth: "full",
      mx: "auto",
      my: "md",
      cursor: "zoomIn",
    },
  },
  thumbnail: {
    loading: "lazy" as const,
    decoding: "async" as const,
    sx: {
      width: "full",
      maxWidth: "full",
      height: "auto",
      mx: "auto",
      hoverScale: "subtle",
    },
  },
  overlay: {
    role: "dialog" as const,
    "aria-modal": true,
  },
  figure: {
    sx: {
      maxHeight: "viewport",
      maxWidthViewport: "viewport",
    },
    captionSx: { color: "whiteSoft" },
  },
  lightboxImage: {
    fit: "contain" as const,
    sx: {
      maxHeight: "viewport",
      maxWidthViewport: "viewport",
      shadow: "xl",
    },
  },
  closeButton: {
    type: "button" as const,
    variant: "overlay" as const,
    sx: { position: "absolute", top: "0", right: "0" },
  },
} satisfies SlotPropsOf<ZoomableImageSlotMap>;

export const zoomableImageStyles = {
  slots: zoomableImageSlotComponents,
  slotProps: zoomableImageSlotPropsDefaults,
} as const satisfies SlotStyleConfig<ZoomableImageSlotMap>;
