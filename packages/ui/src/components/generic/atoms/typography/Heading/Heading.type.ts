import type * as React from "react";
import type { VariantProps } from "class-variance-authority";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { headingVariants } from "./Heading.variants.js";

/** Props for semantic headings (`h1`–`h6`) with level-based typography. */
export type HeadingOwnProps = VariantProps<typeof headingVariants> & {
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
};

export type HeadingProps<C extends React.ElementType = "h2"> = PolymorphicProps<
  C,
  HeadingOwnProps
>;
