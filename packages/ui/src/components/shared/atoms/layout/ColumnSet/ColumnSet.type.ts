import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { ColumnSetVariantProps } from "./ColumnSet.variants.js";

/** Props for N equal columns whose phone layout depends on the use. */
export type ColumnSetOwnProps = {
  /** Item columns, without the label one. */
  columns: number;
  variant?: ColumnSetVariantProps["variant"];
  /** `table`: stay under the page chrome while the section scrolls. */
  sticky?: boolean;
  /** `table`: alternate row background. */
  striped?: boolean;
};

export type ColumnSetProps<C extends React.ElementType = "div"> =
  PolymorphicProps<C, ColumnSetOwnProps>;
