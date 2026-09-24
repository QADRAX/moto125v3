import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { CardVariantProps } from "./Card.variants.js";

/** Props for a bordered or elevated content container (media cards, tiles). */
export type CardOwnProps = CardVariantProps & {
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
};

export type CardProps<C extends React.ElementType = "article"> =
  PolymorphicProps<C, CardOwnProps>;
