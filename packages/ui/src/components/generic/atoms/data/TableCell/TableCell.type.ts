import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { LayoutSx } from "../../../../../sx/types/layout.js";
import type { tableCellVariants } from "./TableCell.variants.js";
import type { VariantProps } from "class-variance-authority";

export type TableCellOwnProps = {
  className?: string;
  sx?: Sx;
  /** Header (`th`) vs data (`td`) — also sets default element. */
  variant?: VariantProps<typeof tableCellVariants>["variant"];
  scope?: "row" | "col" | "rowgroup" | "colgroup";
  verticalAlign?: LayoutSx["verticalAlign"];
  align?: "left" | "center" | "right";
};

export type TableCellProps<C extends React.ElementType = "td"> = PolymorphicProps<
  C,
  TableCellOwnProps
>;
