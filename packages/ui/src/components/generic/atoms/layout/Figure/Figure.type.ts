import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";

/** Props for semantic figure + optional figcaption (images, embeds). */
export type FigureOwnProps = {
  /** Additional CSS class names on the figure element. */
  className?: string;
  /** Slot class names for figure and caption. */
  classes?: { root?: string; caption?: string };
  /** Theme-aware layout overrides on the figure. */
  sx?: Sx;
  /** Caption rendered below media; omit or pass false to hide. */
  caption?: React.ReactNode;
  /** Theme overrides applied to the caption element. */
  captionSx?: Sx;
};

export type FigureProps<C extends React.ElementType = "figure"> =
  PolymorphicProps<C, FigureOwnProps>;
