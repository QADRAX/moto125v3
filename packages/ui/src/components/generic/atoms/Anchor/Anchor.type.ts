import type * as React from "react";
import type { PolymorphicProps } from "../../../../types/polymorphic.js";
import type { AnchorVariantProps } from "./Anchor.util.js";

export type AnchorOwnProps = AnchorVariantProps & {
  className?: string;
  classes?: { root?: string };
  href?: string;
};

export type AnchorProps<C extends React.ElementType = "a"> = PolymorphicProps<
  C,
  AnchorOwnProps
>;
