export type ZoomableImageProps = {
  src: string;
  alt?: string;
  className?: string;
  onZoom?: (payload: { src: string; alt: string }) => void;
};
