import type * as React from "react";
import type { VariantProps } from "class-variance-authority";
import type { PolymorphicProps } from "../../../../types/polymorphic.js";
import type { headingVariants } from "./Heading.util.js";

export type HeadingOwnProps = VariantProps<typeof headingVariants> & {
  className?: string;
  classes?: { root?: string };
};

export type HeadingProps<C extends React.ElementType = "h2"> = PolymorphicProps<
  C,
  HeadingOwnProps
>;
