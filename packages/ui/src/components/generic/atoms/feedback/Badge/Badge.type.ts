import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { BadgeVariantProps } from "./Badge.variants.js";

/** Props for small status or category labels. */
export type BadgeOwnProps = {
  /** Solid fill or bordered chip. */
  variant?: BadgeVariantProps["variant"];
  /** Semantic color: primary, neutral, success, or danger. */
  color?: BadgeVariantProps["color"];
  /** Additional CSS class names on the root element. */
  className?: string;
  /** Slot class names keyed by part. */
  classes?: { root?: string };
  /** Theme-aware layout and color overrides. */
  sx?: Sx;
};

export type BadgeProps<C extends React.ElementType = "span"> = PolymorphicProps<
  C,
  BadgeOwnProps
>;
