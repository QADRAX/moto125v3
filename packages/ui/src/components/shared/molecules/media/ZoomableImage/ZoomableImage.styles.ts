import { Image } from "../../../atoms/media/Image/Image.js";
import { Figure } from "../../../atoms/layout/Figure/Figure.js";
import { IconButton } from "../../../atoms/actions/IconButton/IconButton.js";
import { Overlay } from "../../../atoms/feedback/Overlay/Overlay.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

/**
 * Lightbox-only slots. The thumbnail frame is owned by ZoomableImage markup
 * (raw img + skeleton) so Image's reveal pipeline does not nest.
 */
export const zoomableImageSlotComponents = {
  overlay: Overlay,
  figure: Figure,
  lightboxImage: Image,
  closeButton: IconButton,
} as const;

export type ZoomableImageSlotMap = typeof zoomableImageSlotComponents;

export const zoomableImageSlotPropsDefaults = {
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
    reveal: false as const,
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
