import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";

/** Props for a polymorphic layout primitive with `sx` token styling. */
export type BoxOwnProps = {
  /** Additional CSS class names on the root element. */
  className?: string;
  /** Slot class names keyed by part. */
  classes?: { root?: string };
  /** Theme-aware layout and color overrides. */
  sx?: Sx;
};

export type BoxProps<C extends React.ElementType = "div"> = PolymorphicProps<
  C,
  BoxOwnProps
>;
