import type * as React from "react";
import type { VariantProps } from "class-variance-authority";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { badgeVariants } from "./Badge.variants.js";

/** Props for small status or category labels. */
export type BadgeOwnProps = VariantProps<typeof badgeVariants> & {
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
};

export type BadgeProps<C extends React.ElementType = "span"> = PolymorphicProps<
  C,
  BadgeOwnProps
>;
