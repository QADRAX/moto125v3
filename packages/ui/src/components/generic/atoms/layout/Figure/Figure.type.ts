import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";

/** Props for semantic figure + optional figcaption (images, embeds). */
export type FigureOwnProps = {
  className?: string;
  classes?: { root?: string; caption?: string };
  sx?: Sx;
  /** Caption rendered below media; omit or pass false to hide. */
  caption?: React.ReactNode;
  captionSx?: Sx;
};

export type FigureProps<C extends React.ElementType = "figure"> =
  PolymorphicProps<C, FigureOwnProps>;
