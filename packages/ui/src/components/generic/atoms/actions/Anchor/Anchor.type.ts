import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { ControlOwnProps } from "../../../../../types/control.js";
import type { AnchorVariantProps } from "./Anchor.variants.js";
import type { SpaceScale } from "../../../../../sx/types/space.js";
import type { LayoutSx } from "../../../../../sx/types/layout.js";
import type { ColorSx } from "../../../../../sx/types/color.js";
import type {
  TypeColor,
  TypeScale,
} from "../../typography/shared/typeScale.js";

/** Props for inline and standalone text links. */
export type AnchorOwnProps = ControlOwnProps & {
  /**
   * Atom composition only (Text composes link styling onto Anchor).
   * Not for product or moto125 code.
   */
  className?: string;
  /** Heading-colored link with primary hover, or inherit parent color. */
  variant?: AnchorVariantProps["variant"];
  /** Underline visibility and interaction pattern. */
  underline?: AnchorVariantProps["underline"];
  /** Destination URL when rendered as a native anchor or app Link. */
  href?: string;
  /**
   * Typography scale from shared Text presets (prefer over sx fontSize/… ).
   * Omit for unstyled / inherit-from-parent text links.
   */
  typography?: TypeScale;
  /** Text color token (prefer over sx color/opacity). */
  tone?: TypeColor;
  weight?: import("../../typography/Text/Text.variants.js").TextVariantProps["weight"];
  /** Break long unbroken strings (URLs). */
  breakWords?: boolean;
  px?: SpaceScale;
  py?: SpaceScale;
  display?: LayoutSx["display"];
  hoverBg?: ColorSx["hoverBg"];
  transition?: "colors";
  group?: LayoutSx["group"];
  shrink?: LayoutSx["shrink"];
};

export type AnchorProps<C extends React.ElementType = "a"> = PolymorphicProps<
  C,
  AnchorOwnProps
>;
