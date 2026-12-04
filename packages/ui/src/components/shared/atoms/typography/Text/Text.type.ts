import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { TypographyOwnProps } from "../../../../../types/typography.js";
import type { SpaceScale } from "../../../../../sx/types/space.js";
import type { LayoutSx } from "../../../../../sx/types/layout.js";
import type { ColorSx } from "../../../../../sx/types/color.js";
import type { TypographySx } from "../../../../../sx/types/typography.js";
import type { TextVariantProps } from "./Text.variants.js";
import type { AnchorVariantProps } from "../../actions/Anchor/Anchor.variants.js";

/** Props for body, caption, and muted inline copy. */
export type TextOwnProps = TypographyOwnProps & {
  /** Body, muted, caption, or product typography preset. */
  variant?: TextVariantProps["variant"];
  /** Optional color override (defaults come from variant). */
  tone?: TextVariantProps["color"];
  /** Font weight token (prefer over className utilities). */
  weight?: TextVariantProps["weight"];
  textTransform?: TypographySx["textTransform"];
  mt?: SpaceScale;
  mb?: SpaceScale;
  my?: SpaceScale;
  ml?: SpaceScale;
  mr?: SpaceScale;
  px?: SpaceScale;
  py?: SpaceScale;
  pt?: SpaceScale;
  pb?: SpaceScale;
  opacity?: ColorSx["opacity"];
  italic?: boolean;
  select?: LayoutSx["select"];
  lineClamp?: LayoutSx["lineClamp"];
  leading?: "none" | "tight" | "relaxed";
  textAlign?: "left" | "center" | "right";
  truncate?: boolean;
  maxWidth?: LayoutSx["maxWidth"];
  grow?: LayoutSx["grow"];
  shrink?: LayoutSx["shrink"];
  minWidthZero?: boolean;
  display?: LayoutSx["display"];
  visibleFrom?: LayoutSx["visibleFrom"];
  /** Fade + width collapse from this breakpoint (dock / button labels). */
  inlineFrom?: LayoutSx["inlineFrom"];
  /** When set, renders as Anchor (MUI Typography+Link pattern). */
  href?: string;
  /** Underline pattern when `href` is set. */
  underline?: AnchorVariantProps["underline"];
  /** When set without `href`, applies underline utilities on the text element. */
  textUnderline?: AnchorVariantProps["underline"];
  target?: React.HTMLAttributeAnchorTarget;
  rel?: string;
};

export type TextProps<C extends React.ElementType = "p"> = PolymorphicProps<
  C,
  TextOwnProps
>;
