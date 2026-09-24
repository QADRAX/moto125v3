import { Box } from "../Box/Box.js";
import { Image } from "../../media/Image/Image.js";
import { cn } from "../../../../../utils/cn.js";
import type { MediaThumbProps } from "./MediaThumb.type.js";

/** Presets aligned with moto125-ui search (w-32 h-20) and related rows (w-44 h-28). */
const sizeSx = {
  sm: { width: "md" as const, height: "xl" as const },
  md: { width: "lg" as const, height: "thumb" as const },
  lg: { width: "xl" as const, height: "2xl" as const },
} as const;

/** Fixed-size cover thumbnail with placeholder when `src` is absent. */
export function MediaThumb({
  src,
  alt,
  size = "sm",
  rounded = true,
  loading = "lazy",
  className,
}: MediaThumbProps) {
  const dim = sizeSx[size];
  const roundedSx = rounded ? { rounded: "md" as const } : {};

  if (!src) {
    return (
      <Box
        aria-hidden
        className={cn("ui-media-skeleton", className)}
        sx={{ ...dim, ...roundedSx, shrink: 0 }}
      />
    );
  }

  return (
    <Box
      className={cn("ui-media-skeleton", className)}
      sx={{
        ...dim,
        ...roundedSx,
        shrink: 0,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Image
        src={src}
        alt={alt}
        loading={loading}
        fit="cover"
        sx={{ absoluteFill: true }}
      />
    </Box>
  );
}
