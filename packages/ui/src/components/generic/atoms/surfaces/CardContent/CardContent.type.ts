import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { SpaceScale } from "../../../../../sx/types/space.js";
import type { LayoutSx } from "../../../../../sx/types/layout.js";

/** Props for padded body text or title block inside a card. */
export type CardContentOwnProps = {
  /** Additional CSS class names on the content block. */
  className?: string;
  /** Theme-aware layout and color overrides. */
  sx?: Sx;
  /** When true, positions content over media at the bottom edge. */
  overlay?: boolean;
  /** Padding override (overlay default is `md`, non-overlay `sm`). */
  p?: SpaceScale;
  grow?: LayoutSx["flex"];
  textAlign?: "left" | "center";
};

export type CardContentProps<C extends React.ElementType = "div"> =
  PolymorphicProps<C, CardContentOwnProps>;
