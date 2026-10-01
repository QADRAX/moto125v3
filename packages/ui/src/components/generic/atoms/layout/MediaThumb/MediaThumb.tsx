import { cn } from "../../../../../utils/cn.js";
import {
  mediaThumbImageVariants,
  mediaThumbVariants,
} from "./MediaThumb.variants.js";
import type { MediaThumbProps } from "./MediaThumb.type.js";

/** Square moto photo (cover). */
const PHOTO_PX = { sm: 64, md: 80, lg: 112 } as const;

/** Landscape article cover (cover). */
const COVER_PX = {
  sm: { w: 96, h: 56 },
  md: { w: 128, h: 80 },
  lg: { w: 176, h: 112 },
} as const;

/** Transparent brand/class/type logo (contain). */
const LOGO_PX = {
  sm: { w: 64, h: 48 },
  md: { w: 96, h: 64 },
  lg: { w: 128, h: 80 },
} as const;

/**
 * Fixed-size list thumbnail.
 * Forces explicit pixel box so img cover/contain never collapses or misaligns.
 */
export function MediaThumb({
  src,
  alt,
  size = "sm",
  variant = "photo",
  rounded = true,
  loading = "lazy",
}: MediaThumbProps) {
  const dims =
    variant === "logo"
      ? LOGO_PX[size]
      : variant === "cover"
        ? COVER_PX[size]
        : { w: PHOTO_PX[size], h: PHOTO_PX[size] };

  const fit = variant === "logo" ? "contain" : "cover";
  const boxStyle = {
    width: dims.w,
    height: dims.h,
    minWidth: dims.w,
    minHeight: dims.h,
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
