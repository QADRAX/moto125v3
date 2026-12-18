import type { SkeletonProps } from "./Skeleton.type.js";

/** Placeholder bar for loading text (same shimmer as media). */
export function Skeleton({
  width = "100%",
  height = "0.875rem",
}: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className="ui-media-skeleton block max-w-full rounded-sm bg-[var(--color-surface-2)]"
      style={{ width, height }}
    />
  );
}
