import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { tableRowVariants } from "./TableRow.variants.js";
import type { VariantProps } from "class-variance-authority";

export type TableRowOwnProps = {
  className?: string;
  sx?: Sx;
  /** Zebra / header background. */
  variant?: VariantProps<typeof tableRowVariants>["variant"];
};

export type TableRowProps<C extends React.ElementType = "tr"> = PolymorphicProps<
  C,
  TableRowOwnProps
>;
