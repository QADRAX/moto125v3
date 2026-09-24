import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { TextVariantProps } from "./Text.variants.js";

/** Props for body, caption, and muted inline copy. */
export type TextOwnProps = {
  /** Body, muted, or caption typography preset. */
  variant?: TextVariantProps["variant"];
  /** Additional CSS class names on the text element. */
  className?: string;
  /** Slot class names keyed by part. */
  classes?: { root?: string };
  /** Theme-aware layout and color overrides. */
  sx?: Sx;
};

export type TextProps<C extends React.ElementType = "p"> = PolymorphicProps<
  C,
  TextOwnProps
>;
