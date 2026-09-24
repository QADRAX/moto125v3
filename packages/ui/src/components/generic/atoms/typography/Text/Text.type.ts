import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { TextVariantProps } from "./Text.variants.js";

/** Props for body, caption, and muted inline copy. */
export type TextOwnProps = TextVariantProps & {
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
};

export type TextProps<C extends React.ElementType = "p"> = PolymorphicProps<
  C,
  TextOwnProps
>;
