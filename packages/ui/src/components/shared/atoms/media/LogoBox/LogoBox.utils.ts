import type { LogoBoxVariantProps } from "./LogoBox.variants.js";

type Size = NonNullable<LogoBoxVariantProps["size"]>;

/** Surface every logo takes, in px², and its limits. */
const LIMITS: Record<Size, { surface: number; width: number; height: number }> =
  {
    sm: { surface: 900, width: 52, height: 28 },
    md: { surface: 1150, width: 68, height: 30 },
    lg: { surface: 2200, width: 104, height: 40 },
  };

/** Size in px of a logo with this visible part: same surface for all. */
export function logoSize(
  [, , width, height]: readonly [number, number, number, number],
  size: Size = "md",
): { width: number; height: number } {
  const limits = LIMITS[size];
  const scale = Math.min(
    Math.sqrt(limits.surface / (width * height)),
    limits.width / width,
    limits.height / height,
  );
  return {
    width: Math.round(width * scale),
    height: Math.round(height * scale),
  };
}
