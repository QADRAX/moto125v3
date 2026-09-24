import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { ContainerVariantProps } from "./Container.variants.js";

/** Props for a centered max-width page column. */
export type ContainerOwnProps = ContainerVariantProps & {
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
};

export type ContainerProps<C extends React.ElementType = "div"> =
  PolymorphicProps<C, ContainerOwnProps>;
