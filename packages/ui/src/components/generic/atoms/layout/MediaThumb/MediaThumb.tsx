import { Box } from "../Box/Box.js";
import { Image } from "../../media/Image/Image.js";
import { cn } from "../../../../../utils/cn.js";
import type { MediaThumbProps } from "./MediaThumb.type.js";

const sizeSx = {
  sm: { width: "sm" as const, height: "sm" as const },
  md: { width: "md" as const, height: "md" as const },
  lg: { width: "lg" as const, height: "lg" as const },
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
        className={className}
        sx={{ ...dim, ...roundedSx, bg: "placeholder", shrink: 0 }}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      loading={loading}
      fit="cover"
      className={cn(className)}
      sx={{ ...dim, ...roundedSx, shrink: 0 }}
    />
  );
}
