import type * as React from "react";

export type SkeletonOwnProps = {
  /** CSS width (default `100%`). */
  width?: React.CSSProperties["width"];
  /** Takes the exact height of a line of the text it is in. */
  line?: boolean;
  /** CSS height (default one text line). */
  height?: React.CSSProperties["height"];
};

export type SkeletonProps = SkeletonOwnProps;
