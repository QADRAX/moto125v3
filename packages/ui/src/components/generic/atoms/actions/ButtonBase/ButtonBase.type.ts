import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { ButtonBaseVariantProps } from "./ButtonBase.variants.js";

/** Props for the unstyled interactive root used by buttons and menu triggers. */
export type ButtonBaseOwnProps = {
  /** Focus ring color preset for keyboard users. */
  focusRing?: ButtonBaseVariantProps["focusRing"];
  /** Additional CSS class names on the root element. */
  className?: string;
  /** Slot class names keyed by part. */
  classes?: { root?: string };
  /** Theme-aware layout and color overrides. */
  sx?: Sx;
  /** Disables pointer interaction and sets aria-disabled. */
  disabled?: boolean;
  /** Native button type when `component` is `"button"`. */
  type?: "button" | "submit" | "reset";
};

export type ButtonBaseProps<C extends React.ElementType = "button"> =
  PolymorphicProps<C, ButtonBaseOwnProps>;
