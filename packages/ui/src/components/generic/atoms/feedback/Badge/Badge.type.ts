import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { ControlOwnProps } from "../../../../../types/control.js";
import type { SpaceScale } from "../../../../../sx/types/space.js";
import type { LayoutSx } from "../../../../../sx/types/layout.js";
import type { EffectsSx } from "../../../../../sx/types/effects.js";
import type { BadgeVariantProps } from "./Badge.variants.js";
import type { TextVariantProps } from "../../typography/Text/Text.variants.js";

/** Props for small status or category labels. */
export type BadgeOwnProps = ControlOwnProps & {
  /** Solid fill or bordered chip. */
  variant?: BadgeVariantProps["variant"];
  /** Semantic color: primary, neutral, success, or danger. */
  color?: BadgeVariantProps["color"];
  mb?: SpaceScale;
  ml?: SpaceScale;
  weight?: TextVariantProps["weight"];
  position?: LayoutSx["position"];
  display?: LayoutSx["display"];
  top?: LayoutSx["top"];
  left?: LayoutSx["left"];
  select?: LayoutSx["select"];
  rounded?: EffectsSx["rounded"];
};

export type BadgeProps<C extends React.ElementType = "span"> = PolymorphicProps<
  C,
  BadgeOwnProps
>;
