import type * as React from "react";
import type { ButtonBaseOwnProps } from "../ButtonBase/ButtonBase.type.js";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { IconButtonVariantProps } from "./IconButton.variants.js";

/**
 * Props for compact icon-only controls (toolbars, dismiss actions).
 * Extends {@link ButtonBaseOwnProps}; defaults `focusRing` to `"dark"`.
 */
export type IconButtonOwnProps = ButtonBaseOwnProps & {
  /** Standard, ghost, or floating overlay chrome. */
  variant?: IconButtonVariantProps["variant"];
  /** Hit target and padding scale. */
  size?: IconButtonVariantProps["size"];
  /** Emphasize as active/custom selection (primary tone). */
  active?: boolean;
  /** @default "dark" */
  focusRing?: ButtonBaseOwnProps["focusRing"];
};

export type IconButtonProps<C extends React.ElementType = "button"> =
  PolymorphicProps<C, IconButtonOwnProps>;
