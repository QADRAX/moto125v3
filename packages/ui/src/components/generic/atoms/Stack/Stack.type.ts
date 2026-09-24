import type * as React from "react";
import type { PolymorphicProps } from "../../../../types/polymorphic.js";

export type StackOwnProps = {
  className?: string;
  classes?: { root?: string };
  direction?: "row" | "column";
  gap?: "none" | "sm" | "md" | "lg";
  wrap?: boolean;
  justify?: "start" | "center" | "between" | "end";
  align?: "start" | "center" | "end" | "stretch";
};

export type StackProps<C extends React.ElementType = "div"> = PolymorphicProps<
  C,
  StackOwnProps
>;
