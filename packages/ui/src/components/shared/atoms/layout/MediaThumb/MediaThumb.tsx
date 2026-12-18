import type { CSSProperties } from "react";
import { cn } from "../../../../../utils/cn.js";
import {
  mediaThumbImageVariants,
  mediaThumbVariants,
} from "./MediaThumb.variants.js";
import type { MediaThumbProps } from "./MediaThumb.type.js";
import { LIST_PX } from "./MediaThumb.constants.js";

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
