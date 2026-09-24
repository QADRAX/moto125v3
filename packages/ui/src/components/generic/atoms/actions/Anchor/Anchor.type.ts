import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { AnchorVariantProps } from "./Anchor.variants.js";

/** Props for inline and standalone text links. */
export type AnchorOwnProps = AnchorVariantProps & {
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
  /** Destination URL when rendered as a native anchor or app Link. */
  href?: string;
};

export type AnchorProps<C extends React.ElementType = "a"> = PolymorphicProps<
  C,
  AnchorOwnProps
>;
