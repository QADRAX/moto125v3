import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { SpaceScale } from "../../../../../sx/types/space.js";
import type { Sx } from "../../../../../utils/sx.js";

export type ListOwnProps = {
  sx?: Sx;
  /** Spacing between items (applied via flex gap). */
  gap?: SpaceScale;
  direction?: "row" | "column";
  align?: "start" | "center" | "end" | "stretch";
  justify?: "start" | "center" | "between" | "end";
  wrap?: boolean;
  /** Hairline between rows. */
  divided?: boolean;
};

export type ListProps<C extends React.ElementType = "ul"> = PolymorphicProps<
  C,
  ListOwnProps
>;
