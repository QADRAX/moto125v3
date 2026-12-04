import type { CSSProperties } from "react";
import { cn } from "../../../../../utils/cn.js";
import {
  mediaThumbImageVariants,
  mediaThumbVariants,
} from "./MediaThumb.variants.js";
import type { MediaThumbProps } from "./MediaThumb.type.js";

/**
 * Shared outer box for every list thumb (moto / brand / taxonomy / article).
 * Same footprint; `logo` uses contain, photo/cover use cover.
 * Width clamps with viewport so rows stay readable on narrow screens.
 */
const LIST_PX = {
  sm: {
    w: 88,
    h: 66,
    cssW: "clamp(4.5rem, 18vw, 5.5rem)",
  },
  md: {
    w: 112,
    h: 84,
    cssW: "clamp(5.5rem, 20vw, 7rem)",
  },
  lg: {
    w: 144,
    h: 108,
    cssW: "clamp(6.5rem, 22vw, 9rem)",
  },
} as const;

/**
 * Fixed-aspect list thumbnail.
 * All variants share the same box size so catalog list rows align.
 */
export function MediaThumb({
  src,
  alt,
  size = "md",
  variant = "photo",
  rounded = false,
  loading = "lazy",
}: MediaThumbProps) {
  const dims = LIST_PX[size];
  const fit = variant === "logo" ? "contain" : "cover";
  const boxStyle: CSSProperties = {
    width: dims.cssW,
    aspectRatio: "4 / 3",
    height: "auto",
    minWidth: "4.5rem",
  };

  if (!src) {
    return (
      <span
        aria-hidden
        className={cn(
          mediaThumbVariants({
            variant,
            rounded,
            skeleton: variant !== "logo",
          }),
        )}
        style={boxStyle}
      />
    );
  }

  return (
    <span
      className={cn(mediaThumbVariants({ variant, rounded, skeleton: false }))}
      style={boxStyle}
    >
      <img
        src={src}
        alt={alt}
        width={dims.w}
        height={dims.h}
        loading={loading}
        decoding="async"
        className={cn(mediaThumbImageVariants({ fit }))}
        draggable={false}
      />
    </span>
  );
}
