import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { ControlOwnProps } from "../../../../../types/control.js";
import type { AnchorVariantProps } from "./Anchor.variants.js";

/** Props for inline and standalone text links. */
export type AnchorOwnProps = ControlOwnProps & {
  /** Heading-colored link with primary hover, or inherit parent color. */
  variant?: AnchorVariantProps["variant"];
  /** Underline visibility and interaction pattern. */
  underline?: AnchorVariantProps["underline"];
  /** Destination URL when rendered as a native anchor or app Link. */
  href?: string;
};

export type AnchorProps<C extends React.ElementType = "a"> = PolymorphicProps<
  C,
  AnchorOwnProps
>;
