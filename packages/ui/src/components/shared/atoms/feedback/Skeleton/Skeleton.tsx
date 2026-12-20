import type { SkeletonProps } from "./Skeleton.type.js";

/** Placeholder bar for loading text (same shimmer as media). */
export function Skeleton({
  width = "100%",
  height = "0.875rem",
  line = false,
}: SkeletonProps) {
  const bar = (
    <span
      aria-hidden="true"
      className="ui-media-skeleton block max-w-full rounded-sm bg-[var(--color-surface-2)]"
      style={{ width, height: line ? "0.75em" : height }}
    />
  );
  return line ? <span className="flex h-[1lh] items-center">{bar}</span> : bar;
}
