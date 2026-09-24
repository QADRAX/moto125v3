import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";

/** Props for the relative positioning wrapper around a menu trigger and panel. */
export type MenuOwnProps = {
  /** Additional CSS class names on the menu root. */
  className?: string;
  /** Slot class names keyed by part. */
  classes?: { root?: string };
  /** Theme-aware layout overrides. */
  sx?: Sx;
};

export type MenuProps<C extends React.ElementType = "div"> = PolymorphicProps<
  C,
  MenuOwnProps
>;
