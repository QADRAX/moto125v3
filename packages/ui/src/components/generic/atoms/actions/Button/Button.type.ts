import type * as React from "react";
import type { ButtonBaseOwnProps } from "../ButtonBase/ButtonBase.type.js";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { ButtonVariantProps } from "./Button.variants.js";

/**
 * Props for primary themed actions (contained, outlined, text).
 * Extends {@link ButtonBaseOwnProps}; defaults `focusRing` to `"primary"`.
 */
export type ButtonOwnProps = ButtonBaseOwnProps &
  ButtonVariantProps & {
    /** @default "primary" */
    focusRing?: ButtonBaseOwnProps["focusRing"];
  };

export type ButtonProps<C extends React.ElementType = "button"> =
  PolymorphicProps<C, ButtonOwnProps>;
