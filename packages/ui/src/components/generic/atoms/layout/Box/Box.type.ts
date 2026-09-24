import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { SpaceScale, SpaceSx } from "../../../../../sx/types/space.js";
import type { LayoutSx } from "../../../../../sx/types/layout.js";
import type { ColorSx } from "../../../../../sx/types/color.js";
import type { EffectsSx } from "../../../../../sx/types/effects.js";
import type { GridSx } from "../../../../../sx/types/grid.js";

/** Props for a polymorphic layout primitive with `sx` design tokens. */
export type BoxOwnProps = {
  /** Additional CSS class names on the root element. */
  className?: string;
  /**
   * Theme-aware layout and color overrides (generic escape hatch).
   * Prefer typed props (`mt`, `maxWidth`, `border`, …) from product code.
   */
  sx?: Sx;
  mt?: SpaceScale;
  mb?: SpaceScale;
  pt?: SpaceScale;
  pb?: SpaceScale;
  pl?: SpaceScale;
  pr?: SpaceScale;
  px?: SpaceScale;
  py?: SpaceScale;
  p?: SpaceScale;
  mx?: SpaceSx["mx"];
  my?: SpaceScale;
  ml?: SpaceScale;
  mr?: SpaceScale;
  spaceY?: SpaceScale;
  maxWidth?: LayoutSx["maxWidth"];
  width?: LayoutSx["width"];
  height?: LayoutSx["height"];
  flex?: LayoutSx["flex"];
  grow?: LayoutSx["grow"];
  border?: ColorSx["border"];
  bg?: ColorSx["bg"];
  opacity?: ColorSx["opacity"];
  visibility?: LayoutSx["visibility"];
  position?: LayoutSx["position"];
  inset?: LayoutSx["inset"];
  bottom?: LayoutSx["bottom"];
  overflow?: LayoutSx["overflow"];
  pointerEvents?: LayoutSx["pointerEvents"];
  select?: LayoutSx["select"];
  objectFit?: LayoutSx["objectFit"];
  shrink?: LayoutSx["shrink"];
  group?: LayoutSx["group"];
  zIndex?: LayoutSx["zIndex"];
  rounded?: EffectsSx["rounded"];
  shadow?: EffectsSx["shadow"];
  aspectRatio?: LayoutSx["aspectRatio"];
  display?: LayoutSx["display"];
  absoluteFill?: LayoutSx["absoluteFill"];
  /** Fixed compact header shell (pairs with `body.show-compact-header` in theme). */
  compactHeaderShell?: boolean;
  hoverScale?: EffectsSx["hoverScale"];
  colSpan?: GridSx["colSpan"];
  colSpanSm?: GridSx["colSpanSm"];
  colSpanMd?: GridSx["colSpanMd"];
  colSpanLg?: GridSx["colSpanLg"];
};

export type BoxProps<C extends React.ElementType = "div"> = PolymorphicProps<
  C,
  BoxOwnProps
>;
