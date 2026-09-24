import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";

/** Props for the media slot (image, video) at the top of a card. */
export type CardMediaOwnProps = {
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
};

export type CardMediaProps<C extends React.ElementType = "div"> =
  PolymorphicProps<C, CardMediaOwnProps>;
