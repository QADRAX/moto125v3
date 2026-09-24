import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";

/** Props for screen-reader-only text that stays focusable/available to AT. */
export type VisuallyHiddenOwnProps = {
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
};

export type VisuallyHiddenProps<C extends React.ElementType = "span"> =
  PolymorphicProps<C, VisuallyHiddenOwnProps>;
