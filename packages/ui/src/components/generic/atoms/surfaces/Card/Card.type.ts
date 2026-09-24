import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { LayoutSx } from "../../../../../sx/types/layout.js";
import type { EffectsSx } from "../../../../../sx/types/effects.js";
import type { CardVariantProps } from "./Card.variants.js";

/** Props for a bordered or elevated content container (media cards, tiles). */
export type CardOwnProps = {
  /** Surface treatment: shadow, border, or flat transparent. */
  variant?: CardVariantProps["variant"];
  height?: LayoutSx["height"];
  group?: LayoutSx["group"];
  rounded?: EffectsSx["rounded"];
  /** Additional CSS class names on the root element. */
  className?: string;
  /** Theme-aware layout and color overrides. */
  sx?: Sx;
};

export type CardProps<C extends React.ElementType = "article"> =
  PolymorphicProps<C, CardOwnProps>;
