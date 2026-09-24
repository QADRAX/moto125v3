import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { SpaceScale } from "../../../../../sx/types/space.js";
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
