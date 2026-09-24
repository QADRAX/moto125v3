import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { ControlOwnProps } from "../../../../../types/control.js";
import type { ButtonBaseVariantProps } from "./ButtonBase.variants.js";

/** Props for the unstyled interactive root used by buttons and menu triggers. */
export type ButtonBaseOwnProps = Omit<ControlOwnProps, "size"> & {
  /** Focus ring color preset for keyboard users. */
  focusRing?: ButtonBaseVariantProps["focusRing"];
  /** Disables pointer interaction and sets aria-disabled. */
  disabled?: boolean;
  /** Native button type when `component` is `"button"`. */
  type?: "button" | "submit" | "reset";
};

export type ButtonBaseProps<C extends React.ElementType = "button"> =
  PolymorphicProps<C, ButtonBaseOwnProps>;
