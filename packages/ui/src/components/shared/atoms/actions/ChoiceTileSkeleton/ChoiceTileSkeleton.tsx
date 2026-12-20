import { cn } from "../../../../../utils/cn.js";
import { Skeleton } from "../../feedback/Skeleton/Skeleton.js";
import { choiceTileVariants } from "../ChoiceTile/ChoiceTile.variants.js";
import type { ChoiceTileSkeletonProps } from "./ChoiceTileSkeleton.type.js";

/** Rail choices on their way, with the size of the real ones. */
export function ChoiceTileSkeleton({
  variant,
  count = 12,
}: ChoiceTileSkeletonProps) {
  return Array.from({ length: count }, (_, i) => (
    <span
      key={i}
      aria-hidden="true"
      className={cn(choiceTileVariants({ variant }), "pointer-events-none")}
    >
      {variant === "logo" ? (
        <Skeleton width="4rem" height="2rem" />
      ) : (
        <>
          <Skeleton width="3.5rem" height="2rem" />
          <Skeleton line width="3rem" />
        </>
      )}
    </span>
  ));
}
