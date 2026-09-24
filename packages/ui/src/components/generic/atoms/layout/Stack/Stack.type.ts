import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";

/** Props for flex row/column stacks with tokenized gap and alignment. */
export type StackOwnProps = {
  /** Additional CSS class names on the flex container. */
  className?: string;
  /** Slot class names keyed by part. */
  classes?: { root?: string };
  /** Main-axis direction of flex items. */
  direction?: "row" | "column";
  /** Spacing between items using design-system gap tokens. */
  gap?: "none" | "sm" | "md" | "lg";
  /** When true, flex items may wrap to the next line. */
  wrap?: boolean;
  /** Main-axis distribution of items. */
  justify?: "start" | "center" | "between" | "end";
  /** Cross-axis alignment of items. */
  align?: "start" | "center" | "end" | "stretch";
};

export type StackProps<C extends React.ElementType = "div"> = PolymorphicProps<
  C,
  StackOwnProps
>;
