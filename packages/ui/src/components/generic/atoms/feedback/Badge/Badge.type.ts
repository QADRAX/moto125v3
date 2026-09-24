import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { ControlOwnProps } from "../../../../../types/control.js";
import type { BadgeVariantProps } from "./Badge.variants.js";

/** Props for small status or category labels. */
export type BadgeOwnProps = ControlOwnProps & {
  /** Solid fill or bordered chip. */
  variant?: BadgeVariantProps["variant"];
  /** Semantic color: primary, neutral, success, or danger. */
  color?: BadgeVariantProps["color"];
};

export type BadgeProps<C extends React.ElementType = "span"> = PolymorphicProps<
  C,
  BadgeOwnProps
>;
