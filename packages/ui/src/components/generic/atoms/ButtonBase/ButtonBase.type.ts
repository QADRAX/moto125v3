import type * as React from "react";
import type { PolymorphicProps } from "../../../../types/polymorphic.js";
import type { Sx } from "../../../../utils/sx.js";
import type { ButtonBaseVariantProps } from "./ButtonBase.variants.js";

export type ButtonBaseOwnProps = ButtonBaseVariantProps & {
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
};

export type ButtonBaseProps<C extends React.ElementType = "button"> =
  PolymorphicProps<C, ButtonBaseOwnProps>;
