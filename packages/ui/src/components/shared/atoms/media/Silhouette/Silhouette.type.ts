/** Props for a line drawing cropped and, optionally, filled with one color. */
export type SilhouetteOwnProps = {
  /** Transparent image. */
  src: string;
  /** Visible part in source pixels: x, y, width, height. All by default. */
  crop?: readonly [number, number, number, number];
  /** Width and height of the source image; needed with `crop`. */
  sourceSize?: readonly [number, number];
  /** Keeps the original colors when omitted. */
  tint?: "primary";
  /** Box: 52×32, 56×32, 92×56, or the parent's. */
  size?: "sm" | "rail" | "md" | "fill";
  /** Horizontal alignment inside the box. */
  align?: "center" | "end";
  /** Placeholder until it loads, then fades in. Only for client content. */
  reveal?: boolean;
  /** Accessible name; decorative when omitted. */
  label?: string;
};

export type SilhouetteProps = SilhouetteOwnProps;
