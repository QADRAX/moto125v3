import type * as React from "react";
import type { ButtonBaseOwnProps } from "../ButtonBase/ButtonBase.type.js";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { ButtonVariantProps } from "./Button.variants.js";
import type { TypographySx } from "../../../../../sx/types/typography.js";

/**
 * Props for primary themed actions (contained, outlined, text).
 * Extends {@link ButtonBaseOwnProps}; defaults `focusRing` to `"primary"`.
 */
export type ButtonOwnProps = ButtonBaseOwnProps & {
  /** Filled, outlined, or text-only chrome. */
  variant?: ButtonVariantProps["variant"];
  /** Padding and typography scale. */
  size?: ButtonVariantProps["size"];
  /** Accent palette: brand primary, neutral heading, or inherit from context. */
  color?: ButtonVariantProps["color"];
  /** @default "primary" */
  focusRing?: ButtonBaseOwnProps["focusRing"];
  font?: TypographySx["font"];
  fontSize?: TypographySx["fontSize"];
  fontWeight?: TypographySx["fontWeight"];
  textTransform?: TypographySx["textTransform"];
};

export type ButtonProps<C extends React.ElementType = "button"> =
  PolymorphicProps<C, ButtonOwnProps>;
