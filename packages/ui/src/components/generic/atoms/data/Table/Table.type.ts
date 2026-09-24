import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { LayoutSx } from "../../../../../sx/types/layout.js";
import type { SpaceSx } from "../../../../../sx/types/space.js";

export type TableOwnProps = {
  className?: string;
  sx?: Sx;
  /** When true, wraps table in a horizontal scroll container. */
  stickyScroll?: boolean;
  mx?: SpaceSx["mx"];
  maxWidth?: LayoutSx["maxWidth"];
};

export type TableProps<C extends React.ElementType = "table"> = PolymorphicProps<
  C,
  TableOwnProps
>;
