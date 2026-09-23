import type * as React from "react";
import type { VariantProps } from "class-variance-authority";
import type { PolymorphicProps } from "../../../../types/polymorphic.js";
import type { textVariants } from "./Text.util.js";

export type TextOwnProps = VariantProps<typeof textVariants> & {
  className?: string;
  classes?: { root?: string };
};

export type TextProps<C extends React.ElementType = "p"> = PolymorphicProps<
  C,
  TextOwnProps
>;
