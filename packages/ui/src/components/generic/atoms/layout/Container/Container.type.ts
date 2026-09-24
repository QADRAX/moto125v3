import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { ContainerVariantProps } from "./Container.variants.js";

/** Props for a centered max-width page column. */
export type ContainerOwnProps = {
  /** Max-width and padding preset for page regions. */
  variant?: ContainerVariantProps["variant"];
  /** Additional CSS class names on the root element. */
  className?: string;
  /** Slot class names keyed by part. */
  classes?: { root?: string };
  /** Theme-aware layout and color overrides. */
  sx?: Sx;
};

export type ContainerProps<C extends React.ElementType = "div"> =
  PolymorphicProps<C, ContainerOwnProps>;
