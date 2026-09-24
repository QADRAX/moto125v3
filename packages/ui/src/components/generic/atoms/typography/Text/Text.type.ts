import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { TypographyOwnProps } from "../../../../../types/typography.js";
import type { TextVariantProps } from "./Text.variants.js";

/** Props for body, caption, and muted inline copy. */
export type TextOwnProps = TypographyOwnProps & {
  /** Body, muted, or caption typography preset. */
  variant?: TextVariantProps["variant"];
};

export type TextProps<C extends React.ElementType = "p"> = PolymorphicProps<
  C,
  TextOwnProps
>;
