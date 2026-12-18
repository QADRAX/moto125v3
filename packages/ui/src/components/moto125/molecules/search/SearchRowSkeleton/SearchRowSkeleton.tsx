import { Skeleton } from "../../../../shared/atoms/feedback/Skeleton/Skeleton.js";
import { MediaThumb } from "../../../../shared/atoms/layout/MediaThumb/MediaThumb.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import type { SearchRowSkeletonProps } from "./SearchRowSkeleton.type.js";

/** Placeholder rows with the footprint of the search results. */
export function SearchRowSkeleton({
  count = 5,
  thumbSize = "xs",
}: SearchRowSkeletonProps) {
  return (
    <Stack gap="none" aria-hidden="true" data-search-skeleton="">
      {Array.from({ length: count }, (_, i) => (
        <Stack key={i} direction="row" align="center" gap="md" p="sm">
          <MediaThumb alt="" size={thumbSize} rounded />
          <Stack gap="sm" grow minWidthZero>
            <Skeleton width={`${80 - (i % 3) * 12}%`} />
            <Skeleton width="30%" height="0.625rem" />
          </Stack>
        </Stack>
      ))}
    </Stack>
  );
}
