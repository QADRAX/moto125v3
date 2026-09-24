import type * as React from "react";
import type { PolymorphicProps } from "../../../../types/polymorphic.js";
import type { Sx } from "../../../../utils/sx.js";
import type { ButtonVariantProps } from "./Button.variants.js";

export type ButtonOwnProps = ButtonVariantProps & {
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
  disabled?: boolean;
};

export type ButtonProps<C extends React.ElementType = "button"> =
  PolymorphicProps<C, ButtonOwnProps>;
