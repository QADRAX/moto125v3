import type * as React from "react";
import type { PolymorphicProps } from "../../../../types/polymorphic.js";

export type AnchorOwnProps = {
  className?: string;
  classes?: { root?: string };
  href?: string;
};

export type AnchorProps<C extends React.ElementType = "a"> = PolymorphicProps<
  C,
  AnchorOwnProps
>;
