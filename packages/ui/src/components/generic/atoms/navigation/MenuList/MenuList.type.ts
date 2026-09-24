import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";

/** Props for the scrollable list container inside a menu panel. */
export type MenuListOwnProps = {
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
};

export type MenuListProps<C extends React.ElementType = "ul"> = PolymorphicProps<
  C,
  MenuListOwnProps
>;
