import type { MediaThumbSize } from "../../../../shared/atoms/layout/MediaThumb/MediaThumb.type.js";

export type SearchRowSkeletonOwnProps = {
  /** Number of placeholder rows. */
  count?: number;
  /** Match the thumb size of the rows being loaded. */
  thumbSize?: MediaThumbSize;
};

export type SearchRowSkeletonProps = SearchRowSkeletonOwnProps;
