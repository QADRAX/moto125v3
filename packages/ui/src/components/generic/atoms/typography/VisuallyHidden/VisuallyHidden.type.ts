import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";

/** Props for screen-reader-only text that stays focusable/available to AT. */
export type VisuallyHiddenOwnProps = {
  /** Additional CSS class names on the hidden element. */
  className?: string;
  /** Slot class names keyed by part. */
  classes?: { root?: string };
  /** Theme-aware overrides (rare; element is visually clipped). */
  sx?: Sx;
};

export type VisuallyHiddenProps<C extends React.ElementType = "span"> =
  PolymorphicProps<C, VisuallyHiddenOwnProps>;
