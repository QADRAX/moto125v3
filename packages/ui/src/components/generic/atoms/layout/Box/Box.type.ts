import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";

/** Props for a polymorphic layout primitive with `sx` token styling. */
export type BoxOwnProps = {
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
};

export type BoxProps<C extends React.ElementType = "div"> = PolymorphicProps<
  C,
  BoxOwnProps
>;
