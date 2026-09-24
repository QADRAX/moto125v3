import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { ZoomableImageSlotMap } from "./ZoomableImage.styles.js";

/**
 * Props for {@link ZoomableImage}: clickable image that can open a lightbox/zoom handler.
 */
export type ZoomableImageOwnProps = {
  src: string;
  alt?: string;
  className?: string;
  sx?: Sx;
  /** Invoked when the user requests zoom; host app opens overlay. */
  onZoom?: (payload: { src: string; alt: string }) => void;
};

export type ZoomableImageProps = ZoomableImageOwnProps &
  CreateSlotsAndSlotProps<ZoomableImageSlotMap>;
