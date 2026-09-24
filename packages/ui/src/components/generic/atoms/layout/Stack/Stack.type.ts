import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { SpaceScale } from "../../../../../sx/types/space.js";
import type { LayoutSx } from "../../../../../sx/types/layout.js";
import type { ColorSx } from "../../../../../sx/types/color.js";
import type { EffectsSx } from "../../../../../sx/types/effects.js";
import type { Sx } from "../../../../../utils/sx.js";

/**
 * Flex layout atom. Prefer Stack over `Box` + `sx` with `display: "flex"`.
 * Use Box for non-flex block/position/color; Container for page columns;
 * EntityGrid / AutoFillGrid for CSS grids.
 */
export type StackOwnProps = {
  /** Additional CSS class names on the flex container. */
  className?: string;
  /** Main-axis direction of flex items. */
  direction?: "row" | "column";
  /** Spacing between items (design-system gap scale). */
  gap?: SpaceScale;
  /** When true, flex items may wrap to the next line. */
  wrap?: boolean;
  /** Main-axis distribution of items. */
  justify?: "start" | "center" | "between" | "end";
  /** Cross-axis alignment of items. */
  align?: "start" | "center" | "end" | "stretch";
  /** When true, applies `flex-1` on the flex container. */
  grow?: boolean;
  /** When true, applies `min-w-0` for flex overflow truncation. */
  minWidthZero?: boolean;
  mt?: SpaceScale;
  mb?: SpaceScale;
  pt?: SpaceScale;
  pb?: SpaceScale;
  px?: SpaceScale;
  py?: SpaceScale;
  p?: SpaceScale;
  height?: LayoutSx["height"];
  width?: LayoutSx["width"];
  minHeight?: LayoutSx["minHeight"];
  bg?: ColorSx["bg"];
  /** Border token (e.g. footer meta rule). */
  border?: ColorSx["border"];
  rounded?: EffectsSx["rounded"];
  shadow?: EffectsSx["shadow"];
  shrink?: LayoutSx["shrink"];
  aspectRatio?: LayoutSx["aspectRatio"];
  position?: LayoutSx["position"];
  overflow?: LayoutSx["overflow"];
  /**
   * Escape hatch for non-flex tokens (margin, shrink, rounded, …).
   * Do not use for display/flexDirection/alignItems/justifyContent/gap.
   */
  sx?: Sx;
};

export type StackProps<C extends React.ElementType = "div"> = PolymorphicProps<
  C,
  StackOwnProps
>;
