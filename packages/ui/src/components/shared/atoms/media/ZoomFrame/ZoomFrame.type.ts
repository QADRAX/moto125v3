import type * as React from "react";
import type {
  MediaBoxStyle,
  MediaRevealStyle,
} from "../../../../../utils/mediaReveal.js";

/**
 * Props for {@link ZoomFrame}: clickable thumbnail frame with a skeleton that
 * crossfades into the image. Styles come from `useMediaBoxReveal`.
 */
export type ZoomFrameOwnProps = {
  /** Outer host measured by `useMediaBoxReveal` (width source). */
  hostRef?: React.Ref<HTMLElement>;
  /** Image URL currently displayed (may lag the requested src). */
  src: string;
  alt?: string;
  /** Eager-load the image (above the fold). */
  priority?: boolean;
  /** `article` adds the vertical margin of body images. @default "article" */
  spacing?: "article" | "none";
  frameStyle: MediaBoxStyle | { maxWidth: "100%" };
  imageStyle: MediaRevealStyle;
  skeletonStyle: MediaRevealStyle;
  /** Click / Enter / Space on the frame. */
  onActivate: () => void;
};

export type ZoomFrameProps = ZoomFrameOwnProps;
