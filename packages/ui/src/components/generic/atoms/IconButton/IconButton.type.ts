import type * as React from "react";
import type { PolymorphicProps } from "../../../../types/polymorphic.js";
import type { Sx } from "../../../../utils/sx.js";
import type { IconButtonVariantProps } from "./IconButton.variants.js";

export type IconButtonOwnProps = IconButtonVariantProps & {
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
};

export type IconButtonProps<C extends React.ElementType = "button"> =
  PolymorphicProps<C, IconButtonOwnProps>;
