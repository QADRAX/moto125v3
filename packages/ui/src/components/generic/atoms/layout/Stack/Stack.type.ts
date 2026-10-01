import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { SpaceScale } from "../../../../../sx/types/space.js";
import type { LayoutSx } from "../../../../../sx/types/layout.js";
import type { ColorSx } from "../../../../../sx/types/color.js";
import type { EffectsSx } from "../../../../../sx/types/effects.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { StackVariantProps } from "./Stack.variants.js";
/**
 * Flex layout atom. Prefer Stack over `Box` + `sx` with `display: "flex"`.
 * Use Box for non-flex block/position/color; Container for page columns;
 * EntityGrid / AutoFillGrid for CSS grids.
 */
export type StackOwnProps = {
  /** Main-axis direction of flex items. */
  direction?: StackVariantProps["direction"];
  /** Spacing between items (design-system gap scale). */
  gap?: NonNullable<StackVariantProps["gap"]> | SpaceScale;
  /** When true, flex items may wrap to the next line. */
  wrap?: boolean;
  display?: LayoutSx["display"];
  /** Main-axis distribution of items. */
  justify?: StackVariantProps["justify"];
  /** Cross-axis alignment of items. */
  align?: StackVariantProps["align"];
  /** When true, applies `flex-1` on the flex container. */
  grow?: boolean;
  /** When true, applies `min-w-0` for flex overflow truncation. */
  minWidthZero?: boolean;
  /** Single-line ellipsis on the stack itself. */
  truncate?: boolean;
  cursor?: LayoutSx["cursor"];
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
  maxWidth?: LayoutSx["maxWidth"];
  bg?: ColorSx["bg"];
  /** Border token (e.g. footer meta rule). */
  border?: ColorSx["border"];
  rounded?: EffectsSx["rounded"];
  shadow?: EffectsSx["shadow"];
  shrink?: LayoutSx["shrink"];
  aspectRatio?: LayoutSx["aspectRatio"];
  position?: LayoutSx["position"];
  overflow?: LayoutSx["overflow"];
  zIndex?: LayoutSx["zIndex"];
  scrollbarNone?: LayoutSx["scrollbarNone"];
  nowrap?: LayoutSx["nowrap"];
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
