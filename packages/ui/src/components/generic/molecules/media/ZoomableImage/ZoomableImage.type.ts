/**
 * Props for {@link ZoomableImage}: clickable image that can open a lightbox/zoom handler.
 */
export type ZoomableImageProps = {
  src: string;
  alt?: string;
  className?: string;
  /** Invoked when the user requests zoom; host app opens overlay. */
  onZoom?: (payload: { src: string; alt: string }) => void;
};
