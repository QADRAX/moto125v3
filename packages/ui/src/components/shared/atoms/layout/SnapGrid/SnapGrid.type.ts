import type * as React from "react";
import type { SnapGridVariantProps } from "./SnapGrid.variants.js";

/** Props for a grid that becomes a swipeable rail on phones. */
export type SnapGridOwnProps = {
  cell?: SnapGridVariantProps["cell"];
  children?: React.ReactNode;
};

export type SnapGridProps = SnapGridOwnProps;
