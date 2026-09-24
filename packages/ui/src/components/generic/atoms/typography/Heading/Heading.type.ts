import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { TypographyOwnProps } from "../../../../../types/typography.js";
import type { headingVariants } from "./Heading.variants.js";
import type { VariantProps } from "class-variance-authority";

/** Props for semantic headings (`h1`–`h6`) with level-based typography. */
export type HeadingOwnProps = TypographyOwnProps & {
  /** Maps to `h1`–`h6` tag and `--text-*` size token. */
  level?: VariantProps<typeof headingVariants>["level"];
};

export type HeadingProps<C extends React.ElementType = "h2"> = PolymorphicProps<
  C,
  HeadingOwnProps
>;
