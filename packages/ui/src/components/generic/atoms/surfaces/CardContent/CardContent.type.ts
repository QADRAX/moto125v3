import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";

/** Props for padded body text or title block inside a card. */
export type CardContentOwnProps = {
  /** Additional CSS class names on the content block. */
  className?: string;
  /** Slot class names keyed by part. */
  classes?: { root?: string };
  /** Theme-aware layout and color overrides. */
  sx?: Sx;
  /** When true, positions content over media at the bottom edge. */
  overlay?: boolean;
};

export type CardContentProps<C extends React.ElementType = "div"> =
  PolymorphicProps<C, CardContentOwnProps>;
