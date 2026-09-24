import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";

/** Props for padded body text or title block inside a card. */
export type CardContentOwnProps = {
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
  /** When true, positions content over media at the bottom edge. */
  overlay?: boolean;
};

export type CardContentProps<C extends React.ElementType = "div"> =
  PolymorphicProps<C, CardContentOwnProps>;
