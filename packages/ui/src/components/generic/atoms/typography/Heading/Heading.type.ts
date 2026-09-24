import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { headingVariants } from "./Heading.variants.js";
import type { VariantProps } from "class-variance-authority";

/** Props for semantic headings (`h1`–`h6`) with level-based typography. */
export type HeadingOwnProps = {
  /** Maps to `h1`–`h6` tag and `--text-*` size token. */
  level?: VariantProps<typeof headingVariants>["level"];
  /** Additional CSS class names on the heading element. */
  className?: string;
  /** Slot class names keyed by part. */
  classes?: { root?: string };
  /** Theme-aware layout and color overrides. */
  sx?: Sx;
};

export type HeadingProps<C extends React.ElementType = "h2"> = PolymorphicProps<
  C,
  HeadingOwnProps
>;
