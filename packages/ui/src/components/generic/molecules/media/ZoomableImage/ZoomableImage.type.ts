import type { Sx } from "../../../../../utils/sx.js";

/**
 * Props for {@link ZoomableImage}: clickable image that can open a lightbox/zoom handler.
 */
export type ZoomableImageProps = {
  src: string;
  alt?: string;
  className?: string;
  sx?: Sx;
  /** Invoked when the user requests zoom; host app opens overlay. */
  onZoom?: (payload: { src: string; alt: string }) => void;
};
