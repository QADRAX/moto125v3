import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { AnchorVariantProps } from "./Anchor.variants.js";

/** Props for inline and standalone text links. */
export type AnchorOwnProps = {
  /** Heading-colored link with primary hover, or inherit parent color. */
  variant?: AnchorVariantProps["variant"];
  /** Underline visibility and interaction pattern. */
  underline?: AnchorVariantProps["underline"];
  /** Additional CSS class names on the root element. */
  className?: string;
  /** Slot class names keyed by part. */
  classes?: { root?: string };
  /** Theme-aware layout and color overrides. */
  sx?: Sx;
  /** Destination URL when rendered as a native anchor or app Link. */
  href?: string;
};

export type AnchorProps<C extends React.ElementType = "a"> = PolymorphicProps<
  C,
  AnchorOwnProps
>;
