import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { ZoomableImageSlotMap } from "./ZoomableImage.styles.js";

/**
 * Props for {@link ZoomableImage}: clickable image that can open a lightbox/zoom handler.
 */
export type ZoomableImageOwnProps = {
  src: string;
  alt?: string;

  sx?: Sx;
  /**
   * Load immediately (skip IntersectionObserver preload gate).
   * Use for above-the-fold heroes; default false for article body images.
   */
  priority?: boolean;
  /** `article` adds the vertical margin of body images. @default "article" */
  spacing?: "article" | "none";
  /** Invoked when the user requests zoom; host app opens overlay. */
  onZoom?: (payload: { src: string; alt: string }) => void;
  /** Lightbox dialog aria-label. */
  zoomDialogAria?: string;
  /** Close button aria-label. */
  zoomCloseAria?: string;
};

export type ZoomableImageProps = ZoomableImageOwnProps &
  SlotableComponentProps<ZoomableImageSlotMap>;
