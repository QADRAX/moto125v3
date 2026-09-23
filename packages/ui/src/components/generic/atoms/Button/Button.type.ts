import type * as React from "react";
import type { VariantProps } from "class-variance-authority";
import type { PolymorphicProps } from "../../../../types/polymorphic.js";
import type { buttonVariants } from "./Button.util.js";

export type ButtonOwnProps = VariantProps<typeof buttonVariants> & {
  className?: string;
  classes?: { root?: string };
  disabled?: boolean;
};

export type ButtonProps<C extends React.ElementType = "button"> =
  PolymorphicProps<C, ButtonOwnProps>;
