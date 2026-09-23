import type * as React from "react";
import type { PolymorphicProps } from "../../../../types/polymorphic.js";

export type StackOwnProps = {
  className?: string;
  classes?: { root?: string };
  direction?: "row" | "column";
  gap?: "none" | "sm" | "md" | "lg";
};

export type StackProps<C extends React.ElementType = "div"> = PolymorphicProps<
  C,
  StackOwnProps
>;
